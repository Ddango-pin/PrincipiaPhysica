"""Principia Physica Desktop — aplikasi dengan jendela sendiri (bukan browser).

Mesin tampilan (Qt WebEngine) ikut terbungkus di dalam aplikasi, jadi komputer
penerima TIDAK perlu memasang apa pun (tanpa Edge, .NET, maupun Python).

Kode lama (server.py, fisika/, static/) TIDAK diubah.
Jalankan langsung : py launcher.py   (setelah: py -m pip install PySide6)
Jadikan aplikasi  : jalankan build.bat
"""
import ctypes
import os
import socket
import sys
import threading
from functools import partial
from http.server import ThreadingHTTPServer
from pathlib import Path

# Folder sumber: saat dibungkus PyInstaller, file berada di sys._MEIPASS
BASE = Path(getattr(sys, "_MEIPASS", Path(__file__).resolve().parent))
sys.path.insert(0, str(BASE))

# Pastikan Windows menemukan DLL Qt6 / PySide6 / shiboken6 di dalam bundle PyInstaller
if sys.platform == "win32":
    dll_dirs = [BASE, BASE / "PySide6", BASE / "shiboken6"]
    for d in dll_dirs:
        if d.is_dir():
            if hasattr(os, "add_dll_directory"):
                try:
                    os.add_dll_directory(str(d))
                except OSError:
                    pass
            os.environ["PATH"] = str(d) + os.pathsep + os.environ.get("PATH", "")

from PySide6.QtCore import Qt, QUrl  # noqa: E402
from PySide6.QtGui import QDesktopServices, QIcon  # noqa: E402
from PySide6.QtWebEngineCore import QWebEnginePage, QWebEngineProfile  # noqa: E402
from PySide6.QtWebEngineWidgets import QWebEngineView  # noqa: E402
from PySide6.QtWidgets import QApplication, QMainWindow, QMessageBox  # noqa: E402

import server as srv  # noqa: E402
from fisika import latihan  # noqa: E402

NAMA_APP = "Principia Physica"
PORT_PENJAGA = 47631          # mencegah aplikasi dibuka dua kali bersamaan


def folder_data() -> Path:
    """Lokasi data pengguna yang selalu bisa ditulis (Windows: %APPDATA%\\PrincipiaPhysica)."""
    dasar = os.environ.get("APPDATA") or str(Path.home() / ".local" / "share")
    p = Path(dasar) / "PrincipiaPhysica"
    p.mkdir(parents=True, exist_ok=True)
    return p


def port_bebas() -> int:
    with socket.socket() as s:
        s.bind(("127.0.0.1", 0))
        return s.getsockname()[1]


class Halaman(QWebEnginePage):
    """Tautan ke situs luar dibuka di browser; halaman aplikasi tetap di jendela ini."""

    def acceptNavigationRequest(self, url, tipe, utama):
        if url.scheme() in ("http", "https") and url.host() not in ("127.0.0.1", "localhost"):
            QDesktopServices.openUrl(url)
            return False
        return super().acceptNavigationRequest(url, tipe, utama)


def main():
    if os.name == "nt":   # ikon taskbar memakai identitas aplikasi sendiri
        try:
            ctypes.windll.shell32.SetCurrentProcessExplicitAppUserModelID("PrincipiaPhysica.Desktop")
        except Exception:
            pass

    app = QApplication(sys.argv)
    app.setApplicationName(NAMA_APP)

    # Penjaga: hanya satu jendela Principia Physica pada satu waktu
    penjaga = socket.socket()
    try:
        penjaga.bind(("127.0.0.1", PORT_PENJAGA))
    except OSError:
        QMessageBox.information(None, NAMA_APP, "Principia Physica sudah terbuka.")
        return

    # Database riwayat latihan disimpan di folder pengguna, bukan di dalam aplikasi
    latihan.DB_PATH = folder_data() / "fisika.db"
    latihan.init_db()

    port = port_bebas()
    httpd = ThreadingHTTPServer(
        ("127.0.0.1", port),
        partial(srv.Penangan, directory=str(BASE / "static")),
    )
    threading.Thread(target=httpd.serve_forever, daemon=True).start()

    # Profil sendiri agar pengaturan (mis. tema) tersimpan permanen
    profil = QWebEngineProfile(NAMA_APP)
    profil.setPersistentStoragePath(str(folder_data() / "webview"))
    profil.setCachePath(str(folder_data() / "cache"))

    tampilan = QWebEngineView()
    tampilan.setPage(Halaman(profil, tampilan))
    tampilan.setContextMenuPolicy(Qt.ContextMenuPolicy.NoContextMenu)   # tanpa menu klik-kanan browser
    tampilan.load(QUrl(f"http://127.0.0.1:{port}/"))

    jendela = QMainWindow()
    jendela.setWindowTitle("Principia Physica — Laboratorium Fisika Interaktif")
    ikon = BASE / "ikon.ico"
    if ikon.exists():
        jendela.setWindowIcon(QIcon(str(ikon)))
    jendela.setCentralWidget(tampilan)
    jendela.resize(1280, 800)
    jendela.setMinimumSize(960, 640)
    jendela.show()

    kode = app.exec()
    httpd.shutdown()
    penjaga.close()
    sys.exit(kode)


if __name__ == "__main__":
    main()
