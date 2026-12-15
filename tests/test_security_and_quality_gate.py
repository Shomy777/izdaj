"""
Izdaj: Automatski bezbednosni (pen-test) i QA regresioni testovi.
Pokretanje: python tests/test_security_and_quality_gate.py
"""

from __future__ import annotations

import http.server
import json
import re
import socketserver
import sys
import threading
import urllib.parse
from pathlib import Path

from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parent.parent
DEMO_DIR = ROOT / "demo"
OUTREACH_PATH = ROOT / "marketing" / "Izdaj_Outreach.html"
EXPECTED_FILES = [
    "icon.svg",
    "manifest.webmanifest",
    "data.js",
    "styles.css",
    "index.html",
    "app.js",
    "_headers",
    "sw.js",
]
EXPECTED_NICHES = ["alati", "event", "ski", "foto"]


class QuietHandler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(DEMO_DIR), **kwargs)

    def log_message(self, format, *args):
        pass


def start_local_server():
    httpd = socketserver.TCPServer(("127.0.0.1", 0), QuietHandler)
    port = httpd.server_address[1]
    thread = threading.Thread(target=httpd.serve_forever, daemon=True)
    thread.start()
    return httpd, f"http://127.0.0.1:{port}"


def launch_browser(playwright):
    try:
        return playwright.chromium.launch(channel="msedge", headless=True)
    except Exception:
        return playwright.chromium.launch(headless=True)


def run_group_1_static_security_and_parity():
    for fname in EXPECTED_FILES:
        fpath = DEMO_DIR / fname
        assert fpath.is_file() and fpath.stat().st_size > 0, f"Nedostaje ili je prazan fajl: {fname}"
    assert OUTREACH_PATH.is_file() and OUTREACH_PATH.stat().st_size > 0, "Nedostaje Izdaj_Outreach.html"

    manifest = json.loads((DEMO_DIR / "manifest.webmanifest").read_text(encoding="utf-8"))
    assert manifest.get("name") == "Rentix", "Neispravan naziv u manifest.webmanifest"

    secret_patterns = [
        r"ghp_[A-Za-z0-9]{20,}",
        r"eyJhbGci[A-Za-z0-9_\-]{10,}",
        r"service_role",
        r"testSecret",
        r"https?://[^/\s:@]+:[^/\s@]+@",
    ]
    scan_targets = [DEMO_DIR / f for f in EXPECTED_FILES]
    scan_targets.append(OUTREACH_PATH)
    scan_targets.extend((ROOT / "tests").glob("*.py"))

    for target in scan_targets:
        txt = target.read_text(encoding="utf-8", errors="replace")
        for pat in secret_patterns:
            if target.resolve() == Path(__file__).resolve():
                continue
            assert not re.search(pat, txt), f"Pronađen osetljiv obrazac ({pat}) u {target}"

    for fname in EXPECTED_FILES:
        txt = (DEMO_DIR / fname).read_text(encoding="utf-8")
        if fname != "icon.svg":
            assert "http://" not in txt and "https://" not in txt, f"Spoljni URL pronađen u {fname}"
        assert "supabase" not in txt.lower(), f"Supabase referenca pronađena u {fname}"
        assert not re.search(r"\bdemo\b", txt, re.I), f"Zabranjena reč u {fname}"
        assert ", ili" not in txt, f"Pravopisna greška (, ili) u {fname}"
        assert "\u2014" not in txt and "\u2013" not in txt, f"Nedozvoljena crta u {fname}"

    out_txt = OUTREACH_PATH.read_text(encoding="utf-8")
    assert ", ili" not in out_txt, "Pravopisna greška (, ili) u Izdaj_Outreach.html"
    assert "\u2014" not in out_txt and "\u2013" not in out_txt, "Nedozvoljena crta u Izdaj_Outreach.html"
    assert not re.search(r"\bdemo\b", out_txt.replace("demoLink", "").replace("rentix-demo.pages.dev", "").replace("izdaj-demo.pages.dev", ""), re.I), "Zabranjena reč u tekstu Izdaj_Outreach.html"
    assert "alert(" not in out_txt and "confirm(" not in out_txt, "Nativni alert/confirm nije dozvoljen u Izdaj_Outreach.html"

    headers_txt = (DEMO_DIR / "_headers").read_text(encoding="utf-8")
    for required_hdr in [
        "X-Robots-Tag: noindex, nofollow",
        "X-Content-Type-Options: nosniff",
        "X-Frame-Options: DENY",
        "default-src 'self'",
        "script-src 'self'",
        "object-src 'none'",
        "frame-ancestors 'none'",
    ]:
        assert required_hdr in headers_txt, f"Nedostaje bezbednosni header u _headers: {required_hdr}"

    html_txt = (DEMO_DIR / "index.html").read_text(encoding="utf-8")
    sw_txt = (DEMO_DIR / "sw.js").read_text(encoding="utf-8")
    app_txt = (DEMO_DIR / "app.js").read_text(encoding="utf-8")
    assert "user-scalable=no" not in html_txt, "Viewport zabranjuje zumiranje"
    assert "./styles.css?v=6" in html_txt and "./data.js?v=6" in html_txt and "./app.js?v=6" in html_txt
    assert 'CACHE_NAME = "izdaj-prikaz-v6"' in sw_txt
    assert "./styles.css?v=6" in sw_txt and "./data.js?v=6" in sw_txt and "./app.js?v=6" in sw_txt
    assert "./sw.js?v=6" in app_txt

    data_txt = (DEMO_DIR / "data.js").read_text(encoding="utf-8")
    json_part = data_txt.split("window.IZDAJ_NICHES = ", 1)[1].rstrip().rstrip(";")
    json_clean = re.sub(r"([\{\n,]\s*)([a-zA-Z0-9_]+)\s*:", r'\1"\2":', json_part)
    niches = json.loads(json_clean)
    assert list(niches.keys()) == EXPECTED_NICHES, "Neslaganje ključeva niša"
    for slug, niche in niches.items():
        assert len(niche["items"]) == 10, f"{slug}: očekivano 10 artikala"
        modes = {it["mode"] for it in niche["items"]}
        assert modes == {"bulk", "serial"}, f"{slug}: mora imati i bulk i serial režim"
        skus = {it["sku"] for it in niche["items"]}
        for r in niche["initialRentals"]:
            for ln in r["items"]:
                assert ln["sku"] in skus, f"{slug}/{r['id']} nepoznat SKU {ln['sku']}"

    print("[PASS] Grupa 1: Statička bezbednost, pravopis, CSP, PWA v1 paritet i podaci sve 4 niše")


