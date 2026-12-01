"""Punto de entrada de PhotoBridge."""

from __future__ import annotations

import argparse
import sys

from .config import Config, config_dir, phone_links
from .i18n import tr
from .network import get_lan_ip
from .server import PhotoBridgeServer
from .storage import Storage


def run_console(config: Config, server: PhotoBridgeServer, storage: Storage) -> None:
    from .qr import print_qr

    if hasattr(sys.stdout, "reconfigure"):
        sys.stdout.reconfigure(encoding="utf-8", errors="replace")

    def on_event(kind: str, data: dict) -> None:
        if kind == "received":
            print(f"  ✔ {data['path'].name} ({data['size']} bytes)", flush=True)
        elif kind == "skipped":
            print(f"  = {data['path'].name} ({tr('ya estaba, no se duplica', 'already there, not duplicated')})", flush=True)
        elif kind == "error":
            print(f"  ✖ {data['message']}", flush=True)

    server.on_event = on_event
    ip = get_lan_ip() or "127.0.0.1"
    url, direct = phone_links(ip, server.port, config.token, config.qr_via_web)
    print(tr("PhotoBridge escuchando en la red local", "PhotoBridge listening on the local network"))
    print(f"  {tr('Abre en el móvil:', 'Open on your phone:'):<20} {url}")
    if url != direct:
        print(f"  {tr('Enlace directo:', 'Direct link:'):<20} {direct}")
    print(f"  {tr('Carpeta destino:', 'Save folder:'):<20} {storage.dest_dir}\n")
    print_qr(url)
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        pass
    finally:
        server.server_close()


def main(argv: list[str] | None = None) -> None:
    parser = argparse.ArgumentParser(
        prog="photobridge",
        description=tr("Recibe fotos del móvil por la wifi de casa.", "Receive photos from your phone over your home Wi-Fi."),
    )
    parser.add_argument("--no-gui", action="store_true", help=tr("modo consola, sin ventana", "console mode, no window"))
    parser.add_argument("--port", type=int, help=tr("puerto a usar (por defecto 8765)", "port to use (default 8765)"))
    parser.add_argument("--dest", help=tr("carpeta donde guardar las fotos", "folder to save the photos in"))
    parser.add_argument(
        "--classic", action="store_true", help=tr("usar la ventana clásica (sin Edge)", "use the classic window (no Edge)")
    )
    args = parser.parse_args(argv)

    config = Config.load()
    if args.port:
        config.port = args.port
    if args.dest:
        config.dest_dir = args.dest

    storage = Storage(config.dest_dir, index_path=config_dir() / "sent.json")
    server = PhotoBridgeServer(config.port, config.token, storage)

    if args.no_gui:
        run_console(config, server, storage)
        return

    from .desktop_ui import run_desktop
    from .gui import run_gui

    server.start_in_background()
    if args.classic or not run_desktop(config, server, storage):
        run_gui(config, server, storage, start_server=False)
