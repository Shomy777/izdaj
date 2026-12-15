window.IZDAJ_NICHES = {
  alati: {
    slug: "alati",
    label: "Alati i mašine",
    companyName: "AlatPro Rental",
    city: "Beograd",
    country: "RS",
    currency: "RSD",
    subtitle: "Građevinski alati, mašine i skele",
    items: [
      {
        sku: "HLT-04",
        name: "Hilti TE-70 #04 (udarni čekić)",
        category: "Serijski alat",
        mode: "serial",
        unitLabel: "kom",
        totalQty: 1,
        dailyPrice: 2800,
        deposit: 12000,
        serviceStatus: "ok",
        lastServiceNote: "Podmazan prihvat i proverena četkica pre 4 dana"
      },
      {
        sku: "VBR-02",
        name: "Vibro ploča Wacker 90kg #02",
        category: "Serijski alat",
        mode: "serial",
        unitLabel: "kom",
        totalQty: 1,
        dailyPrice: 4200,
        deposit: 18000,
        serviceStatus: "ok",
        lastServiceNote: "Zamenjeno ulje i filter vazduha"
      },
      {
        sku: "AGR-01",
        name: "Agregat Honda 6.5kW #01",
        category: "Serijski alat",
        mode: "serial",
        unitLabel: "kom",
        totalQty: 1,
        dailyPrice: 3600,
        deposit: 15000,
        serviceStatus: "ok",
        lastServiceNote: "Testiran pod opterećenjem 4kW"
      },
      {
        sku: "ISU-03",
        name: "Isušivač Trotec TTK 170 #03",
        category: "Serijski alat",
        mode: "serial",
        unitLabel: "kom",
        totalQty: 1,
        dailyPrice: 1800,
        deposit: 8000,
        serviceStatus: "ok",
        lastServiceNote: "Očišćen filter i crevo kondenzata"
      },
      {
        sku: "MAK-05",
        name: "Bušilica Makita SDS-Max #05",
        category: "Serijski alat",
        mode: "serial",
        unitLabel: "kom",
        totalQty: 1,
        dailyPrice: 2200,
        deposit: 10000,
        serviceStatus: "service",
        lastServiceNote: "Na redovnom servisu zamene semeringa"
      },
      {
        sku: "SKL-01",
        name: "Ramovska skela polje 2m",
        category: "Grupni inventar",
        mode: "bulk",
        unitLabel: "polja",
        totalQty: 60,
        dailyPrice: 350,
        deposit: 1500,
        serviceStatus: "ok",
        lastServiceNote: "Proverene spojnice"
      },
      {
        sku: "PDP-02",
        name: "Podupirač građevinski 3.2m",
        category: "Grupni inventar",
        mode: "bulk",
        unitLabel: "kom",
        totalQty: 120,
        dailyPrice: 120,
        deposit: 500,
        serviceStatus: "ok",
        lastServiceNote: "Navoji podmazani"
      },
      {
        sku: "KBL-03",
        name: "Produžni kabl 25m 3x2.5",
        category: "Grupni inventar",
        mode: "bulk",
        unitLabel: "kom",
        totalQty: 35,
        dailyPrice: 250,
        deposit: 1000,
        serviceStatus: "ok",
        lastServiceNote: "Proverena izolacija"
      },
      {
        sku: "OGR-04",
        name: "Zaštitna ograda 2m",
        category: "Grupni inventar",
        mode: "bulk",
        unitLabel: "kom",
        totalQty: 40,
        dailyPrice: 300,
        deposit: 1000,
        serviceStatus: "ok",
        lastServiceNote: "Komplet sa stopama"
      },
      {
        sku: "KNT-05",
        name: "Kanta za šut 65L ojačana",
        category: "Grupni inventar",
        mode: "bulk",
        unitLabel: "kom",
        totalQty: 80,
        dailyPrice: 90,
        deposit: 300,
        serviceStatus: "ok",
        lastServiceNote: "Spremno u magacinu"
      }
    ],
    customers: [
      {
        id: "C-AL1",
        name: "Marko Petrović",
        company: "Gradnja Tim d.o.o.",
        phone: "064/218-44-10",
        note: "Stalni izvođač, preuzima ujutru u 07:30"
      },
      {
        id: "C-AL2",
        name: "Nemanja Ilić",
        company: "Elektro Montaža NS",
        phone: "063/519-02-88",
        note: "Plaćanje na račun po povraćaju"
      },
      {
        id: "C-AL3",
        name: "Dragan Kovačević",
        company: "Fasade Kovačević",
        phone: "065/881-31-19",
        note: "Redovno uzima skele i podupirače"
      }
    ],
    initialRentals: [
      {
        id: "IZD-2026-101",
        customerName: "Marko Petrović (Gradnja Tim d.o.o.)",
        customerPhone: "064/218-44-10",
        startOffsetDays: -3,
        endOffsetDays: -1,
        deposit: 18000,
        status: "active",
        damagePhoto: true,
        docPhotoAttached: true,
        docConsent: true,
        issueDurationSec: 9,
        note: "Gradilište Voždovac, poslati podsetnik za povraćaj",
        items: [
          { sku: "VBR-02", qty: 1 },
          { sku: "KBL-03", qty: 4 }
        ]
      },
      {
        id: "IZD-2026-102",
        customerName: "Dragan Kovačević (Fasade Kovačević)",
        customerPhone: "065/881-31-19",
        startOffsetDays: 0,
        endOffsetDays: 2,
        deposit: 25000,
        status: "active",
        damagePhoto: true,
        docPhotoAttached: false,
        docConsent: false,
        issueDurationSec: 11,
        note: "Preuzeto kombijem, polja bez oštećenja",
        items: [
          { sku: "SKL-01", qty: 20 },
          { sku: "PDP-02", qty: 30 }
        ]
      },
      {
        id: "IZD-2026-103",
        customerName: "Nemanja Ilić (Elektro Montaža NS)",
        customerPhone: "063/519-02-88",
        startOffsetDays: -5,
        endOffsetDays: -2,
        deposit: 15000,
        status: "returned",
        returnedNote: "Vraćeno čisto i ispravno, vraćen ceo depozit",
        damagePhoto: true,
        docPhotoAttached: false,
        docConsent: true,
        issueDurationSec: 8,
        note: "Vikend najam agregata",
        items: [
          { sku: "AGR-01", qty: 1 }
        ]
      }
    ]
  },

  event: {
    slug: "event",
    label: "Event oprema",
    companyName: "Proslava & Šatori Rent",
    city: "Novi Sad",
    country: "RS",
    currency: "RSD",
    subtitle: "Šatori, stolovi, stolice i ozvučenje",
    items: [
      {
        sku: "TIF-01",
        name: "Stolica Tiffany bela",
        category: "Grupni inventar",
        mode: "bulk",
        unitLabel: "kom",
        totalQty: 240,
        dailyPrice: 280,
        deposit: 150,
        serviceStatus: "ok",
        lastServiceNote: "Očišćeni jastučići, složeno po 10"
      },
      {
        sku: "STO-02",
        name: "Banket sto okrugli fi 180",
        category: "Grupni inventar",
        mode: "bulk",
        unitLabel: "kom",
        totalQty: 32,
        dailyPrice: 1400,
        deposit: 1000,
        serviceStatus: "ok",
        lastServiceNote: "Proverene šarke nogara"
      },
      {
        sku: "BRS-03",
        name: "Barski sto sa belom navlakom",
        category: "Grupni inventar",
        mode: "bulk",
        unitLabel: "kom",
        totalQty: 45,
        dailyPrice: 950,
        deposit: 800,
        serviceStatus: "ok",
        lastServiceNote: "Navlake oprane i ispeglane"
      },
      {
        sku: "PIV-04",
        name: "Pivski set (sto i dve klupe)",
        category: "Grupni inventar",
        mode: "bulk",
        unitLabel: "seta",
        totalQty: 40,
        dailyPrice: 1200,
        deposit: 1000,
        serviceStatus: "ok",
        lastServiceNote: "Složeno na palete"
      },
      {
        sku: "POS-05",
        name: "Set posuđa i čaša (po osobi)",
        category: "Grupni inventar",
        mode: "bulk",
        unitLabel: "seta",
        totalQty: 300,
        dailyPrice: 220,
        deposit: 100,
        serviceStatus: "ok",
        lastServiceNote: "Sterilisano u gajbama"
      },
      {
        sku: "GRJ-06",
        name: "Plinska grejalica pečurka",
        category: "Grupni inventar",
        mode: "bulk",
        unitLabel: "kom",
        totalQty: 18,
        dailyPrice: 2400,
        deposit: 3000,
        serviceStatus: "ok",
        lastServiceNote: "Provereni regulatori pritiska"
      },
      {
        sku: "PAG-01",
        name: "Pagoda šator 5x5m #01",
        category: "Serijski inventar",
        mode: "serial",
        unitLabel: "kom",
        totalQty: 1,
        dailyPrice: 14500,
        deposit: 20000,
        serviceStatus: "ok",
        lastServiceNote: "Cerada oprana, svi klinovi na broju"
      },
      {
        sku: "PAG-02",
        name: "Pagoda šator 5x5m #02",
        category: "Serijski inventar",
        mode: "serial",
        unitLabel: "kom",
        totalQty: 1,
        dailyPrice: 14500,
        deposit: 20000,
        serviceStatus: "ok",
        lastServiceNote: "Spremno sa bočnim stranicama"
      },
      {
        sku: "OZV-01",
        name: "Ozvučenje RCF komplet #01",
        category: "Serijski inventar",
        mode: "serial",
        unitLabel: "kom",
        totalQty: 1,
        dailyPrice: 9500,
        deposit: 15000,
        serviceStatus: "ok",
        lastServiceNote: "Provereni mikrofoni i kablovi"
      },
      {
        sku: "VIT-03",
        name: "Rashladna vitrina 400L #03",
        category: "Serijski inventar",
        mode: "serial",
        unitLabel: "kom",
        totalQty: 1,
        dailyPrice: 4500,
        deposit: 10000,
        serviceStatus: "service",
        lastServiceNote: "Dopuna freona u toku"
      }
    ],
    customers: [
      {
        id: "C-EV1",
        name: "Jelena Simić",
        company: "Dekoracija Salaš",
        phone: "064/412-90-33",
        note: "Česta vikend rezervacija stolica i stolova"
      },
      {
        id: "C-EV2",
        name: "Miloš Nikolić",
        company: "Ketering Dunav",
        phone: "063/772-18-05",
        note: "Preuzimanje petkom ujutru"
      },
      {
        id: "C-EV3",
        name: "Ana Đorđević",
        company: "Privatna proslava",
        phone: "062/305-44-71",
        note: "Dostava u Sremsku Kamenicu"
      }
    ],
    initialRentals: [
      {
        id: "IZD-2026-201",
        customerName: "Jelena Simić (Dekoracija Salaš)",
        customerPhone: "064/412-90-33",
        startOffsetDays: 0,
        endOffsetDays: 2,
        deposit: 28000,
        status: "active",
        damagePhoto: true,
        docPhotoAttached: false,
        docConsent: false,
        issueDurationSec: 12,
        note: "Svadba subota, ostalo još 120 belih stolica slobodno",
        items: [
          { sku: "TIF-01", qty: 120 },
          { sku: "STO-02", qty: 12 },
          { sku: "PAG-01", qty: 1 }
        ]
      },
      {
        id: "IZD-2026-202",
        customerName: "Miloš Nikolić (Ketering Dunav)",
        customerPhone: "063/772-18-05",
        startOffsetDays: -3,
        endOffsetDays: -1,
        deposit: 12000,
        status: "active",
        damagePhoto: false,
        docPhotoAttached: true,
        docConsent: true,
        issueDurationSec: 10,
        note: "Kasni vraćanje barskih stolova sa korporativnog događaja",
        items: [
          { sku: "BRS-03", qty: 15 },
          { sku: "OZV-01", qty: 1 }
        ]
      },
      {
        id: "IZD-2026-203",
        customerName: "Ana Đorđević (Privatna proslava)",
        customerPhone: "062/305-44-71",
        startOffsetDays: -6,
        endOffsetDays: -4,
        deposit: 10000,
        status: "returned",
        returnedNote: "Sve vraćeno u roku, depozit vraćen",
        damagePhoto: false,
        docPhotoAttached: false,
        docConsent: false,
        issueDurationSec: 9,
        note: "Porodični ručak u dvorištu",
        items: [
          { sku: "PIV-04", qty: 6 }
        ]
      }
    ]
  },

  ski: {
    slug: "ski",
    label: "Ski i bike (BiH • KM)",
    companyName: "Jahorina Ski & Bike",
    city: "Jahorina, BiH",
    country: "BiH",
    currency: "KM",
    subtitle: "Ski, snoubord i e-bike najam",
    items: [
      {
        sku: "SKI-12",
        name: "Skije Atomic Redster 170cm #12",
        category: "Serijska oprema",
        mode: "serial",
        unitLabel: "par",
        totalQty: 1,
        dailyPrice: 30,
        deposit: 100,
        serviceStatus: "ok",
        lastServiceNote: "Oštrene kantne i vosak juče"
      },
      {
        sku: "SKI-07",
        name: "Skije Rossignol 162cm #07",
        category: "Serijska oprema",
        mode: "serial",
        unitLabel: "par",
        totalQty: 1,
        dailyPrice: 28,
        deposit: 100,
        serviceStatus: "ok",
        lastServiceNote: "Vezovi podešeni i provereni"
      },
      {
        sku: "BRD-04",
        name: "Snoubord Burton 158cm #04",
        category: "Serijska oprema",
        mode: "serial",
        unitLabel: "kom",
        totalQty: 1,
        dailyPrice: 32,
        deposit: 120,
        serviceStatus: "ok",
        lastServiceNote: "Sveže navoskirana baza"
      },
      {
        sku: "EBK-02",
        name: "E-Bike Cube Reaction #02",
        category: "Serijska oprema",
        mode: "serial",
        unitLabel: "kom",
        totalQty: 1,
        dailyPrice: 65,
        deposit: 200,
        serviceStatus: "ok",
        lastServiceNote: "Baterija 100%, kočnice servisirane"
      },
      {
        sku: "SKI-19",
        name: "Dečje skije Elan 120cm #19",
        category: "Serijska oprema",
        mode: "serial",
        unitLabel: "par",
        totalQty: 1,
        dailyPrice: 18,
        deposit: 50,
        serviceStatus: "ok",
        lastServiceNote: "Spremno za ski školu"
      },
      {
        sku: "PNC-08",
        name: "Pancerice Salomon 27.5 #08",
        category: "Serijska oprema",
        mode: "serial",
        unitLabel: "par",
        totalQty: 1,
        dailyPrice: 16,
        deposit: 50,
        serviceStatus: "service",
        lastServiceNote: "Dezinfekcija i zamena kopče"
      },
      {
        sku: "KAC-01",
        name: "Ski kaciga podesiva",
        category: "Grupni inventar",
        mode: "bulk",
        unitLabel: "kom",
        totalQty: 45,
        dailyPrice: 8,
        deposit: 20,
        serviceStatus: "ok",
        lastServiceNote: "Dezinfikovane posle povraćaja"
      },
      {
        sku: "STP-02",
        name: "Ski štapovi aluminijumski",
        category: "Grupni inventar",
        mode: "bulk",
        unitLabel: "pari",
        totalQty: 60,
        dailyPrice: 5,
        deposit: 15,
        serviceStatus: "ok",
        lastServiceNote: "Sve dužine na stalku"
      },
      {
        sku: "NAO-03",
        name: "Ski naočare dupli vizir",
        category: "Grupni inventar",
        mode: "bulk",
        unitLabel: "kom",
        totalQty: 35,
        dailyPrice: 10,
        deposit: 30,
        serviceStatus: "ok",
        lastServiceNote: "Zaštitne vrećice spremne"
      },
      {
        sku: "KRN-04",
        name: "Štitnik za leđa (kornjača)",
        category: "Grupni inventar",
        mode: "bulk",
        unitLabel: "kom",
        totalQty: 20,
        dailyPrice: 12,
        deposit: 40,
        serviceStatus: "ok",
        lastServiceNote: "Veličine S do XL"
      }
    ],
    customers: [
      {
        id: "C-SK1",
        name: "Emir Hadžić",
        company: "Sarajevo",
        phone: "+387 61 420-815",
        note: "Vikend skijaš, broj pancerica 42"
      },
      {
        id: "C-SK2",
        name: "Luka Babić",
        company: "Banja Luka",
        phone: "+387 65 712-304",
        note: "Porodični najam sa dvoje dece"
      },
      {
        id: "C-SK3",
        name: "Tanja Vasić",
        company: "Ski škola Poljice",
        phone: "+387 66 290-118",
        note: "Grupna oprema za polaznike"
      }
    ],
    initialRentals: [
      {
        id: "IZD-2026-301",
        customerName: "Emir Hadžić (Sarajevo)",
        customerPhone: "+387 61 420-815",
        startOffsetDays: 0,
        endOffsetDays: 2,
        deposit: 120,
        status: "active",
        damagePhoto: true,
        docPhotoAttached: true,
        docConsent: true,
        issueDurationSec: 7,
        note: "Preuzeto u radnji Poljice u 08:45",
        items: [
          { sku: "SKI-12", qty: 1 },
          { sku: "KAC-01", qty: 1 },
          { sku: "STP-02", qty: 1 }
        ]
      },
      {
        id: "IZD-2026-302",
        customerName: "Luka Babić (Banja Luka)",
        customerPhone: "+387 65 712-304",
        startOffsetDays: -2,
        endOffsetDays: -1,
        deposit: 120,
        status: "active",
        damagePhoto: false,
        docPhotoAttached: false,
        docConsent: false,
        issueDurationSec: 10,
        note: "Trebalo vratiti juče do 17:00",
        items: [
          { sku: "BRD-04", qty: 1 },
          { sku: "KRN-04", qty: 1 }
        ]
      },
      {
        id: "IZD-2026-303",
        customerName: "Tanja Vasić (Ski škola Poljice)",
        customerPhone: "+387 66 290-118",
        startOffsetDays: -4,
        endOffsetDays: -2,
        deposit: 80,
        status: "returned",
        returnedNote: "Vraćeno kompletno",
        damagePhoto: false,
        docPhotoAttached: false,
        docConsent: false,
        issueDurationSec: 8,
        note: "Grupa dece",
        items: [
          { sku: "KAC-01", qty: 8 }
        ]
      }
    ]
  },

  foto: {
    slug: "foto",
    label: "Foto i video",
    companyName: "Kadar Foto & Video Rent",
    city: "Beograd",
    country: "RS",
    currency: "RSD",
    subtitle: "Kamere, objektivi, rasveta i zvuk",
    items: [
      {
        sku: "CAM-01",
        name: "Sony FX3 Cinema #01",
        category: "Serijska oprema",
        mode: "serial",
        unitLabel: "kom",
        totalQty: 1,
        dailyPrice: 9500,
        deposit: 40000,
        serviceStatus: "ok",
        lastServiceNote: "Senzor čist, poslednji firmware"
      },
      {
        sku: "LNS-02",
        name: "Sony 24-70mm GM II #02",
        category: "Serijska oprema",
        mode: "serial",
        unitLabel: "kom",
        totalQty: 1,
        dailyPrice: 4200,
        deposit: 20000,
        serviceStatus: "ok",
        lastServiceNote: "UV filter postavljen, bez ogrebotina"
      },
      {
        sku: "DRN-01",
        name: "DJI Mavic 3 Pro #01",
        category: "Serijska oprema",
        mode: "serial",
        unitLabel: "kom",
        totalQty: 1,
        dailyPrice: 8500,
        deposit: 35000,
        serviceStatus: "ok",
        lastServiceNote: "Provereni propeleri i 3 baterije"
      },
      {
        sku: "LED-03",
        name: "Aputure 600d Pro #03",
        category: "Serijska oprema",
        mode: "serial",
        unitLabel: "kom",
        totalQty: 1,
        dailyPrice: 5400,
        deposit: 20000,
        serviceStatus: "ok",
        lastServiceNote: "Kabl i reflektor u koferu"
      },
      {
        sku: "AUD-02",
        name: "Sennheiser MKH 416 #02",
        category: "Serijska oprema",
        mode: "serial",
        unitLabel: "kom",
        totalQty: 1,
        dailyPrice: 2600,
        deposit: 12000,
        serviceStatus: "ok",
        lastServiceNote: "Sa blimp zaštitom"
      },
      {
        sku: "GMB-01",
        name: "DJI RS 4 Pro #01",
        category: "Serijska oprema",
        mode: "serial",
        unitLabel: "kom",
        totalQty: 1,
        dailyPrice: 3200,
        deposit: 15000,
        serviceStatus: "service",
        lastServiceNote: "Kalibracija motora ose nagiba"
      },
      {
        sku: "BAT-01",
        name: "NP-FZ100 baterija + punjač",
        category: "Grupni pribor",
        mode: "bulk",
        unitLabel: "kom",
        totalQty: 24,
        dailyPrice: 450,
        deposit: 1500,
        serviceStatus: "ok",
        lastServiceNote: "Sve baterije napunjene na 100%"
      },
      {
        sku: "CST-02",
        name: "C-Stand stativ sa rukom",
        category: "Grupni pribor",
        mode: "bulk",
        unitLabel: "kom",
        totalQty: 16,
        dailyPrice: 800,
        deposit: 3000,
        serviceStatus: "ok",
        lastServiceNote: "Vreće za teg uključene"
      },
      {
        sku: "SDC-03",
        name: "SDXC V90 128GB kartica",
        category: "Grupni pribor",
        mode: "bulk",
        unitLabel: "kom",
        totalQty: 20,
        dailyPrice: 700,
        deposit: 2500,
        serviceStatus: "ok",
        lastServiceNote: "Formatirane u kameri"
      },
      {
        sku: "XLR-04",
        name: "XLR audio kabl 10m",
        category: "Grupni pribor",
        mode: "bulk",
        unitLabel: "kom",
        totalQty: 30,
        dailyPrice: 250,
        deposit: 800,
        serviceStatus: "ok",
        lastServiceNote: "Neutrik konektori provereni"
      }
    ],
    customers: [
      {
        id: "C-FT1",
        name: "Stefan Radović",
        company: "Frame Produkcija",
        phone: "064/811-23-40",
        note: "Snimanje reklama i korporativnih intervjua"
      },
      {
        id: "C-FT2",
        name: "Milica Janković",
        company: "Studio Vračar",
        phone: "063/209-64-12",
        note: "Redovno uzima rasvetu i C-standove"
      }
    ],
    initialRentals: [
      {
        id: "IZD-2026-401",
        customerName: "Stefan Radović (Frame Produkcija)",
        customerPhone: "064/811-23-40",
        startOffsetDays: 0,
        endOffsetDays: 1,
        deposit: 60000,
        status: "active",
        damagePhoto: true,
        docPhotoAttached: true,
        docConsent: true,
        issueDurationSec: 10,
        note: "Snimanje na terenu, torba sa 4 baterije",
        items: [
          { sku: "CAM-01", qty: 1 },
          { sku: "LNS-02", qty: 1 },
          { sku: "BAT-01", qty: 4 }
        ]
      },
      {
        id: "IZD-2026-402",
        customerName: "Milica Janković (Studio Vračar)",
        customerPhone: "063/209-64-12",
        startOffsetDays: -2,
        endOffsetDays: -1,
        deposit: 20000,
        status: "active",
        damagePhoto: true,
        docPhotoAttached: false,
        docConsent: false,
        issueDurationSec: 9,
        note: "Kasni povraćaj rasvete",
        items: [
          { sku: "LED-03", qty: 1 },
          { sku: "CST-02", qty: 4 }
        ]
      }
    ]
  }
};
