# Izdaj: Pravila za agente

Ova pravila važe za sav rad u repozitorijumu projekta **`Izdaj`** (`izdaj.com` / `izdaj.rs` / `izdaj.ba` / `izdaj.app`, softver za iznajmljivanje alata i građevinskih mašina, opreme za proslave i svadbe, ski/bike/kvad i foto/video opreme u Srbiji i BiH). Pročitaj ih pre svake izmene koda, baze podataka ili outreach materijala. Izričite instrukcije vlasnika za konkretan zadatak imaju prednost nad opštim smernicama, dok granice bezbednosti, dozvola i zabrana neodobrenih upisa u produkciju ostaju na snazi bez izuzetka.

---

## 1. Prioriteti projekta (P0 do P3)

1. **P0: Dva režima inventara, pult izdavanje <= 15 sekundi i sprečavanje duplog izdavanja**
   - **Obavezno razdvajanje tipova opreme:** (1) grupni inventar po količini (npr. 240 stolica, stolovi, pagode bez pojedinačnih QR nalepnica) i (2) pojedinačna serijska oprema sa QR/bar-kodom i servisnom istorijom (hilti bušilice, agregati, skije, snoubordi, e-bicikli, kamere).
   - **Zlatno pravilo UX-a:** Izdavanje na pultu mora biti završeno za **najviše 15 sekundi** (skeniranje ili izbor količine, brz upis ili pretraga kupca, opciona fotografija oštećenja i dokumenta, klik „Izdaj i sačuvaj revers“).
   - Atomsko zauzeće opreme po datumu i vremenu koristeći `pg_advisory_xact_lock` ili dosledno `FOR UPDATE` zaključavanje da dve paralelne rezervacije nikada ne prodaju isti alat ili iste stolice za isti vikend.
2. **P0: Bezbednost ličnih podataka, slika dokumenata i multi-tenant RLS izolacija**
   - Slike oštećenja opreme i fotografije ličnih dokumenata (ako se prikupljaju uz zakonski osnov i pristanak) čuvaju se isključivo u **privatnom Storage bucket-u** sa kratkotrajnim potpisanim linkovima i automatskim rokom brisanja fotografija dokumenata po vraćanju opreme (ZZPL / BiH zakon `12/2025`).
   - Stroga PostgreSQL RLS izolacija po rentalu: nijedan rental ne sme videti tuđi cenovnik, tuđe kupce, depozite ni istoriju iznajmljivanja.
   - `SET search_path = ''`, `REVOKE ALL FROM PUBLIC`, AAL2/MFA za superadmina (`is_superadmin_mfa()`), zabrana statičkih `DEFAULT` kodova i ugrađen `localhost` štit da testovi nikada ne pišu u `PROD`.
3. **P1: Operativa rentala i povraćaj**
   - PDF revers sa depozitom, podsetnik za kašnjenje vraćanja opreme, servisni dnevnik serijskih mašina i jednostavan uvoz inventara iz Excel/CSV tabele.
4. **P2: Izolovani klikabilni prikaz i javni katalog upita**
   - Odvojen demo domen sa `0` mrežnih poziva ka produkcionoj bazi za telefonske pozive sa rentalima alata, event opreme i ski centara.
5. **P3: Kozmetika i knjigovodstvene integracije**
   - Bez složenih ERP konektora u Fazi 1; aplikacija rešava stanje opreme, kalendar i reverse, a fakturisanje ostaje u postojećem programu firme.

---

## 2. Kontinuitet sesije i upravljanje projektom

- Na početku svake nove sesije prvo pročitaj samo `INFRASTRUKTURA_I_NALOZI.md` i `PROJECT_STATUS.md` (vrh i aktuelnu fazu). Velike fajlove (`NEW_PROJECT_PLAYBOOK.md` i `03_Biznis_Analiza_Softver_Iznajmljivanje_Opreme.md`) otvaraj ciljano po sekcijama samo kada je potrebno za konkretan zadatak.
- Potvrdi trenutnu Git granu, izmene u radnom stablu, ciljnu okolinu objave i to da li zadatak zavisi od `TEST` ili `PROD` baze podataka.
- Ranije `PASS` beleške tretiraj kao istorijski dokaz za taj trenutak, a ne kao garanciju da kasnija izmena radi bez provere.
- Čuvaj korisničke izmene u radnom stablu i ažuriraj `PROJECT_STATUS.md` samo nakon verifikovanog koraka.

