# Principia Physica versi Android (APK)

Aplikasi mobile mandiri berbasis Android (APK) yang membungkus seluruh server simulasi, mesin fisika, latihan soal, dan aset web secara offline. Penerima cukup memasang file APK tanpa perlu koneksi internet maupun dependensi tambahan.

---

## Opsi 1: Membangun APK Secara Otomatis lewat GitHub (Gratis, Tanpa Android Studio)

1. Buat repository baru di [github.com](https://github.com) (pilih **Public** jika ingin tautan unduhan bisa diakses siapa saja).
2. Unggah seluruh isi folder proyek ini ke repository Anda. Pastikan folder `.github` ikut terunggah (berisi `.github/workflows/build-apk.yml`).
3. Buka tab **Actions** di repository Anda > klik **Build APK Principia Physica** > klik tombol **Run workflow**.
4. Proses build memakan waktu sekitar 5–10 menit.
5. Setelah selesai, file APK siap diunduh di dua lokasi:
   - **Releases** (pada sidebar kanan halaman repository): File `PrincipiaPhysica.apk` siap dibagikan langsung.
   - Halaman eksekusi run Actions: bagian **Artifacts** (`PrincipiaPhysica-APK.zip`).

---

## Opsi 2: Membuka & Membangun lewat Android Studio (Lokal di Komputer)

### Prasyarat:
- [Android Studio](https://developer.android.com/studio) (versi Ladybug / Iguana / Koala atau lebih baru).
- JDK 17 (biasanya sudah termasuk bawaan di dalam Android Studio).
- Python 3.12 / 3.13 di komputer Anda.

### Langkah-langkah:
1. Jalankan sinkronisasi kode proyek utama ke folder Android:
   ```bash
   python android/salin_kode.py
   ```
2. Buka **Android Studio** > pilih **Open** > arahkan ke folder:
   `.../Aplikasi Fisika/android`
3. Tunggu Android Studio menyelesaikan sinkronisasi Gradle (Gradle Sync).
4. Untuk menguji di emulator atau HP:
   - Hubungkan HP Android lewat kabel USB (aktifkan USB Debugging) atau gunakan Emulator.
   - Klik tombol hijau **Run 'app'** (`Shift + F10`).
5. Untuk membuat file APK rilis mandiri:
   - Di Android Studio, pilih menu **Build** > **Build Bundle(s) / APK(s)** > **Build APK(s)**.
   - File APK akan dihasilkan di:
     `android/app/build/outputs/apk/release/app-release.apk`

---

## Memasang di HP Pengguna

1. Kirim file `PrincipiaPhysica.apk` (melalui WhatsApp, Google Drive, Bluetooth, atau unduh langsung dari link Releases).
2. Di HP pengguna, buka file `.apk` tersebut. Jika muncul peringatan keamanan, izinkan *"Pasang aplikasi dari sumber tidak dikenal / Install unknown apps"*.
3. Selesai! Aplikasi akan terpasang dengan ikon resmi lambang emas Principia Physica di menu HP.
4. Database latihan soal dan preferensi tersimpan aman dan terisolasi di memori HP masing-masing.

---

## Catatan Teknis
* **Spesifikasi HP**: Android 7.0+ (API level 24 ke atas), arsitektur 64-bit (`arm64-v8a` atau `x86_64`).
* **Keystore**: Menggunakan file sertifikat tanda tangan digital tetap (`android/app/principia.keystore`) sehingga pembaruan APK selanjutnya dapat langsung di-install menimpa versi sebelumnya tanpa kehilangan data/progres latihan pengguna.