def run_group_2_pen_and_functional_tests(browser, base_url):
    context = browser.new_context(accept_downloads=True, viewport={"width": 390, "height": 844})
    page = context.new_page()

    page_errors = []
    external_requests = []
    page.on("pageerror", lambda exc: page_errors.append(str(exc)))

    def on_request(req):
        url = req.url
        if url.startswith("http://") or url.startswith("https://"):
            parsed = urllib.parse.urlparse(url)
            if parsed.hostname not in ("127.0.0.1", "localhost"):
                external_requests.append(url)

    page.on("request", on_request)

    # 1. URL Parameter XSS & Tampering
    xss_url = (
        f"{base_url}/index.html"
        "?nisa=%3Cimg%20src=x%20onerror=window.__xss=1%3E"
        "&pogled=%22%3E%3Cscript%3Ewindow.__xss=2%3C/script%3E"
    )
    page.goto(xss_url, wait_until="networkidle")
    assert page.evaluate("window.__xss === undefined"), "XSS pokrenut iz URL parametara"
    assert "AlatPro Rental" in page.locator("#company-name-header").inner_text()

    # 2. Grupni overbooking test (event niša: 240 stolica, 120 zauzeto, slobodno 120)
    page.locator('[data-niche="event"]').click()
    assert "Proslava & Šatori Rent" in page.locator("#company-name-header").inner_text()
    tif_card = page.locator('[data-sku-card="TIF-01"]')
    assert "Slobodno 120 / 240 kom" in tif_card.inner_text()

    tif_input = page.locator('[data-qty-input="TIF-01"]')
    tif_input.fill("150")
    tif_input.dispatch_event("change")
    assert page.locator("#pult-error-banner").is_visible(), "Prekoračenje 150 > 120 moralo je prikazati grešku"

    tif_input.fill("40")
    tif_input.dispatch_event("change")
    assert not page.locator("#pult-error-banner").is_visible()
    page.locator("#open-checkout-btn").click()

    # ZZPL saglasnost ne sme biti unapred čekirana
    assert not page.locator("#doc-consent-checkbox").is_checked(), "Saglasnost ne sme biti unapred čekirana"
    assert page.locator("#toggle-doc-photo-btn").is_disabled()
    page.locator("#doc-consent-checkbox").check()
    page.locator("#toggle-doc-photo-btn").click()

    # XSS + CSV formula injekcija + dvoklik test
    page.locator("#checkout-name").fill('<img src=x onerror="window.__xss=10">')
    page.locator("#checkout-phone").fill("064/111-22-33")
    page.locator("#checkout-note").fill("=CMD|' /C calc'!A0 <svg onload=window.__xss=11>")
    page.evaluate("""() => {
      const btn = document.getElementById('confirm-issue-btn');
      btn.click();
      btn.click();
    }""")
    page.wait_for_timeout(150)
    assert page.evaluate("window.__xss === undefined"), "Stored DOM-XSS pokrenut nakon izdavanja reversa"
    assert page.locator("#confirmation-state").is_visible()
    page.locator("#confirm-close-btn").click()

    # Slobodno za TIF-01 mora pasti sa 120 na 80
    assert "Slobodno 80 / 240 kom" in page.locator('[data-sku-card="TIF-01"]').inner_text()

    # Proveri da dvoklik nije napravio dupli revers + proveri CSV izvoz
    page.locator("#tab-reversi-btn").click()
    titles = page.locator("#rentals-list .rental-title").all_inner_texts()
    xss_matches = [t for t in titles if '<img src=x onerror="window.__xss=10">' in t]
    assert len(xss_matches) == 1, f"Dvoklik napravio pogrešan broj reversa: {len(xss_matches)}"

    with page.expect_download() as dl_info:
        page.locator("#export-csv-btn").click()
    csv_bytes = Path(dl_info.value.path()).read_bytes()
    assert csv_bytes.startswith(b"\xef\xbb\xbf"), "CSV mora imati UTF-8 BOM"
    assert "'=CMD" in csv_bytes.decode("utf-8-sig"), "CSV formula injekcija nije neutralisana"

    # 3. Serijski QR dupli najam + povraćaj opreme
    page.locator('[data-niche="alati"]').click()
    page.locator("#tab-pult-btn").click()
    hlt_btn = page.locator('[data-serial-toggle="HLT-04"]')
    hlt_btn.click()
    page.locator("#open-checkout-btn").click()
    page.locator("#checkout-name").fill("Petar Majstor")
    page.locator("#checkout-phone").fill("063/555-44-33")
    page.locator("#confirm-issue-btn").click()
    page.locator("#confirm-close-btn").click()

    assert "Zauzet u terminu" in page.locator('[data-sku-card="HLT-04"]').inner_text()
    assert page.locator('[data-serial-toggle="HLT-04"]').is_disabled(), "Zauzet serijski alat ne sme se ponovo izdati"

    # Povraćaj oslobađa serijski alat
    page.locator("#tab-reversi-btn").click()
    page.locator('[data-return-rental]').first.click()
    page.locator("#confirm-return-btn").click()
    page.locator("#tab-pult-btn").click()
    assert "Slobodan" in page.locator('[data-sku-card="HLT-04"]').inner_text()

    # 4. Pokvaren localStorage
    page.evaluate("""() => {
      localStorage.setItem('izdaj_prikaz_v1_alati', '{nevalidan json');
    }""")
    page.goto(f"{base_url}/index.html?nisa=alati", wait_until="networkidle")
    assert "AlatPro Rental" in page.locator("#company-name-header").inner_text()

    # Provera svih niša sa ?cist=1
    for slug in EXPECTED_NICHES:
        page.goto(f"{base_url}/index.html?nisa={slug}&cist=1", wait_until="networkidle")
        assert page.locator("#pult-catalog .item-card").count() == 10

    assert len(external_requests) == 0, f"Otkriveni spoljni mrežni pozivi: {external_requests}"
    assert len(page_errors) == 0, f"JS runtime greške: {page_errors}"
    context.close()
    print("[PASS] Grupa 2: Pen-testovi (0 egress, XSS, 150>120 bulk blokada, serijski najam/povraćaj, ZZPL, CSV)")


