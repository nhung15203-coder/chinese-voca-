"""Kiểm thử hệ thống Đăng nhập thống nhất, Quản lý tài khoản & Reset mật khẩu."""

import json
import tempfile
import threading
import unittest
import urllib.error
import urllib.request
from pathlib import Path

from backend.storage import JsonDatabase
from backend.server import create_server


class TestAuthAndAccountsApi(unittest.TestCase):
    @classmethod
    def setUpClass(cls) -> None:
        cls.tmp_dir = tempfile.TemporaryDirectory()
        cls.db = JsonDatabase(db_path=Path(cls.tmp_dir.name) / "auth_db.json")
        cls.db.set_state({
            "vocabularySets": [{"id": "s1", "title": "HSK 1", "words": []}],
            "students": [
                {"id": "stu_01", "name": "Nguyễn Văn An", "code": "HS01", "wordStats": {}, "studyHistory": []}
            ],
            "teacherPin": "1234",
        })
        cls.server = create_server(port=0, db=cls.db)
        cls.port = cls.server.server_address[1]
        cls.thread = threading.Thread(target=cls.server.serve_forever, daemon=True)
        cls.thread.start()

    @classmethod
    def tearDownClass(cls) -> None:
        cls.server.shutdown()
        cls.server.server_close()
        cls.tmp_dir.cleanup()

    def _req(self, path: str, method: str = "GET", payload: dict = None):
        data = json.dumps(payload).encode("utf-8") if payload is not None else None
        headers = {"Content-Type": "application/json"} if payload is not None else {}
        req = urllib.request.Request(
            f"http://127.0.0.1:{self.port}{path}",
            data=data,
            headers=headers,
            method=method,
        )
        try:
            with urllib.request.urlopen(req) as resp:
                return resp.status, json.loads(resp.read().decode("utf-8"))
        except urllib.error.HTTPError as err:
            return err.code, json.loads(err.read().decode("utf-8"))

    def test_01_login_admin_and_student(self) -> None:
        status, res = self._req("/api/auth/login", "POST", {"username": "admin", "password": "1234"})
        self.assertEqual(status, 200)
        self.assertTrue(res["ok"])
        self.assertEqual(res["account"]["role"], "admin")
        self.assertNotIn("passwordHash", res["account"])

        stu_status, stu_res = self._req("/api/auth/login", "POST", {"username": "hs01", "password": "123456"})
        self.assertEqual(stu_status, 200)
        self.assertEqual(stu_res["account"]["role"], "student")
        self.assertEqual(stu_res["account"]["studentId"], "stu_01")

        bad_status, bad_res = self._req("/api/auth/login", "POST", {"username": "admin", "password": "wrong"})
        self.assertEqual(bad_status, 401)
        self.assertFalse(bad_res["ok"])

    def test_02_create_reset_and_toggle_account(self) -> None:
        status, created = self._req("/api/admin/accounts", "POST", {
            "username": "hs03",
            "password": "abc123",
            "displayName": "Lê Minh Hùng",
            "role": "student",
        })
        self.assertEqual(status, 200)
        acc_id = created["account"]["id"]
        self.assertEqual(created["account"]["role"], "student")

        # Reset password
        r_status, _ = self._req("/api/admin/accounts/reset-password", "POST", {
            "accountId": acc_id,
            "newPassword": "newpass99",
        })
        self.assertEqual(r_status, 200)

        login_ok, _ = self._req("/api/auth/login", "POST", {"username": "hs03", "password": "newpass99"})
        self.assertEqual(login_ok, 200)

        # Lock account & verify login rejected
        lock_status, _ = self._req("/api/admin/accounts/toggle", "POST", {
            "accountId": acc_id,
            "isActive": False,
        })
        self.assertEqual(lock_status, 200)

        locked_login, _ = self._req("/api/auth/login", "POST", {"username": "hs03", "password": "newpass99"})
        self.assertEqual(locked_login, 403)

    def test_03_admin_profile_update(self) -> None:
        status, res = self._req("/api/admin/profile", "POST", {
            "accountId": "acc_admin_01",
            "username": "teacher_master",
            "displayName": "Cô Nhung",
            "currentPassword": "1234",
            "newPassword": "admin2026",
        })
        self.assertEqual(status, 200)
        self.assertEqual(res["account"]["username"], "teacher_master")

        login_new, _ = self._req("/api/auth/login", "POST", {"username": "teacher_master", "password": "admin2026"})
        self.assertEqual(login_new, 200)


if __name__ == "__main__":
    unittest.main()
