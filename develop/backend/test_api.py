"""Kiểm thử HTTP Server & REST API của Python Backend."""

import json
import tempfile
import threading
import unittest
import urllib.error
import urllib.request
from pathlib import Path

from backend.storage import JsonDatabase
from backend.server import bind_server_with_fallback, create_server, is_vocab_server_running


class TestBackendApi(unittest.TestCase):
    @classmethod
    def setUpClass(cls) -> None:
        cls.tmp_dir = tempfile.TemporaryDirectory()
        cls.db = JsonDatabase(db_path=Path(cls.tmp_dir.name) / "api_db.json")
        cls.server = create_server(port=0, db=cls.db)
        cls.port = cls.server.server_address[1]
        cls.thread = threading.Thread(target=cls.server.serve_forever, daemon=True)
        cls.thread.start()

    @classmethod
    def tearDownClass(cls) -> None:
        cls.server.shutdown()
        cls.server.server_close()
        cls.tmp_dir.cleanup()

    def _get(self, path: str):
        with urllib.request.urlopen(f"http://127.0.0.1:{self.port}{path}") as resp:
            return resp.status, resp.headers.get("Content-Type", ""), resp.read()

    def _post_json(self, path: str, payload: dict):
        data = json.dumps(payload).encode("utf-8")
        req = urllib.request.Request(
            f"http://127.0.0.1:{self.port}{path}",
            data=data,
            headers={"Content-Type": "application/json"},
            method="POST",
        )
        with urllib.request.urlopen(req) as resp:
            return resp.status, json.loads(resp.read().decode("utf-8"))

    def test_health_and_frontend_serving(self) -> None:
        status, ctype, body = self._get("/api/health")
        self.assertEqual(status, 200)
        self.assertIn("application/json", ctype)
        self.assertEqual(json.loads(body.decode("utf-8"))["backend"], "python")

        html_status, html_ctype, html_body = self._get("/")
        self.assertEqual(html_status, 200)
        self.assertIn("text/html", html_ctype)
        self.assertIn("Chinese Vocabulary Master", html_body.decode("utf-8"))

    def test_state_sync_and_pin_verify(self) -> None:
        sample_state = {
            "vocabularySets": [{"id": "set_test", "title": "Test", "words": []}],
            "teacherPin": "9999",
        }
        status, res = self._post_json("/api/state", {"state": sample_state})
        self.assertEqual(status, 200)
        self.assertTrue(res["ok"])

        _, _, raw_get = self._get("/api/state")
        loaded = json.loads(raw_get.decode("utf-8"))
        self.assertEqual(loaded["state"]["teacherPin"], "9999")

        _, pin_ok = self._post_json("/api/auth/verify-pin", {"pin": "9999"})
        self.assertTrue(pin_ok["valid"])

        _, pin_bad = self._post_json("/api/auth/verify-pin", {"pin": "1234"})
        self.assertFalse(pin_bad["valid"])

        _, reset_res = self._post_json("/api/state/reset", {})
        self.assertTrue(reset_res["ok"])

    def test_path_traversal_blocked(self) -> None:
        with self.assertRaises(urllib.error.HTTPError) as ctx:
            self._get("/../../Windows/System32/drivers/etc/hosts")
        self.assertEqual(ctx.exception.code, 404)

    def test_static_cache_control_and_server_resilience(self) -> None:
        with urllib.request.urlopen(f"http://127.0.0.1:{self.port}/") as resp:
            self.assertEqual(resp.headers.get("Cache-Control"), "no-cache")

        self.assertTrue(is_vocab_server_running(self.port))
        fallback_srv, fallback_port = bind_server_with_fallback(
            preferred_port=self.port, db=self.db, max_tries=5
        )
        try:
            self.assertGreater(fallback_port, self.port)
        finally:
            fallback_srv.server_close()

    def test_student_learned_log_persistence(self) -> None:
        state_with_learned = {
            "vocabularySets": [{"id": "set_hsk4", "title": "HSK 4", "words": []}],
            "students": [
                {
                    "id": "stu_01",
                    "name": "An",
                    "learnedLog": [
                        {
                            "id": "learn_1",
                            "mode": "flashcard",
                            "setId": "set_hsk4",
                            "accuracy": 100,
                            "items": [{"hanzi": "安排", "pinyin": "ānpái", "meaning": "Sắp xếp", "correct": True}],
                        }
                    ],
                    "checkpoints": {"flashcard_set_hsk4": {"index": 10, "total": 240}},
                }
            ],
        }
        status, res = self._post_json("/api/state", {"state": state_with_learned})
        self.assertEqual(status, 200)
        self.assertTrue(res["ok"])

        _, _, raw = self._get("/api/state")
        loaded = json.loads(raw.decode("utf-8"))
        stu = loaded["state"]["students"][0]
        self.assertEqual(stu["learnedLog"][0]["items"][0]["hanzi"], "安排")
        self.assertEqual(stu["checkpoints"]["flashcard_set_hsk4"]["index"], 10)
        self._post_json("/api/state/reset", {})

    def test_version_manifest_and_auto_updater_served(self) -> None:
        v_status, v_ctype, v_body = self._get("/version.json")
        self.assertEqual(v_status, 200)
        self.assertIn("application/json", v_ctype)
        v_data = json.loads(v_body.decode("utf-8"))
        self.assertTrue(bool(v_data.get("version")))

        js_status, js_ctype, js_body = self._get("/js/core/auto-updater.js")
        self.assertEqual(js_status, 200)
        self.assertIn("javascript", js_ctype)
        self.assertIn("AutoUpdater", js_body.decode("utf-8"))

    def test_ai_chat_modules_served(self) -> None:
        for asset in ("/js/core/ai-chat-engine.js", "/js/templates/ai-chat-view.js", "/js/features/ai-chat.js"):
            status, ctype, _ = self._get(asset)
            self.assertEqual(status, 200)
            self.assertIn("javascript", ctype)

    def test_grammar_modules_served(self) -> None:
        for asset in (
            "/js/templates/grammar-view.js",
            "/js/features/grammar.js",
            "/js/data/grammar_hsk1_2.js",
            "/js/data/grammar_hsk3_4.js",
            "/js/data/grammar_hsk5_6.js",
        ):
            status, ctype, _ = self._get(asset)
            self.assertEqual(status, 200)
            self.assertIn("javascript", ctype)

    def test_exam_modules_and_submit_api(self) -> None:
        for asset in (
            "/js/core/exam-generator.js",
            "/js/store/exam-store.js",
            "/js/templates/exam-view.js",
            "/js/templates/teacher-exam-view.js",
            "/js/features/exam-runner.js",
            "/js/features/teacher-exam.js",
        ):
            status, ctype, _ = self._get(asset)
            self.assertEqual(status, 200)
            self.assertIn("javascript", ctype)

        status, res = self._post_json(
            "/api/exams/submit",
            {
                "submission": {
                    "id": "sub_test_1",
                    "examId": "EX123",
                    "examTitle": "Đề mẫu",
                    "studentId": "stu_1",
                    "studentName": "An",
                    "score10": 8.5,
                    "score100": 85,
                    "correctCount": 17,
                    "totalCount": 20,
                    "durationSec": 120,
                }
            },
        )
        self.assertEqual(status, 200)
        self.assertTrue(res["ok"])
        self.assertEqual(res["submission"]["examId"], "EX123")
        self._post_json("/api/state/reset", {})


if __name__ == "__main__":
    unittest.main()
