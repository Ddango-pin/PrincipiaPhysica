# Principia Physica — Laboratorium Fisika Interaktif (Web)

Aplikasi edukasi fisika SMA berbasis web: teori + simulasi kanvas + grafik real-time + **Latihan Soal, Statistik, dan Streak harian**. UI berbahasa Indonesia, tema gelap/terang.

> **Untuk AI agent:** bagian 2–9 dirancang agar Anda tidak perlu membaca seluruh kode (`app.js` ±5.100 baris). Baca bagian ini, lalu `grep` fungsi/ID yang disebut, bukan membuka berkas utuh.

---

## 1. Menjalankan

```bash
python server.py                 # http://127.0.0.1:8000 (buka browser otomatis)
python server.py --port 9000
python server.py --tanpa-browser
```

- Hanya **pustaka standar Python** (diuji Python 3.12). Tanpa `pip`, tanpa build step, tanpa framework JS.
- Server: `ThreadingHTTPServer` + `SimpleHTTPRequestHandler` yang melayani `static/` dan API JSON.
- Satu-satunya dependensi eksternal saat runtime: Google Fonts (Inter) di `index.html`. Offline tetap jalan dengan font cadangan.
- Tidak ada test suite. Lihat bagian 9 untuk resep uji cepat.

## 2. Peta Berkas

| Berkas | Baris | Isi |
|---|---|---|
| `server.py` | 233 | Router HTTP (`Penangan.do_GET/do_POST`), `ambil_angka()` (clamp parameter), `main()` (argparse, `latihan.init_db()`) |
| `fisika/bab.py` | 905 | **Data statis**: `DAFTAR_BAB`, `SUB_BAB_*`, dan konfigurasi slider `PARAMETER_*` |
| `fisika/glbb.py`, `gjb.py`, `gva.py`, `parabola.py` | 46–85 | Rumus + `analogi_html()` Kinematika |
| `fisika/dinamika.py` | 315 | Rumus + `*_analogi_html()` 9 sub-bab Dinamika |
| `fisika/termodinamika.py` | 132 | Rumus + `*_analogi_html()` 5 sub-bab Termodinamika |
| `fisika/optik.py` | 170 | Rumus + `*_analogi_html()` 5 sub-bab Optik Geometri & Fisis |
| `fisika/listrik.py` | 180 | Rumus + `*_analogi_html()` 5 sub-bab Listrik Statis & Dinamis |
| `fisika/fluida.py` | 115 | Rumus + `*_analogi_html()` 5 sub-bab Mekanika Fluida |
| `fisika/tegar.py` | 135 | Rumus + `*_analogi_html()` 5 sub-bab Mekanika Benda Tegar |
| `fisika/gelombang.py` | 145 | Rumus + `*_analogi_html()` 5 sub-bab Gelombang & Bunyi |
| `fisika/soal.py` | 98 | Bank soal inti (10/bab) + penggabung + pengacak opsi |
| `fisika/soal_medium.py` | 131 | 20 soal tambahan/bab (`TAMBAHAN`) |
| `fisika/soal_baru_*.py` | ~70/file | Soal tambahan menengah-sulit (70–90 soal/bab, total 100 soal/bab) |
| `fisika/latihan.py` | 121 | SQLite, penilaian, streak, statistik |
| `static/index.html` | 543 | Semua halaman (satu SPA): beranda, 3 bab, latihan, statistik |
| `static/css/style.css` | 1903 | Seluruh gaya; blok paling bawah = gaya Latihan/Statistik |
| `static/js/app.js` | 5097 | Logika beranda, 3 bab, simulasi kanvas, tema, latar animasi |
| `static/js/mindmap.js` | 1350 | Peta konsep interaktif (kanvas) untuk 5 bab |
| `static/js/latihan.js` | 183 | Latihan Soal, Statistik, badge streak (mandiri) |
| `data/fisika.db` | — | SQLite, **dibuat otomatis** saat server start (tidak ikut repo) |

