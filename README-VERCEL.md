# Panduan Hosting Online (Vercel + Neon Postgres) & Sinkronisasi APK / PWA

Aplikasi **Principia Physica** mendukung mode **Web Online**, **PWA Offline (iOS/Android/Desktop)**, dan **APK Android** yang semuanya terhubung ke database **Neon Postgres** di **Vercel**.

---

## 1. Menyiapkan Database Neon Postgres & Hosting di Vercel

1. **Upload / Push Proyek ke GitHub**:
   - Pastikan file baru ikut masuk ke repositori:
     - `vercel.json`
     - `requirements.txt`
     - `api/index.py`
     - `fisika/cloud.py`
     - `static/js/cloud-config.js`, `static/js/auth.js`, `static/js/guru.js`, dll.
2. **Import Proyek di Vercel**:
   - Buka https://vercel.com/new → pilih repositori GitHub Anda.
   - Vercel otomatis membaca `vercel.json` (`outputDirectory: "static"`, API Python di `api/index.py`, serta Cron harian `/api/cron/retention`).
3. **Tambahkan Database Neon Postgres**:
   - Di Dashboard proyek Vercel Anda, buka tab **Storage** (atau **Marketplace**) → pilih **Neon (Serverless Postgres)** → hubungkan ke proyek.
   - Vercel otomatis menyuntikkan Environment Variable **`DATABASE_URL`** / **`POSTGRES_URL`** (gunakan *pooled connection string* bila mengisi manual).
4. **Atur Environment Variables di Vercel (`Settings → Environment Variables`)**:
   - `GURU_ACCESS_CODE`: Kode rahasia untuk pendaftaran Akun Guru (default bawaan: `PRINCIPIA-GURU-2026`).
   - `AUTH_SECRET`: String acak panjang minimal 32 karakter untuk menandatangani token login.
   - `CRON_SECRET` *(opsional)*: Token pengaman untuk endpoint Vercel Cron (`/api/cron/retention`).
5. **Redeploy**:
   - Setelah Environment Variables & Neon terhubung, klik **Deployments → Redeploy**. Tabel (`users`, `student_progress`, `quiz_sessions`, `app_meta`) akan dibuat otomatis saat request pertama masuk.

---

## 2. Menghubungkan APK Android ke Server Vercel

Secara default, Web & PWA di domain Vercel langsung memakai origin yang sama (`https://domain-anda.vercel.app`).  
Untuk **APK Android** agar juga terhubung ke database online yang sama:
- **Cara Praktis (tanpa rebuild APK)**: Di dalam aplikasi APK, ketuk tombol akun (`Masuk / Daftar`) → buka **"Pengaturan Server Online Vercel (Opsional untuk APK)"** → masukkan URL Vercel Anda (misal `https://principia-physica.vercel.app`) → klik **Simpan**.
- **Cara Permanen (sebelum build APK)**: Isi URL Vercel Anda di `static/js/cloud-config.js`:
  ```js
  window.PRINCIPIA_CLOUD_URL = "https://principia-physica.vercel.app";
  ```
  Lalu jalankan `python android/salin_kode.py` sebelum menjalankan GitHub Actions / Gradle build APK. Jika sedang tidak ada internet, APK otomatis menyimpan latihan di perangkat dan menyinkronkannya kembali saat online.

---

## 3. Aturan Kenaikan Kelas & Retensi Alumni (6 Bulan)

- Siswa mendaftar dengan identitas lengkap dan memilih **Kelas 10, 11, atau 12**.
- Setiap pergantian tahun ajaran (bulan Juli) atau lewat tombol guru (**Tandai Lulus** / **Cek Kenaikan & Retensi 6 Bln** di Panel Guru), kelas siswa naik otomatis (`10 → 11 → 12 → Lulus`).
- Untuk siswa berstatus **Lulus**, Vercel Cron harian (`/api/cron/retention`, jam `02:00 UTC`) memeriksa apakah terdapat aktivitas dalam **6 bulan terakhir (`183 hari`)**:
  - **Ada aktivitas dalam 6 bulan**: Seluruh data akun **tetap dipertahankan**.
  - **Tidak aktif > 6 bulan setelah lulus**: Seluruh data akun (`users`, `student_progress`, `quiz_sessions`) **dihapus otomatis**.
