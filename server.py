"""Server Laboratorium Fisika Interaktif (hanya memakai pustaka bawaan Python).

Jalankan:  python server.py            lalu buka http://127.0.0.1:8000
Pilihan :  python server.py --port 9000
"""
import argparse
import json
import webbrowser
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import parse_qs, urlparse

from fisika import cloud, dinamika, gjb, glbb, gva, latihan, optik, parabola, termodinamika, listrik, fluida, tegar, gelombang, usaha
from fisika.bab import (
    SUB_BAB_USAHA,
    PARAMETER_USAHA_GAYA,
    PARAMETER_ENERGI_KINETIK,
    PARAMETER_ENERGI_POTENSIAL,
    PARAMETER_KEKEKALAN_ENERGI,
    PARAMETER_DAYA_EFISIENSI,
    SUB_BAB_GELOMBANG,
    PARAMETER_BERJALAN,
    PARAMETER_STASIONER,
    PARAMETER_RESONANSI,
    PARAMETER_DOPPLER,
    PARAMETER_INTENSITAS,
    SUB_BAB_TEGAR,
    PARAMETER_TORSI,
    PARAMETER_MOMEN_INERSIA,
    PARAMETER_TITIK_BERAT,
    PARAMETER_DINAMIKA_ROTASI,
    PARAMETER_KESEIMBANGAN,
    SUB_BAB_FLUIDA,
    PARAMETER_HIDROSTATIS,
    PARAMETER_PASCAL,
    PARAMETER_ARCHIMEDES,
    PARAMETER_KONTINUITAS,
    PARAMETER_BERNOULLI,
    SUB_BAB_OPTIK,
    PARAMETER_CERMIN,
    PARAMETER_LENSA,
    PARAMETER_ALAT_OPTIK,
    PARAMETER_OPTIK_FISIS,
    PARAMETER_POLARISASI,
    SUB_BAB_LISTRIK,
    PARAMETER_LISTRIK_STATIS,
    PARAMETER_KAPASITOR,
    PARAMETER_OHM,
    PARAMETER_RANGKAIAN,
    PARAMETER_DAYA,
    DAFTAR_BAB,
    PARAMETER_BIDANG_MIRING,
    PARAMETER_GJB,
    PARAMETER_GLBB,
    PARAMETER_GVA,
    PARAMETER_KATROL,
    PARAMETER_LENTING_SEBAGIAN,
    PARAMETER_LENTING_SEMPURNA,
    PARAMETER_NEWTON1,
    PARAMETER_NEWTON2,
    PARAMETER_NEWTON3,
    PARAMETER_PARABOLA,
    PARAMETER_TALI,
    PARAMETER_TIDAK_LENTING,
    SUB_BAB_DINAMIKA,
    SUB_BAB_KINEMATIKA,
    SUB_BAB_TERMODINAMIKA,
    PARAMETER_SUHU_KALOR,
    PARAMETER_HUKUM_TERMO,
    PARAMETER_GAS_IDEAL,
    PARAMETER_MESIN_CARNOT,
    PARAMETER_PENERAPAN_TERMO,
)

FOLDER_STATIS = Path(__file__).parent / "static"


def ambil_angka(query: dict, spek: dict) -> float:
    """Membaca satu parameter dari URL, lalu membatasinya ke rentang yang diizinkan."""
    try:
        nilai = float(query.get(spek["k"], [spek["awal"]])[0])
    except (ValueError, IndexError, TypeError):
        nilai = spek["awal"]
    return max(spek["min"], min(spek["max"], nilai))