**Peta `app.js`** (nomor baris perkiraan; gunakan `grep -n "^function nama"` bila bergeser):

| Baris | Bagian |
|---|---|
| 5–170 | `SUB_BAB` kinematika (spek slider + HTML `materi`) |
| 172–247 | Beranda: `bangunBeranda`, carousel `aturCarousel/geserCarousel/bukaBab` |
| 250–314 | **`rute()`** routing hash |
| 315–1350 | Kinematika: `pilihSubBab`, slider, `updateAnalogi`, `gambarSimulasi*`/`gambarGrafik*` (GLBB, GJB, GVA, Parabola), `loopAnimasi` |
| 1352–3025 | Dinamika: `SUB_BAB_DINAMIKA`, `pilihSubBabDinamika`, `updateAnalogiDinamika`, 9 pasang `gambarSimulasi*/gambarGrafik*` |
| 3031–3058 | `inisialisasiTema()` |
| 3060–3620 | Animasi latar belakang per bab (`AnimasiLatarBab`, `perbaruiLatarBab`) |
| 3624–3657 | **`mulaiAplikasi()`** (titik masuk; fetch `/api/bab`, lalu `rute()`) |
| 3659–5097 | Termodinamika: `SUB_BAB_TERMODINAMIKA`, `pilihSubBabTermodinamika`, `gambarSimulasi*/gambarGrafik*` 5 sub-bab |

## 3. Bab & Sub-bab (ID resmi)

Bab di `DAFTAR_BAB` (`fisika/bab.py`). `siap=True` aktif untuk lima bab (`gerak`, `dinamika`, `termodinamika`, `optik`, `listrik`); bab `gelombang` telah dihapus, dan bab `modern` adalah placeholder "Segera hadir".

| Bab (`id`) | Hash | Sub-bab (`id`) |
|---|---|---|
| `gerak` Kinematika Gerak | `#gerak` | `glbb`, `gjb`, `gva`, `parabola` |
| `dinamika` Dinamika Gerak | `#dinamika` | `newton1`, `newton2`, `newton3`, `bidang_miring`, `tali`, `katrol`, `lenting_sempurna`, `lenting_sebagian`, `tidak_lenting` |
| `termodinamika` Termodinamika | `#termodinamika` | `suhu_kalor`, `hukum_termo`, `gas_ideal`, `mesin_carnot`, `penerapan_termo` |
| `fluida` Mekanika Fluida | `#fluida` | `hidrostatis`, `pascal`, `archimedes`, `kontinuitas`, `bernoulli` |
| `optik` Optik Geometri & Fisis | `#optik` | `cermin`, `lensa`, `alat_optik`, `optik_fisis`, `polarisasi` |
| `listrik` Listrik Statis & Dinamis | `#listrik` | `listrik_statis`, `kapasitor`, `hukum_ohm`, `rangkaian`, `daya_listrik` |
| `tegar` Mekanika Benda Tegar | `#tegar` | `torsi`, `momen_inersia`, `titik_berat`, `dinamika_rotasi`, `keseimbangan` |
| `gelombang` Gelombang & Bunyi | `#gelombang` | `berjalan`, `stasioner`, `resonansi`, `doppler`, `intensitas` |
| — | `#latihan`, `#review`, `#statistik` | halaman fitur latihan, review pembahasan, dan statistik (bukan bab) |

## 4. Arsitektur