---

## 3. Izbor modela i zabrana nenajavljenih podagenata

- **Hydrogen Low:** sitne izmene kopija i stilova.
- **Hydrogen Medium (podrazumevano):** rutinski frontend/backend razvoj, pult ekran i PDF reversi.
- **Hydrogen High:** logika dostupnosti po datumu, konkurentno zaključavanje zaliha, integracija kamere za QR skeniranje i E2E testovi.
- **Hydrogen Extra:** samo ako High nije dovoljan.
- **Argon High:** kritične bezbednosne, Storage/ZZPL, RLS i konkurentske odluke oko zaliha i depozita.

Strogo je zabranjeno pokretanje `/swarm`, podagenata i paralelnih timova agenata osim kada vlasnik to izričito zatraži.

---

## 4. Obim, brzina i kvalitet koda

- Pravi najmanju ispravnu izmenu koja rešava verifikovani uzrok problema.
- Čuvaj pult ekran krajnje brzim i preglednim; ne ubacuj suvišna obavezna polja koja usporavaju radnika.
- Testiraj relevantno ponašanje i predvidljive regresije; nikada ne izmišljaj prolaz testa.

---

## 5. Pravilo „Prvo baza podataka“ i stroga granica TEST / PROD

Od prvog dana projekta koriste se strogo odvojeni **TEST** i **PROD** Supabase projekti.

1. Pre svake izmene proveri tabele, ograničenja, RLS politike, Storage politike, potpise RPC funkcija i migracije.
2. Uporedi `TEST` i `PROD` (read-only); svaku migraciju, konkurentne testove rezervacije i ne-regresivni rollback dokaži prvo na `TEST` bazi.
3. Svaki `PROD` upis zahteva **izričito odobrenje vlasnika** uz tačan SQL, razlog, pogođene objekte i rollback. `PROD` MCP ostaje `read_only=true`.

---

## 6. Funkcionalno testiranje i dokazi

- Obavezno testiraj oba režima inventara na `TEST` bazi: (a) prekoračenje slobodne količine na isti datum za grupni artikal (npr. pokušaj rezervacije `150` stolica kada je ostalo `120`) i (b) paralelni pokušaj izdavanja istog serijskog primerka.
- Proveri da zatvaranje/vraćanje reversa vraća količinu na raspolaganje i da se zaštićene slike oštećenja/dokumenata ne mogu otvoriti bez autorizacije.
- Proveri vreme toka izdavanja na pultu na telefonu/tabletu (`360px`, `768px`, `1280px`) i zaštitu CSV izvoza od formula injekcije (`'=...`).
- Uvek jasno razdvojeno prijavljuj: `TEST PASS`, `PROD READ-ONLY VERIFIED` i `PROD E2E PASS`.

---

## 7. Bezbednost grana i objava

- Produkciona aplikacija i izolovani demo centar imaju odvojene grane i domene objave.
- Ne objavljuj frontend izmenu koja zavisi od nove SQL migracije pre nego što je migracija odobrena i primenjena na produkciji.
- Posle svake objave proveri žive fajlove i kritični tok bezbednim read-only metodama.
- **Cloudflare Pages UI i keš statičkog prikaza (`demo/`):** Pri davanju uputstva za kreiranje novog Cloudflare Pages projekta, nikada ne navoditi nepostojeću gornju karticu `Pages` pod `Workers & Pages -> Create`; tačna putanja je `dash.cloudflare.com -> Workers & Pages -> Create -> skrol do dna na „Looking to deploy Pages? Get started“ -> Import an existing Git repository`. Nakon svake izmene u `demo/`, obavezno podići verziju keša u `demo/sw.js` (`CACHE_NAME`) i query verziju resursa (`?v=N`), pa gurnuti na `main` pre provere uživo.

