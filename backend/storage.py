"""Lưu trữ CSDL JSON bền vững phía server (thread-safe, atomic write)."""

import json
import os
import threading
from pathlib import Path
from typing import Any, Dict, Optional

from backend.auth_service import ensure_default_accounts
from backend.config import DB_FILE


class JsonDatabase:
    """Quản lý đọc/ghi trạng thái ứng dụng vào file JSON trên đĩa."""

    def __init__(self, db_path: Optional[Path] = None) -> None:
        self.db_path = Path(db_path) if db_path else DB_FILE
        self._lock = threading.RLock()
        self._state: Optional[Dict[str, Any]] = None
        self.load()

    def load(self) -> Optional[Dict[str, Any]]:
        """Nạp dữ liệu từ đĩa nếu tệp đã tồn tại."""
        with self._lock:
            if not self.db_path.exists():
                self._state = None
                return None
            try:
                raw = self.db_path.read_text(encoding="utf-8")
                self._state = json.loads(raw) if raw.strip() else None
                if isinstance(self._state, dict):
                    ensure_default_accounts(self._state)
            except (OSError, json.JSONDecodeError):
                self._state = None
            return self._state

    def has_state(self) -> bool:
        """Kiểm tra server đã có dữ liệu được đồng bộ hay chưa."""
        with self._lock:
            return self._state is not None

    def get_state(self) -> Optional[Dict[str, Any]]:
        """Trả về bản sao trạng thái hiện tại."""
        with self._lock:
            if self._state is None:
                return None
            return json.loads(json.dumps(self._state))

    def set_state(self, state: Dict[str, Any]) -> Dict[str, Any]:
        """Lưu toàn bộ trạng thái mới xuống đĩa theo cơ chế atomic replace."""
        if not isinstance(state, dict):
            raise ValueError("State must be a JSON object")

        with self._lock:
            ensure_default_accounts(state)
            self.db_path.parent.mkdir(parents=True, exist_ok=True)
            tmp_path = self.db_path.with_suffix(".tmp")
            payload = json.dumps(state, ensure_ascii=False, indent=2)
            tmp_path.write_text(payload, encoding="utf-8")
            os.replace(tmp_path, self.db_path)
            self._state = json.loads(payload)
            return self.get_state()

    def reset_state(self) -> None:
        """Xóa dữ liệu đã lưu trên đĩa để khôi phục mặc định."""
        with self._lock:
            self._state = None
            if self.db_path.exists():
                self.db_path.unlink()

    def verify_pin(self, pin: str) -> bool:
        """Xác thực mã PIN giáo viên từ trạng thái hiện tại."""
        with self._lock:
            current_pin = "1234"
            if self._state and "teacherPin" in self._state:
                current_pin = str(self._state.get("teacherPin") or "1234").strip()
            return str(pin or "").strip() == current_pin
