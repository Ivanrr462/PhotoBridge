import unittest
from unittest import mock

from photobridge import i18n
from photobridge.desktop_ui import device_label


class I18nTest(unittest.TestCase):
    def test_tr_follows_language(self):
        with mock.patch.object(i18n, "LANG", "es"):
            self.assertEqual(i18n.tr("Hola", "Hello"), "Hola")
        with mock.patch.object(i18n, "LANG", "en"):
            self.assertEqual(i18n.tr("Hola", "Hello"), "Hello")
            self.assertEqual(device_label(""), "Phone")

    def test_forced_language(self):
        with mock.patch.dict("os.environ", {"PHOTOBRIDGE_LANG": "en"}):
            self.assertEqual(i18n.detect_lang(), "en")
        with mock.patch.dict("os.environ", {"PHOTOBRIDGE_LANG": "es"}):
            self.assertEqual(i18n.detect_lang(), "es")

    def test_accept_language(self):
        self.assertTrue(i18n.prefers_spanish("es-ES,es;q=0.9,en;q=0.8"))
        self.assertTrue(i18n.prefers_spanish("ca-ES,ca;q=0.9"))
        self.assertFalse(i18n.prefers_spanish("en-US,en;q=0.9,es;q=0.8"))
        self.assertFalse(i18n.prefers_spanish("fr-FR"))
        with mock.patch.object(i18n, "LANG", "es"):
            self.assertTrue(i18n.prefers_spanish(None))
        with mock.patch.object(i18n, "LANG", "en"):
            self.assertFalse(i18n.prefers_spanish(""))


if __name__ == "__main__":
    unittest.main()
