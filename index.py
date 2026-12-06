"""Backend Cloud & Database untuk Principia Physica (Vercel Postgres / Neon + SQLite Fallback).

Mendukung:
- Autentikasi Akun Siswa (kelas 10, 11, 12, Lulus) & Akun Guru (Panel Guru)
- Token HMAC-SHA256 stateless (kompatibel serverless Vercel)
- Sinkronisasi progres belajar: Level, XP, Lencana, Tantangan, Streak, & Statistik per Bab
- Retensi otomatis alumni (status Lulus): cek aktivitas > 6 bulan; hapus total jika tidak aktif,
  pertahankan jika ada aktivitas dalam 6 bulan terakhir.
"""
from __future__ import annotations

import base64
import hashlib
import hmac
import json
import os
import secrets
import sqlite3
import uuid
from datetime import date, datetime, timedelta, timezone
from pathlib import Path
from typing import Any
from urllib.parse import parse_qs

try:
    import psycopg2  # type: ignore
    import psycopg2.extras  # type: ignore
except ImportError:
    psycopg2 = None

ROOT_DIR = Path(__file__).resolve().parent
STATIC_DATA_DIR = ROOT_DIR / "static" / "data"
LOCAL_DB_PATH = ROOT_DIR / "data" / "principia_cloud.db"

INACTIVITY_DAYS = 183  # ~6 bulan (6 x 30.5 hari)
TOKEN_TTL_SECONDS = 30 * 24 * 3600  # 30 hari

_BAB_CACHE: dict[str, Any] | None = None
_SOAL_CACHE: dict[str, Any] | None = None


def _utc_now(override_now: datetime | None = None) -> datetime:
    if override_now is not None:
        return override_now if override_now.tzinfo else override_now.replace(tzinfo=timezone.utc)
    return datetime.now(timezone.utc)