def run_group_3_responsive_and_outreach(browser, base_url):
    viewports = [(360, 800), (390, 844), (768, 1024), (1280, 800)]
    page_errors = []

    for w, h in viewports:
        context = browser.new_context(viewport={"width": w, "height": h})
        page = context.new_page()
        page.on("pageerror", lambda exc: page_errors.append(f"{w}x{h}: {exc}"))

        page.goto(f"{base_url}/index.html?nisa=ski", wait_until="networkidle")
        d_from = page.locator("#date-from-display").inner_text().strip()
        d_to = page.locator("#date-to-display").inner_text().strip()
        assert re.match(r"^\d{2}\.\d{2}\.\d{4}\.$", d_from), f"Neispravan srpski format datuma preuzimanja: {d_from}"
        assert re.match(r"^\d{2}\.\d{2}\.\d{4}\.$", d_to), f"Neispravan srpski format datuma povraćaja: {d_to}"
        for tab_id in ["#tab-pult-btn", "#tab-kalendar-btn", "#tab-reversi-btn", "#tab-oprema-btn"]:
            page.locator(tab_id).click()
            overflow = page.evaluate("document.documentElement.scrollWidth - window.innerWidth")
            assert overflow <= 0, f"Horizontalni preliv ({overflow}px) za {tab_id} na {w}x{h}"

        if w <= 768:
            font_px = page.evaluate("parseFloat(getComputedStyle(document.getElementById('pult-search')).fontSize)")
            assert font_px >= 16.0, f"Font pretrage na {w}x{h} je {font_px}px (< 16px)"

        if w == 360:
            page.locator("#tab-pult-btn").click()
            page.locator("#qr-sim-btn").click()
            page.locator("#open-checkout-btn").click()
            box = page.locator("#checkout-modal .modal-sheet").bounding_box()
            assert box is not None and box["width"] <= 360.5, f"Modal prelazi 360px: {box}"
            page.locator("#close-checkout-btn").click()

        context.close()

    # Provera outreach kontrolne table preko file://
    out_ctx = browser.new_context(accept_downloads=True, viewport={"width": 1280, "height": 800})
    out_page = out_ctx.new_page()
    out_errors = []
    out_page.on("pageerror", lambda exc: out_errors.append(str(exc)))
    out_page.goto(OUTREACH_PATH.as_uri(), wait_until="load")

    assert out_page.locator("tr.contact-row").count() == 35, "Prvi talas mora imati 35 rentala (20 Alati + 15 Event)"
    out_page.get_by_role("button", name="Sve niše 44").click()
    assert out_page.locator("tr.contact-row").count() == 44, "Ukupno mora biti 44 rentala"

    first_copy = out_page.locator(".copy-body-send-btn").first
    first_copy.click()
    assert out_page.locator(".status-select").first.input_value() == "sent_1"

    with out_page.expect_download() as out_dl:
        out_page.locator("#downloadCsvBtn").click()
    out_csv = Path(out_dl.value.path()).read_bytes()
    assert out_csv.startswith(b"\xef\xbb\xbf")

    out_ctx.close()
    assert len(page_errors) == 0, f"JS greške u responzivnoj matrici: {page_errors}"
    assert len(out_errors) == 0, f"JS greške u Outreach tabli: {out_errors}"
    print("[PASS] Grupa 3: Responzivna matrica (360..1280px) + Izdaj_Outreach.html (35/44 rentala, status, CSV)")