---

## 8. B2B outreach, pravopis i bezbednost naloga

1. **Kanali za kontaktiranje rentala (alati, event oprema, ski/bike, foto):**
   - Primarni kanali su **telefonski poziv radnim danom od `10:00` do `14:30`** i **kratak personalizovani email** sa 3 konkretna ekrana za njihov tip opreme (sa *Google Maps*, *KupujemProdajem* i *OLX.ba* javnih oglasa firmi).
   - **Email za validaciju (Faza 0 i Faza 1, trošak `0 EUR`):** Pošto paušalna agencija i poseban domen još nisu otvoreni, prvih `50 do 100` ručnih poruka šalje se sa postojećeg svakodnevnog ličnog mejla vlasnika (uz jasan potpis sa imenom, brojem telefona i linkom ka demo ekranima). Ne kupovati domen unapred i ne otvarati nov hladan Gmail nalog bez istorije.
   - **Strogo zabranjeno:** masovni hladni WhatsApp/DM talasi i skripte za skeniranje `instagram.com` ili `facebook.com` sa vlasnikove IP adrese.
2. **Naplata u Srbiji i BiH:**
   - Paušalna agencija `62.01` u Srbiji **još nije otvorena** i planirana je tek za Fazu 3 nakon validacije. Kada krene naplata, u Srbiji se koristi B2B faktura sa NBS IPS QR kodom, dok u BiH već postoji mogućnost lokalne naplate u **KM (BAM)** bez deviznih troškova.
3. **Pravopis i ton (stroga srpska latinica):**
   - Bez nepotrebnih crtica (`—`, `–`, `-`) u rečenicama i naslovima; koristi dvotačku, zarez, tačku ili tačku u sredini (`•`).
   - Bez `, ili` sa zarezom ispred `ili`.
   - Koristi pravilne srpske navodnike `„...“`; `EUR`/`USD` umesto znaka dolara.
   - **Razdvajanje radnog i javnog naziva brenda:** Radni naziv projekta, folder, repozitorijum, putanje fajlova i interni ključevi skladišta ostaju **`Izdaj`**, dok se u svim javnim materijalima (`demo/` i `marketing/Izdaj_Outreach.html`) koristi isključivo brend **`Rentix`** (živi prikaz: `https://rentix-demo.pages.dev`).
   - U porukama ka tradicionalnim vlasnicima rentala alata i event opreme izbegavaj reč `demo`; umesto toga piši prirodno *„Da li želite da Vam pošaljem kratak primer za Vaš pult?“* ili *„mogu da Vam pokažem uživo kako izgleda na telefonu“*.
