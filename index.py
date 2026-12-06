"""Root Vercel Python WSGI Entrypoint untuk Principia Physica."""
import json
import mimetypes
import sys
import traceback
from pathlib import Path

ROOT = Path(__file__).resolve().parent
STATIC_DIR = ROOT / "static"
if str(ROOT) not in sys.path:
    sys.path.insert(0, str(ROOT))

IMPORT_ERROR = None
try:
    from fisika import cloud  # noqa: E402
except Exception:
    cloud = None
    IMPORT_ERROR = traceback.format_exc()

CORS_HEADERS = [
    ("Access-Control-Allow-Origin", "*"),
    ("Access-Control-Allow-Methods", "GET, POST, OPTIONS"),
    ("Access-Control-Allow-Headers", "Content-Type, Authorization"),
]


def _extract_headers(environ: dict) -> dict[str, str]:
    hdrs: dict[str, str] = {}
    for k, v in environ.items():
        if k.startswith("HTTP_"):
            name = k[5:].replace("_", "-").title()
            hdrs[name] = str(v)
        elif k in ("CONTENT_TYPE", "CONTENT_LENGTH") and v:
            hdrs[k.replace("_", "-").title()] = str(v)
    return hdrs


def _serve_static(req_path: str):
    rel = req_path.lstrip("/") or "index.html"
    target = (STATIC_DIR / rel).resolve()
    try:
        target.relative_to(STATIC_DIR.resolve())
    except ValueError:
        return None
    if target.is_dir():
        target = target / "index.html"
    if not target.is_file():
        if "." in Path(rel).name:
            return None
        target = STATIC_DIR / "index.html"
    if not target.is_file():
        return None

    ctype, _ = mimetypes.guess_type(str(target))
    if target.suffix == ".js":
        ctype = "application/javascript; charset=utf-8"
    elif target.suffix == ".css":
        ctype = "text/css; charset=utf-8"
    elif target.suffix == ".json":
        ctype = "application/json; charset=utf-8"
    elif target.suffix == ".html":
        ctype = "text/html; charset=utf-8"

    return ctype or "application/octet-stream", target.read_bytes()


def application(environ, start_response):
    method = str(environ.get("REQUEST_METHOD", "GET")).upper()
    path = str(environ.get("PATH_INFO", "/") or "/")
    raw_query = str(environ.get("QUERY_STRING", "") or "")

    if method == "OPTIONS":
        start_response("204 No Content", CORS_HEADERS + [("Content-Length", "0")])
        return [b""]

    if method == "GET" and not path.startswith("/api/") and path != "/api":
        static_res = _serve_static(path)
        if static_res is not None:
            ctype, raw = static_res
            start_response(
                "200 OK",
                [
                    ("Content-Type", ctype),
                    ("Content-Length", str(len(raw))),
                    ("Access-Control-Allow-Origin", "*"),
                ],
            )
            return [raw]

    if IMPORT_ERROR or cloud is None:
        raw = json.dumps({"error": "Backend init error", "detail": IMPORT_ERROR}, ensure_ascii=False).encode("utf-8")
        start_response("500 Internal Server Error", [("Content-Type", "application/json; charset=utf-8"), ("Content-Length", str(len(raw)))] + CORS_HEADERS)
        return [raw]

    try:
        clen = int(environ.get("CONTENT_LENGTH") or 0)
    except ValueError:
        clen = 0
    body = environ["wsgi.input"].read(clen) if (clen > 0 and "wsgi.input" in environ) else b""
    hdrs = _extract_headers(environ)

    try:
        status_code, payload = cloud.handle_api_request(
            method=method,
            path=path,
            raw_query=raw_query,
            headers=hdrs,
            body_bytes=body,
        )
    except Exception as exc:
        status_code = 500
        payload = {"error": f"Server error: {exc}"}

    reasons = {200: "OK", 201: "Created", 204: "No Content", 400: "Bad Request", 401: "Unauthorized", 403: "Forbidden", 404: "Not Found", 409: "Conflict", 500: "Internal Server Error"}
    status_line = f"{status_code} {reasons.get(status_code, 'OK')}"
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
