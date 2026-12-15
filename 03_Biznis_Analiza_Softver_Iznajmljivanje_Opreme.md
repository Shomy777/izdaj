# Biznis analiza: Izdaj (Softver za iznajmljivanje alata, ski/bike i event opreme, Predlog 03)

> [!NOTE]
> **Zvanični naziv brenda:** **`Izdaj`** (`izdaj.com` / `izdaj.rs` / `izdaj.ba` / `izdaj.app`).
> **Izvor modela:** *Booqable* (Holandija, 2 do 2,8 miliona USD ARR, preko 8.500 aktivnih firmi za iznajmljivanje opreme širom sveta).
> **Fokus tržišta:** Srbija (RS) i Bosna i Hercegovina (FBiH + RS), uz lokalnu naplatu u RSD i KM.
> **Portfolio cilj („10 po 10“):** **10 stalnih B2B firmi** po ceni **17 do 51 EUR mesečno** (`2.000 do 6.000 RSD` / `35 do 100 KM`), što daje **`~260 EUR mesečno` neto** (uz `5` firmi `~130 EUR/mes`, `25` firmi `~650 EUR/mes`) uz visoku lojalnost korisnika.

---

## 1. Ukratko o predlogu i ocena opravdanosti

| Kriterijum | Ocena / Podatak | Objašnjenje |
| :--- | :--- | :--- |
| **Samostalna ocena** | **8,5 / 10** | Firme za rentiranje gube skupu opremu i prave duple rezervacije u sveskama, a strani alati su preskupi i bez podrške za naš jezik i valute. |
| **Problem koji rešava** | Nestali alati, preklapanje termina vikendom i ručni reversi | Vlasnik u svakom trenutku zna koliko komada opreme je na stanju, kod kog klijenta je konkretna mašina i koliki depozit je ostavljen. |
| **Model naplate (B2B SaaS)** | **17 do 51 EUR / mesec** | Srbija: **2.000 do 6.000 RSD**; BiH: **35 do 100 KM** (lokalna naplata u KM, bez SWIFT troškova). |
| **Realno vreme do MVP-a** | **3 do 4 nedelje** | Kalendar zauzeća po datumu, dva režima inventara (količinski i serijski/QR), brzi pult revers za 15 sekundi i podsetnik za povraćaj. |

---

## 2. Dva različita načina izdavanja koje softver mora da razdvoji

Ako pokušamo da nateramo radnika u rentalu za svadbe i proslave da lepi QR nalepnice na 200 belih stolica, izbaciće nas iz radnje za dva minuta. Naš softver mora da podrži **dva potpuno različita tipa inventara u jednom sistemu**:

1. **Grupni inventar na količinu (event oprema, stolovi, stolice, pagode, ozvučenje, posuđe):**
   * Ovde se ne prati svaka stolica pojedinačno, već ukupno stanje na lageru (npr. `Stolica Tiffany bela: ukupno 240 komada`).
   * Kada kupac rezerviše 120 stolica za subotu, sistem automatski oduzima 120 za taj vikend i pokazuje da je ostalo slobodno još 120, bez ijedne QR nalepnice.
2. **Pojedinačna serijska oprema sa QR/bar-kod praćenjem (građevinski alati, agregati, kamere, skije, snoubordi, e-bicikli, kvadovi):**
   * Ovde je važan konkretan primerak zbog servisa, oštećenja i serijskog broja (npr. `Hilti TE-70 #04` ili `Skije Atomic 170cm #12`).
   * Otporna QR/nalepnica ili broj na opremi služi za trenutno prepoznavanje na pultu, evidenciju servisa (npr. oštrenje kantni ili zamena ulja u agregatu) i uvid ko je poslednji koristio taj primerak ako je vraćen polomljen.

### Zlatno pravilo UX-a: Izdavanje na pultu za najviše 15 sekundi
U ski rentalu na Jahorini ili Kopaoniku u 09:00 ujutro stoji 20 skijaša u pancericama, a radnik nosi rukavice i žuri. Ako mu za izdavanje jednog para skija treba 12 klikova, vratiće se na papirnu svesku istog dana.

Tok u našoj aplikaciji mora da traje **najviše 15 sekundi**:
1. Skeniranje QR koda sa skija/alata (ili izbor količine za stolice).
2. Unos imena i telefona kupca (ili brza pretraga stalnog kupca / majstora) + opciona slika ličnog dokumenta ili oštećenja pre izdavanja.
3. Jedan klik **„Izdaj i sačuvaj revers“** (uz unos depozita i datuma vraćanja).

---

## 3. Gde su stvarni kupci i koliki je broj u Srbiji i BiH

Ne oslanjamo se na naduvane procene već na realne niše:

1. **Rentali građevinskog alata i mašina (najstabilniji celogodišnji kupci):** Iznajmljivanje brusilica, vibro-žaba, skela, isušivača vlage, agregata i mini-bagera. Jedna mašina košta 800 do 5.000 EUR, pa softver od 2.000 do 4.000 RSD (17 do 34 EUR) mesečno vraća svoju cenu čim spreči gubitak ili zaboravljen povraćaj jednog jedinog alata.
2. **Ski, bike i outdoor rentali (RS + BiH):** Realna procena na osnovu zimskih i letnjih centara (Jahorina, Bjelašnica, Ravna Planina, Vlašić, Kopaonik, Zlatibor, Stara planina, Divčibare, gradski e-bike rentali) iznosi **100 do 200 ozbiljnih sezonskih radnji**. One imaju ekstreman pritisak u piku sezone i rado prihvataju brz pult alat, uz mogućnost sezonske pauze ili godišnjeg paketa.
3. **Rentali opreme za proslave, svadbe i ketering:** Šatori, pagode, stolovi, stolice, grejači za bašte, ozvučenje i rasveta. Njihov najveći problem su preklapanja rezervacija mesecima unapred i praćenje šta je ostalo kod dekoratera posle vikenda.
4. **Rentali foto, video i audio opreme (Beograd, Novi Sad, Sarajevo, Banja Luka):** Izdavanje kamera, objektiva, mikrofona i dronova produkcijama po danu, gde su obavezni reversi, spisak kablova/baterija u torbi i serijski brojevi.