def run_group_4_file_protocol(browser):
    context = browser.new_context(viewport={"width": 390, "height": 844})
    page = context.new_page()
    page_errors = []
    page.on("pageerror", lambda exc: page_errors.append(str(exc)))

    page.goto((DEMO_DIR / "index.html").as_uri(), wait_until="load")
    assert "AlatPro Rental" in page.locator("#company-name-header").inner_text()
    assert page.locator("#pult-catalog .item-card").count() == 10
    assert len(page_errors) == 0, f"JS greške pri file:// otvaranju: {page_errors}"
    context.close()
    print("[PASS] Grupa 4: Otvaranje bez servera direktno preko file://")


def main():
    run_group_1_static_security_and_parity()
    httpd, base_url = start_local_server()
    try:
        with sync_playwright() as p:
            browser = launch_browser(p)
            try:
                run_group_2_pen_and_functional_tests(browser, base_url)
                run_group_3_responsive_and_outreach(browser, base_url)
                run_group_4_file_protocol(browser)
            finally:
                browser.close()
    finally:
        httpd.shutdown()

    print("ALL_SECURITY_AND_QUALITY_GATES_PASSED")


if __name__ == "__main__":
    try:
        main()
    except Exception as exc:
        print(f"[FAIL] {exc}", file=sys.stderr)
        sys.exit(1)
