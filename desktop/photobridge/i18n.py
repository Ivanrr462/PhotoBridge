"""Idioma de PhotoBridge: español si Windows está en español (o catalán, gallego, euskera), si no inglés.

Se puede forzar con la variable de entorno ``PHOTOBRIDGE_LANG=es`` o ``PHOTOBRIDGE_LANG=en``.
"""

from __future__ import annotations

import locale
import os
import sys

# Idiomas en los que se muestra la versión española (códigos de idioma principal de Windows y ISO)
_SPANISH_LANGIDS = {0x0A, 0x03, 0x56, 0x2D}  # español, catalán, gallego, euskera
_SPANISH_CODES = ("es", "ca", "gl", "eu")


def _windows_ui_lang() -> str | None:
    try:
        import ctypes

        langid = ctypes.windll.kernel32.GetUserDefaultUILanguage()
    except Exception:  # noqa: BLE001
        return None
    return "es" if (langid & 0x3FF) in _SPANISH_LANGIDS else "en"


def detect_lang() -> str:
    forced = os.environ.get("PHOTOBRIDGE_LANG", "").strip().lower()
    if forced in ("es", "en"):
        return forced
    if sys.platform == "win32":
        found = _windows_ui_lang()
        if found:
            return found
    code = ""
    for name in ("LC_ALL", "LC_MESSAGES", "LANG"):
        code = os.environ.get(name, "")
        if code:
            break
    if not code:
        try:
            code = locale.getlocale()[0] or ""
        except ValueError:
            code = ""
    return "es" if code.lower().startswith(_SPANISH_CODES) or code.lower().startswith("spanish") else "en"


LANG = detect_lang()


def tr(es: str, en: str) -> str:
    """Devuelve el texto en el idioma de la aplicación."""
    return en if LANG == "en" else es


def prefers_spanish(accept_language: str | None) -> bool:
    """Idioma de un navegador según su cabecera Accept-Language (el primero de la lista manda)."""
    first = (accept_language or "").split(",")[0].strip().lower()
    if not first:
        return LANG == "es"
    return first.startswith(_SPANISH_CODES)
