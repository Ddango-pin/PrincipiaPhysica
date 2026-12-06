"""Membangun ulang index.py mandiri untuk Vercel (mengemas fisika/cloud.py + aset static/)."""
import base64
import io
import zipfile
from pathlib import Path

ROOT = Path(__file__).resolve().parent


def build():
    buf = io.BytesIO()
    static_dir = ROOT / "static"
    with zipfile.ZipFile(buf, "w", zipfile.ZIP_DEFLATED, compresslevel=9) as zf:
        for p in sorted(static_dir.rglob("*")):
            if p.is_file():
                zf.write(p, p.relative_to(static_dir).as_posix())
    b64_str = base64.b64encode(buf.getvalue()).decode("ascii")

    cloud_src = (ROOT / "fisika" / "cloud.py").read_text(encoding="utf-8")
    cloud_src = cloud_src.replace(
        "ROOT_DIR = Path(__file__).resolve().parent.parent",
        "ROOT_DIR = Path(__file__).resolve().parent",
    )

    old_load = '''def _load_bab_data() -> dict[str, Any]:
    global _BAB_CACHE
    if _BAB_CACHE is None:
        with open(STATIC_DATA_DIR / "bab.json", encoding="utf-8") as f:
            _BAB_CACHE = json.load(f)
    return _BAB_CACHE


def _load_soal_bank() -> dict[str, Any]:
    global _SOAL_CACHE
    if _SOAL_CACHE is None:
        with open(STATIC_DATA_DIR / "soal.json", encoding="utf-8") as f:
            _SOAL_CACHE = json.load(f)
    return _SOAL_CACHE'''

    new_load = '''def _read_data_json(filename: str) -> dict[str, Any]:
    mem = _get_static_mem()
    key = f"data/{filename}"
    if key in mem:
        return json.loads(mem[key].decode("utf-8"))
    for base in (ROOT_DIR / "static" / "data", ROOT_DIR / "public" / "data"):
        p = base / filename
        if p.is_file():
            with open(p, encoding="utf-8") as f:
                return json.load(f)
    raise FileNotFoundError(f"Data {filename} tidak ditemukan")


def _load_bab_data() -> dict[str, Any]:
    global _BAB_CACHE
    if _BAB_CACHE is None:
        _BAB_CACHE = _read_data_json("bab.json")
    return _BAB_CACHE


def _load_soal_bank() -> dict[str, Any]:
    global _SOAL_CACHE
    if _SOAL_CACHE is None:
        _SOAL_CACHE = _read_data_json("soal.json")
    return _SOAL_CACHE'''

    assert old_load in cloud_src
    cloud_src = cloud_src.replace(old_load, new_load)

    chunks = [b64_str[i : i + 120] for i in range(0, len(b64_str), 120)]
    b64_block = "(\n" + "\n".join(f'    "{c}"' for c in chunks) + "\n)"

    wsgi_tail = f'''

# =========================================================================
# ASET STATIS TERSEMAT + VERCEL WSGI ENTRYPOINT MANDIRI
# =========================================================================
import io
import mimetypes
import zipfile

_STATIC_ZIP_B64 = {b64_block}
_STATIC_MEM_CACHE: dict[str, bytes] | None = None


def _get_static_mem() -> dict[str, bytes]:
    global _STATIC_MEM_CACHE
    if _STATIC_MEM_CACHE is None:
        raw = base64.b64decode(_STATIC_ZIP_B64)
        mem: dict[str, bytes] = {{}}
        with zipfile.ZipFile(io.BytesIO(raw), "r") as zf:
            for name in zf.namelist():
                if not name.endswith("/"):
                    mem[name] = zf.read(name)
        _STATIC_MEM_CACHE = mem
    return _STATIC_MEM_CACHE


CORS_HEADERS = [
    ("Access-Control-Allow-Origin", "*"),
    ("Access-Control-Allow-Methods", "GET, POST, OPTIONS"),
    ("Access-Control-Allow-Headers", "Content-Type, Authorization"),
]


def _extract_headers(environ: dict) -> dict[str, str]:
    hdrs: dict[str, str] = {{}}
    for k, v in environ.items():
        if k.startswith("HTTP_"):
            hdrs[k[5:].replace("_", "-").title()] = str(v)
        elif k in ("CONTENT_TYPE", "CONTENT_LENGTH") and v:
            hdrs[k.replace("_", "-").title()] = str(v)
    return hdrs


def _guess_mime(rel: str) -> str:
    low = rel.lower()
    if low.endswith(".js"):
        return "application/javascript; charset=utf-8"
    if low.endswith(".css"):
        return "text/css; charset=utf-8"
    if low.endswith(".json"):
        return "application/json; charset=utf-8"
    if low.endswith(".html"):
        return "text/html; charset=utf-8"
    if low.endswith(".png"):
        return "image/png"
    if low.endswith(".ico"):
        return "image/x-icon"
    if low.endswith(".svg"):
        return "image/svg+xml"
    ctype, _ = mimetypes.guess_type(rel)
    return ctype or "application/octet-stream"


def _serve_static_mem(req_path: str):
    mem = _get_static_mem()
    rel = req_path.lstrip("/") or "index.html"
    if rel in mem:
        return rel, _guess_mime(rel), mem[rel]
    if "." not in Path(rel).name and "index.html" in mem:
        return "index.html", "text/html; charset=utf-8", mem["index.html"]
    return None


def application(environ, start_response):
    method = str(environ.get("REQUEST_METHOD", "GET")).upper()
    path = str(environ.get("PATH_INFO", "/") or "/")
    raw_query = str(environ.get("QUERY_STRING", "") or "")

    if method == "OPTIONS":
        start_response("204 No Content", CORS_HEADERS + [("Content-Length", "0")])
        return [b""]

    if method == "GET" and not path.startswith("/api/") and path != "/api":
        static_res = _serve_static_mem(path)
        if static_res is not None:
            rel, ctype, raw = static_res
            cache_val = "no-cache" if rel in ("index.html", "sw.js") else "public, max-age=300"
            start_response(
                "200 OK",
                [
                    ("Content-Type", ctype),
                    ("Content-Length", str(len(raw))),
                    ("Cache-Control", cache_val),
                    ("Access-Control-Allow-Origin", "*"),
                ],
            )
            return [raw]

    try:
        clen = int(environ.get("CONTENT_LENGTH") or 0)
    except ValueError:
        clen = 0
    body = environ["wsgi.input"].read(clen) if (clen > 0 and "wsgi.input" in environ) else b""
    hdrs = _extract_headers(environ)

    try:
        status_code, payload = handle_api_request(
            method=method,
            path=path,
            raw_query=raw_query,
            headers=hdrs,
            body_bytes=body,
        )
    except Exception as exc:
        status_code = 500
        payload = {{"error": f"Server error: {{exc}}"}}

    reasons = {{200: "OK", 201: "Created", 204: "No Content", 400: "Bad Request", 401: "Unauthorized", 403: "Forbidden", 404: "Not Found", 409: "Conflict", 500: "Internal Server Error"}}
    status_line = f"{{status_code}} {{reasons.get(status_code, 'OK')}}"
    raw = json.dumps(payload, ensure_ascii=False).encode("utf-8")
    start_response(
        status_line,
        [
            ("Content-Type", "application/json; charset=utf-8"),
            ("Content-Length", str(len(raw))),
            ("Cache-Control", "no-store"),
        ] + CORS_HEADERS,
    )
    return [raw]


app = application
'''
    (ROOT / "index.py").write_text(cloud_src + wsgi_tail, encoding="utf-8")
    print("Generated index.py:", (ROOT / "index.py").stat().st_size, "bytes")


if __name__ == "__main__":
    build()
