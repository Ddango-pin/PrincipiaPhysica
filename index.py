"""Root Vercel Python Entrypoint untuk Principia Physica (API + fallback statis)."""
import json
import mimetypes
import sys
from http.server import BaseHTTPRequestHandler
from pathlib import Path
from urllib.parse import urlparse

ROOT = Path(__file__).resolve().parent
STATIC_DIR = ROOT / "static"
if str(ROOT) not in sys.path:
    sys.path.insert(0, str(ROOT))

from fisika import cloud  # noqa: E402


class handler(BaseHTTPRequestHandler):
    def _send_cors(self):
        self.send_header("Access-Control-Allow-Origin", "*")
        self.send_header("Access-Control-Allow-Methods", "GET, POST, OPTIONS")
        self.send_header("Access-Control-Allow-Headers", "Content-Type, Authorization")
        self.send_header("Cache-Control", "no-store")

    def _serve_static(self, req_path: str) -> bool:
        rel = req_path.lstrip("/") or "index.html"
        target = (STATIC_DIR / rel).resolve()
        try:
            target.relative_to(STATIC_DIR.resolve())
        except ValueError:
            return False
        if target.is_dir():
            target = target / "index.html"
        if not target.is_file():
            target = STATIC_DIR / "index.html"
        if not target.is_file():
            return False

        ctype, _ = mimetypes.guess_type(str(target))
        if target.suffix == ".js":
            ctype = "application/javascript; charset=utf-8"
        elif target.suffix == ".css":
            ctype = "text/css; charset=utf-8"
        elif target.suffix == ".json":
            ctype = "application/json; charset=utf-8"
        elif target.suffix == ".html":
            ctype = "text/html; charset=utf-8"

        raw = target.read_bytes()
        self.send_response(200)
        self.send_header("Content-Type", ctype or "application/octet-stream")
        self.send_header("Content-Length", str(len(raw)))
        self.end_headers()
        self.wfile.write(raw)
        return True

    def _dispatch(self, method: str):
        parsed = urlparse(self.path)
        if method == "GET" and not parsed.path.startswith("/api/") and parsed.path != "/api":
            if self._serve_static(parsed.path):
                return

        n = int(self.headers.get("Content-Length", "0") or "0")
        body = self.rfile.read(n) if n > 0 else b""
        hdrs = {k: v for k, v in self.headers.items()}
        try:
            status, payload = cloud.handle_api_request(
                method=method,
                path=parsed.path,
                raw_query=parsed.query,
                headers=hdrs,
                body_bytes=body
            )
        except Exception as exc:
            status = 500
            payload = {"error": f"Server error: {exc}"}

        raw = json.dumps(payload, ensure_ascii=False).encode("utf-8")
        self.send_response(status)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(raw)))
        self._send_cors()
        self.end_headers()
        self.wfile.write(raw)

    def do_OPTIONS(self):
        self.send_response(204)
        self._send_cors()
        self.end_headers()

    def do_GET(self):
        self._dispatch("GET")

    def do_POST(self):
        self._dispatch("POST")
