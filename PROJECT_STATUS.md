# Izdaj: PROJECT_STATUS

**Ažurirano:** 2026-12-12

> **Trenutni status (`FAZA 0 ZAVRŠENA` • Projekat `Izdaj` • Strategija „10 po 10“ / „4 × 250+ EUR“ • Spreman prikaz i outreach za Fazu 1):**
> - **Zvanični naziv brenda i folder:** Izabran je naziv **`Izdaj`**, a radni folder je preimenovan iz `03_Iznajmljivanje_Opreme` u `Izdaj`.
> - **Provera domena (`2026-12-12`):** `izdaj.com` je zvanično slobodan (`HTTP 404` u Verisign RDAP registru), `izdaj.rs`, `izdaj.ba` i `izdaj.app` nemaju aktivne DNS zapise i nema aktivnih firmi pod tim imenom na Google-u (kupovina domena tek nakon Faze 1 validacije).
> - **Uloga u portfoliju:** Visokovredna B2B niša u kojoj već **5 do 6 firmi** dostiže prag od `250 EUR/mes` neto doprinosa, a **10 firmi** daje `~440 EUR/mes` zbog višeg prosečnog paketa (`46 EUR/mes`) i niske stope odliva.
> - **Ocena opravdanosti:** **`8,5 / 10`** (`~220 EUR/mes` neto kod `5` firmi, `~440 EUR/mes` kod `10` firmi, `~1.100 EUR/mes` kod `25` firmi).
> - **Potvrđena ciljna grupa:** (1) Rentali građevinskih alata i mašina (najjači celogodišnji kupci), (2) rentali event i svadbene opreme (šatori, stolovi, stolice), (3) realnih `100 do 200` sezonskih ski/bike/kvad rentala u RS i BiH i (4) rentali foto/video opreme.
> - **Ključna UX pravila iz revizije:** Razdvojen **grupni inventar po komadu** (npr. 240 stolica bez QR nalepnica) od **serijskih artikala sa QR kodom** (hilti, agregat, skije), uz **izdavanje na pultu za najviše 15 sekundi** i lokalnu naplatu u **KM** za BiH ski i alat rentale.
> - **Izrađeno (`2026-12-12`):** Klikabilni prikaz aplikacije (`prikaz/`) za sve 4 niše (`alati`, `event`, `ski` u `KM`, `foto`), lokalna outreach kontrolna tabla (`marketing/Izdaj_Outreach.html`) sa `44` proverena rentala u RS i BiH (`20` alati + `15` event + `5` ski + `4` foto), spisak u `marketing/b2b_email_lista_rentala.md` i verifikovan QA/bezbednosni test (`tests/test_security_and_quality_gate.py`: `TEST PASS`).
> - **Sledeći korak:** Otpremiti `prikaz/` na Cloudflare Pages (`*.pages.dev`), uneti lični email vlasnika i link u `Potpis` na `marketing/Izdaj_Outreach.html` i pokrenuti Fazu 1 (pozivi `10:00 do 14:30` i emailovi ka prvih `35` rentala alata i event opreme).

---

## 0.1. Završeno istraživanje i revizija analize (`2026-12-09`)

**Status: `FAZA 0 U TOKU` • `REALNA SEGMENTACIJA ZAVRŠENA` • `BEZ KODA I BAZE`**

1. **Korigovane pretpostavke prema domaćem terenu:**
   - Korigovan ukupan broj ozbiljnih ski/bike/outdoor rentala u RS i BiH na realnih **`100 do 200` objekata** (Jahorina, Bjelašnica, Ravna Planina, Vlašić, Kopaonik, Zlatibor, Stara planina, Divčibare).
   - Jasno postavljeno ograničenje da radnici u gužvi na skijalištu ili magacinu stolica neće lepiti QR na svaku stolicu niti kliktati 12 koraka na pultu.
2. **Definisane cene za RS i BiH:**
   - `Alat / Event Start`: `3.400 RSD` (`57 KM`, `~29 EUR`).
   - `Rental Pro`: `5.700 RSD` (`96 KM`, `~49 EUR`).
   - `Katalog + Online upit`: `9.200 RSD` (`155 KM`, `~79 EUR`).