### 4.1 Frontend (SPA tanpa framework)
- **Satu `index.html`**; tiap halaman adalah `<section hidden>` di dalam `<div class="wadah">`: `#beranda` (`<main>`), `#gerak`, `#dinamika`, `#termodinamika`, `#latihan`, `#statistik`.
- **Routing hash**: `rute()` di `app.js` membaca `location.hash`, menampilkan/menyembunyikan section, mengganti `#judulAtas`, menghentikan animasi, memicu `pilihSubBab*`. Tombol `#kembali` mengosongkan hash lalu memanggil `rute()`.
- **ID elemen per bab**: Kinematika tanpa awalan (`#subbabNav`, `#panelKonsep`, `#slider`, `#cJalan`, `#cV`, `#cX`, `#analogi`, `#putar`); Dinamika awalan `d` (`#dSubbabNav`, `#dSlider`, `#dCJalan`, `#dAnalogi`); Termodinamika awalan `t` (`#tSubbabNav`, `#tSlider`, `#tCJalan`, `#tAnalogi`). Pola ini identik; ikuti saat menambah bab.
- **Alur satu sub-bab**: klik pill/mindmap → `pilihSubBab*(id)` → render `materi` (HTML dari objek `SUB_BAB*` di JS) + bangun slider dari `spek` → `hitungDanGambar*()` menggambar kanvas dan grafik → `updateAnalogi*()` menampilkan teks lokal instan lalu (bila ada) memuat versi server.
- **Pintasan**: ←/→ memutar carousel di beranda; Spasi memutar/jeda animasi; Esc kembali ke beranda (hanya `#gerak`/`#dinamika`).
- **Parameter** disimpan di objek global `P`; animasi memakai `requestAnimationFrame` (`loopAnimasi*`), dihentikan lewat `stopAnimasi*()`.
- **Tema**: atribut `data-tema="light|dark"` pada `<html>`, disimpan di `localStorage["fisika_tema"]`. Semua warna lewat CSS variable (`--surface-1`, `--accent`, `--teks-1`, `--gold`, …); varian terang menimpa variabel di `[data-tema="light"]`. **Gunakan variabel, jangan hardcode warna.**
- **Latar**: `<canvas id="cBabLatar" class="kanvas-latar-layar">` (fixed, z-index 0, opacity 0,88) berada di belakang `.wadah` (z-index 1).

### 4.2 Backend (`server.py`)
- **Pola endpoint simulasi**: `GET /api/<bab>/<sub>/analogi?<param>=<nilai>` → `{"durasi": float, "html": "<teks analogi>"}`. Parameter dibaca `ambil_angka(query, spek)` dan **di-clamp ke `min/max`** dari `PARAMETER_*` di `bab.py` (urutan tuple = urutan elemen list).
- Kinematika: `/api/glbb|gjb|gva|parabola/analogi`. Dinamika & termodinamika: `/api/dinamika/<sub>/analogi`, `/api/termodinamika/<sub>/analogi`.
- `GET /api/bab` mengirim `DAFTAR_BAB`, semua sub-bab, dan semua `PARAMETER_*` sekaligus. Frontend punya **fallback bab lokal** bila fetch gagal (lihat gotcha 8.1).
- Respons JSON dikirim `Cache-Control: no-store`; berkas statis `no-cache` (perubahan kode langsung terlihat saat refresh).

## 5. Fitur Latihan Soal, Statistik, Streak

Diimplementasikan **terpisah** dari kode bab agar `app.js` tidak tersentuh.

### 5.1 Database (SQLite, disk lokal `data/fisika.db`)
Dikelola `fisika/latihan.py`; koneksi dibuka per permintaan (`_db()`), aman untuk `ThreadingHTTPServer`. `init_db()` dipanggil di `main()`.

```sql
sesi(id PK, bab TEXT, tanggal TEXT 'YYYY-MM-DD' (lokal server), waktu TEXT, jumlah INT, benar INT, durasi INT detik)
jawaban(id PK, sesi_id FK→sesi ON DELETE CASCADE, soal_id TEXT, sub TEXT, dipilih INT (-1=kosong), benar INT 0/1)
INDEX idx_sesi_tanggal(bab, tanggal)
```
Reset semua data = hapus `data/fisika.db`. **Belum ada konsep pengguna** (satu pengguna per mesin).

