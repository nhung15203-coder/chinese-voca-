"""Quản lý tài khoản, xác thực đăng nhập và phân quyền phía Python Backend."""

import hashlib
import hmac
import secrets
import time
from typing import Any, Dict, List, Optional, Tuple


def hash_password(password: str, salt: Optional[str] = None) -> str:
    """Băm mật khẩu bằng PBKDF2-HMAC-SHA256 kèm salt ngẫu nhiên."""
    actual_salt = salt or secrets.token_hex(16)
    digest = hashlib.pbkdf2_hmac(
        "sha256",
        password.encode("utf-8"),
        actual_salt.encode("utf-8"),
        100_000,
    ).hex()
    return f"{actual_salt}${digest}"


def verify_password(password: str, stored_hash: str) -> bool:
    """Kiểm tra mật khẩu khớp với chuỗi salt$digest đã lưu."""
    if not stored_hash or "$" not in stored_hash:
        return False
    salt, expected_digest = stored_hash.split("$", 1)
    candidate = hash_password(password, salt=salt)
    return hmac.compare_digest(candidate, f"{salt}${expected_digest}")


def sanitize_account(account: Dict[str, Any]) -> Dict[str, Any]:
    """Loại bỏ passwordHash trước khi trả thông tin tài khoản về client."""
    return {
        "id": account.get("id"),
        "username": account.get("username"),
        "role": account.get("role", "student"),
        "displayName": account.get("displayName", ""),
        "studentId": account.get("studentId"),
        "isActive": account.get("isActive", True),
        "mustChangePassword": bool(account.get("mustChangePassword", False)),
        "createdAt": account.get("createdAt"),
        "updatedAt": account.get("updatedAt"),
    }


def ensure_default_accounts(state: Dict[str, Any]) -> Dict[str, Any]:
    """Đảm bảo state luôn có danh sách accounts hợp lệ cho Admin và Học sinh."""
    if not isinstance(state, dict):
        return state

    accounts: List[Dict[str, Any]] = state.setdefault("accounts", [])
    now_ms = int(time.time() * 1000)

    has_admin = any(acc.get("role") == "admin" for acc in accounts)
    if not has_admin:
        initial_pin = str(state.get("teacherPin") or "1234").strip()
        accounts.insert(0, {
            "id": "acc_admin_01",
            "username": "admin",
            "passwordHash": hash_password(initial_pin),
            "role": "admin",
            "displayName": "Quản trị viên",
            "studentId": None,
            "isActive": True,
            "mustChangePassword": initial_pin == "1234",
            "createdAt": now_ms,
            "updatedAt": now_ms,
        })

    existing_student_ids = {acc.get("studentId") for acc in accounts if acc.get("studentId")}
    existing_usernames = {str(acc.get("username", "")).lower() for acc in accounts}

    for stu in state.get("students", []):
        stu_id = stu.get("id")
        if not stu_id or stu_id in existing_student_ids:
            continue
        base_user = str(stu.get("code") or stu_id).strip().lower()
        base_user = "".join(ch for ch in base_user if ch.isalnum() or ch in ("_", "-")) or "student"
        username = base_user
        suffix = 1
        while username in existing_usernames:
            username = f"{base_user}{suffix}"
            suffix += 1
        existing_usernames.add(username)
        accounts.append({
            "id": f"acc_{stu_id}",
            "username": username,
            "passwordHash": hash_password("123456"),
            "role": "student",
            "displayName": stu.get("name") or username,
            "studentId": stu_id,
            "isActive": True,
            "mustChangePassword": False,
            "createdAt": now_ms,
            "updatedAt": now_ms,
        })

    return state


def authenticate(state: Dict[str, Any], username: str, password: str) -> Tuple[int, Dict[str, Any]]:
    """Xác thực đăng nhập bằng tên đăng nhập và mật khẩu."""
    ensure_default_accounts(state)
    uname = str(username or "").strip().lower()
    pwd = str(password or "")

    if not uname or not pwd:
        return 400, {"ok": False, "error": "Vui lòng nhập đầy đủ tên đăng nhập và mật khẩu."}

    account = next(
        (acc for acc in state.get("accounts", []) if str(acc.get("username", "")).lower() == uname),
        None,
    )
    if not account or not verify_password(pwd, account.get("passwordHash", "")):
        return 401, {"ok": False, "error": "Tên đăng nhập hoặc mật khẩu không chính xác."}

    if not account.get("isActive", True):
        return 403, {"ok": False, "error": "Tài khoản này đã bị khóa. Vui lòng liên hệ Quản trị viên."}

    return 200, {"ok": True, "account": sanitize_account(account)}


def list_accounts(state: Dict[str, Any]) -> List[Dict[str, Any]]:
    """Trả về danh sách tài khoản đã loại bỏ passwordHash."""
    ensure_default_accounts(state)
    return [sanitize_account(acc) for acc in state.get("accounts", [])]


