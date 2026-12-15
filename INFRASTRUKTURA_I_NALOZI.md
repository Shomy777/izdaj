# Postojeća infrastruktura, nalozi i resursi vlasnika

> **OBAVEZNO ZA SVAKOG AGENTA NA POČETKU SESIJE:** Pročitaj ovaj fajl pre nego što vlasniku predložiš otvaranje bilo kakvog naloga, kupovinu domena, pokretanje firme ili instalaciju alata. Sve navedeno je **već aktivno ili jasno definisano**. U ovaj fajl **nikada** ne upisuj lozinke, API ključeve ni tokene.

---

## 1. Cloud nalozi i servisi (VEĆ IMAMO, ne otvaraj nove naloge)

| Servis / Platforma | Status naloga | Za šta ga koristimo i kako se deli na nove projekte |
| :--- | :--- | :--- |
| **Cloudflare** (`dash.cloudflare.com`) | **Aktivan** (koristi se za `Scheday`, uključena zaštita) | Besplatan hosting statičkih/PWA sajtova i klikabilnih prikaza (**Cloudflare Pages**), DNS, `301` pravila i bezbednosna zaglavlja (`CSP`, `HSTS`). Za Fazu 0/1 novog projekta koristi se besplatan `*.pages.dev` link bez kupovine domena; sopstveni domen dodaje se tek nakon validacije. |
| **GitHub** (`github.com/Shomy777`) | **Aktivan** | Glavni nalog za kod. Svaki novi projekat dobija svoj **zaseban repozitorijum** pod istim GitHub nalogom i povezuje se direktno na Cloudflare Pages. |
| **Supabase** (PostgreSQL, Auth, MFA/AAL2, RLS, Storage, Edge Functions, `pg_cron`) | **Aktivan** (koristi se za `Scheday` `TEST` i `PROD`) | Novi projekti se **nikada** ne mešaju u `Scheday` baze. U Fazi 2 otvara se odvojen `TEST` i `PROD` projekat (ili zasebna deljena baza samo za nove mikro-projekte uz strogu multi-tenant RLS izolaciju, u dogovoru sa vlasnikom zbog limita besplatnog plana). |
| **Resend** (transakcioni email + webhook) | **Aktivan** (povezan sa `Scheday` `email_outbox`) | Slanje sistemskih i transakcionih poruka sa praćenjem statusa `delivered` preko webhook-a. Za novi projekat u Fazi 2/3 dodaje se samo novi domen pošiljaoca unutar istog naloga. |

---

## 2. Email za Fazu 0 i Fazu 1 validaciju (`0 EUR` troška)

* **Opšte pravilo za nove projekte (`01` do `05`):** Za prvih `50 do 100` ručnih validacionih poruka koristi se **postojeći svakodnevni lični email vlasnika** (sa jasnim potpisom: ime i prezime, broj telefona po izboru i link ka primeru/demo stranici).
* **Postojeći projektni Gmail (`Trebuj`):** Za projekat `Trebuj` već postoji namenski Gmail `trebuj.rs@gmail.com` za validaciju i PDF prikaze.
* **Šta NE raditi u Fazi 0 i Fazi 1:** Ne kupovati domen unapred, ne plaćati Google Workspace i ne praviti novootvorene hladne Gmail naloge bez istorije jer slabije prolaze spam filtere od postojećeg ličnog mejla.

---

## 3. Pravni status, firma i naplata (Srbija i BiH)

* **Srbija (paušalna agencija `62.01`):** **JOŠ NIJE OTVORENA.** Otvaranje firme planirano je **tek u Fazi 3**, nakon što validacija i pilot potvrde prve stalne platiše (u Fazi 0 i Fazi 1 fiksni trošak firme je `0 EUR`). Nakon otvaranja koristi se B2B faktura sa NBS IPS QR kodom u RSD (za eventualnu B2C naplatu fizičkim licima u RS obavezna je provera ESIR e-fiskalizacije sa knjigovođom). Napomena: *Stripe* zvanično ne podržava firme registrovane u Srbiji.
* **Bosna i Hercegovina (`KM / BAM`):** **VEĆ POSTOJI MOGUĆNOST LOKALNE NAPLATE U KM** bez deviznih/SWIFT troškova za klijente, što važi kao velika prednost za sve projekte na tržištu BiH.

---

## 4. Lokalno razvojno okruženje vlasnika (Windows + PowerShell 5.1)

| Kategorija | Alati / Paketi | Napomena za agente |
| :--- | :--- | :--- |
| **Instalirano i odmah radi** | `git`, `python` (`playwright`, `Pillow/PIL`, `pypdf`, `requests`), **Microsoft Edge** | Odlično za lokalnu proveru preko `file://` ili Python lokalnog servera, headless E2E/responzivne testove (`360px`/`768px`/`1280px`) i generisanje PDF-ova. |
| **NIJE instalirano lokalno** | `node`, `npm`, `npx`, `gh`, `wrangler`, `supabase` CLI, `ffmpeg`, Python `qrcode` | **Ne oslanjaj uputstva ni build korake na ove alate** ako nije izričito dogovoreno sa vlasnikom. |
| **Preporučena arhitektura** | **Statički HTML + CSS + Vanilla JS (PWA bez build koraka)** + **Python QA skripte** | Radi odmah na svakom računaru i objavljuje se direktno na Cloudflare Pages bez `node_modules` zavisnosti. |

---

## 5. Folderi i stroga izolacija brenda `Scheday`

* **Koren svih novih projekata:** `C:\Users\miso.aleksic\Dropbox\Projekti\` (`Trebuj` i `01` do `05`).
* **Šta pripada isključivo projektu `Scheday` (NE koristiti za nove projekte):** Instagram profil `@scheday.app`, Meta Business Suite za `Scheday`, pripejd outreach telefon `063/788 0 266` i folder `C:\Users\miso.aleksic\Dropbox\Scheday_insta`.
* **Bezbednost naloga i IP adrese:** Strogo je zabranjeno pokretanje skripti koje skeniraju ili povlače podatke sa `instagram.com` ili `facebook.com` sa vlasnikovog računara i IP adrese, kao i masovno slanje hladnih WhatsApp/Instagram DM poruka.

---

## 6. Kratka podsetnik pravila za agente (šta NE tražiti od vlasnika)

1. **Ne piši osnovna uputstva za otvaranje naloga** na Cloudflare-u, GitHub-u, Supabase-u ni Resend-u; svi ti nalozi već postoje i obezbeđeni su.
2. **Ne pitaj ponovo da li je otvorena firma u Srbiji** (`62.01`): nije otvorena dok Faza 3 ne krene sa naplatom.
3. **Ne traži kupovinu domena niti plaćene pretplate u Fazi 0 i Fazi 1:** koristimo besplatan Cloudflare `*.pages.dev` i postojeći lični/projektni email (`0 EUR`).
4. **Ne piši `npm install`, `npx wrangler`, `node` ili `supabase` CLI komande** pod pretpostavkom da su instalirani na vlasnikovom Windows računaru.