### 5.2 API
| Metode & path | Fungsi | Respons |
|---|---|---|
| `GET /api/latihan/bab` | bab yang punya soal | `{"bab":[{"id","judul","jumlah"}]}` |
| `GET /api/latihan/soal?bab=<id>&n=5\|10\|20` | soal acak **tanpa kunci/pembahasan** | `{"soal":[{"id","sub","soal","opsi"}]}` |
| `POST /api/latihan/kirim` body `{"bab","jawaban":{soalId:indeks\|-1},"durasi"}` | nilai di server, simpan sesi | `{"jumlah","benar","nilai","rinci":[{id,sub,soal,opsi,dipilih,kunci,benar,bahas}],"streak":{…}}` |
| `GET /api/latihan/streak[?bulan=YYYY-MM]` | status streak global atau detail streak kalender bulanan | `{"saat_ini","terpanjang",...}` atau `{"bulan","hari_aktif","streak_terpanjang","hari_list":[...]}` |
| `GET /api/statistik[?hari=30\|?bulan=YYYY-MM]` | agregat per bab 30 hari atau bulan tertentu | `{"mode","bulan","daftar_bulan","bab":[...],"streak":{...},"streak_bulan":{...}}` |
| `GET /api/latihan/review[?sesi_id=<id>\|?bab=<id>]` | daftar riwayat sesi atau detail pembahasan per nomor | `{"sesi":[{id,bab,bab_judul,tanggal,waktu,jumlah,benar,nilai,durasi}]}` atau `{"sesi":{...},"soal":[{id,sub,soal,opsi,kunci,dipilih,benar,bahas}]}` |

Aturan: `n` valid adalah 5, 10, atau 20; ID soal yang bukan milik `bab` → HTTP 400; penilaian **hanya di server** (kunci tidak pernah dikirim sebelum `kirim`).

### 5.3 Aturan bisnis
- **Streak**: jumlah hari berturut-turut yang punya ≥1 sesi. Tetap hidup bila **hari ini ATAU kemarin** ada latihan (hari ini masih bisa dikejar); putus bila satu hari penuh terlewat. `terpanjang` = rekor sepanjang masa. `tujuh_hari` = 6 hari lalu + hari ini.
- **Tren** per bab = akurasi paruh kedua periode − paruh pertama (poin %); `null` bila salah satu paruh kosong.
- **Sub-materi** diurutkan dari akurasi terendah (titik lemah di atas).
- Tanggal memakai **zona waktu lokal server**; klien menghitung sumbu grafik dari jam lokal browser (asumsi: server & browser di mesin yang sama).

### 5.4 Bank soal
- Format tuple: `(sub_materi, teks, [4 opsi], indeks_kunci, pembahasan)` di `_RAW` (`soal.py`) dan `TAMBAHAN` (`soal_medium.py`). ID dibentuk otomatis `"<bab>-<nomor>"` (mis. `gerak-17`) — **urutan menentukan ID; tambahkan soal baru di AKHIR daftar, jangan menyisip/menghapus**, agar data statistik lama tetap valid.
- Saat ini **100 soal × 8 bab = 800 soal**, tingkat SMA menengah-sulit, **g = 10 m/s²**.
- Urutan opsi diacak **deterministik** (seed = ID soal) pada saat impor agar posisi kunci merata dan stabil antar-restart. Tulis kunci menurut urutan yang Anda tulis; pengacakan menyesuaikan `kunci` otomatis.
- Bab baru di bank soal harus punya `id` yang sama dengan `DAFTAR_BAB[i].id` agar judulnya muncul (`JUDUL` di `latihan.py`).

### 5.5 Frontend (`static/js/latihan.js`)
- IIFE mandiri; hanya menyentuh `#latihan`, `#statistik`, `#ltStreak`, `#kembali`, `#judulAtas`.
- State: `L` (latihan: bab, n, soal, jwb, i, t0) dan `S` (statistik: data, bab). Tampilan dirender ulang dengan `innerHTML` (selalu lewat `esc()` untuk teks).
- Tahapan latihan: `setup()` → `mulai()` → `soal()` (satu soal/halaman, bisa mundur) → `kirim()` (konfirmasi bila ada soal kosong) → `ringkasan()` (skor + pembahasan).
- Statistik: kartu ringkas, kalender 7 hari, chip bab, **grafik garis akurasi harian digambar manual di `<canvas id="stChart">`** (tanpa library), bar per sub-materi, tabel ringkasan.
- Navigasi: menu `<nav class="nav-latihan">` di header (`#latihan`, `#statistik`, badge `#ltStreak`).
- Gaya: blok `/* ===== Latihan Soal, Statistik, Streak ===== */` dan blok "semua elemen solid" di akhir `style.css`; kelas berawalan `lt-`.

