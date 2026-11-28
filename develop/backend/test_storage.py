"""Kiểm thử module lưu trữ JSON phía Python Backend."""

import tempfile
import unittest
from pathlib import Path

from backend.storage import JsonDatabase


class TestJsonDatabase(unittest.TestCase):
    def setUp(self) -> None:
        self.tmp_dir = tempfile.TemporaryDirectory()
        self.db_path = Path(self.tmp_dir.name) / "db.json"
        self.db = JsonDatabase(db_path=self.db_path)

    def tearDown(self) -> None:
        self.tmp_dir.cleanup()

    def test_initial_empty_state(self) -> None:
        self.assertFalse(self.db.has_state())
        self.assertIsNone(self.db.get_state())
        self.assertTrue(self.db.verify_pin("1234"))

    def test_save_reload_and_reset(self) -> None:
        sample = {
            "vocabularySets": [{"id": "s1", "title": "HSK 1", "words": []}],
            "teacherPin": "5678",
        }
        self.db.set_state(sample)
        self.assertTrue(self.db.has_state())
        self.assertTrue(self.db_path.exists())

        reloaded = JsonDatabase(db_path=self.db_path)
        self.assertEqual(reloaded.get_state()["teacherPin"], "5678")
        self.assertTrue(reloaded.verify_pin("5678"))
        self.assertFalse(reloaded.verify_pin("1234"))

        reloaded.reset_state()
        self.assertFalse(reloaded.has_state())
        self.assertFalse(self.db_path.exists())


if __name__ == "__main__":
    unittest.main()