def _iso_utc(dt: datetime) -> str:
    return dt.astimezone(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")


def _parse_iso(ts: str | None) -> datetime | None:
    if not ts:
        return None
    s = str(ts).strip()
    try:
        if s.endswith("Z"):
            s = s[:-1] + "+00:00"
        dt = datetime.fromisoformat(s)
        if dt.tzinfo is None:
            dt = dt.replace(tzinfo=timezone.utc)
        return dt.astimezone(timezone.utc)
    except Exception:
        try:
            return datetime.strptime(s[:10], "%Y-%m-%d").replace(tzinfo=timezone.utc)
        except Exception:
            return None


def _today_local_iso(now_utc: datetime | None = None) -> str:
    # WIB (UTC+7) sebagai acuan tanggal harian siswa Indonesia
    dt = (_utc_now(now_utc) + timedelta(hours=7))
    return dt.strftime("%Y-%m-%d")


def _wib_time_str(now_utc: datetime | None = None) -> str:
    dt = (_utc_now(now_utc) + timedelta(hours=7))
    return dt.strftime("%Y-%m-%d %H:%M:%S")


def current_academic_year(now_utc: datetime | None = None) -> int:
    """Tahun ajaran berjalan (dimulai setiap bulan Juli)."""
    dt = _utc_now(now_utc) + timedelta(hours=7)
    return dt.year if dt.month >= 7 else dt.year - 1


def _read_data_json(filename: str) -> dict[str, Any]:
    for base in (ROOT_DIR / "public" / "data", ROOT_DIR / "static" / "data"):
        p = base / filename
        if p.is_file():
            with open(p, encoding="utf-8") as f:
                return json.load(f)
    import urllib.request
    host = os.environ.get("VERCEL_PROJECT_PRODUCTION_URL") or os.environ.get("VERCEL_URL") or ""
    if host:
        url = f"https://{host}/data/{filename}"
        with urllib.request.urlopen(url, timeout=8) as r:
            return json.loads(r.read().decode("utf-8"))
    raise FileNotFoundError(f"Data {filename} tidak ditemukan")


def _load_bab_data() -> dict[str, Any]:
    global _BAB_CACHE
    if _BAB_CACHE is None:
        _BAB_CACHE = _read_data_json("bab.json")
    return _BAB_CACHE


def _load_soal_bank() -> dict[str, Any]:
    global _SOAL_CACHE
    if _SOAL_CACHE is None:
        _SOAL_CACHE = _read_data_json("soal.json")
    return _SOAL_CACHE


def _get_db_url() -> str:
    for k in ("DATABASE_URL", "POSTGRES_URL", "POSTGRES_PRISMA_URL", "NEON_DATABASE_URL"):
        v = os.environ.get(k, "").strip()
        if v:
            return v
    return ""


def _guru_access_code() -> str:
    return os.environ.get("GURU_ACCESS_CODE", "PRINCIPIA-GURU-2026").strip() or "PRINCIPIA-GURU-2026"


class DbAdapter:
    """Wrapper seragam untuk Postgres (Neon/Vercel) dan SQLite lokal."""

    def __init__(self, db_url: str = "", sqlite_path: Path | None = None):
        self.db_url = db_url
        self.is_postgres = bool(db_url)
        if self.is_postgres:
            if psycopg2 is None:
                raise RuntimeError("Driver psycopg2 belum terpasang untuk koneksi PostgreSQL/Neon.")
            self.conn = psycopg2.connect(db_url)
            self.conn.autocommit = False
        else:
            path = sqlite_path or LOCAL_DB_PATH
            path.parent.mkdir(parents=True, exist_ok=True)
            self.conn = sqlite3.connect(str(path), timeout=15)
            self.conn.row_factory = sqlite3.Row
            self.conn.execute("PRAGMA foreign_keys = ON")

    def __enter__(self) -> "DbAdapter":
        return self

    def __exit__(self, exc_type, exc_val, exc_tb) -> None:
        try:
            if exc_type is None:
                self.conn.commit()
            else:
                self.conn.rollback()
        finally:
            self.conn.close()

    def _sql(self, query: str) -> str:
        return query if self.is_postgres else query.replace("%s", "?")

    def execute(self, query: str, params: tuple | list = ()) -> None:
        q = self._sql(query)
        if self.is_postgres:
            with self.conn.cursor() as cur:
                cur.execute(q, tuple(params))
        else:
            self.conn.execute(q, tuple(params))

    def fetchone(self, query: str, params: tuple | list = ()) -> dict[str, Any] | None:
        q = self._sql(query)
        if self.is_postgres:
            with self.conn.cursor(cursor_factory=psycopg2.extras.RealDictCursor) as cur:
                cur.execute(q, tuple(params))
                row = cur.fetchone()
                return dict(row) if row is not None else None
        else:
            row = self.conn.execute(q, tuple(params)).fetchone()
            return dict(row) if row is not None else None

    def fetchall(self, query: str, params: tuple | list = ()) -> list[dict[str, Any]]:
        q = self._sql(query)
        if self.is_postgres:
            with self.conn.cursor(cursor_factory=psycopg2.extras.RealDictCursor) as cur:
                cur.execute(q, tuple(params))
                return [dict(r) for r in cur.fetchall()]
        else:
            rows = self.conn.execute(q, tuple(params)).fetchall()
            return [dict(r) for r in rows]


_SCHEMA_READY_KEYS: set[str] = set()


def _connect(sqlite_override: Path | None = None) -> DbAdapter:
    db_url = "" if sqlite_override else _get_db_url()
    cache_key = db_url or str(sqlite_override or LOCAL_DB_PATH)
    db = DbAdapter(db_url=db_url, sqlite_path=sqlite_override)
    if cache_key not in _SCHEMA_READY_KEYS:
        _ensure_schema(db)
        db.conn.commit()
        _SCHEMA_READY_KEYS.add(cache_key)
    return db


def _ensure_schema(db: DbAdapter) -> None:
    statements = [
        """
        CREATE TABLE IF NOT EXISTS app_meta (
            k TEXT PRIMARY KEY,
            v TEXT NOT NULL
        )
        """,
        """
        CREATE TABLE IF NOT EXISTS users (
            id TEXT PRIMARY KEY,
            username TEXT UNIQUE NOT NULL,
            nama TEXT NOT NULL,
            role TEXT NOT NULL,
            kelas INTEGER,
            status TEXT NOT NULL DEFAULT 'aktif',
            sekolah TEXT NOT NULL DEFAULT 'SMAN 24',
            tahun_ajaran INTEGER NOT NULL,
            password_hash TEXT NOT NULL,
            created_at TEXT NOT NULL,
            last_active_at TEXT NOT NULL,
            graduated_at TEXT
        )
        """,
        """
        CREATE TABLE IF NOT EXISTS student_progress (
            user_id TEXT PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
            level INTEGER NOT NULL DEFAULT 1,
            xp INTEGER NOT NULL DEFAULT 0,
            streak_saat_ini INTEGER NOT NULL DEFAULT 0,
            streak_terpanjang INTEGER NOT NULL DEFAULT 0,
            best_score INTEGER NOT NULL DEFAULT 0,
            total_sesi INTEGER NOT NULL DEFAULT 0,
            badges_json TEXT NOT NULL DEFAULT '{}',
            misi_json TEXT NOT NULL DEFAULT '{}',
            streak_dates_json TEXT NOT NULL DEFAULT '[]',
            updated_at TEXT NOT NULL
        )
        """,
        """
        CREATE TABLE IF NOT EXISTS quiz_sessions (
            id TEXT PRIMARY KEY,
            user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
            client_sesi_id TEXT,
            bab TEXT NOT NULL,
            bab_judul TEXT NOT NULL,
            tanggal TEXT NOT NULL,
            waktu TEXT NOT NULL,
            jumlah INTEGER NOT NULL,
            benar INTEGER NOT NULL,
            durasi INTEGER NOT NULL DEFAULT 0,
            nilai INTEGER NOT NULL DEFAULT 0,
            detail_json TEXT NOT NULL DEFAULT '[]',
            created_at TEXT NOT NULL
        )
        """,
        "CREATE INDEX IF NOT EXISTS idx_users_role_status ON users(role, status)",
        "CREATE INDEX IF NOT EXISTS idx_quiz_user_tanggal ON quiz_sessions(user_id, tanggal)",
        "CREATE UNIQUE INDEX IF NOT EXISTS idx_quiz_client_dedup ON quiz_sessions(user_id, client_sesi_id)"
    ]
    for stmt in statements:
        db.execute(stmt)


# =========================================================================
# KEAMANAN PASSWORD & TOKEN STATELESS
# =========================================================================

def _hash_password(password: str) -> str:
    salt = secrets.token_hex(16)
    iters = 120_000
    dk = hashlib.pbkdf2_hmac("sha256", password.encode("utf-8"), salt.encode("ascii"), iters)
    return f"{salt}${iters}${dk.hex()}"


def _verify_password(password: str, stored: str) -> bool:
    try:
        salt, iters_str, hex_hash = stored.split("$", 2)
        dk = hashlib.pbkdf2_hmac("sha256", password.encode("utf-8"), salt.encode("ascii"), int(iters_str))
        return hmac.compare_digest(dk.hex(), hex_hash)
    except Exception:
        return False


def _get_auth_secret(db: DbAdapter) -> bytes:
    env_sec = os.environ.get("AUTH_SECRET", "").strip()
    if env_sec:
        return env_sec.encode("utf-8")
    row = db.fetchone("SELECT v FROM app_meta WHERE k = %s", ("auth_secret",))
    if row and row.get("v"):
        return str(row["v"]).encode("utf-8")
    generated = secrets.token_hex(32)
    try:
        db.execute("INSERT INTO app_meta(k, v) VALUES(%s, %s)", ("auth_secret", generated))
        db.conn.commit()
        return generated.encode("utf-8")
    except Exception:
        row2 = db.fetchone("SELECT v FROM app_meta WHERE k = %s", ("auth_secret",))
        return str((row2 or {}).get("v") or generated).encode("utf-8")


def _b64u_encode(raw: bytes) -> str:
    return base64.urlsafe_b64encode(raw).rstrip(b"=").decode("ascii")


def _b64u_decode(txt: str) -> bytes:
    pad = "=" * (-len(txt) % 4)
    return base64.urlsafe_b64decode(txt + pad)


def _issue_token(db: DbAdapter, uid: str, role: str, now_utc: datetime | None = None) -> str:
    secret = _get_auth_secret(db)
    now_ts = int(_utc_now(now_utc).timestamp())
    payload = json.dumps({"uid": uid, "role": role, "exp": now_ts + TOKEN_TTL_SECONDS}, separators=(",", ":")).encode("utf-8")
    p64 = _b64u_encode(payload)
    sig = hmac.new(secret, p64.encode("ascii"), hashlib.sha256).digest()
    return f"{p64}.{_b64u_encode(sig)}"


def _verify_token(db: DbAdapter, token: str, now_utc: datetime | None = None) -> dict[str, Any] | None:
    if not token or "." not in token:
        return None
    try:
        p64, s64 = token.strip().split(".", 1)
        secret = _get_auth_secret(db)
        expected_sig = hmac.new(secret, p64.encode("ascii"), hashlib.sha256).digest()
        if not hmac.compare_digest(_b64u_decode(s64), expected_sig):
            return None
        data = json.loads(_b64u_decode(p64).decode("utf-8"))
        if int(data.get("exp", 0)) < int(_utc_now(now_utc).timestamp()):
            return None
        return data
    except Exception:
        return None


def _extract_bearer(headers: dict[str, str]) -> str:
    for k, v in headers.items():
        if k.lower() == "authorization" and v:
            parts = v.strip().split(None, 1)
            if len(parts) == 2 and parts[0].lower() == "bearer":
                return parts[1].strip()
    return ""


# =========================================================================
# STREAK & STATISTIK HELPER (SERAGAM DENGAN OFFLINE-API & LATIHAN.PY)
# =========================================================================

def _compute_streak_summary(date_strings: list[str], now_utc: datetime | None = None) -> dict[str, Any]:
    hari_set = {d for d in date_strings if d and len(d) >= 10}
    today_str = _today_local_iso(now_utc)
    today_dt = date.fromisoformat(today_str)

    cur_dt = today_dt if today_str in hari_set else (today_dt - timedelta(days=1))
    saat_ini = 0
    while cur_dt.isoformat() in hari_set:
        saat_ini += 1
        cur_dt -= timedelta(days=1)

    terpanjang = 0
    run = 0
    prev_dt: date | None = None
    for s in sorted(hari_set):
        try:
            d = date.fromisoformat(s[:10])
        except ValueError:
            continue
        if prev_dt and (prev_dt + timedelta(days=1)) == d:
            run += 1
        else:
            run = 1
        if run > terpanjang:
            terpanjang = run
        prev_dt = d

    tujuh_hari = []
    for i in range(6, -1, -1):
        tgl = (today_dt - timedelta(days=i)).isoformat()
        tujuh_hari.append({"tanggal": tgl, "aktif": tgl in hari_set})

    return {
        "saat_ini": saat_ini,
        "terpanjang": terpanjang,
        "hari_ini": today_str in hari_set,
        "tujuh_hari": tujuh_hari
    }


def _compute_streak_bulan(date_strings: list[str], bulan_str: str | None, now_utc: datetime | None = None) -> dict[str, Any]:
    import calendar
    today_str = _today_local_iso(now_utc)
    bln = bulan_str or today_str[:7]
    thn, mon = [int(x) for x in bln.split("-")[:2]]
    jml_hari = calendar.monthrange(thn, mon)[1]
    hari_set = {d[:10] for d in date_strings if d and d.startswith(bln)}

    hari_list = []
    maks_run = 0
    run = 0
    for d in range(1, jml_hari + 1):
        tgl = f"{thn:04d}-{mon:02d}-{d:02d}"
        aktif = tgl in hari_set
        if aktif:
            run += 1
            if run > maks_run:
                maks_run = run
        else:
            run = 0
        hari_list.append({"tanggal": tgl, "hari": d, "aktif": aktif, "masa_depan": tgl > today_str})

    return {
        "bulan": f"{thn:04d}-{mon:02d}",
        "hari_aktif": len(hari_set),
        "streak_terpanjang": maks_run,
        "hari_list": hari_list
    }


def _akurasi(rows: list[dict[str, int]]) -> int | None:
    b = sum(r["benar"] for r in rows)
    t = sum(r["total"] for r in rows)
    return round(100 * b / t) if t else None


def _build_statistik_for_sessions(
    sessions: list[dict[str, Any]],
    extra_dates: list[str] | None = None,
    hari: int = 30,
    bulan: str | None = None,
    now_utc: datetime | None = None
) -> dict[str, Any]:
    import calendar
    bab_list = _load_bab_data().get("bab", [])
    bank = _load_soal_bank()
    active_bab_ids = {s["bab"] for s in bank.values()}

    today_str = _today_local_iso(now_utc)
    today_dt = date.fromisoformat(today_str)
    cur_bulan = today_str[:7]
    daftar_bulan = sorted(
        {cur_bulan} | {s["tanggal"][:7] for s in sessions if s.get("tanggal")},
        reverse=True
    )

    mode_bulan = bool(bulan and bulan != "30hari")
    if mode_bulan:
        thn, mon = [int(x) for x in str(bulan).split("-")[:2]]
        jml_hari = calendar.monthrange(thn, mon)[1]
        mulai = f"{thn:04d}-{mon:02d}-01"
        akhir = f"{thn:04d}-{mon:02d}-{jml_hari:02d}"
        tengah = f"{thn:04d}-{mon:02d}-{jml_hari // 2:02d}"
        bulan_terpilih = f"{thn:04d}-{mon:02d}"
    else:
        bulan_terpilih = cur_bulan
        jml_hari = max(7, min(90, int(hari or 30)))
        akhir = today_str
        mulai = (today_dt - timedelta(days=jml_hari - 1)).isoformat()
        tengah = (today_dt - timedelta(days=jml_hari // 2 - 1)).isoformat()

    hasil = []
    for b in bab_list:
        bid = b["id"]
        if bid not in active_bab_ids:
            continue
        in_range = [s for s in sessions if s["bab"] == bid and mulai <= s["tanggal"] <= akhir]
        by_date: dict[str, dict[str, Any]] = {}
        by_sub: dict[str, dict[str, Any]] = {}

        for s in in_range:
            tgl = s["tanggal"]
            if tgl not in by_date:
                by_date[tgl] = {"tanggal": tgl, "benar": 0, "total": 0, "sesi": 0}
            by_date[tgl]["benar"] += int(s["benar"])
            by_date[tgl]["total"] += int(s["jumlah"])
            by_date[tgl]["sesi"] += 1

            try:
                det = json.loads(s.get("detail_json") or "[]")
            except Exception:
                det = []
            for j in det:
                sub = j.get("sub") or "Umum"
                if sub not in by_sub:
                    by_sub[sub] = {"nama": sub, "benar": 0, "total": 0}
                by_sub[sub]["benar"] += 1 if j.get("benar") else 0
                by_sub[sub]["total"] += 1

        harian = sorted(by_date.values(), key=lambda x: x["tanggal"])
        sub_list = sorted(by_sub.values(), key=lambda x: x["benar"] / max(1, x["total"]))
        awal_ak = _akurasi([h for h in harian if h["tanggal"] < tengah])
        akhir_ak = _akurasi([h for h in harian if h["tanggal"] >= tengah])

        hasil.append({
            "id": bid,
            "judul": b["judul"],
            "sesi": len(in_range),
            "soal": sum(int(s["jumlah"]) for s in in_range),
            "benar": sum(int(s["benar"]) for s in in_range),
            "akurasi": _akurasi(harian),
            "harian": harian,
            "sub": sub_list,
            "tren": (akhir_ak - awal_ak) if (awal_ak is not None and akhir_ak is not None) else None
        })

    all_dates = [s["tanggal"] for s in sessions if s.get("tanggal")] + list(extra_dates or [])
    return {
        "mode": "bulan" if mode_bulan else "hari",
        "bulan": bulan_terpilih,
        "daftar_bulan": daftar_bulan,
        "hari": jml_hari,
        "mulai": mulai,
        "akhir": akhir,
        "bab": hasil,
        "streak": _compute_streak_summary(all_dates, now_utc=now_utc),
        "streak_bulan": _compute_streak_bulan(all_dates, bulan_terpilih, now_utc=now_utc)
    }


# =========================================================================
# KENAIKAN KELAS OTOMATIS & KEBIJAKAN RETENSI ALUMNI (> 6 BULAN TIDAK AKTIF)
# =========================================================================

def run_retention_maintenance(db: DbAdapter, now_utc: datetime | None = None) -> dict[str, Any]:
    """
    1. Kenaikan kelas otomatis saat pergantian tahun ajaran (10 -> 11 -> 12 -> Lulus).
    2. Cek siswa berstatus 'lulus':
       - Jika sudah lewat > 6 bulan sejak kelulusan DAN tidak ada aktivitas selama > 6 bulan,
         hapus seluruh data akun (quiz_sessions, student_progress, users).
       - Jika masih ada aktivitas dalam 6 bulan terakhir, JANGAN hapus data akunnya.
    """
    now = _utc_now(now_utc)
    now_iso = _iso_utc(now)
    acad_year = current_academic_year(now)
    cutoff = now - timedelta(days=INACTIVITY_DAYS)

    students = db.fetchall(
        "SELECT id, username, nama, kelas, status, tahun_ajaran, last_active_at, graduated_at FROM users WHERE role = %s",
        ("siswa",)
    )

    promoted_11 = 0
    promoted_12 = 0
    newly_graduated = 0

    for u in students:
        ta = int(u.get("tahun_ajaran") or acad_year)
        if u["status"] == "aktif" and acad_year > ta:
            diff = acad_year - ta
            cur_k = int(u.get("kelas") or 10)
            nxt_k = cur_k + diff
            if nxt_k <= 12:
                db.execute(
                    "UPDATE users SET kelas = %s, tahun_ajaran = %s WHERE id = %s",
                    (nxt_k, acad_year, u["id"])
                )
                u["kelas"] = nxt_k
                if nxt_k == 11:
                    promoted_11 += 1
                elif nxt_k == 12:
                    promoted_12 += 1
            else:
                grad_year = ta + (13 - cur_k)
                grad_dt = datetime(grad_year, 7, 1, 0, 0, 0, tzinfo=timezone.utc)
                if grad_dt > now:
                    grad_dt = now
                grad_iso = _iso_utc(grad_dt)
                db.execute(
                    "UPDATE users SET status = %s, kelas = %s, tahun_ajaran = %s, graduated_at = %s WHERE id = %s",
                    ("lulus", 0, acad_year, grad_iso, u["id"])
                )
                u["status"] = "lulus"
                u["kelas"] = 0
                u["graduated_at"] = grad_iso
                newly_graduated += 1

    # Evaluasi akun berstatus Lulus untuk retensi 6 bulan
    checked_lulus = 0
    kept_active = 0
    deleted_accounts: list[dict[str, Any]] = []

    for u in students:
        if u["status"] != "lulus":
            continue
        checked_lulus += 1
        grad_dt = _parse_iso(u.get("graduated_at")) or _parse_iso(u.get("last_active_at")) or now
        last_dt = _parse_iso(u.get("last_active_at")) or grad_dt

        grad_past_6m = grad_dt <= cutoff
        inactive_past_6m = last_dt <= cutoff

        if grad_past_6m and inactive_past_6m:
            # Hapus seluruh data akun (sessions, progress, user) secara eksplisit
            db.execute("DELETE FROM quiz_sessions WHERE user_id = %s", (u["id"],))
            db.execute("DELETE FROM student_progress WHERE user_id = %s", (u["id"],))
            db.execute("DELETE FROM users WHERE id = %s", (u["id"],))
            deleted_accounts.append({
                "id": u["id"],
                "username": u["username"],
                "nama": u["nama"],
                "graduated_at": u.get("graduated_at"),
                "last_active_at": u.get("last_active_at")
            })
        else:
            kept_active += 1

    return {
        "ran_at": now_iso,
        "academic_year": acad_year,
        "promoted_to_11": promoted_11,
        "promoted_to_12": promoted_12,
        "graduated": newly_graduated,
        "checked_lulus": checked_lulus,
        "kept_active": kept_active,
        "deleted_count": len(deleted_accounts),
        "deleted_accounts": deleted_accounts
    }


def _public_user(row: dict[str, Any], now_utc: datetime | None = None) -> dict[str, Any]:
    now = _utc_now(now_utc)
    grad_dt = _parse_iso(row.get("graduated_at"))
    last_dt = _parse_iso(row.get("last_active_at"))
    days_inactive = max(0, int((now - last_dt).total_seconds() // 86400)) if last_dt else 0
    days_since_grad = max(0, int((now - grad_dt).total_seconds() // 86400)) if grad_dt else None

    retention = None
    if row["role"] == "siswa" and row["status"] == "lulus":
        remaining_days = max(0, INACTIVITY_DAYS - days_inactive)
        retention = {
            "status": "aktif_pasca_lulus" if days_inactive <= INACTIVITY_DAYS else "terjadwal_hapus",
            "days_inactive": days_inactive,
            "days_since_graduation": days_since_grad,
            "remaining_days_before_delete": remaining_days,
            "active_within_6_months": days_inactive <= INACTIVITY_DAYS
        }

    return {
        "id": row["id"],
        "username": row["username"],
        "nama": row["nama"],
        "role": row["role"],
        "kelas": row["kelas"],
        "status": row["status"],
        "sekolah": row.get("sekolah") or "SMAN 24",
        "tahun_ajaran": row["tahun_ajaran"],
        "created_at": row["created_at"],
        "last_active_at": row["last_active_at"],
        "graduated_at": row.get("graduated_at"),
        "retention": retention
    }


def _hydrate_student_state(db: DbAdapter, user_id: str, now_utc: datetime | None = None) -> dict[str, Any]:
    prog = db.fetchone("SELECT * FROM student_progress WHERE user_id = %s", (user_id,))
    sessions = db.fetchall(
        "SELECT * FROM quiz_sessions WHERE user_id = %s ORDER BY tanggal DESC, waktu DESC, created_at DESC LIMIT 200",
        (user_id,)
    )

    try:
        badges_obj = json.loads((prog or {}).get("badges_json") or "{}")
    except Exception:
        badges_obj = {}
    try:
        misi_obj = json.loads((prog or {}).get("misi_json") or "{}")
    except Exception:
        misi_obj = {}
    try:
        extra_dates = json.loads((prog or {}).get("streak_dates_json") or "[]")
        if not isinstance(extra_dates, list):
            extra_dates = []
    except Exception:
        extra_dates = []

    sesi_client = []
    details_client: dict[str, Any] = {}
    all_dates = list(extra_dates)
    for s in sessions:
        sid = s.get("client_sesi_id") or s["id"]
        if s.get("tanggal"):
            all_dates.append(s["tanggal"])
        sesi_client.append({
            "id": sid,
            "bab": s["bab"],
            "bab_judul": s["bab_judul"],
            "tanggal": s["tanggal"],
            "waktu": s["waktu"],
            "jumlah": int(s["jumlah"]),
            "benar": int(s["benar"]),
            "durasi": int(s["durasi"]),
            "nilai": int(s["nilai"])
        })
        try:
            details_client[str(sid)] = json.loads(s.get("detail_json") or "[]")
        except Exception:
            details_client[str(sid)] = []

    streak = _compute_streak_summary(all_dates, now_utc=now_utc)
    return {
        "level": int((prog or {}).get("level") or 1),
        "xp": int((prog or {}).get("xp") or 0),
        "streak": streak,
        "badges": badges_obj,
        "misi": misi_obj,
        "sesi": sesi_client,
        "details": details_client
    }


def _recompute_progress_summary(db: DbAdapter, user_id: str, now_utc: datetime | None = None) -> None:
    prog = db.fetchone("SELECT * FROM student_progress WHERE user_id = %s", (user_id,))
    sessions = db.fetchall("SELECT tanggal, nilai FROM quiz_sessions WHERE user_id = %s", (user_id,))
    try:
        extra_dates = json.loads((prog or {}).get("streak_dates_json") or "[]")
        if not isinstance(extra_dates, list):
            extra_dates = []
    except Exception:
        extra_dates = []
    all_dates = [s["tanggal"] for s in sessions if s.get("tanggal")] + extra_dates
    st = _compute_streak_summary(all_dates, now_utc=now_utc)
    best_score = max([int(s.get("nilai") or 0) for s in sessions] + [int((prog or {}).get("best_score") or 0)])
    total_sesi = len(sessions)
    now_iso = _iso_utc(_utc_now(now_utc))
    db.execute(
        """
        UPDATE student_progress
        SET streak_saat_ini = %s,
            streak_terpanjang = CASE WHEN streak_terpanjang > %s THEN streak_terpanjang ELSE %s END,
            best_score = %s,
            total_sesi = %s,
            updated_at = %s
        WHERE user_id = %s
        """,
        (st["saat_ini"], st["terpanjang"], st["terpanjang"], best_score, total_sesi, now_iso, user_id)
    )


# =========================================================================
# AKSI AUTENTIKASI, SINKRONISASI & PANEL GURU
# =========================================================================

def register_user(body: dict[str, Any], db_override: Path | None = None, now_utc: datetime | None = None) -> tuple[int, dict[str, Any]]:
    nama = str(body.get("nama") or "").strip()
    username = str(body.get("username") or "").strip().lower()
    password = str(body.get("password") or "")
    role = str(body.get("role") or "siswa").strip().lower()
    sekolah = str(body.get("sekolah") or "SMAN 24").strip()[:60] or "SMAN 24"

    if len(nama) < 2 or len(nama) > 80:
        return 400, {"error": "Nama lengkap wajib diisi (2–80 karakter)."}
    if len(username) < 3 or len(username) > 32 or not all(c.isalnum() or c in "._-" for c in username):
        return 400, {"error": "Username 3–32 karakter (huruf, angka, titik, garis bawah/hubung)."}
    if len(password) < 4:
        return 400, {"error": "Password minimal 4 karakter."}
    if role not in ("siswa", "guru"):
        return 400, {"error": "Peran akun harus siswa atau guru."}

    kelas_val: int | None = None
    if role == "guru":
        code = str(body.get("guru_code") or "").strip()
        if not hmac.compare_digest(code, _guru_access_code()):
            return 403, {"error": "Kode akses guru salah. Hubungi admin sekolah atau cek pengaturan Vercel."}
    else:
        try:
            kelas_val = int(body.get("kelas"))
        except Exception:
            kelas_val = 0
        if kelas_val not in (10, 11, 12):
            return 400, {"error": "Siswa wajib memilih kelas 10, 11, atau 12."}

    now = _utc_now(now_utc)
    now_iso = _iso_utc(now)
    acad_year = current_academic_year(now)
    uid = uuid.uuid4().hex

    with _connect(db_override) as db:
        existing = db.fetchone("SELECT id FROM users WHERE username = %s", (username,))
        if existing:
            return 409, {"error": "Username sudah digunakan. Silakan pilih username lain atau login."}

        db.execute(
            """
            INSERT INTO users(id, username, nama, role, kelas, status, sekolah, tahun_ajaran, password_hash, created_at, last_active_at, graduated_at)
            VALUES(%s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s)
            """,
            (uid, username, nama, role, kelas_val, "aktif", sekolah, acad_year, _hash_password(password), now_iso, now_iso, None)
        )
        if role == "siswa":
            db.execute(
                """
                INSERT INTO student_progress(user_id, level, xp, streak_saat_ini, streak_terpanjang, best_score, total_sesi, badges_json, misi_json, streak_dates_json, updated_at)
                VALUES(%s, 1, 0, 0, 0, 0, 0, %s, %s, %s, %s)
                """,
                (uid, "{}", "{}", "[]", now_iso)
            )
        token = _issue_token(db, uid, role, now_utc=now)
        user_row = db.fetchone("SELECT * FROM users WHERE id = %s", (uid,))
        state = _hydrate_student_state(db, uid, now_utc=now) if role == "siswa" else None

    return 201, {"token": token, "user": _public_user(user_row, now), "state": state}


def login_user(body: dict[str, Any], db_override: Path | None = None, now_utc: datetime | None = None) -> tuple[int, dict[str, Any]]:
    username = str(body.get("username") or "").strip().lower()
    password = str(body.get("password") or "")
    if not username or not password:
        return 400, {"error": "Username dan password wajib diisi."}

    now = _utc_now(now_utc)
    now_iso = _iso_utc(now)

    with _connect(db_override) as db:
        # Jalankan perawatan kenaikan kelas & retensi 6 bulan sebelum autentikasi
        run_retention_maintenance(db, now_utc=now)

        user_row = db.fetchone("SELECT * FROM users WHERE username = %s", (username,))
        if not user_row or not _verify_password(password, user_row["password_hash"]):
            return 401, {"error": "Username atau password salah (atau akun alumni tidak aktif >6 bulan sudah terhapus)."}

        # Catat aktivitas terbaru (menjaga akun lulus agar tidak terhapus jika aktif dalam 6 bulan)
        db.execute("UPDATE users SET last_active_at = %s WHERE id = %s", (now_iso, user_row["id"]))
        user_row["last_active_at"] = now_iso
        token = _issue_token(db, user_row["id"], user_row["role"], now_utc=now)
        state = _hydrate_student_state(db, user_row["id"], now_utc=now) if user_row["role"] == "siswa" else None

    return 200, {"token": token, "user": _public_user(user_row, now), "state": state}


def get_me(uid: str, db_override: Path | None = None, now_utc: datetime | None = None) -> tuple[int, dict[str, Any]]:
    now = _utc_now(now_utc)
    now_iso = _iso_utc(now)
    with _connect(db_override) as db:
        user_row = db.fetchone("SELECT * FROM users WHERE id = %s", (uid,))
        if not user_row:
            return 401, {"error": "Sesi akun tidak valid atau sudah dihapus."}
        db.execute("UPDATE users SET last_active_at = %s WHERE id = %s", (now_iso, uid))
        user_row["last_active_at"] = now_iso
        state = _hydrate_student_state(db, uid, now_utc=now) if user_row["role"] == "siswa" else None
    return 200, {"user": _public_user(user_row, now), "state": state}


def update_my_profile(uid: str, body: dict[str, Any], db_override: Path | None = None, now_utc: datetime | None = None) -> tuple[int, dict[str, Any]]:
    now = _utc_now(now_utc)
    now_iso = _iso_utc(now)
    with _connect(db_override) as db:
        u = db.fetchone("SELECT * FROM users WHERE id = %s", (uid,))
        if not u:
            return 404, {"error": "Akun tidak ditemukan."}
        nama = str(body.get("nama") or u["nama"]).strip()[:80]
        sekolah = str(body.get("sekolah") or u.get("sekolah") or "SMAN 24").strip()[:60]
        if len(nama) < 2:
            return 400, {"error": "Nama minimal 2 karakter."}

        kelas = u["kelas"]
        status = u["status"]
        graduated_at = u.get("graduated_at")
        if u["role"] == "siswa" and "kelas" in body and body["kelas"] is not None:
            try:
                nk = int(body["kelas"])
            except Exception:
                nk = -1
            if nk in (10, 11, 12):
                kelas = nk
                status = "aktif"
                graduated_at = None
            elif nk == 0:
                kelas = 0
                status = "lulus"
                graduated_at = graduated_at or now_iso
            else:
                return 400, {"error": "Kelas siswa harus 10, 11, atau 12."}

        db.execute(
            "UPDATE users SET nama = %s, sekolah = %s, kelas = %s, status = %s, graduated_at = %s, last_active_at = %s WHERE id = %s",
            (nama, sekolah, kelas, status, graduated_at, now_iso, uid)
        )
        u = db.fetchone("SELECT * FROM users WHERE id = %s", (uid,))
    return 200, {"user": _public_user(u, now)}


def sync_student_progress(uid: str, body: dict[str, Any], db_override: Path | None = None, now_utc: datetime | None = None) -> tuple[int, dict[str, Any]]:
    """Menyinkronkan progres dari client (offline queue, badges, level, XP, misi) ke Neon/SQLite."""
    now = _utc_now(now_utc)
    now_iso = _iso_utc(now)

    with _connect(db_override) as db:
        u = db.fetchone("SELECT * FROM users WHERE id = %s", (uid,))
        if not u:
            return 401, {"error": "Akun tidak ditemukan."}

        # Catat setiap aktivitas sinkronisasi sebagai tanda siswa masih aktif
        db.execute("UPDATE users SET last_active_at = %s WHERE id = %s", (now_iso, uid))
        u["last_active_at"] = now_iso

        if u["role"] != "siswa":
            return 200, {"user": _public_user(u, now), "state": None}

        prog = db.fetchone("SELECT * FROM student_progress WHERE user_id = %s", (uid,))
        cur_badges = json.loads((prog or {}).get("badges_json") or "{}")
        cur_misi = json.loads((prog or {}).get("misi_json") or "{}")
        cur_dates = set(json.loads((prog or {}).get("streak_dates_json") or "[]"))

        # Merge misi & badges secara non-destruktif jika replace != True
        incoming_badges = body.get("badges")
        if isinstance(incoming_badges, dict):
            if body.get("replace"):
                cur_badges = incoming_badges
            else:
                in_sb = incoming_badges.get("sandbox") or {}
                cur_sb = cur_badges.get("sandbox") or {}
                for k, v in in_sb.items():
                    cur_sb[k] = max(int(cur_sb.get(k) or 0), int(v or 0))
                in_lat = incoming_badges.get("latihan") or {}
                cur_lat = cur_badges.get("latihan") or {}
                for k in ("sesi", "benar", "bestScore", "highCount", "perfectCount"):
                    cur_lat[k] = max(int(cur_lat.get(k) or 0), int(in_lat.get(k) or 0))
                merged_unlocked = dict(cur_badges.get("unlocked") or {})
                merged_unlocked.update(incoming_badges.get("unlocked") or {})
                merged_bab = sorted(set((cur_badges.get("babVisited") or []) + (incoming_badges.get("babVisited") or [])))
                cur_badges = {
                    "babVisited": merged_bab,
                    "latihan": cur_lat,
                    "streak": incoming_badges.get("streak") or cur_badges.get("streak") or {},
                    "sandbox": cur_sb,
                    "unlocked": merged_unlocked,
                    "lastLevel": max(int(cur_badges.get("lastLevel") or 1), int(incoming_badges.get("lastLevel") or 1))
                }

        incoming_misi = body.get("misi")
        if isinstance(incoming_misi, dict):
            for k, v in incoming_misi.items():
                if v:
                    cur_misi[k] = True

        # Tambahkan sesi latihan offline yang belum tersimpan di server
        incoming_sesi = body.get("sesi") or []
        incoming_details = body.get("details") or {}
        if isinstance(incoming_sesi, list):
            for s in incoming_sesi:
                if not isinstance(s, dict) or not s.get("bab"):
                    continue
                csid = str(s.get("id") or uuid.uuid4().hex)
                dup = db.fetchone("SELECT id FROM quiz_sessions WHERE user_id = %s AND client_sesi_id = %s", (uid, csid))
                if dup:
                    continue
                det = incoming_details.get(str(s.get("id"))) or s.get("rinci") or []
                tgl = str(s.get("tanggal") or _today_local_iso(now))[:10]
                cur_dates.add(tgl)
                db.execute(
                    """
                    INSERT INTO quiz_sessions(id, user_id, client_sesi_id, bab, bab_judul, tanggal, waktu, jumlah, benar, durasi, nilai, detail_json, created_at)
                    VALUES(%s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s)
                    """,
                    (
                        uuid.uuid4().hex, uid, csid, str(s["bab"]), str(s.get("bab_judul") or s["bab"]),
                        tgl, str(s.get("waktu") or _wib_time_str(now)),
                        int(s.get("jumlah") or 0), int(s.get("benar") or 0),
                        int(s.get("durasi") or 0), int(s.get("nilai") or 0),
                        json.dumps(det, ensure_ascii=False), now_iso
                    )
                )

        level_val = max(int((prog or {}).get("level") or 1), int(body.get("level") or 1))
        xp_val = max(int((prog or {}).get("xp") or 0), int(body.get("xp") or 0))
        if body.get("active_today"):
            cur_dates.add(_today_local_iso(now))

        db.execute(
            """
            UPDATE student_progress
            SET level = %s, xp = %s, badges_json = %s, misi_json = %s, streak_dates_json = %s, updated_at = %s
            WHERE user_id = %s
            """,
            (level_val, xp_val, json.dumps(cur_badges, ensure_ascii=False), json.dumps(cur_misi, ensure_ascii=False), json.dumps(sorted(cur_dates)), now_iso, uid)
        )
        _recompute_progress_summary(db, uid, now_utc=now)
        state = _hydrate_student_state(db, uid, now_utc=now)

    return 200, {"user": _public_user(u, now), "state": state}


# =========================================================================
# ENDPOINT LATIHAN & STATISTIK TERINTEGRASI AKUN
# =========================================================================

def handle_cloud_latihan(method: str, path: str, query: dict[str, list[str]], body: dict[str, Any], uid: str | None, db_override: Path | None = None, now_utc: datetime | None = None) -> tuple[int, dict[str, Any]]:
    now = _utc_now(now_utc)
    bab_data = _load_bab_data()
    bank = _load_soal_bank()

    if method == "GET" and path == "/api/bab":
        return 200, bab_data

    if method == "GET" and path == "/api/latihan/bab":
        counts: dict[str, int] = {}
        for s in bank.values():
            counts[s["bab"]] = counts.get(s["bab"], 0) + 1
        return 200, {
            "bab": [
                {"id": b["id"], "judul": b["judul"], "jumlah": counts[b["id"]]}
                for b in bab_data.get("bab", []) if b["id"] in counts
            ]
        }

    if method == "GET" and path == "/api/latihan/soal":
        import random
        bab_id = (query.get("bab") or [""])[0]
        pool = [s for s in bank.values() if s["bab"] == bab_id]
        if not pool:
            return 400, {"error": "Bab tidak ditemukan."}
        n = int((query.get("n") or ["5"])[0])
        n = 20 if n >= 20 else 10 if n >= 10 else 5
        chosen = random.sample(pool, min(n, len(pool)))
        return 200, {"soal": [{"id": s["id"], "sub": s["sub"], "soal": s["soal"], "opsi": s["opsi"]} for s in chosen]}

    if not uid:
        return 401, {"error": "Autentikasi diperlukan untuk mengakses data cloud siswa."}

    with _connect(db_override) as db:
        u = db.fetchone("SELECT id FROM users WHERE id = %s", (uid,))
        if not u:
            return 401, {"error": "Akun tidak ditemukan."}

        if method == "POST" and path == "/api/latihan/kirim":
            bab_id = str(body.get("bab") or "")
            jawaban = body.get("jawaban") or {}
            durasi = max(0, int(body.get("durasi") or 0))
            if not jawaban or any((bank.get(sid) or {}).get("bab") != bab_id for sid in jawaban):
                return 400, {"error": "Data jawaban tidak valid."}

            judul_map = {b["id"]: b["judul"] for b in bab_data.get("bab", [])}
            rinci = []
            benar = 0
            for sid, pilih_raw in jawaban.items():
                s = bank[sid]
                pilih = int(pilih_raw)
                ok = pilih == int(s["kunci"])
                if ok:
                    benar += 1
                rinci.append({
                    "id": sid, "sub": s["sub"], "soal": s["soal"], "opsi": s["opsi"],
                    "dipilih": pilih, "kunci": s["kunci"], "benar": ok, "bahas": s["bahas"]
                })

            tgl = _today_local_iso(now)
            wkt = _wib_time_str(now)
            now_iso = _iso_utc(now)
            nilai = round(100 * benar / len(rinci)) if rinci else 0
            sesi_id = uuid.uuid4().hex
            db.execute(
                """
                INSERT INTO quiz_sessions(id, user_id, client_sesi_id, bab, bab_judul, tanggal, waktu, jumlah, benar, durasi, nilai, detail_json, created_at)
                VALUES(%s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s)
                """,
                (sesi_id, uid, sesi_id, bab_id, judul_map.get(bab_id, bab_id), tgl, wkt, len(rinci), benar, durasi, nilai, json.dumps(rinci, ensure_ascii=False), now_iso)
            )
            db.execute("UPDATE users SET last_active_at = %s WHERE id = %s", (now_iso, uid))
            _recompute_progress_summary(db, uid, now_utc=now)
            sessions = db.fetchall("SELECT tanggal FROM quiz_sessions WHERE user_id = %s", (uid,))
            prog = db.fetchone("SELECT streak_dates_json FROM student_progress WHERE user_id = %s", (uid,))
            extra = json.loads((prog or {}).get("streak_dates_json") or "[]")
            st = _compute_streak_summary([x["tanggal"] for x in sessions] + extra, now_utc=now)
            return 200, {
                "sesi_id": sesi_id, "jumlah": len(rinci), "benar": benar,
                "nilai": nilai, "rinci": rinci, "streak": st
            }

        if method == "GET" and path == "/api/latihan/streak":
            bln = (query.get("bulan") or [None])[0]
            sessions = db.fetchall("SELECT tanggal FROM quiz_sessions WHERE user_id = %s", (uid,))
            prog = db.fetchone("SELECT streak_dates_json FROM student_progress WHERE user_id = %s", (uid,))
            extra = json.loads((prog or {}).get("streak_dates_json") or "[]")
            dates = [x["tanggal"] for x in sessions] + extra
            return 200, (_compute_streak_bulan(dates, bln, now_utc=now) if bln else _compute_streak_summary(dates, now_utc=now))

        if method == "GET" and path == "/api/latihan/review":
            sid = (query.get("sesi_id") or [None])[0]
            if sid:
                srow = db.fetchone(
                    "SELECT * FROM quiz_sessions WHERE user_id = %s AND (id = %s OR client_sesi_id = %s)",
                    (uid, sid, sid)
                )
                det = json.loads((srow or {}).get("detail_json") or "[]") if srow else []
                sesi_obj = {
                    "id": (srow.get("client_sesi_id") or srow["id"]),
                    "bab": srow["bab"], "bab_judul": srow["bab_judul"],
                    "tanggal": srow["tanggal"], "waktu": srow["waktu"],
                    "jumlah": int(srow["jumlah"]), "benar": int(srow["benar"]),
                    "durasi": int(srow["durasi"]), "nilai": int(srow["nilai"])
                } if srow else None
                return 200, {"sesi": sesi_obj, "soal": det}
            bab_f = (query.get("bab") or [None])[0]
            if bab_f:
                rows = db.fetchall(
                    "SELECT id, client_sesi_id, bab, bab_judul, tanggal, waktu, jumlah, benar, durasi, nilai FROM quiz_sessions WHERE user_id = %s AND bab = %s ORDER BY tanggal DESC, waktu DESC LIMIT 50",
                    (uid, bab_f)
                )
            else:
                rows = db.fetchall(
                    "SELECT id, client_sesi_id, bab, bab_judul, tanggal, waktu, jumlah, benar, durasi, nilai FROM quiz_sessions WHERE user_id = %s ORDER BY tanggal DESC, waktu DESC LIMIT 50",
                    (uid,)
                )
            return 200, {
                "sesi": [
                    {
                        "id": r.get("client_sesi_id") or r["id"],
                        "bab": r["bab"], "bab_judul": r["bab_judul"],
                        "tanggal": r["tanggal"], "waktu": r["waktu"],
                        "jumlah": int(r["jumlah"]), "benar": int(r["benar"]),
                        "durasi": int(r["durasi"]), "nilai": int(r["nilai"])
                    } for r in rows
                ]
            }

        if method == "GET" and path == "/api/statistik":
            bln = (query.get("bulan") or [None])[0]
            hari = int((query.get("hari") or ["30"])[0])
            sessions = db.fetchall("SELECT * FROM quiz_sessions WHERE user_id = %s", (uid,))
            prog = db.fetchone("SELECT streak_dates_json FROM student_progress WHERE user_id = %s", (uid,))
            extra = json.loads((prog or {}).get("streak_dates_json") or "[]")
            return 200, _build_statistik_for_sessions(sessions, extra_dates=extra, hari=hari, bulan=bln, now_utc=now)

    return 404, {"error": "Endpoint tidak ditemukan."}


# =========================================================================
# PANEL GURU: PANTAU SISWA, CARI NAMA, STREAK, LEVEL, & STATISTIK PER BAB
# =========================================================================

def teacher_list_students(guru_uid: str, query: dict[str, list[str]], db_override: Path | None = None, now_utc: datetime | None = None) -> tuple[int, dict[str, Any]]:
    now = _utc_now(now_utc)
    q_txt = str((query.get("q") or [""])[0]).strip().lower()
    kelas_f = str((query.get("kelas") or ["semua"])[0]).strip().lower()
    sort_by = str((query.get("sort") or ["aktif"])[0]).strip().lower()

    with _connect(db_override) as db:
        guru = db.fetchone("SELECT role FROM users WHERE id = %s", (guru_uid,))
        if not guru or guru["role"] != "guru":
            return 403, {"error": "Akses khusus akun Guru."}

        maintenance = run_retention_maintenance(db, now_utc=now)

        rows = db.fetchall(
            """
            SELECT u.*,
                   COALESCE(p.level, 1) AS level,
                   COALESCE(p.xp, 0) AS xp,
                   COALESCE(p.streak_saat_ini, 0) AS streak_saat_ini,
                   COALESCE(p.streak_terpanjang, 0) AS streak_terpanjang,
                   COALESCE(p.best_score, 0) AS best_score,
                   COALESCE(p.total_sesi, 0) AS total_sesi,
                   p.badges_json
            FROM users u
            LEFT JOIN student_progress p ON p.user_id = u.id
            WHERE u.role = %s
            """,
            ("siswa",)
        )

        # Hitung jumlah bab selesai & akurasi global tiap siswa dengan satu query agregat
        agg_rows = db.fetchall(
            """
            SELECT user_id,
                   COUNT(*) AS jml_sesi,
                   COALESCE(SUM(jumlah), 0) AS total_soal,
                   COALESCE(SUM(benar), 0) AS total_benar
            FROM quiz_sessions
            GROUP BY user_id
            """
        )
        agg_map = {r["user_id"]: r for r in agg_rows}

        summary = {"total": len(rows), "kelas_10": 0, "kelas_11": 0, "kelas_12": 0, "lulus": 0, "aktif_7_hari": 0}
        week_ago = now - timedelta(days=7)

        filtered = []
        for r in rows:
            if r["status"] == "lulus":
                summary["lulus"] += 1
            elif r.get("kelas") == 10:
                summary["kelas_10"] += 1
            elif r.get("kelas") == 11:
                summary["kelas_11"] += 1
            elif r.get("kelas") == 12:
                summary["kelas_12"] += 1

            last_dt = _parse_iso(r.get("last_active_at"))
            if last_dt and last_dt >= week_ago:
                summary["aktif_7_hari"] += 1

            if q_txt:
                hay = f"{r['nama']} {r['username']} {r.get('sekolah') or ''}".lower()
                if q_txt not in hay:
                    continue

            if kelas_f == "lulus" and r["status"] != "lulus":
                continue
            elif kelas_f in ("10", "11", "12") and (r["status"] == "lulus" or str(r.get("kelas")) != kelas_f):
                continue

            pub = _public_user(r, now)
            ag = agg_map.get(r["id"]) or {}
            tot_soal = int(ag.get("total_soal") or 0)
            tot_benar = int(ag.get("total_benar") or 0)
            try:
                unlocked_cnt = len(json.loads(r.get("badges_json") or "{}").get("unlocked") or {})
            except Exception:
                unlocked_cnt = 0

            pub.update({
                "level": int(r["level"]),
                "xp": int(r["xp"]),
                "streak_saat_ini": int(r["streak_saat_ini"]),
                "streak_terpanjang": int(r["streak_terpanjang"]),
                "best_score": int(r["best_score"]),
                "total_sesi": max(int(r["total_sesi"]), int(ag.get("jml_sesi") or 0)),
                "total_soal": tot_soal,
                "akurasi_total": round(100 * tot_benar / tot_soal) if tot_soal else None,
                "lencana_count": unlocked_cnt
            })
            filtered.append(pub)

        if sort_by == "level":
            filtered.sort(key=lambda x: (-x["level"], -x["xp"], x["nama"].lower()))
        elif sort_by == "streak":
            filtered.sort(key=lambda x: (-x["streak_saat_ini"], -x["streak_terpanjang"], x["nama"].lower()))
        elif sort_by == "nama":
            filtered.sort(key=lambda x: x["nama"].lower())
        else:
            filtered.sort(key=lambda x: x.get("last_active_at") or "", reverse=True)

    return 200, {"summary": summary, "siswa": filtered, "maintenance": maintenance}


def teacher_student_detail(guru_uid: str, student_id: str, db_override: Path | None = None, now_utc: datetime | None = None) -> tuple[int, dict[str, Any]]:
    now = _utc_now(now_utc)
    with _connect(db_override) as db:
        guru = db.fetchone("SELECT role FROM users WHERE id = %s", (guru_uid,))
        if not guru or guru["role"] != "guru":
            return 403, {"error": "Akses khusus akun Guru."}

        u = db.fetchone("SELECT * FROM users WHERE id = %s AND role = %s", (student_id, "siswa"))
        if not u:
            return 404, {"error": "Siswa tidak ditemukan."}

        prog = db.fetchone("SELECT * FROM student_progress WHERE user_id = %s", (student_id,))
        sessions = db.fetchall(
            "SELECT * FROM quiz_sessions WHERE user_id = %s ORDER BY tanggal DESC, waktu DESC LIMIT 200",
            (student_id,)
        )
        try:
            extra_dates = json.loads((prog or {}).get("streak_dates_json") or "[]")
        except Exception:
            extra_dates = []
        try:
            badges_obj = json.loads((prog or {}).get("badges_json") or "{}")
        except Exception:
            badges_obj = {}
        try:
            misi_obj = json.loads((prog or {}).get("misi_json") or "{}")
        except Exception:
            misi_obj = {}

        stat = _build_statistik_for_sessions(sessions, extra_dates=extra_dates, hari=90, now_utc=now)

        pub = _public_user(u, now)
        pub.update({
            "level": int((prog or {}).get("level") or 1),
            "xp": int((prog or {}).get("xp") or 0),
            "streak_saat_ini": int((prog or {}).get("streak_saat_ini") or stat["streak"]["saat_ini"]),
            "streak_terpanjang": max(int((prog or {}).get("streak_terpanjang") or 0), stat["streak"]["terpanjang"]),
            "best_score": int((prog or {}).get("best_score") or 0),
            "total_sesi": len(sessions),
            "misi_selesai": len([v for v in misi_obj.values() if v]),
            "lencana_terbuka": sorted((badges_obj.get("unlocked") or {}).keys())
        })

        riwayat_ringkas = [
            {
                "id": s.get("client_sesi_id") or s["id"],
                "bab": s["bab"], "bab_judul": s["bab_judul"],
                "tanggal": s["tanggal"], "waktu": s["waktu"],
                "jumlah": int(s["jumlah"]), "benar": int(s["benar"]),
                "nilai": int(s["nilai"]), "durasi": int(s["durasi"])
            } for s in sessions[:15]
        ]

    return 200, {"siswa": pub, "statistik": stat, "riwayat": riwayat_ringkas}


def teacher_update_student_status(guru_uid: str, body: dict[str, Any], db_override: Path | None = None, now_utc: datetime | None = None) -> tuple[int, dict[str, Any]]:
    now = _utc_now(now_utc)
    now_iso = _iso_utc(now)
    student_id = str(body.get("student_id") or "")
    action = str(body.get("action") or "").strip().lower()

    with _connect(db_override) as db:
        guru = db.fetchone("SELECT role FROM users WHERE id = %s", (guru_uid,))
        if not guru or guru["role"] != "guru":
            return 403, {"error": "Akses khusus akun Guru."}

        u = db.fetchone("SELECT * FROM users WHERE id = %s AND role = %s", (student_id, "siswa"))
        if not u:
            return 404, {"error": "Siswa tidak ditemukan."}

        if action == "lulus":
            db.execute(
                "UPDATE users SET status = %s, kelas = %s, graduated_at = %s WHERE id = %s",
                ("lulus", 0, now_iso, student_id)
            )
        elif action == "naik_kelas":
            cur_k = int(u.get("kelas") or 10)
            if u["status"] == "lulus" or cur_k >= 12:
                db.execute(
                    "UPDATE users SET status = %s, kelas = %s, graduated_at = %s WHERE id = %s",
                    ("lulus", 0, u.get("graduated_at") or now_iso, student_id)
                )
            else:
                db.execute("UPDATE users SET kelas = %s, status = %s, graduated_at = NULL WHERE id = %s", (cur_k + 1, "aktif", student_id))
        elif action == "set_kelas":
            try:
                nk = int(body.get("kelas"))
            except Exception:
                return 400, {"error": "Kelas harus 10, 11, atau 12."}
            if nk not in (10, 11, 12):
                return 400, {"error": "Kelas harus 10, 11, atau 12."}
            db.execute("UPDATE users SET kelas = %s, status = %s, graduated_at = NULL WHERE id = %s", (nk, "aktif", student_id))
        else:
            return 400, {"error": "Aksi tidak dikenali."}

        updated = db.fetchone("SELECT * FROM users WHERE id = %s", (student_id,))
    return 200, {"siswa": _public_user(updated, now)}


# =========================================================================
# UNIFIED HTTP API ROUTER (VERCEL + SERVER.PY LOKAL)
# =========================================================================

CLOUD_ROUTES = {
    "/api/health",
    "/api/auth/register",
    "/api/auth/login",
    "/api/auth/me",
    "/api/auth/profile",
    "/api/sync/progress",
    "/api/guru/siswa",
    "/api/guru/siswa/detail",
    "/api/guru/siswa/status",
    "/api/guru/maintenance",
    "/api/cron/retention",
    "/api/cron",
}


def is_cloud_route(path: str) -> bool:
    return path in CLOUD_ROUTES


def handle_api_request(
    method: str,
    path: str,
    raw_query: str = "",
    headers: dict[str, str] | None = None,
    body_bytes: bytes = b"",
    db_override: Path | None = None,
    now_utc: datetime | None = None
) -> tuple[int, dict[str, Any]]:
    headers = headers or {}
    query = parse_qs(raw_query)

    body: dict[str, Any] = {}
    if body_bytes:
        try:
            body = json.loads(body_bytes.decode("utf-8"))
        except Exception:
            return 400, {"error": "Body JSON tidak valid."}

    if method == "GET" and path == "/api/health":
        db_mode = "postgres" if (_get_db_url() and not db_override) else "sqlite"
        return 200, {"ok": True, "database": db_mode, "academic_year": current_academic_year(now_utc)}

    if method == "POST" and path == "/api/auth/register":
        return register_user(body, db_override=db_override, now_utc=now_utc)

    if method == "POST" and path == "/api/auth/login":
        return login_user(body, db_override=db_override, now_utc=now_utc)

    if method == "GET" and path in ("/api/cron/retention", "/api/cron"):
        cron_sec = os.environ.get("CRON_SECRET", "").strip()
        if cron_sec:
            auth = ""
            for k, v in headers.items():
                if k.lower() == "authorization":
                    auth = v.strip()
            if auth != f"Bearer {cron_sec}":
                return 401, {"error": "Unauthorized cron request."}
        with _connect(db_override) as db:
            res = run_retention_maintenance(db, now_utc=now_utc)
        return 200, res

    # Cek Bearer token untuk rute terproteksi & latihan ber-akun
    token = _extract_bearer(headers)
    uid: str | None = None
    if token:
        with _connect(db_override) as db:
            claims = _verify_token(db, token, now_utc=now_utc)
            if claims:
                uid = claims.get("uid")

    if path == "/api/auth/me" and method == "GET":
        if not uid:
            return 401, {"error": "Belum masuk akun."}
        return get_me(uid, db_override=db_override, now_utc=now_utc)

    if path == "/api/auth/profile" and method == "POST":
        if not uid:
            return 401, {"error": "Belum masuk akun."}
        return update_my_profile(uid, body, db_override=db_override, now_utc=now_utc)

    if path == "/api/sync/progress" and method == "POST":
        if not uid:
            return 401, {"error": "Belum masuk akun."}
        return sync_student_progress(uid, body, db_override=db_override, now_utc=now_utc)

    if path == "/api/guru/siswa" and method == "GET":
        if not uid:
            return 401, {"error": "Belum masuk akun."}
        return teacher_list_students(uid, query, db_override=db_override, now_utc=now_utc)

    if path == "/api/guru/siswa/detail" and method == "GET":
        if not uid:
            return 401, {"error": "Belum masuk akun."}
        sid = str((query.get("id") or [""])[0])
        return teacher_student_detail(uid, sid, db_override=db_override, now_utc=now_utc)

    if path == "/api/guru/siswa/status" and method == "POST":
        if not uid:
            return 401, {"error": "Belum masuk akun."}
        return teacher_update_student_status(uid, body, db_override=db_override, now_utc=now_utc)

    if path == "/api/guru/maintenance" and method == "POST":
        if not uid:
            return 401, {"error": "Belum masuk akun."}
        with _connect(db_override) as db:
            guru = db.fetchone("SELECT role FROM users WHERE id = %s", (uid,))
            if not guru or guru["role"] != "guru":
                return 403, {"error": "Akses khusus akun Guru."}
            res = run_retention_maintenance(db, now_utc=now_utc)
        return 200, res

    if path == "/api/bab" or path.startswith("/api/latihan/") or path == "/api/statistik":
        return handle_cloud_latihan(method, path, query, body, uid, db_override=db_override, now_utc=now_utc)

    return 404, {"error": "Endpoint API tidak ditemukan."}


# =========================================================================
# VERCEL WSGI ENTRYPOINT MANDIRI
# =========================================================================
import mimetypes

CORS_HEADERS = [
    ("Access-Control-Allow-Origin", "*"),
    ("Access-Control-Allow-Methods", "GET, POST, OPTIONS"),
    ("Access-Control-Allow-Headers", "Content-Type, Authorization"),
]


def _extract_headers(environ: dict) -> dict[str, str]:
    hdrs: dict[str, str] = {}
    for k, v in environ.items():
        if k.startswith("HTTP_"):
            hdrs[k[5:].replace("_", "-").title()] = str(v)
        elif k in ("CONTENT_TYPE", "CONTENT_LENGTH") and v:
            hdrs[k.replace("_", "-").title()] = str(v)
    return hdrs


def _serve_static_fallback(req_path: str):
    rel = req_path.lstrip("/") or "index.html"
    for base in (ROOT_DIR / "public", ROOT_DIR / "static"):
        if not base.is_dir():
            continue
        target = (base / rel).resolve()
        try:
            target.relative_to(base.resolve())
        except ValueError:
            continue
        if target.is_dir():
            target = target / "index.html"
        if not target.is_file():
            if "." in Path(rel).name:
                continue
            target = base / "index.html"
        if target.is_file():
            ctype, _ = mimetypes.guess_type(str(target))
            if target.suffix == ".js":
                ctype = "application/javascript; charset=utf-8"
            elif target.suffix == ".css":
                ctype = "text/css; charset=utf-8"
            elif target.suffix == ".json":
                ctype = "application/json; charset=utf-8"
            elif target.suffix == ".html":
                ctype = "text/html; charset=utf-8"
            return ctype or "application/octet-stream", target.read_bytes()
    return None


def application(environ, start_response):
    method = str(environ.get("REQUEST_METHOD", "GET")).upper()
    path = str(environ.get("PATH_INFO", "/") or "/")
    raw_query = str(environ.get("QUERY_STRING", "") or "")

    if method == "OPTIONS":
        start_response("204 No Content", CORS_HEADERS + [("Content-Length", "0")])
        return [b""]

    if method == "GET" and not path.startswith("/api/") and path != "/api":
        static_res = _serve_static_fallback(path)
        if static_res is not None:
            ctype, raw = static_res
            start_response(
                "200 OK",
                [
                    ("Content-Type", ctype),
                    ("Content-Length", str(len(raw))),
                    ("Access-Control-Allow-Origin", "*"),
                ],
            )
            return [raw]

    try:
        clen = int(environ.get("CONTENT_LENGTH") or 0)
    except ValueError:
        clen = 0
    body = environ["wsgi.input"].read(clen) if (clen > 0 and "wsgi.input" in environ) else b""
    hdrs = _extract_headers(environ)

    try:
        status_code, payload = handle_api_request(
            method=method,
            path=path,
            raw_query=raw_query,
            headers=hdrs,
            body_bytes=body,
        )
    except Exception as exc:
        status_code = 500
        payload = {"error": f"Server error: {exc}"}

    reasons = {200: "OK", 201: "Created", 204: "No Content", 400: "Bad Request", 401: "Unauthorized", 403: "Forbidden", 404: "Not Found", 409: "Conflict", 500: "Internal Server Error"}
    status_line = f"{status_code} {reasons.get(status_code, 'OK')}"
    raw = json.dumps(payload, ensure_ascii=False).encode("utf-8")
    start_response(
        status_line,
        [
            ("Content-Type", "application/json; charset=utf-8"),
            ("Content-Length", str(len(raw))),
            ("Cache-Control", "no-store"),
        ] + CORS_HEADERS,
    )
    return [raw]


app = application
