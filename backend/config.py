"""Cấu hình đường dẫn và tham số cho Python Backend."""

from pathlib import Path

BASE_DIR = Path(__file__).resolve().parent.parent
FRONTEND_DIR = BASE_DIR / "frontend"
DOCS_DIR = BASE_DIR / "docs"
TEMPLATES_DIR = BASE_DIR / "templates"
DEVELOP_DIR = BASE_DIR / "develop"
BACKEND_DATA_DIR = BASE_DIR / "backend" / "data"
DB_FILE = BACKEND_DATA_DIR / "db.json"

DEFAULT_PORT = 8080