4. **Lokalna HTML outreach kontrolna tabla (`marketing/Izdaj_Outreach.html`):**
   - Kada počne priprema kontakata za Fazu 0 ili Fazu 1, napravi samostalnu statičku HTML stranicu `marketing/Izdaj_Outreach.html` (radi direktno preko `file://` bez servera i bez spoljnih CDN skripti) i prateću listu javnih kontakata `marketing/b2b_lista_kontakata.md` (sa MX proverom email domena i bez scrapinga društvenih mreža).
   - Kontrolna tabla obavezno sadrži: KPI kartice i GO brojač vezan za prag iz `PROJECT_STATUS.md`, filtere (niša, RS/BiH tržište, prioritet, status: *Za slanje*, *Poslato*, *Follow-up*, *Odgovorili*, *Zainteresovani / GO*, *Odbili*) i pretragu, A/B šablone kratkih email poruka (`A • BEZ CENE` i `B • SA CENOM` sa okruglim iznosima `2.000 / 4.000 / 6.000 RSD`, odnosno `35 / 70 / 100 KM`) sa 1-klik otvaranjem u **Gmail** (`mail.google.com/mail/?view=cm...`) i podrazumevanom **Mail** klijentu (`mailto:`) plus kopiranje naslova i teksta, **automatsko generisanje ciljanog linka po niši firme (`?nisa=<alati|event|ski|foto>&cist=1`)** u svakom potpisu i poruci (nikada samo osnovni URL bez parametra niše), **2. Email (Follow-up)** podsetnik nakon `3` do `5` dana bez odgovora, podesiv potpis, beleške po firmi, dnevnik aktivnosti (`localStorage` sa sanitizacijom), modal za dodavanje novih firmi i **JSON / UTF-8 CSV (sa BOM)** izvoz i uvoz zaštićen od formula injekcije (`'=...`), uz `0` JS grešaka i čist prikaz na `360px` i `1280px`.
   - **Usklađen CTA i `localStorage` migracija u `Izdaj_Outreach.html`:** Pošto potpis već sadrži ciljani link ka primeru, završetak poruke u svim šablonima mora direktno upućivati na link u potpisu (nikada pitati „da li želite da Vam pošaljem link/primer“ dok je link već dole). Kad god se menjaju šabloni poruka, cene, brend ili potpis u `Izdaj_Outreach.html`, obavezno dodati automatsku migraciju u `loadStore()` (`migrateSavedBody`) i proveriti Playwright testom da se postojeći zapisi u `localStorage` ažuriraju pri osvežavanju bez gubitka statusa, datuma i beleški.

---

## 9. Obavezan izveštaj po završetku zadatka

Na kraju svakog zadatka daj kratak, činjeničan izveštaj u 4 tačke:
1. Uzrok problema i tačni izmenjeni fajlovi ili objekti.
2. `TEST` rezultati i eventualni `PROD` dokazi (jasno razdvojeni).
3. Commit, grana i URL/status objave ako je objava zaista urađena.
4. Preostali rizici, blokade i potrebna odobrenja ili akcije vlasnika.

---

## 10. Obavezna pravila kvaliteta, bezbednosti i periodične provere (iz `Scheday` / `NEW_PROJECT_PLAYBOOK.md`)

1. **Izolacija okruženja:** Testovi idu samo na `TEST` bazu; `localhost` blokira pisanje u `PROD`; demo radi samo na allowlist domenu sa `0` mrežnih poziva.
2. **PostgreSQL, Storage i RLS disciplina:** Bez statičkih `DEFAULT` vrednosti na `UNIQUE` kolonama i bez `count + 1` brojeva reversa. Briši stare RPC overload-e. `SET search_path = ''` na `SECURITY DEFINER`, `REVOKE ALL FROM PUBLIC`, privatni Storage za slike oštećenja/dokumenata, `&select=...` kod `Prefer: return=representation`, `pg_advisory_xact_lock` za stanje lagera po datumu.
3. **Auth i admin zaštita:** Kanonska `is_superadmin_mfa()` (AAL2) funkcija, singleflight refresh tokena, brisanje sesije na `401/403`, skriven admin shell pre prijave.
4. **FE/BE ugovor:** Backend vraća `{ success: boolean, error }`; frontend proverava HTTP status i `data.success === true`, zaključava dugme „Izdaj“ protiv dvoklika i nikada ne računa raspoloživost samo u memoriji bez provere servera.
5. **Email i izvoz:** Transakcioni `email_outbox` sa praćenjem isporuke i zaštita od formula injekcije kod CSV izvoza reversa i lagera.
6. **Mobilni UX i PWA:** Testiraj `360px`, `390px`, `768px` i `1280px` (`scrollWidth <= innerWidth`, `0` JS grešaka, `font-size: 16px` na poljima unosa, kartice umesto širokih tabela na telefonu).
7. **Privatnost i periodična provera:** Ako se beleži slika dokumenta klijenta, obavezan pristanak bez pre-čekiranja i automatsko brisanje slike po povratku opreme; rate-limit na svim javnim/B2B rutama; od izrade prikaza i MVP-a periodično i pre svake objave pokreni automatski bezbednosni i QA test (`python tests/test_security_and_quality_gate.py`).
