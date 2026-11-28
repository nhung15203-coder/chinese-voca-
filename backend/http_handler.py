"""HTTP Request Handler phục vụ Frontend tĩnh và REST API."""

import json
from http.server import BaseHTTPRequestHandler
from pathlib import Path
from typing import Optional
from urllib.parse import unquote, urlsplit

from backend.api_routes import handle_api_get, handle_api_post
from backend.config import BASE_DIR, DEVELOP_DIR, DOCS_DIR, FRONTEND_DIR, TEMPLATES_DIR
from backend.storage import JsonDatabase

MIME_TYPES = {
    ".html": "text/html; charset=utf-8",
    ".css": "text/css; charset=utf-8",
    ".js": "application/javascript; charset=utf-8",
    ".json": "application/json; charset=utf-8",
    ".csv": "text/csv; charset=utf-8",
    ".xlsx": "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    ".png": "image/png",
    ".jpg": "image/jpeg",
    ".svg": "image/svg+xml",
    ".ico": "image/x-icon",
}


def resolve_static_path(url_path: str) -> Optional[Path]:
    """Ánh xạ đường dẫn URL sang file an toàn trong các thư mục cho phép."""
    clean = unquote(url_path).lstrip("/")
    if clean in ("", "index.html"):
        target = FRONTEND_DIR / "index.html"
    elif clean.startswith("docs/"):
        target = DOCS_DIR / clean[len("docs/"):]
    elif clean.startswith("templates/"):
        target = TEMPLATES_DIR / clean[len("templates/"):]
    elif clean.startswith("develop/"):
        target = DEVELOP_DIR / clean[len("develop/"):]
    elif clean.startswith("frontend/"):
        target = FRONTEND_DIR / clean[len("frontend/"):]
    else:
        target = FRONTEND_DIR / clean

    try:
        resolved = target.resolve()
        resolved.relative_to(BASE_DIR.resolve())
    except ValueError:
        return None

    return resolved if resolved.is_file() else None


def make_handler(db: JsonDatabase):
    """Tạo lớp Handler gắn kết với instance JsonDatabase."""

    class VocabHTTPHandler(BaseHTTPRequestHandler):
        def log_message(self, format: str, *args) -> None:
            return

        def _write_bytes(self, status: int, content_type: str, body: bytes, cache_control: str = "") -> None:
            try:
                self.send_response(status)
                self.send_header("Content-Type", content_type)
                self.send_header("Content-Length", str(len(body)))
                if cache_control:
                    self.send_header("Cache-Control", cache_control)
                self.end_headers()
                self.wfile.write(body)
            except (ConnectionAbortedError, ConnectionResetError, BrokenPipeError):
                return

        def _send_json(self, status: int, data: dict) -> None:
            body = json.dumps(data, ensure_ascii=False).encode("utf-8")
            self._write_bytes(status, "application/json; charset=utf-8", body, "no-store")

        def do_GET(self) -> None:
            parsed = urlsplit(self.path)
            if parsed.path.startswith("/api/"):
                status, data = handle_api_get(parsed.path, parsed.query, db)
                self._send_json(status, data)
                return

            file_path = resolve_static_path(parsed.path)
            if not file_path:
                self.send_error(404, "Not Found")
                return

            ext = file_path.suffix.lower()
            mime = MIME_TYPES.get(ext, "application/octet-stream")
            cache_header = "no-cache" if ext in (".html", ".js", ".css") else ""
            self._write_bytes(200, mime, file_path.read_bytes(), cache_header)

        def do_POST(self) -> None:
            parsed = urlsplit(self.path)
            if not parsed.path.startswith("/api/"):
                self._send_json(404, {"ok": False, "error": "Not Found"})
                return

            length = int(self.headers.get("Content-Length", "0") or 0)
            body = self.rfile.read(length) if length > 0 else b""
            status, data = handle_api_post(parsed.path, body, db)
            self._send_json(status, data)

    return VocabHTTPHandler