## 6. Konvensi Kode
- **Bahasa**: identifier, komentar, dan UI dalam **bahasa Indonesia** (`bab`, `soal`, `rute`, `kirim_json`, `ambil_angka`). Ikuti.
- **Angka tampil**: koma desimal (`fmt()` di JS, `_f()` di Python).
- **Line ending campuran** (penting saat menambal berkas):
  - CRLF: `server.py`, `fisika/bab.py`, `static/js/app.js`, `static/js/mindmap.js`, `static/index.html` (+2 baris LF), `static/css/style.css` (+62 baris LF).
  - LF: `dinamika.py`, `termodinamika.py`, `glbb/gjb/gva/parabola.py`, `soal*.py`, `latihan.py`, `latihan.js`.
  - Saat menyunting berkas CRLF lewat skrip, buka dengan `newline=""` dan cocokkan di string satu-baris; jangan menormalkan seluruh berkas.
- **Teks analogi** dikembalikan sebagai HTML (`<b>…</b>`); jangan memasukkan input pengguna mentah ke dalamnya.
- **Dilarang** menambah dependensi pip atau CDN script; proyek sengaja bebas dependensi.

## 7. Cara Menambah Sesuatu

**Menambah soal** (paling sering): tambah tuple di akhir daftar bab terkait pada `fisika/soal_medium.py` (atau `soal.py`). Validasi: 4 opsi unik, `0 ≤ kunci < 4`, tanpa teks soal ganda. Tidak perlu mengubah server/frontend.

**Mengaktifkan latihan untuk bab baru**: cukup tambahkan soal dengan kunci bab baru di `TAMBAHAN`/`_RAW`; bab otomatis muncul di Latihan dan Statistik (judul diambil dari `DAFTAR_BAB`).

**Menambah sub-bab ke bab yang ada** (checklist):
1. `fisika/bab.py`: entri `SUB_BAB_*` + daftar `PARAMETER_<SUB>`.
2. Modul rumus (`fisika/<bab>.py`): fungsi hitung + `<sub>_analogi_html(...)`.
3. `server.py`: impor `PARAMETER_*`, tambahkan ke JSON `/api/bab`, tambah cabang `elif url.path == "/api/<bab>/<sub>/analogi"`.
4. `index.html`: tombol `.subbab-btn[data-sub="<id>"]` pada nav bab.
5. `app.js`: entri di objek `SUB_BAB*` (`nama, badge, rumus, deskripsi, spek, materi`), cabang di `hitungDanGambar*`, `updateAnalogi*`, dispatcher gambar, serta fungsi `gambarSimulasi<Sub>` / `gambarGrafik<Sub>`.
6. `mindmap.js`: simpul baru di `DATA_<BAB>` bila ingin tampil di peta konsep.

**Menambah bab baru**: salin pola Termodinamika (paling bersih): data di `bab.py`, modul `fisika/<bab>.py`, route di `server.py`, `<section id="<bab>" hidden>` **di dalam `.wadah`** dengan ID berawalan unik, blok JS di `app.js`, ubah `rute()` (flag `isX`, judul, `el`, hide/show, panggil `pilihSubBab*`), set `siap=True`, tambah `DATA_<BAB>` di `mindmap.js` (dan cabang di `MindmapFisika`/`window.pilihSubBab*`), dan satu-satunya perubahan di `latihan.js`: tambahkan `"#<bab>"` ke daftar `LAIN` agar section bab itu ikut disembunyikan saat membuka Latihan/Statistik.