3. **Konkurentska prednost nad *Booqable* i *EZRentOut*:**
   - *Booqable* naplaćuje `29 do 35 USD/mes` za samo jednog korisnika i `69 do 87 USD/mes` za rast, bez lokalnog reversa, srpskog/bosanskog jezika i naplate u RSD/KM.
4. **Izbor brenda i dopuna razvojnih pravila (`2026-12-12`):**
   - Izabran zvanični naziv **`Izdaj`** (uz `Trebuj` i `Pulto`), preimenovan folder i ubačeni `NEW_PROJECT_PLAYBOOK.md` i `.gitignore` po standardu `Trebuj` i `Scheday` projekata.

---

## Planirane faze realizacije

| Faza | Cilj | Kriterijum prelaza (Gate) | Status |
| :--- | :--- | :--- | :--- |
| **Faza 0** | Priprema prototipa (kalendar po komadu/serijski, pult izdavanje <= 15 s, PDF revers) i spiska 35+ rentala | Spreman prikaz (`prikaz/`), outreach tabla (`44` rentala) i `TEST PASS` (`test_security_and_quality_gate.py`) | `ZAVRŠENO (2026-12-12)` |
| **Faza 1** | Validacija tržišta: telefonski pozivi i emailovi ka 35 rentala u RS i BiH (`7` dana) | Najmanje **`3 do 5` vlasnika** traži pilot probu za svoj pult | `SPREMNO ZA START` |
| **Faza 2** | Izrada MVP aplikacije (`3` do `4` nedelje na deljenoj Supabase `TEST` + `PROD` bazi, privatni Storage, Cloudflare Pages) | `TEST PASS` (oba režima lagera, `pg_advisory_xact_lock`, <= 15 s pult tok, RLS, `localhost` štit) | `NA ČEKANJU` |
| **Faza 3** | Pilot rad sa prvim rentalima alata/event opreme i prelazak na mesečnu naplatu | Prvih `5` do `10` plaćenih firmi u RSD i KM | `NA ČEKANJU` |

---

## Status infrastrukture i okruženja

- **Pravni status i firma (RS/BiH):** Paušalna agencija (`62.01`) u Srbiji **još nije otvorena** i domen još nije zakupljen (trošak u Fazi 0 i Fazi 1 ostaje `0 EUR`); otvaranje firme u Srbiji planirano je tek u Fazi 3 po potvrdi tražnje. U Bosni i Hercegovini već postoji mogućnost lokalne naplate u `KM (BAM)`.
- **Email nalog za validaciju (Faza 0 i Faza 1):** Za prvih `50 do 100` ručno poslatih poruka **ne kupovati domen unapred niti otvarati nov hladan Gmail nalog bez istorije**. Koristi se postojeći svakodnevni lični mejl vlasnika (uz jasan potpis sa imenom, telefonom i linkom ka demo ekranima) uz trošak `0 EUR`.
- **Git repozitorijum:** Inicijalizovan lokalno na grani `main` sa `origin` (`https://github.com/Shomy777/izdaj.git`); spreman za prvi `push` čim vlasnik kreira prazan repozitorijum na GitHub-u, a zatim povezivanje na Cloudflare Pages (`Build output directory: prikaz`).
- **Supabase `TEST` i `PROD` projekti:** Planirani od prvog dana razvoja sa odvojenim projektima i privatnim Storage-om za fotografije stanja opreme.
- **Naplata:** Planirano tek u Fazi 3: Srbija B2B preko planirane paušalne agencije `62.01` (NBS IPS QR faktura); BiH lokalna naplata u `KM (BAM)`.

---

## Otvorene odluke za vlasnika

1. **Da li prvi talas testiramo na rentalima alata i event opreme** (jer rade cele godine), dok ski rentale uključujemo pred sezonu?
2. **Zatvoreno (`2026-12-12`):** Zvanično ime brenda je **`Izdaj`**; provera i kupovina domena (`izdaj.com` / `izdaj.rs` / `izdaj.ba`) ide tek nakon što Faza 1 potvrdi prvih `3 do 5` zainteresovanih rentala.