class Penangan(SimpleHTTPRequestHandler):
    def do_OPTIONS(self):
        self.send_response(204)
        self.send_header("Access-Control-Allow-Origin", "*")
        self.send_header("Access-Control-Allow-Methods", "GET, POST, OPTIONS")
        self.send_header("Access-Control-Allow-Headers", "Content-Type, Authorization")
        self.end_headers()

    def _punya_token(self) -> bool:
        return bool(self.headers.get("Authorization", "").strip())

    def _tangani_cloud(self, method: str, url, body_bytes: bytes = b""):
        hdrs = {k: v for k, v in self.headers.items()}
        status, payload = cloud.handle_api_request(
            method=method,
            path=url.path,
            raw_query=url.query,
            headers=hdrs,
            body_bytes=body_bytes
        )
        self.kirim_json(payload, status=status)

    def do_GET(self):
        url = urlparse(self.path)
        if cloud.is_cloud_route(url.path) or (
            self._punya_token() and (url.path.startswith("/api/latihan/") or url.path == "/api/statistik")
        ):
            self._tangani_cloud("GET", url)
        elif url.path.startswith("/api/latihan/") or url.path == "/api/statistik":
            self.api_latihan(url)
        elif url.path == "/api/bab":
            self.kirim_json({
                "bab": DAFTAR_BAB,
                "sub_bab": SUB_BAB_KINEMATIKA,
                "parameter_glbb": PARAMETER_GLBB,
                "parameter_gjb": PARAMETER_GJB,
                "parameter_gva": PARAMETER_GVA,
                "parameter_parabola": PARAMETER_PARABOLA,
                "sub_bab_dinamika": SUB_BAB_DINAMIKA,
                "parameter_newton1": PARAMETER_NEWTON1,
                "parameter_newton2": PARAMETER_NEWTON2,
                "parameter_newton3": PARAMETER_NEWTON3,
                "parameter_bidang_miring": PARAMETER_BIDANG_MIRING,
                "parameter_tali": PARAMETER_TALI,
                "parameter_katrol": PARAMETER_KATROL,
                "parameter_lenting_sempurna": PARAMETER_LENTING_SEMPURNA,
                "parameter_lenting_sebagian": PARAMETER_LENTING_SEBAGIAN,
                "parameter_tidak_lenting": PARAMETER_TIDAK_LENTING,
                "sub_bab_termodinamika": SUB_BAB_TERMODINAMIKA,
                "parameter_suhu_kalor": PARAMETER_SUHU_KALOR,
                "parameter_hukum_termo": PARAMETER_HUKUM_TERMO,
                "parameter_gas_ideal": PARAMETER_GAS_IDEAL,
                "parameter_mesin_carnot": PARAMETER_MESIN_CARNOT,
                "parameter_penerapan_termo": PARAMETER_PENERAPAN_TERMO,
                "sub_bab_optik": SUB_BAB_OPTIK,
                "parameter_cermin": PARAMETER_CERMIN,
                "parameter_lensa": PARAMETER_LENSA,
                "parameter_alat_optik": PARAMETER_ALAT_OPTIK,
                "parameter_optik_fisis": PARAMETER_OPTIK_FISIS,
                "parameter_polarisasi": PARAMETER_POLARISASI,
                "sub_bab_listrik": SUB_BAB_LISTRIK,
                "parameter_listrik_statis": PARAMETER_LISTRIK_STATIS,
                "parameter_kapasitor": PARAMETER_KAPASITOR,
                "parameter_ohm": PARAMETER_OHM,
                "parameter_rangkaian": PARAMETER_RANGKAIAN,
                "parameter_daya": PARAMETER_DAYA,
                "sub_bab_fluida": SUB_BAB_FLUIDA,
                "parameter_hidrostatis": PARAMETER_HIDROSTATIS,
                "parameter_pascal": PARAMETER_PASCAL,
                "parameter_archimedes": PARAMETER_ARCHIMEDES,
                "parameter_kontinuitas": PARAMETER_KONTINUITAS,
                "parameter_bernoulli": PARAMETER_BERNOULLI,
                "sub_bab_tegar": SUB_BAB_TEGAR,
                "parameter_torsi": PARAMETER_TORSI,
                "parameter_momen_inersia": PARAMETER_MOMEN_INERSIA,
                "parameter_titik_berat": PARAMETER_TITIK_BERAT,
                "parameter_dinamika_rotasi": PARAMETER_DINAMIKA_ROTASI,
                "parameter_keseimbangan": PARAMETER_KESEIMBANGAN,
                "sub_bab_gelombang": SUB_BAB_GELOMBANG,
                "parameter_berjalan": PARAMETER_BERJALAN,
                "parameter_stasioner": PARAMETER_STASIONER,
                "parameter_resonansi": PARAMETER_RESONANSI,
                "parameter_doppler": PARAMETER_DOPPLER,
                "parameter_intensitas": PARAMETER_INTENSITAS,
                "sub_bab_usaha": SUB_BAB_USAHA,
                "parameter_usaha_gaya": PARAMETER_USAHA_GAYA,
                "parameter_energi_kinetik": PARAMETER_ENERGI_KINETIK,
                "parameter_energi_potensial": PARAMETER_ENERGI_POTENSIAL,
                "parameter_kekekalan_energi": PARAMETER_KEKEKALAN_ENERGI,
                "parameter_daya_efisiensi": PARAMETER_DAYA_EFISIENSI,
            })
        elif url.path == "/api/usaha/sub_bab_list":
            self.kirim_json({"sub_bab": SUB_BAB_USAHA})
        elif url.path == "/api/usaha/usaha_gaya/analogi":
            q = parse_qs(url.query)
            F, theta, s, m, mu = (ambil_angka(q, sp) for sp in PARAMETER_USAHA_GAYA)
            self.kirim_json({"durasi": 5.0, "html": usaha.usaha_gaya_analogi_html(F, theta, s, m, mu)})
        elif url.path == "/api/usaha/energi_kinetik/analogi":
            q = parse_qs(url.query)
            m, v0, F, s = (ambil_angka(q, sp) for sp in PARAMETER_ENERGI_KINETIK)
            self.kirim_json({"durasi": 5.0, "html": usaha.energi_kinetik_analogi_html(m, v0, F, s)})
        elif url.path == "/api/usaha/energi_potensial/analogi":
            q = parse_qs(url.query)
            mode, m, h, k, x = (ambil_angka(q, sp) for sp in PARAMETER_ENERGI_POTENSIAL)
            self.kirim_json({"durasi": 5.0, "html": usaha.energi_potensial_analogi_html(mode, m, h, k, x)})
        elif url.path == "/api/usaha/kekekalan_energi/analogi":
            q = parse_qs(url.query)
            m, h1, v1, h2, mu = (ambil_angka(q, sp) for sp in PARAMETER_KEKEKALAN_ENERGI)
            self.kirim_json({"durasi": 5.0, "html": usaha.kekekalan_energi_analogi_html(m, h1, v1, h2, mu)})
        elif url.path == "/api/usaha/daya_efisiensi/analogi":
            q = parse_qs(url.query)
            m, h, t, P_in = (ambil_angka(q, sp) for sp in PARAMETER_DAYA_EFISIENSI)
            self.kirim_json({"durasi": 5.0, "html": usaha.daya_efisiensi_analogi_html(m, h, t, P_in)})
        elif url.path == "/api/gelombang/sub_bab_list":
            self.kirim_json({"sub_bab": SUB_BAB_GELOMBANG})
        elif url.path == "/api/gelombang/berjalan/analogi":
            q = parse_qs(url.query)
            A, f, lam, arah = (ambil_angka(q, sp) for sp in PARAMETER_BERJALAN)
            self.kirim_json({"durasi": 5.0, "html": gelombang.berjalan_analogi_html(A, f, lam, arah)})
        elif url.path == "/api/gelombang/stasioner/analogi":
            q = parse_qs(url.query)
            A, n, L, ujung = (ambil_angka(q, sp) for sp in PARAMETER_STASIONER)
            self.kirim_json({"durasi": 5.0, "html": gelombang.stasioner_analogi_html(A, n, L, ujung)})
        elif url.path == "/api/gelombang/resonansi/analogi":
            q = parse_qs(url.query)
            tipe, n, L, T = (ambil_angka(q, sp) for sp in PARAMETER_RESONANSI)
            self.kirim_json({"durasi": 5.0, "html": gelombang.resonansi_analogi_html(tipe, n, L, T)})
        elif url.path == "/api/gelombang/doppler/analogi":
            q = parse_qs(url.query)
            vs, vp, fs, mode = (ambil_angka(q, sp) for sp in PARAMETER_DOPPLER)
            self.kirim_json({"durasi": 5.0, "html": gelombang.doppler_analogi_html(vs, vp, fs, mode)})
        elif url.path == "/api/gelombang/intensitas/analogi":
            q = parse_qs(url.query)
            P, r, N = (ambil_angka(q, sp) for sp in PARAMETER_INTENSITAS)
            self.kirim_json({"durasi": 5.0, "html": gelombang.intensitas_analogi_html(P, r, N)})
        elif url.path == "/api/tegar/sub_bab_list":
            self.kirim_json({"sub_bab": SUB_BAB_TEGAR})
        elif url.path == "/api/tegar/torsi/analogi":
            q = parse_qs(url.query)
            F, r, theta = (ambil_angka(q, sp) for sp in PARAMETER_TORSI)
            self.kirim_json({"durasi": 5.0, "html": tegar.torsi_analogi_html(F, r, theta)})
        elif url.path == "/api/tegar/momen_inersia/analogi":
            q = parse_qs(url.query)
            M, R, k = (ambil_angka(q, sp) for sp in PARAMETER_MOMEN_INERSIA)
            self.kirim_json({"durasi": 5.0, "html": tegar.momen_inersia_analogi_html(M, R, k)})
        elif url.path == "/api/tegar/titik_berat/analogi":
            q = parse_qs(url.query)
            m1, x1, m2, x2 = (ambil_angka(q, sp) for sp in PARAMETER_TITIK_BERAT)
            self.kirim_json({"durasi": 5.0, "html": tegar.titik_berat_analogi_html(m1, x1, m2, x2)})
        elif url.path == "/api/tegar/dinamika_rotasi/analogi":
            q = parse_qs(url.query)
            theta, M, k = (ambil_angka(q, sp) for sp in PARAMETER_DINAMIKA_ROTASI)
            self.kirim_json({"durasi": 5.0, "html": tegar.dinamika_rotasi_analogi_html(theta, M, k)})
        elif url.path == "/api/tegar/keseimbangan/analogi":
            q = parse_qs(url.query)
            theta, Mt, Mo, pos = (ambil_angka(q, sp) for sp in PARAMETER_KESEIMBANGAN)
            self.kirim_json({"durasi": 5.0, "html": tegar.keseimbangan_analogi_html(theta, Mt, Mo, pos)})
        elif url.path == "/api/fluida/sub_bab_list":
            self.kirim_json({"sub_bab": SUB_BAB_FLUIDA})
        elif url.path == "/api/fluida/hidrostatis/analogi":
            q = parse_qs(url.query)
            h, rho, P0 = (ambil_angka(q, sp) for sp in PARAMETER_HIDROSTATIS)
            self.kirim_json({"durasi": 5.0, "html": fluida.hidrostatis_analogi_html(h, rho, P0)})
        elif url.path == "/api/fluida/pascal/analogi":
            q = parse_qs(url.query)
            F1, d1, d2 = (ambil_angka(q, sp) for sp in PARAMETER_PASCAL)
            self.kirim_json({"durasi": 5.0, "html": fluida.pascal_analogi_html(F1, d1, d2)})
        elif url.path == "/api/fluida/archimedes/analogi":
            q = parse_qs(url.query)
            rho_b, rho_f, V = (ambil_angka(q, sp) for sp in PARAMETER_ARCHIMEDES)
            self.kirim_json({"durasi": 5.0, "html": fluida.archimedes_analogi_html(rho_b, rho_f, V)})
        elif url.path == "/api/fluida/kontinuitas/analogi":
            q = parse_qs(url.query)
            d1, d2, v1 = (ambil_angka(q, sp) for sp in PARAMETER_KONTINUITAS)
            self.kirim_json({"durasi": 5.0, "html": fluida.kontinuitas_analogi_html(d1, d2, v1)})
        elif url.path == "/api/fluida/bernoulli/analogi":
            q = parse_qs(url.query)
            d1, d2, v1 = (ambil_angka(q, sp) for sp in PARAMETER_BERNOULLI)
            self.kirim_json({"durasi": 5.0, "html": fluida.bernoulli_analogi_html(d1, d2, v1)})
        elif url.path == "/api/optik/sub_bab_list":
            self.kirim_json({"sub_bab": SUB_BAB_OPTIK})
        elif url.path == "/api/optik/cermin/analogi":
            q = parse_qs(url.query)
            s, f = (ambil_angka(q, sp) for sp in PARAMETER_CERMIN)
            self.kirim_json({"durasi": 5.0, "html": optik.cermin_analogi_html(s, f)})
        elif url.path == "/api/optik/lensa/analogi":
            q = parse_qs(url.query)
            s, f = (ambil_angka(q, sp) for sp in PARAMETER_LENSA)
            self.kirim_json({"durasi": 5.0, "html": optik.lensa_analogi_html(s, f)})
        elif url.path == "/api/optik/alat_optik/analogi":
            q = parse_qs(url.query)
            alat, sn, f_alat = (ambil_angka(q, sp) for sp in PARAMETER_ALAT_OPTIK)
            self.kirim_json({"durasi": 5.0, "html": optik.alat_optik_analogi_html(alat, sn, f_alat)})
        elif url.path == "/api/optik/optik_fisis/analogi":
            q = parse_qs(url.query)
            lam, d, L = (ambil_angka(q, sp) for sp in PARAMETER_OPTIK_FISIS)
            self.kirim_json({"durasi": 5.0, "html": optik.optik_fisis_analogi_html(lam, d, L)})
        elif url.path == "/api/optik/polarisasi/analogi":
            q = parse_qs(url.query)
            I0, theta = (ambil_angka(q, sp) for sp in PARAMETER_POLARISASI)
            self.kirim_json({"durasi": 5.0, "html": optik.polarisasi_analogi_html(I0, theta)})
        elif url.path == "/api/listrik/sub_bab_list":
            self.kirim_json({"sub_bab": SUB_BAB_LISTRIK})
        elif url.path == "/api/listrik/listrik_statis/analogi":
            q = parse_qs(url.query)
            q1, q2, r = (ambil_angka(q, sp) for sp in PARAMETER_LISTRIK_STATIS)
            self.kirim_json({"durasi": 5.0, "html": listrik.listrik_statis_analogi_html(q1, q2, r)})
        elif url.path == "/api/listrik/kapasitor/analogi":
            q = parse_qs(url.query)
            A, d, V = (ambil_angka(q, sp) for sp in PARAMETER_KAPASITOR)
            self.kirim_json({"durasi": 5.0, "html": listrik.kapasitor_analogi_html(A, d, V)})
        elif url.path == "/api/listrik/hukum_ohm/analogi":
            q = parse_qs(url.query)
            V, R, L = (ambil_angka(q, sp) for sp in PARAMETER_OHM)
            self.kirim_json({"durasi": 5.0, "html": listrik.hukum_ohm_analogi_html(V, R, L)})
        elif url.path == "/api/listrik/rangkaian/analogi":
            q = parse_qs(url.query)
            mode, r1, r2, vs = (ambil_angka(q, sp) for sp in PARAMETER_RANGKAIAN)
            self.kirim_json({"durasi": 5.0, "html": listrik.rangkaian_analogi_html(mode, r1, r2, vs)})
        elif url.path == "/api/listrik/daya_listrik/analogi":
            q = parse_qs(url.query)
            V, I, t = (ambil_angka(q, sp) for sp in PARAMETER_DAYA)
            self.kirim_json({"durasi": 5.0, "html": listrik.daya_listrik_analogi_html(V, I, t)})
        elif url.path == "/api/termodinamika/sub_bab_list":
            self.kirim_json({"sub_bab": SUB_BAB_TERMODINAMIKA})
        elif url.path == "/api/termodinamika/suhu_kalor/analogi":
            q = parse_qs(url.query)
            m1, t1, m2, t2 = (ambil_angka(q, s) for s in PARAMETER_SUHU_KALOR)
            self.kirim_json({"durasi": 6.0, "html": termodinamika.suhu_kalor_analogi_html(m1, t1, m2, t2)})
        elif url.path == "/api/termodinamika/hukum_termo/analogi":
            q = parse_qs(url.query)
            Q, W, T0 = (ambil_angka(q, s) for s in PARAMETER_HUKUM_TERMO)
            self.kirim_json({"durasi": 6.0, "html": termodinamika.hukum_termo_analogi_html(Q, W, T0)})
        elif url.path == "/api/termodinamika/gas_ideal/analogi":
            q = parse_qs(url.query)
            proses, P1, V1, T1 = (ambil_angka(q, s) for s in PARAMETER_GAS_IDEAL)
            self.kirim_json({"durasi": 6.0, "html": termodinamika.gas_ideal_analogi_html(proses, P1, V1, T1)})
        elif url.path == "/api/termodinamika/mesin_carnot/analogi":
            q = parse_qs(url.query)
            Th, Tc, Qh = (ambil_angka(q, s) for s in PARAMETER_MESIN_CARNOT)
            self.kirim_json({"durasi": 8.0, "html": termodinamika.mesin_carnot_analogi_html(Th, Tc, Qh)})
        elif url.path == "/api/termodinamika/penerapan_termo/analogi":
            q = parse_qs(url.query)
            sistem, Win, Tc, Th = (ambil_angka(q, s) for s in PARAMETER_PENERAPAN_TERMO)
            self.kirim_json({"durasi": 6.0, "html": termodinamika.penerapan_termo_analogi_html(sistem, Win, Tc, Th)})
        elif url.path == "/api/dinamika/sub_bab_list":
            self.kirim_json({"sub_bab": SUB_BAB_DINAMIKA})
        elif url.path == "/api/dinamika/newton1/analogi":
            q = parse_qs(url.query)
            v0, m, T = (ambil_angka(q, s) for s in PARAMETER_NEWTON1)
            self.kirim_json({"durasi": T, "html": dinamika.newton1_analogi_html(v0, m, T)})
        elif url.path == "/api/dinamika/newton2/analogi":
            q = parse_qs(url.query)
            F, m, T = (ambil_angka(q, s) for s in PARAMETER_NEWTON2)
            self.kirim_json({"durasi": T, "html": dinamika.newton2_analogi_html(F, m, T)})
        elif url.path == "/api/dinamika/newton3/analogi":
            q = parse_qs(url.query)
            F, m1, T = (ambil_angka(q, s) for s in PARAMETER_NEWTON3)
            self.kirim_json({"durasi": T, "html": dinamika.newton3_analogi_html(F, m1, T)})
        elif url.path == "/api/dinamika/bidang_miring/analogi":
            q = parse_qs(url.query)
            m, sudut, mu, L = (ambil_angka(q, s) for s in PARAMETER_BIDANG_MIRING)
            a = dinamika.bidang_miring_percepatan(m, sudut, mu)
            dur = dinamika.bidang_miring_durasi(L, a)
            self.kirim_json({"durasi": dur, "html": dinamika.bidang_miring_analogi_html(m, sudut, mu, L)})
        elif url.path == "/api/dinamika/tali/analogi":
            q = parse_qs(url.query)
            m1, m2, F, T = (ambil_angka(q, s) for s in PARAMETER_TALI)
            self.kirim_json({"durasi": T, "html": dinamika.tali_analogi_html(m1, m2, F, T)})
        elif url.path == "/api/dinamika/katrol/analogi":
            q = parse_qs(url.query)
            m1, m2, h, g = (ambil_angka(q, s) for s in PARAMETER_KATROL)
            a = dinamika.katrol_percepatan(m1, m2, g)
            dur = dinamika.katrol_durasi(h, a)
            self.kirim_json({"durasi": dur, "html": dinamika.katrol_analogi_html(m1, m2, h, g)})
        elif url.path == "/api/dinamika/lenting_sempurna/analogi":
            q = parse_qs(url.query)
            m1, v1, m2, v2 = (ambil_angka(q, s) for s in PARAMETER_LENTING_SEMPURNA)
            self.kirim_json({"durasi": 6.0, "html": dinamika.lenting_sempurna_analogi_html(m1, v1, m2, v2)})
        elif url.path == "/api/dinamika/lenting_sebagian/analogi":
            q = parse_qs(url.query)
            m1, v1, m2, v2, e = (ambil_angka(q, s) for s in PARAMETER_LENTING_SEBAGIAN)
            self.kirim_json({"durasi": 6.0, "html": dinamika.lenting_sebagian_analogi_html(m1, v1, m2, v2, e)})
        elif url.path == "/api/dinamika/tidak_lenting/analogi":
            q = parse_qs(url.query)
            m1, v1, m2, v2 = (ambil_angka(q, s) for s in PARAMETER_TIDAK_LENTING)
            self.kirim_json({"durasi": 6.0, "html": dinamika.tidak_lenting_analogi_html(m1, v1, m2, v2)})
        elif url.path == "/api/glbb/analogi":
            q = parse_qs(url.query)
            v0, a, T = (ambil_angka(q, s) for s in PARAMETER_GLBB)
            self.kirim_json({"durasi": glbb.durasi(v0, a, T), "html": glbb.analogi_html(v0, a, T)})
        elif url.path == "/api/gjb/analogi":
            q = parse_qs(url.query)
            h, g = (ambil_angka(q, s) for s in PARAMETER_GJB)
            t_tot = gjb.waktu_jatuh(h, g)
            self.kirim_json({"durasi": t_tot, "html": gjb.analogi_html(h, g)})
        elif url.path == "/api/gva/analogi":
            q = parse_qs(url.query)
            v0, g, h0 = (ambil_angka(q, s) for s in PARAMETER_GVA)
            t_tot = gva.waktu_total(v0, g, h0)
            self.kirim_json({"durasi": t_tot, "html": gva.analogi_html(v0, g, h0)})
        elif url.path == "/api/parabola/analogi":
            q = parse_qs(url.query)
            v0, sudut, g, h0 = (ambil_angka(q, s) for s in PARAMETER_PARABOLA)
            t_tot = parabola.waktu_total(v0, sudut, g, h0)
            self.kirim_json({"durasi": t_tot, "html": parabola.analogi_html(v0, sudut, g, h0)})
        elif url.path.startswith("/api/"):
            self.send_error(404, "Alamat API tidak ditemukan")
        else:
            super().do_GET()          # berkas statis: index.html, css, js

    def api_latihan(self, url):
        q = parse_qs(url.query)
        try:
            if url.path == "/api/latihan/bab":
                self.kirim_json({"bab": latihan.daftar_bab()})
            elif url.path == "/api/latihan/soal":
                self.kirim_json({"soal": latihan.ambil_soal(q.get("bab", [""])[0], int(q.get("n", ["5"])[0]))})
            elif url.path == "/api/latihan/streak":
                bln = q.get("bulan", [None])[0]
                if bln:
                    self.kirim_json(latihan.streak_bulan(bln))
                else:
                    self.kirim_json(latihan.streak())
            elif url.path == "/api/statistik":
                bln = q.get("bulan", [None])[0]
                hari = int(q.get("hari", ["30"])[0]) if "hari" in q else 30
                self.kirim_json(latihan.statistik(hari=hari, bulan=bln))
            elif url.path == "/api/latihan/review":
                sesi_id = q.get("sesi_id", [None])[0]
                if sesi_id:
                    self.kirim_json(latihan.detail_sesi(int(sesi_id)))
                else:
                    bab = q.get("bab", [None])[0]
                    self.kirim_json({"sesi": latihan.daftar_sesi(bab)})
            else:
                self.send_error(404, "Alamat API tidak ditemukan")
        except (ValueError, KeyError) as e:
            self.send_error(400, str(e))

    def do_POST(self):
        url = urlparse(self.path)
        n = int(self.headers.get("Content-Length", 0) or 0)
        raw = self.rfile.read(n) if n > 0 else b""
        if cloud.is_cloud_route(url.path) or (self._punya_token() and url.path == "/api/latihan/kirim"):
            return self._tangani_cloud("POST", url, raw)
        if url.path != "/api/latihan/kirim":
            return self.send_error(404, "Alamat API tidak ditemukan")
        try:
            d = json.loads(raw or b"{}")
            self.kirim_json(latihan.simpan_hasil(d.get("bab"), d.get("jawaban") or {}, int(d.get("durasi") or 0)))
        except (ValueError, KeyError, TypeError) as e:
            self.send_error(400, str(e))

    def kirim_json(self, data: dict, status: int = 200):
        isi = json.dumps(data, ensure_ascii=False).encode("utf-8")
        self.send_response(status)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(isi)))
        self.send_header("Access-Control-Allow-Origin", "*")
        self.send_header("Access-Control-Allow-Methods", "GET, POST, OPTIONS")
        self.send_header("Access-Control-Allow-Headers", "Content-Type, Authorization")
        self.send_header("Cache-Control", "no-store")
        self.end_headers()
        self.wfile.write(isi)

    def end_headers(self):
        self.send_header("Cache-Control", "no-cache")   # perubahan kode langsung terlihat
        super().end_headers()

    def log_message(self, format, *args):
        pass                                             # terminal tetap bersih


def main():
    ap = argparse.ArgumentParser(description="Laboratorium Fisika Interaktif")
    ap.add_argument("--port", type=int, default=8000)
    ap.add_argument("--tanpa-browser", action="store_true", help="jangan buka peramban otomatis")
    arg = ap.parse_args()
    latihan.init_db()

    server = ThreadingHTTPServer(("127.0.0.1", arg.port),
                                 partial(Penangan, directory=str(FOLDER_STATIS)))
    alamat = f"http://127.0.0.1:{arg.port}"
    print(f"Laboratorium Fisika berjalan di {alamat}  (tekan Ctrl+C untuk berhenti)")
    if not arg.tanpa_browser:
        webbrowser.open(alamat)
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        print("\nServer dihentikan.")


if __name__ == "__main__":
    main()

from api.index import handler  # noqa: F401
