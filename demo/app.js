(function () {
  "use strict";

  var STORAGE_PREFIX = "izdaj_prikaz_v1_";
  var niches = window.IZDAJ_NICHES || {};
  var nicheKeys = Object.keys(niches);
  if (!nicheKeys.length) {
    return;
  }

  var state = {
    nicheSlug: "alati",
    activeTab: "pult",
    cleanMode: false,
    dateFrom: "",
    dateTo: "",
    modeFilter: "all",
    pultSearch: "",
    equipSearch: "",
    rentalFilter: "active",
    cart: {},
    items: [],
    customers: [],
    rentals: [],
    nextRentalSeq: 120,
    pultStartMs: null,
    damagePhoto: false,
    docPhoto: false,
    returningRentalId: null,
    serviceSku: null,
    lastIssuedRentalId: null,
    isSubmitting: false
  };

  var toastTimer = null;
  var els = {};

  function cacheElements() {
    els.nicheBar = document.getElementById("niche-bar");
    els.nichePills = document.getElementById("niche-pills");
    els.copyLinkBtn = document.getElementById("copy-link-btn");
    els.companyNameHeader = document.getElementById("company-name-header");
    els.nicheSubtitle = document.getElementById("niche-subtitle");

    els.tabPultBtn = document.getElementById("tab-pult-btn");
    els.tabKalendarBtn = document.getElementById("tab-kalendar-btn");
    els.tabReversiBtn = document.getElementById("tab-reversi-btn");
    els.tabOpremaBtn = document.getElementById("tab-oprema-btn");

    els.viewPult = document.getElementById("view-pult");
    els.viewKalendar = document.getElementById("view-kalendar");
    els.viewReversi = document.getElementById("view-reversi");
    els.viewOprema = document.getElementById("view-oprema");

    els.pultTimerBadge = document.getElementById("pult-timer-badge");
    els.qrScanInput = document.getElementById("qr-scan-input");
    els.qrSimBtn = document.getElementById("qr-sim-btn");
    els.dateFrom = document.getElementById("date-from");
    els.dateTo = document.getElementById("date-to");
    els.dateFromDisplay = document.getElementById("date-from-display");
    els.dateToDisplay = document.getElementById("date-to-display");
    els.daysBadge = document.getElementById("days-badge");
    els.pultErrorBanner = document.getElementById("pult-error-banner");
    els.pultSearch = document.getElementById("pult-search");
    els.pultSearchClear = document.getElementById("pult-search-clear");
    els.pultCatalog = document.getElementById("pult-catalog");
    els.pultBar = document.getElementById("pult-bar");
    els.pultTotalDisplay = document.getElementById("pult-total-display");
    els.pultSubDisplay = document.getElementById("pult-sub-display");
    els.openCheckoutBtn = document.getElementById("open-checkout-btn");

    els.calendarGridWrap = document.getElementById("calendar-grid-wrap");

    els.kpiActive = document.getElementById("kpi-active");
    els.kpiOverdue = document.getElementById("kpi-overdue");
    els.kpiDeposits = document.getElementById("kpi-deposits");
    els.kpiRevenue = document.getElementById("kpi-revenue");
    els.rentalsList = document.getElementById("rentals-list");
    els.exportCsvBtn = document.getElementById("export-csv-btn");
    els.resetSampleBtn = document.getElementById("reset-sample-btn");

    els.equipSearch = document.getElementById("equip-search");
    els.openCsvImportBtn = document.getElementById("open-csv-import-btn");
    els.openAddEquipBtn = document.getElementById("open-add-equip-btn");
    els.equipmentList = document.getElementById("equipment-list");

    els.checkoutModal = document.getElementById("checkout-modal");
    els.closeCheckoutBtn = document.getElementById("close-checkout-btn");
    els.checkoutFormState = document.getElementById("checkout-form-state");
    els.confirmationState = document.getElementById("confirmation-state");
    els.checkoutCustomerSelect = document.getElementById("checkout-customer-select");
    els.checkoutName = document.getElementById("checkout-name");
    els.checkoutPhone = document.getElementById("checkout-phone");
    els.checkoutDeposit = document.getElementById("checkout-deposit");
    els.checkoutCurrencyLbl = document.getElementById("checkout-currency-lbl");
    els.toggleDamagePhotoBtn = document.getElementById("toggle-damage-photo-btn");
    els.docConsentCheckbox = document.getElementById("doc-consent-checkbox");
    els.toggleDocPhotoBtn = document.getElementById("toggle-doc-photo-btn");
    els.checkoutNote = document.getElementById("checkout-note");
    els.checkoutLines = document.getElementById("checkout-lines");
    els.checkoutTotals = document.getElementById("checkout-totals");
    els.checkoutError = document.getElementById("checkout-error");
    els.confirmIssueBtn = document.getElementById("confirm-issue-btn");
    els.confirmRef = document.getElementById("confirm-ref");
    els.confirmSpeed = document.getElementById("confirm-speed");
    els.confirmDesc = document.getElementById("confirm-desc");
    els.confirmPrintBtn = document.getElementById("confirm-print-btn");
    els.confirmToRentalsBtn = document.getElementById("confirm-to-rentals-btn");
    els.confirmCloseBtn = document.getElementById("confirm-close-btn");

    els.returnModal = document.getElementById("return-modal");
    els.closeReturnBtn = document.getElementById("close-return-btn");
    els.returnSummary = document.getElementById("return-summary");
    els.returnCondition = document.getElementById("return-condition");
    els.returnDepositAction = document.getElementById("return-deposit-action");
    els.returnNote = document.getElementById("return-note");
    els.returnPrivacyNotice = document.getElementById("return-privacy-notice");
    els.confirmReturnBtn = document.getElementById("confirm-return-btn");

    els.equipmentModal = document.getElementById("equipment-modal");
    els.closeEquipBtn = document.getElementById("close-equip-btn");
    els.equipMode = document.getElementById("equip-mode");
    els.equipSku = document.getElementById("equip-sku");
    els.equipName = document.getElementById("equip-name");
    els.equipQty = document.getElementById("equip-qty");
    els.equipPrice = document.getElementById("equip-price");
    els.equipDeposit = document.getElementById("equip-deposit");
    els.equipError = document.getElementById("equip-error");
    els.saveEquipBtn = document.getElementById("save-equip-btn");

    els.serviceModal = document.getElementById("service-modal");
    els.closeServiceBtn = document.getElementById("close-service-btn");
    els.serviceItemLabel = document.getElementById("service-item-label");
    els.serviceStatusSelect = document.getElementById("service-status-select");
    els.serviceNoteInput = document.getElementById("service-note-input");
    els.saveServiceBtn = document.getElementById("save-service-btn");

    els.csvImportModal = document.getElementById("csv-import-modal");
    els.closeCsvBtn = document.getElementById("close-csv-btn");
    els.csvImportText = document.getElementById("csv-import-text");
    els.loadCsvSampleBtn = document.getElementById("load-csv-sample-btn");
    els.csvImportError = document.getElementById("csv-import-error");
    els.runCsvImportBtn = document.getElementById("run-csv-import-btn");

    els.toast = document.getElementById("toast");
    els.printSheet = document.getElementById("print-sheet");
  }

  function escapeHtml(val) {
    return String(val == null ? "" : val)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function todayIso(offsetDays) {
    var d = new Date();
    d.setHours(12, 0, 0, 0);
    if (offsetDays) {
      d.setDate(d.getDate() + offsetDays);
    }
    var y = d.getFullYear();
    var m = String(d.getMonth() + 1).padStart(2, "0");
    var day = String(d.getDate()).padStart(2, "0");
    return y + "-" + m + "-" + day;
  }

  function formatSrDate(iso) {
    if (!iso || typeof iso !== "string") {
      return "";
    }
    var parts = iso.split("-");
    if (parts.length !== 3) {
      return iso;
    }
    return parts[2] + "." + parts[1] + "." + parts[0] + ".";
  }

  function formatShortDay(iso) {
    var parts = String(iso || "").split("-");
    if (parts.length !== 3) {
      return iso;
    }
    return parts[2] + "." + parts[1] + ".";
  }

  function calcDaysInclusive(fromIso, toIso) {
    var a = new Date(fromIso + "T12:00:00");
    var b = new Date(toIso + "T12:00:00");
    if (isNaN(a.getTime()) || isNaN(b.getTime())) {
      return 1;
    }
    var diff = Math.round((b.getTime() - a.getTime()) / 86400000);
    return Math.max(1, diff + 1);
  }

  function rangesOverlap(aStart, aEnd, bStart, bEnd) {
    return String(aStart) <= String(bEnd) && String(bStart) <= String(aEnd);
  }

  function currentNiche() {
    return niches[state.nicheSlug] || niches.alati;
  }

  function formatMoney(amount) {
    var num = Number.isFinite(Number(amount)) ? Math.max(0, Math.round(Number(amount))) : 0;
    return num.toLocaleString("sr-RS") + " " + currentNiche().currency;
  }

  function showToast(msg) {
    els.toast.textContent = msg;
    els.toast.classList.remove("hidden");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      els.toast.classList.add("hidden");
    }, 2600);
  }

  function showPultError(msg) {
    if (!msg) {
      els.pultErrorBanner.textContent = "";
      els.pultErrorBanner.classList.add("hidden");
      return;
    }
    els.pultErrorBanner.textContent = msg;
    els.pultErrorBanner.classList.remove("hidden");
  }

  function getItemBySku(sku) {
    for (var i = 0; i < state.items.length; i += 1) {
      if (state.items[i].sku === sku) {
        return state.items[i];
      }
    }
    return null;
  }

  function getBookedQty(sku, fromDate, toDate) {
    var total = 0;
    for (var i = 0; i < state.rentals.length; i += 1) {
      var r = state.rentals[i];
      if (!r || r.status === "returned") {
        continue;
      }
      if (!rangesOverlap(r.startDate, r.endDate, fromDate, toDate)) {
        continue;
      }
      var lines = Array.isArray(r.items) ? r.items : [];
      for (var j = 0; j < lines.length; j += 1) {
        if (lines[j].sku === sku) {
          var q = Number(lines[j].qty);
          if (Number.isFinite(q) && q > 0) {
            total += Math.floor(q);
          }
        }
      }
    }
    return total;
  }

  function getAvailableQty(item, fromDate, toDate) {
    if (!item) {
      return 0;
    }
    if (item.mode === "serial") {
      if (item.serviceStatus === "service") {
        return 0;
      }
      return getBookedQty(item.sku, fromDate, toDate) > 0 ? 0 : 1;
    }
    var cap = Number.isFinite(Number(item.totalQty)) ? Math.max(0, Math.floor(Number(item.totalQty))) : 0;
    return Math.max(0, cap - getBookedQty(item.sku, fromDate, toDate));
  }

  function isRentalOverdue(rental) {
    if (!rental || rental.status === "returned") {
      return false;
    }
    return String(rental.endDate) < todayIso(0);
  }

  function seedFromNiche(niche) {
    var items = niche.items.map(function (it) {
      return Object.assign({}, it);
    });
    var customers = niche.customers.map(function (c) {
      return Object.assign({}, c);
    });
    var rentals = niche.initialRentals.map(function (r) {
      var days = calcDaysInclusive(todayIso(r.startOffsetDays), todayIso(r.endOffsetDays));
      var total = 0;
      var lineCopies = r.items.map(function (ln) {
        var found = null;
        for (var i = 0; i < items.length; i += 1) {
          if (items[i].sku === ln.sku) {
            found = items[i];
            break;
          }
        }
        var unitPrice = found ? found.dailyPrice : 0;
        total += unitPrice * ln.qty * days;
        return {
          sku: ln.sku,
          name: found ? found.name : ln.sku,
          mode: found ? found.mode : "bulk",
          qty: ln.qty,
          dailyPrice: unitPrice
        };
      });
      return {
        id: r.id,
        customerName: r.customerName,
        customerPhone: r.customerPhone,
        startDate: todayIso(r.startOffsetDays),
        endDate: todayIso(r.endOffsetDays),
        days: days,
        totalPrice: total,
        deposit: r.deposit,
        status: r.status,
        returnedNote: r.returnedNote || "",
        damagePhoto: Boolean(r.damagePhoto),
        docPhotoAttached: Boolean(r.docPhotoAttached),
        docConsent: Boolean(r.docConsent),
        issueDurationSec: r.issueDurationSec || 10,
        note: r.note || "",
        items: lineCopies
      };
    });
    return {
      items: items,
      customers: customers,
      rentals: rentals,
      nextRentalSeq: 410
    };
  }

  function sanitizeCart() {
    var clean = {};
    var keys = Object.keys(state.cart || {});
    for (var i = 0; i < keys.length; i += 1) {
      var sku = keys[i];
      var item = getItemBySku(sku);
      var rawQty = Math.floor(Number(state.cart[sku]));
      if (!item || !Number.isFinite(rawQty) || rawQty <= 0) {
        continue;
      }
      var avail = getAvailableQty(item, state.dateFrom, state.dateTo);
      if (avail <= 0) {
        continue;
      }
      clean[sku] = Math.min(rawQty, avail);
    }
    state.cart = clean;
  }

  function saveState() {
    try {
      var payload = {
        items: state.items,
        customers: state.customers,
        rentals: state.rentals,
        nextRentalSeq: state.nextRentalSeq,
        cart: state.cart,
        dateFrom: state.dateFrom,
        dateTo: state.dateTo
      };
      localStorage.setItem(STORAGE_PREFIX + state.nicheSlug, JSON.stringify(payload));
    } catch (e) {
      // Ignore storage quota errors in sandboxed contexts
    }
  }

  function loadNiche(slug) {
    state.nicheSlug = niches[slug] ? slug : "alati";
    var niche = currentNiche();
    var seeded = seedFromNiche(niche);
    state.items = seeded.items;
    state.customers = seeded.customers;
    state.rentals = seeded.rentals;
    state.nextRentalSeq = seeded.nextRentalSeq;
    state.dateFrom = todayIso(0);
    state.dateTo = todayIso(1);
    state.cart = {};
    state.pultStartMs = null;
    showPultError("");

    try {
      var raw = localStorage.getItem(STORAGE_PREFIX + state.nicheSlug);
      if (raw) {
        var parsed = JSON.parse(raw);
        if (parsed && typeof parsed === "object") {
          if (Array.isArray(parsed.items) && parsed.items.length) {
            state.items = parsed.items.map(function (it) {
              var qty = Math.max(1, Math.floor(Number(it.totalQty) || 1));
              var price = Math.max(0, Math.floor(Number(it.dailyPrice) || 0));
              var dep = Math.max(0, Math.floor(Number(it.deposit) || 0));
              return {
                sku: String(it.sku || ""),
                name: String(it.name || ""),
                category: String(it.category || (it.mode === "serial" ? "Serijska oprema" : "Grupni inventar")),
                mode: it.mode === "serial" ? "serial" : "bulk",
                unitLabel: String(it.unitLabel || "kom"),
                totalQty: it.mode === "serial" ? 1 : qty,
                dailyPrice: price,
                deposit: dep,
                serviceStatus: it.serviceStatus === "service" ? "service" : "ok",
                lastServiceNote: String(it.lastServiceNote || "")
              };
            }).filter(function (it) {
              return it.sku && it.name;
            });
          }
          if (Array.isArray(parsed.rentals)) {
            state.rentals = parsed.rentals.map(function (r) {
              return Object.assign({}, r, {
                deposit: Math.max(0, Math.floor(Number(r.deposit) || 0)),
                totalPrice: Math.max(0, Math.floor(Number(r.totalPrice) || 0)),
                items: Array.isArray(r.items) ? r.items.map(function (ln) {
                  return Object.assign({}, ln, {
                    qty: Math.max(1, Math.floor(Number(ln.qty) || 1))
                  });
                }) : []
              });
            });
          }
          if (Number.isFinite(Number(parsed.nextRentalSeq)) && Number(parsed.nextRentalSeq) >= 410) {
            state.nextRentalSeq = Math.floor(Number(parsed.nextRentalSeq));
          }
          if (parsed.dateFrom && /^\d{4}-\d{2}-\d{2}$/.test(parsed.dateFrom)) {
            state.dateFrom = parsed.dateFrom;
          }
          if (parsed.dateTo && /^\d{4}-\d{2}-\d{2}$/.test(parsed.dateTo) && parsed.dateTo >= state.dateFrom) {
            state.dateTo = parsed.dateTo;
          } else {
            state.dateTo = state.dateFrom;
          }
          if (parsed.cart && typeof parsed.cart === "object") {
            state.cart = parsed.cart;
          }
        }
      }
    } catch (e) {
      // Fallback safely to seeded niche state on corrupted JSON
    }

    sanitizeCart();
    renderAll();
  }

  function setCartQty(sku, requestedQty) {
    var item = getItemBySku(sku);
    if (!item) {
      return false;
    }
    var num = Math.floor(Number(requestedQty));
    if (!Number.isFinite(num) || num <= 0) {
      delete state.cart[sku];
      showPultError("");
      saveState();
      renderPultCatalog();
      renderPultBar();
      return true;
    }

    var avail = getAvailableQty(item, state.dateFrom, state.dateTo);
    if (num > avail) {
      var reason = item.serviceStatus === "service"
        ? "Primerak " + item.sku + " je trenutno na servisu i ne može se izdati."
        : "Nedovoljno na stanju za izabrane datume: " + item.name + " ima slobodno " + avail + " " + item.unitLabel + " (traženo " + num + ").";
      showPultError(reason);
      renderPultCatalog();
      return false;
    }

    if (!state.pultStartMs) {
      state.pultStartMs = Date.now();
    }
    state.cart[sku] = item.mode === "serial" ? 1 : num;
    showPultError("");
    saveState();
    renderPultCatalog();
    renderPultBar();
    return true;
  }

  function renderNicheBar() {
    if (state.cleanMode) {
      els.nicheBar.classList.add("hidden");
    } else {
      els.nicheBar.classList.remove("hidden");
    }
    els.nichePills.innerHTML = nicheKeys.map(function (slug) {
      var n = niches[slug];
      var active = slug === state.nicheSlug ? " active" : "";
      return '<button type="button" class="niche-pill' + active + '" data-niche="' + escapeHtml(slug) + '">' + escapeHtml(n.label) + "</button>";
    }).join("");
  }

  function renderHeader() {
    var n = currentNiche();
    els.companyNameHeader.textContent = n.companyName;
    els.nicheSubtitle.textContent = n.city + " • " + n.subtitle + " • " + n.currency;
    els.checkoutCurrencyLbl.textContent = n.currency;

    var tabs = [
      { id: "pult", btn: els.tabPultBtn, view: els.viewPult },
      { id: "kalendar", btn: els.tabKalendarBtn, view: els.viewKalendar },
      { id: "reversi", btn: els.tabReversiBtn, view: els.viewReversi },
      { id: "oprema", btn: els.tabOpremaBtn, view: els.viewOprema }
    ];
    tabs.forEach(function (t) {
      var isAct = state.activeTab === t.id;
      t.btn.classList.toggle("active", isAct);
      t.btn.setAttribute("aria-selected", isAct ? "true" : "false");
      t.view.classList.toggle("hidden", !isAct);
    });
    els.pultBar.classList.toggle("hidden", state.activeTab !== "pult");
  }

  function renderDateRow() {
    els.dateFrom.value = state.dateFrom;
    els.dateTo.value = state.dateTo;
    if (els.dateFromDisplay) {
      els.dateFromDisplay.textContent = formatSrDate(state.dateFrom);
    }
    if (els.dateToDisplay) {
      els.dateToDisplay.textContent = formatSrDate(state.dateTo);
    }
    var days = calcDaysInclusive(state.dateFrom, state.dateTo);
    els.daysBadge.textContent = days === 1 ? "1 dan" : days + " dana";
  }

  function renderPultCatalog() {
    var q = state.pultSearch.trim().toLowerCase();
    els.pultSearchClear.classList.toggle("hidden", !q);

    var filtered = state.items.filter(function (it) {
      if (state.modeFilter !== "all" && it.mode !== state.modeFilter) {
        return false;
      }
      if (!q) {
        return true;
      }
      return (it.sku + " " + it.name + " " + it.category).toLowerCase().indexOf(q) !== -1;
    });

    if (!filtered.length) {
      els.pultCatalog.innerHTML = '<div class="card">Nema artikala za zadati filter.</div>';
      return;
    }

    els.pultCatalog.innerHTML = filtered.map(function (it) {
      var avail = getAvailableQty(it, state.dateFrom, state.dateTo);
      var inCart = state.cart[it.sku] || 0;
      var isSelected = inCart > 0;
      var badgeCls = "ok";
      var availTxt = "";
      if (it.mode === "serial") {
        if (it.serviceStatus === "service") {
          badgeCls = "busy";
          availTxt = "Na servisu";
        } else if (avail === 0) {
          badgeCls = "busy";
          availTxt = "Zauzet u terminu";
        } else {
          badgeCls = "ok";
          availTxt = "Slobodan";
        }
      } else {
        if (avail === 0) {
          badgeCls = "busy";
          availTxt = "Popunjeno (0 / " + it.totalQty + ")";
        } else if (avail < it.totalQty) {
          badgeCls = "low";
          availTxt = "Slobodno " + avail + " / " + it.totalQty + " " + it.unitLabel;
        } else {
          badgeCls = "ok";
          availTxt = "Slobodno " + avail + " / " + it.totalQty + " " + it.unitLabel;
        }
      }

      var modeBadge = it.mode === "serial"
        ? '<span class="mode-badge serial">Serijski QR</span>'
        : '<span class="mode-badge bulk">Grupno po komadu</span>';

      var controlsHtml = "";
      if (it.mode === "serial") {
        if (isSelected) {
          controlsHtml = '<button type="button" class="btn-secondary" data-serial-toggle="' + escapeHtml(it.sku) + '">✓ Na reversu</button>';
        } else {
          controlsHtml = '<button type="button" class="btn-primary-sm" data-serial-toggle="' + escapeHtml(it.sku) + '" ' + (avail <= 0 ? "disabled" : "") + '>Na revers</button>';
        }
      } else {
        controlsHtml =
          '<div class="qty-stepper">' +
            '<button type="button" class="qty-btn" data-dec="' + escapeHtml(it.sku) + '" ' + (inCart <= 0 ? "disabled" : "") + '>−</button>' +
            '<input type="number" class="qty-input tabular" min="0" max="' + avail + '" value="' + inCart + '" data-qty-input="' + escapeHtml(it.sku) + '" aria-label="Količina za ' + escapeHtml(it.name) + '">' +
            '<button type="button" class="qty-btn" data-inc="' + escapeHtml(it.sku) + '" ' + (inCart >= avail ? "disabled" : "") + '>+</button>' +
          "</div>" +
          '<div class="quick-add-row">' +
            '<button type="button" class="quick-chip" data-add-step="10" data-sku="' + escapeHtml(it.sku) + '">+10</button>' +
            '<button type="button" class="quick-chip" data-add-step="50" data-sku="' + escapeHtml(it.sku) + '">+50</button>' +
          "</div>";
      }

      return (
        '<article class="item-card' + (isSelected ? " selected" : "") + '" data-sku-card="' + escapeHtml(it.sku) + '">' +
          '<div class="item-main">' +
            '<div class="item-badges">' +
              '<span class="sku-badge">' + escapeHtml(it.sku) + "</span>" +
              modeBadge +
              '<span class="avail-badge ' + badgeCls + '">' + escapeHtml(availTxt) + "</span>" +
            "</div>" +
            '<div class="item-title">' + escapeHtml(it.name) + "</div>" +
            '<div class="item-meta tabular">' + escapeHtml(formatMoney(it.dailyPrice)) + " / dan • Depozit: " + escapeHtml(formatMoney(it.deposit)) + "</div>" +
          "</div>" +
          '<div class="item-controls">' + controlsHtml + "</div>" +
        "</article>"
      );
    }).join("");
  }

  function getCartSummary() {
    var days = calcDaysInclusive(state.dateFrom, state.dateTo);
    var lines = [];
    var totalUnits = 0;
    var totalPrice = 0;
    var suggestedDeposit = 0;

    Object.keys(state.cart).forEach(function (sku) {
      var qty = state.cart[sku];
      var item = getItemBySku(sku);
      if (!item || qty <= 0) {
        return;
      }
      var lineTotal = item.dailyPrice * qty * days;
      lines.push({
        sku: item.sku,
        name: item.name,
        mode: item.mode,
        qty: qty,
        unitLabel: item.unitLabel,
        dailyPrice: item.dailyPrice,
        lineTotal: lineTotal
      });
      totalUnits += qty;
      totalPrice += lineTotal;
      suggestedDeposit += item.deposit * (item.mode === "serial" ? 1 : Math.min(qty, 20));
    });

    return {
      days: days,
      lines: lines,
      totalUnits: totalUnits,
      totalPrice: totalPrice,
      suggestedDeposit: suggestedDeposit
    };
  }

  function formatStavke(n) {
    var mod10 = n % 10;
    var mod100 = n % 100;
    if (mod10 === 1 && mod100 !== 11) {
      return n + " stavka";
    }
    if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) {
      return n + " stavke";
    }
    return n + " stavki";
  }

  function renderPultBar() {
    var summary = getCartSummary();
    els.pultTotalDisplay.textContent = formatMoney(summary.totalPrice);
    if (!summary.lines.length) {
      els.pultSubDisplay.textContent = "Izaberite opremu";
      els.openCheckoutBtn.disabled = true;
      els.pultTimerBadge.textContent = "Spremno";
    } else {
      var stavkeLabel = formatStavke(summary.lines.length);
      els.pultSubDisplay.textContent = stavkeLabel + " • Depozit " + formatMoney(summary.suggestedDeposit);
      els.openCheckoutBtn.disabled = false;
      els.pultTimerBadge.textContent = "Na reversu: " + stavkeLabel;
    }
  }

  function renderCalendar() {
    var days = [];
    for (var i = 0; i < 7; i += 1) {
      var iso = todayIso(i);
      days.push({ iso: iso, label: i === 0 ? "Danas" : formatShortDay(iso) });
    }

    var desktopRows = state.items.map(function (it) {
      var cells = days.map(function (d) {
        var avail = getAvailableQty(it, d.iso, d.iso);
        var cls = "free";
        var txt = "";
        if (it.serviceStatus === "service") {
          cls = "service";
          txt = "Servis";
        } else if (it.mode === "serial") {
          cls = avail > 0 ? "free" : "full";
          txt = avail > 0 ? "Slobodan" : "Zauzet";
        } else {
          if (avail === 0) {
            cls = "full";
          } else if (avail < it.totalQty) {
            cls = "partial";
          }
          txt = avail + "/" + it.totalQty;
        }
        return '<td><span class="cal-cell-badge ' + cls + ' tabular">' + escapeHtml(txt) + "</span></td>";
      }).join("");

      return (
        "<tr>" +
          "<td><strong>" + escapeHtml(it.name) + '</strong><br><span class="section-sub">' + escapeHtml(it.sku) + "</span></td>" +
          cells +
        "</tr>"
      );
    }).join("");

    var desktopHead = days.map(function (d) {
      return '<th class="tabular">' + escapeHtml(d.label) + "</th>";
    }).join("");

    var mobileCards = state.items.map(function (it) {
      var strips = days.map(function (d) {
        var avail = getAvailableQty(it, d.iso, d.iso);
        var cls = "free";
        var val = "";
        if (it.serviceStatus === "service") {
          cls = "service";
          val = "Srv";
        } else if (it.mode === "serial") {
          cls = avail > 0 ? "free" : "full";
          val = avail > 0 ? "OK" : "X";
        } else {
          if (avail === 0) {
            cls = "full";
          } else if (avail < it.totalQty) {
            cls = "partial";
          }
          val = String(avail);
        }
        return '<div class="cal-day-mini ' + cls + '"><div>' + escapeHtml(d.label.replace(".", "")) + "</div><div>" + escapeHtml(val) + "</div></div>";
      }).join("");

      return (
        '<div class="card">' +
          '<div class="item-badges"><span class="sku-badge">' + escapeHtml(it.sku) + "</span></div>" +
          '<div class="item-title">' + escapeHtml(it.name) + "</div>" +
          '<div class="cal-day-strip tabular">' + strips + "</div>" +
        "</div>"
      );
    }).join("");

    els.calendarGridWrap.innerHTML =
      '<div class="cal-table-wrap">' +
        '<table class="cal-table"><thead><tr><th>Artikal</th>' + desktopHead + "</tr></thead><tbody>" + desktopRows + "</tbody></table>" +
      "</div>" +
      '<div class="cal-mobile-cards">' + mobileCards + "</div>";
  }

  function renderRentals() {
    var activeCount = 0;
    var overdueCount = 0;
    var depositSum = 0;
    var revenueSum = 0;

    state.rentals.forEach(function (r) {
      if (r.status !== "returned") {
        activeCount += 1;
        depositSum += r.deposit || 0;
        revenueSum += r.totalPrice || 0;
        if (isRentalOverdue(r)) {
          overdueCount += 1;
        }
      }
    });

    els.kpiActive.textContent = String(activeCount);
    els.kpiOverdue.textContent = String(overdueCount);
    els.kpiDeposits.textContent = formatMoney(depositSum);
    els.kpiRevenue.textContent = formatMoney(revenueSum);

    var filtered = state.rentals.filter(function (r) {
      if (state.rentalFilter === "active") {
        return r.status !== "returned";
      }
      if (state.rentalFilter === "overdue") {
        return isRentalOverdue(r);
      }
      if (state.rentalFilter === "returned") {
        return r.status === "returned";
      }
      return true;
    });

    if (!filtered.length) {
      els.rentalsList.innerHTML = '<div class="card">Nema reversa u izabranom filteru.</div>';
      return;
    }

    els.rentalsList.innerHTML = filtered.map(function (r) {
      var overdue = isRentalOverdue(r);
      var statusCls = r.status === "returned" ? "returned" : (overdue ? "overdue" : "active");
      var statusTxt = r.status === "returned" ? "Vraćeno" : (overdue ? "Kasni povraćaj" : "Aktivan");
      var linesTxt = (r.items || []).map(function (ln) {
        return escapeHtml(ln.qty + "x " + ln.name + " (" + ln.sku + ")");
      }).join(" • ");

      var actionsHtml = '<button type="button" class="btn-secondary" data-print-rental="' + escapeHtml(r.id) + '">PDF Revers</button>';
      if (r.status !== "returned") {
        actionsHtml =
          '<button type="button" class="btn-primary-sm" data-return-rental="' + escapeHtml(r.id) + '">Vrati opremu</button>' +
          '<button type="button" class="btn-secondary" data-remind-rental="' + escapeHtml(r.id) + '">Podsetnik</button>' +
          actionsHtml;
      }

      return (
        '<article class="rental-card' + (overdue ? " overdue" : "") + '">' +
          '<div class="rental-top">' +
            '<div>' +
              '<div class="rental-title">' + escapeHtml(r.id) + " • " + escapeHtml(r.customerName) + "</div>" +
              '<div class="rental-meta tabular">Tel: ' + escapeHtml(r.customerPhone) + " • Termin: " + escapeHtml(formatSrDate(r.startDate)) + " do " + escapeHtml(formatSrDate(r.endDate)) + " • Depozit: " + escapeHtml(formatMoney(r.deposit)) + "</div>" +
            "</div>" +
            '<span class="status-pill ' + statusCls + '">' + escapeHtml(statusTxt) + "</span>" +
          "</div>" +
          '<div class="rental-items-list">' + linesTxt + "</div>" +
          (r.note ? '<div class="rental-meta">Napomena: ' + escapeHtml(r.note) + "</div>" : "") +
          (r.returnedNote ? '<div class="rental-meta">Povraćaj: ' + escapeHtml(r.returnedNote) + "</div>" : "") +
          '<div class="rental-actions">' + actionsHtml + "</div>" +
        "</article>"
      );
    }).join("");
  }

  function renderEquipment() {
    var q = state.equipSearch.trim().toLowerCase();
    var list = state.items.filter(function (it) {
      if (!q) {
        return true;
      }
      return (it.sku + " " + it.name + " " + it.category).toLowerCase().indexOf(q) !== -1;
    });

    els.equipmentList.innerHTML = list.map(function (it) {
      var modeLabel = it.mode === "serial" ? "Serijski (QR)" : "Grupni (količina: " + it.totalQty + " " + it.unitLabel + ")";
      var svcBadge = it.serviceStatus === "service"
        ? '<span class="avail-badge busy">Na servisu</span>'
        : '<span class="avail-badge ok">Ispravan</span>';

      return (
        '<article class="item-card">' +
          '<div class="item-main">' +
            '<div class="item-badges">' +
              '<span class="sku-badge">' + escapeHtml(it.sku) + "</span>" +
              '<span class="mode-badge ' + (it.mode === "serial" ? "serial" : "bulk") + '">' + escapeHtml(modeLabel) + "</span>" +
              svcBadge +
            "</div>" +
            '<div class="item-title">' + escapeHtml(it.name) + "</div>" +
            '<div class="item-meta tabular">' + escapeHtml(formatMoney(it.dailyPrice)) + " / dan • Depozit: " + escapeHtml(formatMoney(it.deposit)) + (it.lastServiceNote ? " • " + escapeHtml(it.lastServiceNote) : "") + "</div>" +
          "</div>" +
          '<div class="item-controls">' +
            (it.mode === "serial"
              ? '<button type="button" class="btn-secondary" data-open-service="' + escapeHtml(it.sku) + '">Servisni dnevnik</button>'
              : '<span class="section-sub">Bez QR nalepnica</span>') +
          "</div>" +
        "</article>"
      );
    }).join("");
  }

  function renderAll() {
    renderNicheBar();
    renderHeader();
    renderDateRow();
    renderPultCatalog();
    renderPultBar();
    renderCalendar();
    renderRentals();
    renderEquipment();
  }

  function closeAllModals() {
    els.checkoutModal.classList.add("hidden");
    els.returnModal.classList.add("hidden");
    els.equipmentModal.classList.add("hidden");
    els.serviceModal.classList.add("hidden");
    els.csvImportModal.classList.add("hidden");
  }

  function openCheckoutModal() {
    var summary = getCartSummary();
    if (!summary.lines.length) {
      return;
    }
    els.checkoutFormState.classList.remove("hidden");
    els.confirmationState.classList.add("hidden");
    els.checkoutError.classList.add("hidden");
    els.checkoutError.textContent = "";

    var custOpts = ['<option value="">Novi kupac (brzi unos ispod)</option>'].concat(
      state.customers.map(function (c) {
        return '<option value="' + escapeHtml(c.id) + '">' + escapeHtml(c.name + " (" + c.company + ")") + "</option>";
      })
    );
    els.checkoutCustomerSelect.innerHTML = custOpts.join("");
    els.checkoutName.value = "";
    els.checkoutPhone.value = "";
    els.checkoutDeposit.value = String(summary.suggestedDeposit);
    els.checkoutNote.value = "";
    state.damagePhoto = false;
    state.docPhoto = false;
    els.toggleDamagePhotoBtn.textContent = "Priloži sliku stanja";
    els.docConsentCheckbox.checked = false;
    els.toggleDocPhotoBtn.disabled = true;
    els.toggleDocPhotoBtn.textContent = "Snimi fotografiju dokumenta (opciono)";

    els.checkoutLines.innerHTML = summary.lines.map(function (ln) {
      return '<div class="checkout-line-row"><span>' + escapeHtml(ln.qty + "x " + ln.name) + '</span><span class="tabular">' + escapeHtml(formatMoney(ln.lineTotal)) + "</span></div>";
    }).join("");

    els.checkoutTotals.innerHTML =
      "<div>Termin: <strong>" + escapeHtml(formatSrDate(state.dateFrom)) + " do " + escapeHtml(formatSrDate(state.dateTo)) + "</strong> (" + summary.days + " dana)</div>" +
      "<div>Ukupno za naplatu: <strong>" + escapeHtml(formatMoney(summary.totalPrice)) + "</strong></div>";

    els.checkoutModal.classList.remove("hidden");
  }

  function confirmIssueRental() {
    if (state.isSubmitting) {
      return;
    }
    state.isSubmitting = true;
    els.confirmIssueBtn.disabled = true;

    try {
      var name = els.checkoutName.value.trim();
      var phone = els.checkoutPhone.value.trim();
      var deposit = Math.max(0, Math.floor(Number(els.checkoutDeposit.value) || 0));
      var note = els.checkoutNote.value.trim();
      var summary = getCartSummary();

      if (!name || !phone) {
        els.checkoutError.textContent = "Unesite ime kupca i broj telefona.";
        els.checkoutError.classList.remove("hidden");
        return;
      }
      if (!summary.lines.length) {
        els.checkoutError.textContent = "Nema izabranih stavki za izdavanje.";
        els.checkoutError.classList.remove("hidden");
        return;
      }

      // Server-like re-check before commit
      for (var i = 0; i < summary.lines.length; i += 1) {
        var ln = summary.lines[i];
        var item = getItemBySku(ln.sku);
        var avail = getAvailableQty(item, state.dateFrom, state.dateTo);
        if (!item || ln.qty > avail) {
          els.checkoutError.textContent = "Artikal " + ln.sku + " više nema dovoljnu slobodnu količinu (" + avail + ").";
          els.checkoutError.classList.remove("hidden");
          return;
        }
      }

      if (state.docPhoto && !els.docConsentCheckbox.checked) {
        els.checkoutError.textContent = "Za sliku dokumenta potreban je pristanak kupca.";
        els.checkoutError.classList.remove("hidden");
        return;
      }

      state.nextRentalSeq += 1;
      var rentalId = "IZD-2026-" + state.nextRentalSeq;
      var elapsedSec = state.pultStartMs ? Math.max(2, Math.min(99, Math.round((Date.now() - state.pultStartMs) / 1000))) : 6;

      var newRental = {
        id: rentalId,
        customerName: name,
        customerPhone: phone,
        startDate: state.dateFrom,
        endDate: state.dateTo,
        days: summary.days,
        totalPrice: summary.totalPrice,
        deposit: deposit,
        status: "active",
        returnedNote: "",
        damagePhoto: state.damagePhoto,
        docPhotoAttached: state.docPhoto && els.docConsentCheckbox.checked,
        docConsent: els.docConsentCheckbox.checked,
        issueDurationSec: elapsedSec,
        note: note,
        items: summary.lines.map(function (ln) {
          return {
            sku: ln.sku,
            name: ln.name,
            mode: ln.mode,
            qty: ln.qty,
            dailyPrice: ln.dailyPrice
          };
        })
      };

      state.rentals.unshift(newRental);
      state.cart = {};
      state.pultStartMs = null;
      state.lastIssuedRentalId = rentalId;
      saveState();

      els.checkoutFormState.classList.add("hidden");
      els.confirmationState.classList.remove("hidden");
      els.confirmRef.textContent = "Revers br. " + rentalId;
      els.confirmSpeed.textContent = "Izdato za " + elapsedSec + " s";
      els.confirmDesc.textContent = "Kupac: " + name + " • Depozit: " + formatMoney(deposit) + ". Lager je odmah ažuriran za izabrani termin.";

      renderAll();
    } finally {
      state.isSubmitting = false;
      els.confirmIssueBtn.disabled = false;
    }
  }

  function openReturnModal(rentalId) {
    var r = null;
    for (var i = 0; i < state.rentals.length; i += 1) {
      if (state.rentals[i].id === rentalId) {
        r = state.rentals[i];
        break;
      }
    }
    if (!r) {
      return;
    }
    state.returningRentalId = rentalId;
    els.returnSummary.innerHTML =
      "<div><strong>" + escapeHtml(r.id) + "</strong> • " + escapeHtml(r.customerName) + "</div>" +
      "<div>Depozit na reversu: <strong>" + escapeHtml(formatMoney(r.deposit)) + "</strong></div>";
    els.returnCondition.value = "ok";
    els.returnDepositAction.value = "full";
    els.returnNote.value = "";
    if (r.docPhotoAttached) {
      els.returnPrivacyNotice.textContent = "ZZPL / BiH 12/2025 zaštita: priložena fotografija dokumenta biće trajno obrisana čim potvrdite povraćaj.";
      els.returnPrivacyNotice.classList.remove("hidden");
    } else {
      els.returnPrivacyNotice.classList.add("hidden");
    }
    els.returnModal.classList.remove("hidden");
  }

  function confirmReturnRental() {
    var r = null;
    for (var i = 0; i < state.rentals.length; i += 1) {
      if (state.rentals[i].id === state.returningRentalId) {
        r = state.rentals[i];
        break;
      }
    }
    if (!r) {
      return;
    }
    var cond = els.returnCondition.value === "damaged" ? "Uočeno oštećenje" : "Ispravno";
    var depTxt = els.returnDepositAction.value === "partial" ? "zadržan deo depozita" : "vraćen ceo depozit";
    var extra = els.returnNote.value.trim();
    var hadDoc = r.docPhotoAttached;

    r.status = "returned";
    r.docPhotoAttached = false;
    r.returnedNote = cond + ", " + depTxt + (extra ? " (" + extra + ")" : "");
    saveState();
    closeAllModals();
    renderAll();
    showToast(hadDoc ? "Oprema vraćena na lager i fotografija dokumenta obrisana" : "Oprema vraćena na raspoloživo stanje");
  }

  function printRentalPdf(rentalId) {
    var r = null;
    for (var i = 0; i < state.rentals.length; i += 1) {
      if (state.rentals[i].id === rentalId) {
        r = state.rentals[i];
        break;
      }
    }
    if (!r) {
      return;
    }
    var n = currentNiche();
    var rows = (r.items || []).map(function (ln) {
      return "<tr><td>" + escapeHtml(ln.sku) + "</td><td>" + escapeHtml(ln.name) + "</td><td>" + escapeHtml(String(ln.qty)) + "</td><td>" + escapeHtml(formatMoney(ln.dailyPrice * ln.qty * r.days)) + "</td></tr>";
    }).join("");

    els.printSheet.innerHTML =
      '<div class="print-header">' +
        '<div><h2 style="margin:0;">REVERS OPREME ' + escapeHtml(r.id) + "</h2><div>" + escapeHtml(n.companyName) + " • " + escapeHtml(n.city) + "</div></div>" +
        '<div style="text-align:right;"><div>Datum izdavanja: ' + escapeHtml(formatSrDate(r.startDate)) + "</div><div>Rok vraćanja: " + escapeHtml(formatSrDate(r.endDate)) + "</div></div>" +
      "</div>" +
      "<div><strong>Korisnik opreme:</strong> " + escapeHtml(r.customerName) + " • <strong>Telefon:</strong> " + escapeHtml(r.customerPhone) + "</div>" +
      '<table class="print-table"><thead><tr><th>Šifra</th><th>Naziv opreme</th><th>Kol.</th><th>Iznos najma</th></tr></thead><tbody>' + rows + "</tbody></table>" +
      "<div><strong>Ukupno najam:</strong> " + escapeHtml(formatMoney(r.totalPrice)) + " • <strong>Primljen depozit:</strong> " + escapeHtml(formatMoney(r.deposit)) + "</div>" +
      (r.note ? '<div style="margin-top:6px;"><strong>Napomena:</strong> ' + escapeHtml(r.note) + "</div>" : "") +
      '<div class="print-sigs"><div class="print-sig-line">Predao (' + escapeHtml(n.companyName) + ')</div><div class="print-sig-line">Primio (' + escapeHtml(r.customerName) + ")</div></div>";

    if (typeof window.print === "function") {
      window.print();
    }
  }

  function sanitizeCsvCell(val) {
    var s = String(val == null ? "" : val);
    if (/^[=+\-@\t\r]/.test(s)) {
      s = "'" + s;
    }
    return '"' + s.replace(/"/g, '""') + '"';
  }

  function exportRentalsCsv() {
    var header = ["ReversID", "Kupac", "Telefon", "Preuzimanje", "Povracaj", "Status", "Najam", "Depozit", "Napomena"];
    var rows = [header.map(sanitizeCsvCell).join(",")];
    state.rentals.forEach(function (r) {
      var st = r.status === "returned" ? "Vraceno" : (isRentalOverdue(r) ? "Kasni" : "Aktivan");
      rows.push([
        r.id, r.customerName, r.customerPhone, r.startDate, r.endDate, st,
        r.totalPrice, r.deposit, r.note || ""
      ].map(sanitizeCsvCell).join(","));
    });
    var blob = new Blob(["\uFEFF" + rows.join("\r\n")], { type: "text/csv;charset=utf-8;" });
    var url = URL.createObjectURL(blob);
    var a = document.createElement("a");
    a.href = url;
    a.download = "rentix_reversi_" + state.nicheSlug + ".csv";
    a.click();
    URL.revokeObjectURL(url);
    showToast("CSV izvoz reversa preuzet");
  }

  function bindEvents() {
    els.nichePills.addEventListener("click", function (e) {
      var btn = e.target.closest("[data-niche]");
      if (btn) {
        loadNiche(btn.dataset.niche);
      }
    });

    els.copyLinkBtn.addEventListener("click", function () {
      var u = new URL(window.location.href);
      u.searchParams.set("nisa", state.nicheSlug);
      u.searchParams.set("cist", "1");
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(u.toString()).then(function () {
          showToast("Link za nišu " + currentNiche().label + " kopiran");
        }).catch(function () {
          showToast("Link spreman u adresi pregledača");
        });
      } else {
        showToast("Link spreman u adresi pregledača");
      }
    });

    [
      { btn: els.tabPultBtn, id: "pult" },
      { btn: els.tabKalendarBtn, id: "kalendar" },
      { btn: els.tabReversiBtn, id: "reversi" },
      { btn: els.tabOpremaBtn, id: "oprema" }
    ].forEach(function (t) {
      t.btn.addEventListener("click", function () {
        state.activeTab = t.id;
        renderHeader();
      });
    });

    els.qrSimBtn.addEventListener("click", function () {
      for (var i = 0; i < state.items.length; i += 1) {
        var it = state.items[i];
        if (it.mode === "serial" && !state.cart[it.sku] && getAvailableQty(it, state.dateFrom, state.dateTo) > 0) {
          els.qrScanInput.value = it.sku;
          setCartQty(it.sku, 1);
          showToast("Skeniran QR: " + it.sku + " (" + it.name + ")");
          return;
        }
      }
      showToast("Svi slobodni serijski primerci su već na reversu");
    });

    els.qrScanInput.addEventListener("keydown", function (e) {
      if (e.key === "Enter") {
        e.preventDefault();
        var code = els.qrScanInput.value.trim().toUpperCase();
        var item = getItemBySku(code);
        if (!item) {
          showPultError("Šifra " + code + " nije pronađena na lageru.");
          return;
        }
        if (setCartQty(item.sku, (state.cart[item.sku] || 0) + 1)) {
          els.qrScanInput.value = "";
          showToast("Dodato skeniranjem: " + item.sku);
        }
      }
    });

    [els.dateFrom, els.dateTo].forEach(function (inp) {
      inp.addEventListener("click", function () {
        if (typeof this.showPicker === "function") {
          try { this.showPicker(); } catch (err) {}
        }
      });
    });

    els.dateFrom.addEventListener("change", function () {
      if (els.dateFrom.value) {
        state.dateFrom = els.dateFrom.value;
        if (state.dateTo < state.dateFrom) {
          state.dateTo = state.dateFrom;
        }
        sanitizeCart();
        saveState();
        renderDateRow();
        renderPultCatalog();
        renderPultBar();
      }
    });

    els.dateTo.addEventListener("change", function () {
      if (els.dateTo.value) {
        state.dateTo = els.dateTo.value < state.dateFrom ? state.dateFrom : els.dateTo.value;
        sanitizeCart();
        saveState();
        renderDateRow();
        renderPultCatalog();
        renderPultBar();
      }
    });

    document.querySelectorAll("[data-preset]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var p = btn.dataset.preset;
        state.dateFrom = todayIso(0);
        if (p === "today") {
          state.dateTo = todayIso(0);
        } else if (p === "weekend") {
          state.dateTo = todayIso(1);
        } else if (p === "three") {
          state.dateTo = todayIso(2);
        } else if (p === "seven") {
          state.dateTo = todayIso(6);
        }
        sanitizeCart();
        saveState();
        renderDateRow();
        renderPultCatalog();
        renderPultBar();
      });
    });

    els.pultSearch.addEventListener("input", function () {
      state.pultSearch = els.pultSearch.value;
      renderPultCatalog();
    });

    els.pultSearchClear.addEventListener("click", function () {
      state.pultSearch = "";
      els.pultSearch.value = "";
      renderPultCatalog();
    });

    document.querySelectorAll("[data-mode]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        state.modeFilter = btn.dataset.mode;
        document.querySelectorAll("[data-mode]").forEach(function (b) {
          b.classList.toggle("active", b === btn);
        });
        renderPultCatalog();
      });
    });

    els.pultCatalog.addEventListener("click", function (e) {
      var serialBtn = e.target.closest("[data-serial-toggle]");
      if (serialBtn) {
        var sku = serialBtn.dataset.serialToggle;
        setCartQty(sku, state.cart[sku] ? 0 : 1);
        return;
      }
      var incBtn = e.target.closest("[data-inc]");
      if (incBtn) {
        var incSku = incBtn.dataset.inc;
        setCartQty(incSku, (state.cart[incSku] || 0) + 1);
        return;
      }
      var decBtn = e.target.closest("[data-dec]");
      if (decBtn) {
        var decSku = decBtn.dataset.dec;
        setCartQty(decSku, (state.cart[decSku] || 0) - 1);
        return;
      }
      var stepBtn = e.target.closest("[data-add-step]");
      if (stepBtn) {
        var sSku = stepBtn.dataset.sku;
        var addVal = Number(stepBtn.dataset.addStep);
        setCartQty(sSku, (state.cart[sSku] || 0) + addVal);
      }
    });

    els.pultCatalog.addEventListener("change", function (e) {
      var inp = e.target.closest("[data-qty-input]");
      if (inp) {
        setCartQty(inp.dataset.qtyInput, inp.value);
      }
    });

    els.openCheckoutBtn.addEventListener("click", openCheckoutModal);
    els.closeCheckoutBtn.addEventListener("click", closeAllModals);

    els.checkoutCustomerSelect.addEventListener("change", function () {
      var cid = els.checkoutCustomerSelect.value;
      for (var i = 0; i < state.customers.length; i += 1) {
        if (state.customers[i].id === cid) {
          els.checkoutName.value = state.customers[i].name + " (" + state.customers[i].company + ")";
          els.checkoutPhone.value = state.customers[i].phone;
          return;
        }
      }
    });

    els.toggleDamagePhotoBtn.addEventListener("click", function () {
      state.damagePhoto = !state.damagePhoto;
      els.toggleDamagePhotoBtn.textContent = state.damagePhoto ? "✓ Slika stanja priložena" : "Priloži sliku stanja";
    });

    els.docConsentCheckbox.addEventListener("change", function () {
      els.toggleDocPhotoBtn.disabled = !els.docConsentCheckbox.checked;
      if (!els.docConsentCheckbox.checked) {
        state.docPhoto = false;
        els.toggleDocPhotoBtn.textContent = "Snimi fotografiju dokumenta (opciono)";
      }
    });

    els.toggleDocPhotoBtn.addEventListener("click", function () {
      if (!els.docConsentCheckbox.checked) {
        return;
      }
      state.docPhoto = !state.docPhoto;
      els.toggleDocPhotoBtn.textContent = state.docPhoto ? "✓ Slika dokumenta snimljena (briše se po povraćaju)" : "Snimi fotografiju dokumenta (opciono)";
    });

    els.confirmIssueBtn.addEventListener("click", confirmIssueRental);

    els.confirmPrintBtn.addEventListener("click", function () {
      if (state.lastIssuedRentalId) {
        printRentalPdf(state.lastIssuedRentalId);
      }
    });

    els.confirmToRentalsBtn.addEventListener("click", function () {
      closeAllModals();
      state.activeTab = "reversi";
      renderHeader();
    });

    els.confirmCloseBtn.addEventListener("click", closeAllModals);

    document.querySelectorAll("[data-rfilter]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        state.rentalFilter = btn.dataset.rfilter;
        document.querySelectorAll("[data-rfilter]").forEach(function (b) {
          b.classList.toggle("active", b === btn);
        });
        renderRentals();
      });
    });

    els.rentalsList.addEventListener("click", function (e) {
      var retBtn = e.target.closest("[data-return-rental]");
      if (retBtn) {
        openReturnModal(retBtn.dataset.returnRental);
        return;
      }
      var remBtn = e.target.closest("[data-remind-rental]");
      if (remBtn) {
        var rId = remBtn.dataset.remindRental;
        var msg = "Poštovani, podsetnik za povraćaj opreme po reversu " + rId + " (" + currentNiche().companyName + "). Javite kada vraćate opremu.";
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(msg).catch(function () {});
        }
        showToast("Poruka podsetnika kopirana (" + rId + ")");
        return;
      }
      var prtBtn = e.target.closest("[data-print-rental]");
      if (prtBtn) {
        printRentalPdf(prtBtn.dataset.printRental);
      }
    });

    els.closeReturnBtn.addEventListener("click", closeAllModals);
    els.confirmReturnBtn.addEventListener("click", confirmReturnRental);
    els.exportCsvBtn.addEventListener("click", exportRentalsCsv);

    els.resetSampleBtn.addEventListener("click", function () {
      try {
        localStorage.removeItem(STORAGE_PREFIX + state.nicheSlug);
      } catch (e) {}
      loadNiche(state.nicheSlug);
      showToast("Početno stanje primera je vraćeno");
    });

    els.equipSearch.addEventListener("input", function () {
      state.equipSearch = els.equipSearch.value;
      renderEquipment();
    });

    els.openAddEquipBtn.addEventListener("click", function () {
      els.equipError.classList.add("hidden");
      els.equipSku.value = "";
      els.equipName.value = "";
      els.equipQty.value = "10";
      els.equipPrice.value = "500";
      els.equipDeposit.value = "1000";
      els.equipmentModal.classList.remove("hidden");
    });

    els.closeEquipBtn.addEventListener("click", closeAllModals);

    els.equipMode.addEventListener("change", function () {
      if (els.equipMode.value === "serial") {
        els.equipQty.value = "1";
        els.equipQty.disabled = true;
      } else {
        els.equipQty.disabled = false;
      }
    });

    els.saveEquipBtn.addEventListener("click", function () {
      var mode = els.equipMode.value === "serial" ? "serial" : "bulk";
      var sku = els.equipSku.value.trim().toUpperCase();
      var name = els.equipName.value.trim();
      var qty = mode === "serial" ? 1 : Math.max(1, Math.floor(Number(els.equipQty.value) || 0));
      var price = Math.max(1, Math.floor(Number(els.equipPrice.value) || 0));
      var dep = Math.max(0, Math.floor(Number(els.equipDeposit.value) || 0));

      if (!sku || !name) {
        els.equipError.textContent = "Unesite šifru i naziv opreme.";
        els.equipError.classList.remove("hidden");
        return;
      }
      if (getItemBySku(sku)) {
        els.equipError.textContent = "Šifra " + sku + " već postoji.";
        els.equipError.classList.remove("hidden");
        return;
      }

      state.items.unshift({
        sku: sku,
        name: name,
        category: mode === "serial" ? "Serijska oprema" : "Grupni inventar",
        mode: mode,
        unitLabel: "kom",
        totalQty: qty,
        dailyPrice: price,
        deposit: dep,
        serviceStatus: "ok",
        lastServiceNote: "Dodato u lager"
      });
      saveState();
      closeAllModals();
      renderAll();
      showToast("Dodata oprema: " + name);
    });

    els.equipmentList.addEventListener("click", function (e) {
      var svcBtn = e.target.closest("[data-open-service]");
      if (svcBtn) {
        var it = getItemBySku(svcBtn.dataset.openService);
        if (!it) {
          return;
        }
        state.serviceSku = it.sku;
        els.serviceItemLabel.textContent = it.sku + " • " + it.name;
        els.serviceStatusSelect.value = it.serviceStatus;
        els.serviceNoteInput.value = it.lastServiceNote || "";
        els.serviceModal.classList.remove("hidden");
      }
    });

    els.closeServiceBtn.addEventListener("click", closeAllModals);

    els.saveServiceBtn.addEventListener("click", function () {
      var it = getItemBySku(state.serviceSku);
      if (!it) {
        return;
      }
      it.serviceStatus = els.serviceStatusSelect.value === "service" ? "service" : "ok";
      it.lastServiceNote = els.serviceNoteInput.value.trim();
      sanitizeCart();
      saveState();
      closeAllModals();
      renderAll();
      showToast("Servisni status sačuvan za " + it.sku);
    });

    els.openCsvImportBtn.addEventListener("click", function () {
      els.csvImportError.classList.add("hidden");
      els.csvImportModal.classList.remove("hidden");
    });

    els.closeCsvBtn.addEventListener("click", closeAllModals);

    els.loadCsvSampleBtn.addEventListener("click", function () {
      els.csvImportText.value =
        "MES-07;Mešalica za beton 140L #07;serial;1;1800;8000\n" +
        "KLJ-12;Stega građevinska 60cm;bulk;45;110;400";
    });

    els.runCsvImportBtn.addEventListener("click", function () {
      var raw = els.csvImportText.value.trim();
      if (!raw) {
        els.csvImportError.textContent = "Nalepite bar jedan red u CSV formatu.";
        els.csvImportError.classList.remove("hidden");
        return;
      }
      var lines = raw.split(/\r?\n/);
      var added = 0;
      lines.forEach(function (line) {
        var parts = line.split(/[;,]/).map(function (s) { return s.trim(); });
        if (parts.length < 5 || !parts[0] || !parts[1]) {
          return;
        }
        var sku = parts[0].toUpperCase();
        if (getItemBySku(sku)) {
          return;
        }
        var mode = parts[2].toLowerCase() === "serial" ? "serial" : "bulk";
        var qty = mode === "serial" ? 1 : Math.max(1, Math.floor(Number(parts[3]) || 1));
        var price = Math.max(1, Math.floor(Number(parts[4]) || 100));
        var dep = Math.max(0, Math.floor(Number(parts[5]) || 0));
        state.items.push({
          sku: sku,
          name: parts[1],
          category: mode === "serial" ? "Serijska oprema" : "Grupni inventar",
          mode: mode,
          unitLabel: "kom",
          totalQty: qty,
          dailyPrice: price,
          deposit: dep,
          serviceStatus: "ok",
          lastServiceNote: "Uvezeno iz CSV tabele"
        });
        added += 1;
      });
      if (!added) {
        els.csvImportError.textContent = "Nijedan novi artikal nije uvezen (proverite format ili šifre).";
        els.csvImportError.classList.remove("hidden");
        return;
      }
      saveState();
      closeAllModals();
      renderAll();
      showToast("Uvezeno artikala: " + added);
    });

    [els.checkoutModal, els.returnModal, els.equipmentModal, els.serviceModal, els.csvImportModal].forEach(function (backdrop) {
      backdrop.addEventListener("click", function (e) {
        if (e.target === backdrop) {
          closeAllModals();
        }
      });
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") {
        closeAllModals();
      }
    });
  }

  function registerServiceWorker() {
    if ("serviceWorker" in navigator && (window.location.protocol === "http:" || window.location.protocol === "https:")) {
      navigator.serviceWorker.register("./sw.js?v=6").catch(function () {});
    }
  }

  function init() {
    cacheElements();
    bindEvents();

    var params = new URLSearchParams(window.location.search);
    var nisaParam = params.get("nisa");
    var pogledParam = params.get("pogled");
    state.cleanMode = params.get("cist") === "1";

    var allowedTabs = { pult: true, kalendar: true, reversi: true, oprema: true };
    if (pogledParam && allowedTabs[pogledParam]) {
      state.activeTab = pogledParam;
    }
    var targetSlug = nisaParam && niches[nisaParam] ? nisaParam : "alati";
    loadNiche(targetSlug);
    registerServiceWorker();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
