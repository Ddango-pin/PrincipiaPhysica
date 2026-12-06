# Principia Physica versi Desktop

Aplikasi dengan jendela sendiri (judul, ikon, dan tombol taskbar sendiri), tanpa browser.
Mesin tampilan (Qt WebEngine) sudah ikut terbungkus, jadi komputer penerima tidak perlu memasang apa pun.

## Membuat aplikasi (di komputer Anda, Windows)
1. Pasang Python 3.12 dari python.org (centang "Add python.exe to PATH").
2. File `ikon.ico` sudah tersedia di folder utama sebagai ikon aplikasi.
3. Klik dua kali **build.bat** (butuh internet; unduhan PySide6 cukup besar).
4. Hasil di folder `dist`:
   - `PrincipiaPhysica\PrincipiaPhysica.exe`  → aplikasi (jangan dipisah dari foldernya)
   - `PrincipiaPhysica.zip`            → seluruh folder dalam bentuk zip, untuk dikirim

## Mengirim ke orang lain
Kirim **PrincipiaPhysica.zip**. Penerima mengekstrak penuh lalu membuka `PrincipiaPhysica.exe`.
Syarat: Windows 10/11 64-bit.

## Catatan
- Ukuran paket sekitar 150–300 MB karena mesin tampilan ikut dibungkus.
- Jika kode diubah, jalankan build.bat lagi lalu kirim ulang.
- Riwayat latihan disimpan di `%APPDATA%\PrincipiaPhysica` di tiap komputer (mulai kosong).
- SmartScreen/antivirus bisa memperingatkan karena belum ditandatangani:
  "More info" → "Run anyway".