## 8. Gotcha & Masalah Diketahui

1. **Fallback bab tidak sinkron**: di `app.js` (`mulaiAplikasi`, blok `catch`), `termodinamika` bertanda `siap: false`, sedangkan server `True`. Hanya terpakai bila `/api/bab` gagal.
2. **Section harus di dalam `.wadah`.** Section di luar `.wadah` tertimpa kanvas latar (z-index 0) sehingga tampak pudar/"transparan". Bug ini pernah terjadi pada `#latihan`/`#statistik`.
3. **`app.js` memanggil `rute()` sendiri** setelah `/api/bab` selesai (dan dari `#kembali`), yang menampilkan beranda untuk hash tak dikenal. `latihan.js` membungkus `window.rute` agar tampilannya diterapkan setelahnya; pola yang sama dibutuhkan untuk halaman non-bab lain.
4. **`rute()` hanya mengenal 3 bab.** Hash lain dianggap beranda. Tombol Esc (`app.js` ±baris 312) hanya aktif di `#gerak` dan `#dinamika`, bukan `#termodinamika`.
5. **Ganti tema** hanya menggambar ulang kanvas Kinematika dan Dinamika (`inisialisasiTema`), bukan Termodinamika atau grafik statistik; grafik statistik menyesuaikan saat dirender ulang.
6. **Elemen "transparan"**: jangan memakai `--glass-bg`, `--accent-glow`, `--gold-dim` sebagai latar tunggal di atas kanvas; layer di atas `var(--surface-1/2)` (lihat blok "solid" di `style.css`).
7. **Satu pengguna, tanpa autentikasi**, dan `server.py` mengikat `127.0.0.1` saja. Untuk multi-siswa tambahkan kolom `pengguna` di `sesi` + login, dan ikat host sesuai kebutuhan.
8. **Soal belum ditinjau guru**: dibuat dan dihitung manual; sebaiknya diverifikasi pendidik sebelum dipakai di kelas.
9. `__pycache__/` (Python 3.12 & 3.14) ikut dalam arsip; abaikan/hapus.

## 9. Uji Cepat

Server di thread + panggil API (tanpa menyisakan data uji):

```python
import json, sys, threading, tempfile, pathlib, urllib.request as u
from functools import partial
from http.server import ThreadingHTTPServer
sys.path.insert(0, ".")
import server
from fisika import latihan
latihan.DB_PATH = pathlib.Path(tempfile.mkdtemp()) / "uji.db"   # DB sementara
latihan.init_db()
srv = ThreadingHTTPServer(("127.0.0.1", 8123), partial(server.Penangan, directory="static"))
threading.Thread(target=srv.serve_forever, daemon=True).start()
print(json.load(u.urlopen("http://127.0.0.1:8123/api/latihan/bab")))
srv.shutdown()
```

Validasi bank soal:

```python
from fisika.soal import BANK
assert all(len(s["opsi"]) == 4 and 0 <= s["kunci"] < 4 for s in BANK.values())
```

Tangkapan layar UI (Playwright tersedia di lingkungan pengembangan): jalankan server di thread seperti di atas, `chromium.launch()`, buka `http://127.0.0.1:8123/#latihan` atau `#statistik`, tunggu ±1,5 dtk, `page.screenshot()`.
**Jangan** menjalankan `server.py` di latar belakang dengan `&` pada shell yang menunggu proses anak, dan hindari `pkill -f "server.py"` (dapat mematikan shell pemanggil).

## 10. Roadmap yang masuk akal
Bank soal untuk bab lain saat materinya siap · reset statistik dari UI · mode "ulangi soal salah" · ekspor hasil ke CSV/XLSX · pengguna/kelas jamak · penambahan test otomatis.

---
*Dokumen ini adalah sumber kebenaran struktur proyek. Perbarui bagian 2, 3, dan 5 setiap kali berkas, ID bab/sub-bab, atau endpoint berubah.*
