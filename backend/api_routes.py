"""Định tuyến REST API cho Python Backend (/api/*)."""

import json
import re
import urllib.error
import urllib.request
from typing import Any, Dict, Tuple
from urllib.parse import parse_qs

from backend.auth_service import (
    authenticate,
    create_account,
    ensure_default_accounts,
    list_accounts,
    reset_account_password,
    toggle_account_active,
    update_admin_profile,
)
from backend.storage import JsonDatabase


def _get_or_init_state(db: JsonDatabase) -> Dict[str, Any]:
    state = db.get_state()
    if state is None:
        state = ensure_default_accounts({"vocabularySets": [], "students": [], "teacherPin": "1234"})
        db.set_state(state)
    return state


def extract_google_sheet_id(url: str) -> str:
    """Trích xuất Google Spreadsheet ID từ URL hoặc chuỗi ID."""
    if not url:
        return ""
    cleaned = url.strip()
    match = re.search(r"/spreadsheets/d/([a-zA-Z0-9-_]+)", cleaned)
    if match:
        return match.group(1)
    if re.fullmatch(r"[a-zA-Z0-9-_]{20,}", cleaned):
        return cleaned
    return ""


def fetch_google_sheet_csv(sheet_url: str) -> Tuple[int, Dict[str, Any]]:
    """Tải nội dung CSV từ Google Sheets công khai phía server để tránh lỗi CORS."""
    sheet_id = extract_google_sheet_id(sheet_url)
    if not sheet_id:
        return 400, {"ok": False, "error": "URL Google Sheets không hợp lệ."}

    endpoints = [
        f"https://docs.google.com/spreadsheets/d/{sheet_id}/gviz/tq?tqx=out:csv",
        f"https://docs.google.com/spreadsheets/d/{sheet_id}/export?format=csv",
    ]
    for endpoint in endpoints:
        try:
            req = urllib.request.Request(
                endpoint,
                headers={"User-Agent": "ChineseVocabMaster/3.5"},
            )
            with urllib.request.urlopen(req, timeout=10) as resp:
                if resp.status == 200:
                    csv_text = resp.read().decode("utf-8", errors="replace")
                    return 200, {"ok": True, "csv": csv_text}
        except (urllib.error.URLError, TimeoutError, ValueError):
            continue

    return 502, {
        "ok": False,
        "error": "Không thể tải Google Sheets. Hãy đảm bảo file đang chia sẻ công khai.",
    }


def handle_api_get(path: str, query_str: str, db: JsonDatabase) -> Tuple[int, Dict[str, Any]]:
    """Xử lý các request GET tới /api/*."""
    if path == "/api/health":
        return 200, {
            "ok": True,
            "status": "running",
            "backend": "python",
            "hasState": db.has_state(),
        }

    if path == "/api/state":
        return 200, {"ok": True, "state": db.get_state()}

    if path == "/api/admin/accounts":
        state = _get_or_init_state(db)
        return 200, {"ok": True, "accounts": list_accounts(state)}

    if path == "/api/google-sheet":
        params = parse_qs(query_str)
        url = (params.get("url") or [""])[0]
        return fetch_google_sheet_csv(url)

    return 404, {"ok": False, "error": f"API endpoint not found: {path}"}


def handle_api_post(path: str, body_bytes: bytes, db: JsonDatabase) -> Tuple[int, Dict[str, Any]]:
    """Xử lý các request POST tới /api/*."""
    try:
        payload = json.loads(body_bytes.decode("utf-8")) if body_bytes else {}
    except (UnicodeDecodeError, json.JSONDecodeError):
        return 400, {"ok": False, "error": "Invalid JSON payload"}

    if path == "/api/state":
        state = payload.get("state", payload) if isinstance(payload, dict) else None
        if not isinstance(state, dict) or "vocabularySets" not in state:
            return 400, {"ok": False, "error": "Missing valid vocabularySets in state"}
        saved = db.set_state(state)
        return 200, {"ok": True, "state": saved}

    if path == "/api/state/reset":
        db.reset_state()
        return 200, {"ok": True}

    if path == "/api/auth/verify-pin":
        pin = payload.get("pin", "") if isinstance(payload, dict) else ""
        return 200, {"ok": True, "valid": db.verify_pin(str(pin))}

    if path == "/api/auth/login":
        state = _get_or_init_state(db)
        status, res = authenticate(state, payload.get("username", ""), payload.get("password", ""))
        return status, res

    if path == "/api/admin/accounts":
        state = _get_or_init_state(db)
        status, res = create_account(state, payload if isinstance(payload, dict) else {})
        if status == 200:
            res["state"] = db.set_state(res["state"])
        return status, res

    if path == "/api/admin/accounts/reset-password":
        state = _get_or_init_state(db)
        status, res = reset_account_password(
            state,
            str(payload.get("accountId", "")),
            str(payload.get("newPassword", "")),
        )
        if status == 200:
            res["state"] = db.set_state(res["state"])
        return status, res

    if path == "/api/admin/accounts/toggle":
        state = _get_or_init_state(db)
        status, res = toggle_account_active(
            state,
            str(payload.get("accountId", "")),
            bool(payload.get("isActive", True)),
        )
        if status == 200:
            res["state"] = db.set_state(res["state"])
        return status, res

    if path == "/api/admin/profile":
        state = _get_or_init_state(db)
        status, res = update_admin_profile(state, payload if isinstance(payload, dict) else {})
        if status == 200:
            res["state"] = db.set_state(res["state"])
        return status, res

    if path == "/api/exams/submit":
        state = _get_or_init_state(db)
        sub = payload.get("submission") if isinstance(payload, dict) else None
        if not isinstance(sub, dict) or not sub.get("examId"):
            return 400, {"ok": False, "error": "Invalid exam submission payload"}
        submissions = state.setdefault("examSubmissions", [])
        submissions.insert(0, sub)
        saved = db.set_state(state)
        return 200, {"ok": True, "submission": sub, "totalSubmissions": len(saved.get("examSubmissions", []))}

    return 404, {"ok": False, "error": f"API endpoint not found: {path}"}