def create_account(state: Dict[str, Any], payload: Dict[str, Any]) -> Tuple[int, Dict[str, Any]]:
    """Tạo tài khoản mới (admin hoặc student) từ khu vực quản trị."""
    ensure_default_accounts(state)
    username = str(payload.get("username") or "").strip().lower()
    password = str(payload.get("password") or "").strip()
    display_name = str(payload.get("displayName") or "").strip()
    role = str(payload.get("role") or "student").strip().lower()

    if role not in ("admin", "student"):
        return 400, {"ok": False, "error": "Vai trò không hợp lệ (chỉ nhận admin hoặc student)."}
    if len(username) < 3:
        return 400, {"ok": False, "error": "Tên đăng nhập phải có ít nhất 3 ký tự."}
    if len(password) < 4:
        return 400, {"ok": False, "error": "Mật khẩu phải có ít nhất 4 ký tự."}

    accounts = state.setdefault("accounts", [])
    if any(str(acc.get("username", "")).lower() == username for acc in accounts):
        return 409, {"ok": False, "error": f"Tên đăng nhập '{username}' đã tồn tại."}

    now_ms = int(time.time() * 1000)
    student_id = None

    if role == "student":
        students = state.setdefault("students", [])
        student_id = f"stu_{now_ms}"
        colors = ["indigo", "rose", "emerald", "amber", "purple", "sky", "teal"]
        students.append({
            "id": student_id,
            "name": display_name or username,
            "code": username.upper(),
            "avatarColor": colors[len(students) % len(colors)],
            "createdAt": now_ms,
            "wordStats": {},
            "studyHistory": [],
        })

    new_acc = {
        "id": f"acc_{now_ms}_{secrets.token_hex(2)}",
        "username": username,
        "passwordHash": hash_password(password),
        "role": role,
        "displayName": display_name or username,
        "studentId": student_id,
        "isActive": True,
        "mustChangePassword": False,
        "createdAt": now_ms,
        "updatedAt": now_ms,
    }
    accounts.append(new_acc)
    return 200, {"ok": True, "account": sanitize_account(new_acc), "state": state}


def reset_account_password(state: Dict[str, Any], account_id: str, new_password: str) -> Tuple[int, Dict[str, Any]]:
    """Admin đặt lại mật khẩu cho một tài khoản bất kỳ."""
    ensure_default_accounts(state)
    pwd = str(new_password or "").strip()
    if len(pwd) < 4:
        return 400, {"ok": False, "error": "Mật khẩu mới phải có tối thiểu 4 ký tự."}

    account = next((a for a in state.get("accounts", []) if a.get("id") == account_id), None)
    if not account:
        return 404, {"ok": False, "error": "Không tìm thấy tài khoản cần đặt lại mật khẩu."}

    account["passwordHash"] = hash_password(pwd)
    account["mustChangePassword"] = False
    account["updatedAt"] = int(time.time() * 1000)
    if account.get("id") == "acc_admin_01":
        state["teacherPin"] = pwd

    return 200, {"ok": True, "account": sanitize_account(account), "state": state}


def toggle_account_active(state: Dict[str, Any], account_id: str, is_active: bool) -> Tuple[int, Dict[str, Any]]:
    """Khóa hoặc mở khóa tài khoản (chặn khóa tài khoản admin cuối cùng)."""
    ensure_default_accounts(state)
    accounts = state.get("accounts", [])
    account = next((a for a in accounts if a.get("id") == account_id), None)
    if not account:
        return 404, {"ok": False, "error": "Không tìm thấy tài khoản."}

    if not is_active and account.get("role") == "admin":
        active_admins = [a for a in accounts if a.get("role") == "admin" and a.get("isActive", True)]
        if len(active_admins) <= 1 and account.get("isActive", True):
            return 400, {"ok": False, "error": "Không thể khóa tài khoản Quản trị viên hoạt động cuối cùng."}

    account["isActive"] = bool(is_active)
    account["updatedAt"] = int(time.time() * 1000)
    return 200, {"ok": True, "account": sanitize_account(account), "state": state}


def update_admin_profile(state: Dict[str, Any], payload: Dict[str, Any]) -> Tuple[int, Dict[str, Any]]:
    """Cập nhật tên đăng nhập, tên hiển thị và mật khẩu cho tài khoản Admin hiện tại."""
    ensure_default_accounts(state)
    account_id = str(payload.get("accountId") or "acc_admin_01")
    accounts = state.get("accounts", [])
    account = next((a for a in accounts if a.get("id") == account_id and a.get("role") == "admin"), None)
    if not account:
        return 404, {"ok": False, "error": "Không tìm thấy tài khoản Quản trị viên."}

    new_username = str(payload.get("username") or account.get("username")).strip().lower()
    new_display = str(payload.get("displayName") or account.get("displayName")).strip()
    current_pwd = str(payload.get("currentPassword") or "")
    new_pwd = str(payload.get("newPassword") or "").strip()

    if len(new_username) < 3:
        return 400, {"ok": False, "error": "Tên đăng nhập phải có ít nhất 3 ký tự."}

    duplicate = any(
        a.get("id") != account_id and str(a.get("username", "")).lower() == new_username
        for a in accounts
    )
    if duplicate:
        return 409, {"ok": False, "error": f"Tên đăng nhập '{new_username}' đã được sử dụng."}

    if new_pwd:
        if not verify_password(current_pwd, account.get("passwordHash", "")):
            return 401, {"ok": False, "error": "Mật khẩu hiện tại không chính xác."}
        if len(new_pwd) < 4:
            return 400, {"ok": False, "error": "Mật khẩu mới phải có tối thiểu 4 ký tự."}
        account["passwordHash"] = hash_password(new_pwd)
        account["mustChangePassword"] = False
        if account.get("id") == "acc_admin_01":
            state["teacherPin"] = new_pwd

    account["username"] = new_username
    account["displayName"] = new_display or new_username
    account["updatedAt"] = int(time.time() * 1000)
    return 200, {"ok": True, "account": sanitize_account(account), "state": state}