---

## 4. Konkurencija i zašto strane opcije ne prolaze lako

| Rešenje | Cena i uslovi | Nedostaci na našem tržištu | Naša prednost |
| :--- | :--- | :--- | :--- |
| **Booqable** | **29 do 35 USD/mes** (Start, samo 1 korisnik), **69 do 87 USD/mes** (Grow), **149 do 187 USD/mes** (Scale) | Preskupo čim rade 2 ili 3 radnika za pultom; nema domaći revers, srpski/bosanski jezik, RSD i KM valute ni lokalnu fakturu bez deviznih troškova. | Fiksna niža cena za celu radnju (više radnika za pultom), oba jezika, gotov lokalni revers. |
| **EZRentOut / RENT-ALL / S\|R Sports Rental** | **40 do 100+ USD/mes** (ili skupi nemački sistemi za alpske ski centre) | Kompleksni sistemi za velike lance, teški za postavljanje bez IT stručnjaka i neprihvatljivi za mali lokalni rental alata ili šatora. | Početak rada za 20 minuta sa telefona ili tableta bez instalacije. |
| **Excel + papirna sveska** | 0 EUR (prividno) | Ne radi sa dva uređaja u isto vreme, ne računa automatski zauzeće po datumu, nema podsetnike za kašnjenje ni sliku stanja opreme pre izdavanja. | Jedna centralna tabela dostupna vlasniku sa telefona bilo gde i dokaz stanja opreme slikom. |

---

## 5. Cenovnik i naplata (Srbija i BiH)

### Paketi za korisnike

| Paket | Srbija (mesečno) | BiH (mesečno) | Evro ekvivalent | Šta uključuje |
| :--- | :--- | :--- | :--- | :--- |
| **Alat / Event Start** | **2.000 RSD** | **35 KM** | ~17 EUR | Do 150 artikala (komadni ili serijski režim), 2 radnika, brzi pult revers, kalendar zauzeća. |
| **Rental Pro** | **4.000 RSD** | **70 KM** | ~34 EUR | Neograničeni artikli, do 5 radnika, foto-zapis oštećenja pri izdavanju, podsetnik za kašnjenje i PDF revers. |
| **Katalog + Online upit** | **6.000 RSD** | **100 KM** | ~51 EUR | Sve iz Pro + javni web katalog gde kupac vidi slobodne datume i šalje upit za rezervaciju, servisni dnevnik mašina. |

*(Prednost za BiH: Lokalna naplata u **KM (BAM)** rešava problem malih ski rentala na Jahorini i Bjelašnici ili rentala alata u RS/FBiH kojima je plaćanje inostranih dolarskih pretplata knjigovodstveni teret.)*

---

## 6. Ekonomija projekta u „10 po 10“ portfoliju

Deljena infrastruktura (`Supabase`, `Cloudflare Pages`, `Resend` + jeftino skladište za slike oštećenja) iznosi oko 10 do 18 EUR mesečno za ovaj nivo opterećenja.

| Scenario | Broj firmi | Prosečna cena | Bruto MRR | Alocirani trošak (baza + slike/SMS) | Neto doprinos pre poreza |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Početni ulov (faza 1)** | **5 firmi** | 28 EUR | **140 EUR** | ~10 EUR | **~130 EUR / mesec** |
| **Cilj „10 po 10“** | **10 firmi** | 28 EUR | **280 EUR** | ~20 EUR | **~260 EUR / mesec** |
| **Širenje (gornji scenario)** | **25 firmi** | 28 EUR | **700 EUR** | ~50 EUR | **~650 EUR / mesec** |

**Zaključak računice:** Ovo je jedan od najisplativijih B2B alata po broju potrebnih klijenata: **`10` firmi donosi oko `260 EUR` mesečno neto doprinosa** (čime ispunjava cilj „10 po 10“ / `250+ EUR/mes` uz znatno niži prag ulaza na domaćem tržištu).

---

## 7. Realan test za 7 dana pre programiranja

1. Izdvojiti **20 rentala alata** i **15 firmi za iznajmljivanje event/svadbenih šatora, stolova i stolica** u Srbiji i BiH (npr. sa *KupujemProdajem*, *OLX.ba* i *Google Maps*).
2. Pozvati ili poslati kratku poruku sa 3 ekrana prototipa: (a) kalendar koliko stolica/alata je slobodno ovog vikenda, (b) izdavanje za 15 sekundi sa slikom stanja alata, (c) automatski PDF revers i evidencija depozita.
3. Pitati ih direktno šta koriste danas i da li bi platili 2.000 do 4.000 RSD (ili 35 do 70 KM) da više nikada ne jure ko nije vratio hilti, agregat ili stolove.
4. **Kriterijum uspeha:** Ako **najmanje 3 do 5 vlasnika** potvrdi da im nedostaje baš ovakav prost alat (a ne glomazni ERP) i pristane na pilot probu, ulazimo u izradu MVP-a.
