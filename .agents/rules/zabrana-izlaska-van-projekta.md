---
trigger: always_on
description: Stroga zabrana čitanja, listanja, pretrage ili izmene bilo kog fajla van foldera projekta Izdaj bez prethodnog pitanja i odobrenja vlasnika.
---

# Stroga granica foldera projekta (`Izdaj`)

* **Dozvoljeni radni folder ovog projekta:** `C:\Users\miso.aleksic\Dropbox\Projekti\Izdaj`
* Pored ovog foldera smeš da koristiš isključivo sistemski direktorijum artefakata/scratch-a tekućeg razgovora i ugrađene sistemske veštine.

## Šta je STROGO ZABRANJENO bez prethodnog pitanja i izričitog odobrenja vlasnika

1. **Bilo kakvo čitanje, listanje ili pretraga van foldera projekta:** zabranjeni su `read_file`, `Get-ChildItem`, `dir`, `ls`, `grep`, `Select-String`, `find` i svaka provera postojanja fajlova u roditeljskom folderu (`..`), susednim projektima (`Dropbox\Projekti\*`, `Scheday`, drugi repozitorijumi) ili bilo kom drugom folderu na računaru (`Desktop`, `Documents`, `Downloads`, ostali Dropbox folderi).
2. **Bilo kakav upis ili promena van foldera projekta:** zabranjeno je pisanje, kreiranje, kopiranje, premeštanje ili brisanje fajlova van `C:\Users\miso.aleksic\Dropbox\Projekti\Izdaj`.
3. **Relativne putanje ka gore i spoljne putanje:** zabranjeno je korišćenje `..\` ili `../` i bilo kakvih spoljnih apsolutnih putanja u `run_command` komandama, PowerShell/Python skriptama ili alatima za fajlove.

## Obavezna procedura kada je spoljni fajl zaista potreban

* Odmah **stani** i nemoj unapred ni „samo da pogledaš“ spoljni folder ili fajl.
* Kratko pitaj vlasnika koju tačno putanju želiš da pročitaš ili izmeniš i zašto.
* Izvrši tu radnju tek nakon izričitog odobrenja vlasnika za taj konkretan korak; dato odobrenje važi isključivo jednokratno, nikada trajno.
