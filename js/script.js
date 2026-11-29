/**
 * Flavor Bazzar: menu, order bag, opening hours and reviews.
 * Plain JavaScript. Menu data lives in menu-data.js, reviews in reviews.js.
 */
(function () {
  'use strict';

  /* ======================================================================
     Settings
     ====================================================================== */

  const RESTAURANT_NAME = 'Flavor Bazzar';
  const WHATSAPP_NUMBER = '923260861111';
  const FREE_DELIVERY_MIN = 1000;
  const EXTRA_CHEESE_PRICE = 100;
  const MAX_QTY = 50;

  // Opening hours in Pakistan time. Closing time is after midnight (2:00 AM).
  const HOURS = {
    timeZone: 'Asia/Karachi',
    fallbackUtcOffsetHours: 5,
    openMin: 12 * 60, // 12:00 PM
    closeMin: 2 * 60, // 2:00 AM (next day)
    openLabel: '12:00 PM',
    closeLabel: '2:00 AM'
  };

  // true: guests can build an order while closed, but cannot send it.
  // false: "Add" is blocked too while closed.
  const ALLOW_BAG_WHEN_CLOSED = true;

  const CATEGORY_IMAGES = {
    pizza: IMAGES.pizza,
    'pizza-deals': IMAGES.pizzaDeals,
    'burger-deals': IMAGES.burgerDeals,
    burgers: IMAGES.burgers,
    'beef-burgers': IMAGES.beefBurgers,
    'rolls-wraps': IMAGES.rollsWraps,
    starters: IMAGES.starters,
    platters: IMAGES.platters,
    pasta: IMAGES.pasta,
    'french-fries': IMAGES.fries,
    'injected-broast': IMAGES.broast,
    sandwiches: IMAGES.sandwiches
  };

  // Subtitles that only repeat the category name are not shown on dishes.
  const GENERIC_SUBTITLES = new Set([
    'Burger Zone',
    'Roll / Wrap Zone',
    'Starters',
    'Platter',
    'Pasta Zone',
    'French Fries Zone',
    'Sandwich Zone',
    'Sandwich',
    'Burger Deals',
    'Pizza Deals',
    'Beef Burger',
    'Injected Broast'
  ]);

  /* ======================================================================
     State
     ====================================================================== */

  const state = {
    activeCategory: 'all',
    searchQuery: '',
    selections: {}, // { [itemId]: { variantIdx, extraCheese } }
    bag: [] // [{ key, itemId, name, variantLabel, showVariant, extraCheese, unitPrice, qty }]
  };

  const dishSyncers = new Map(); // itemId -> function

  /* ======================================================================
     Helpers
     ====================================================================== */

  const $ = (id) => document.getElementById(id);

  function formatPKR(amount) {
    return 'Rs. ' + Number(amount).toLocaleString('en-PK');
  }

  function getSelection(itemId) {
    if (!state.selections[itemId]) {
      state.selections[itemId] = { variantIdx: 0, extraCheese: false };
    }
    return state.selections[itemId];
  }

  function lineKey(item, variant, extraCheese) {
    return item.id + '__' + variant.label + '__' + (extraCheese ? 'cheese' : 'plain');
  }

  function findLine(key) {
    return state.bag.find((line) => line.key === key);
  }

  function bagTotals() {
    return {
      items: state.bag.reduce((sum, line) => sum + line.qty, 0),
      amount: state.bag.reduce((sum, line) => sum + line.unitPrice * line.qty, 0)
    };
  }

  function dishDetail(item) {
    if (item.description) return item.description;
    const sub = item.subtitle || '';
    if (sub.includes('\u00b7')) return sub.split('\u00b7')[1].trim();
    return GENERIC_SUBTITLES.has(sub) ? '' : sub;
  }

  /* ======================================================================
     Opening hours
     ====================================================================== */

  let karachiFormatter = null;
  try {
    karachiFormatter = new Intl.DateTimeFormat('en-GB', {
      timeZone: HOURS.timeZone,
      hour: 'numeric',
      minute: 'numeric',
      second: 'numeric',
      hourCycle: 'h23'
    });
  } catch (err) {
    karachiFormatter = null;
  }

  // Current time in Pakistan, whatever the visitor's own time zone is.
  function pakistanNow() {
    if (karachiFormatter) {
      const parts = karachiFormatter.formatToParts(new Date());
      const pick = (type) => Number(parts.find((p) => p.type === type).value);
      return { h: pick('hour') % 24, m: pick('minute'), s: pick('second') };
    }
    const d = new Date(Date.now() + HOURS.fallbackUtcOffsetHours * 3600 * 1000);
    return { h: d.getUTCHours(), m: d.getUTCMinutes(), s: d.getUTCSeconds() };
  }

  function formatClock(totalMinutes) {
    const h24 = Math.floor(totalMinutes / 60) % 24;
    const m = totalMinutes % 60;
    const suffix = h24 >= 12 ? 'PM' : 'AM';
    const h12 = h24 % 12 === 0 ? 12 : h24 % 12;
    return h12 + ':' + String(m).padStart(2, '0') + ' ' + suffix;
  }

  function formatDuration(minutes) {
    const total = Math.max(1, Math.round(minutes));
    const h = Math.floor(total / 60);
    const m = total % 60;
    if (h === 0) return m + ' min';
    if (m === 0) return h + (h === 1 ? ' hour' : ' hours');
    return h + ' h ' + m + ' min';
  }

  function getStatus() {
    const now = pakistanNow();
    const mins = now.h * 60 + now.m;
    const isOpen = mins >= HOURS.openMin || mins < HOURS.closeMin;

    let minutesLeft;
    if (isOpen) {
      minutesLeft = mins >= HOURS.openMin ? 1440 - mins + HOURS.closeMin : HOURS.closeMin - mins;
    } else {
      minutesLeft = HOURS.openMin - mins;
    }

    return {
      open: isOpen,
      closingSoon: isOpen && minutesLeft <= 60,
      minutesLeft,
      dayFraction: (mins + now.s / 60) / 1440,
      clock: formatClock(mins)
    };
  }

  function closedSentence(status) {
    return (
      'We take orders daily from ' + HOURS.openLabel + ' to ' + HOURS.closeLabel +
      '. We open at ' + HOURS.openLabel + ' (in ' + formatDuration(status.minutesLeft) + ').'
    );
  }

  const ticketEl = $('ticket');
  const pillEl = document.querySelector('[data-status-pill]');
  const pillTextEl = document.querySelector('[data-status-pill-text]');
  const ticketStateEl = document.querySelector('[data-ticket-state]');
  const ticketDetailEl = document.querySelector('[data-ticket-detail]');
  const miniStatusEl = document.querySelector('[data-mini-status]');
  const daybarNowEl = $('daybarNow');
  const daybarNowLabelEl = $('daybarNowLabel');
  const menuClosedNoticeEl = $('menuClosedNotice');
  const menuClosedTextEl = $('menuClosedText');
  const bagClosedBannerEl = $('bagClosedBanner');
  const closedDialogEl = $('closedDialog');
  const closedNextEl = $('closedNext');

  function refreshStatus() {
    const status = getStatus();
    const stateName = !status.open ? 'closed' : status.closingSoon ? 'closing' : 'open';

    let stateLabel;
    let detail;
    let pillText;
    let miniText;

    if (!status.open) {
      stateLabel = 'Closed right now';
      detail = 'We open today at ' + HOURS.openLabel + ', in ' + formatDuration(status.minutesLeft) + '.';
      pillText = 'Closed, opens at ' + HOURS.openLabel;
      miniText = 'Closed now';
    } else if (status.closingSoon) {
      stateLabel = 'Closing soon';
      detail = 'We close at ' + HOURS.closeLabel + ', in ' + formatDuration(status.minutesLeft) + '.';
      pillText = 'Closing soon, at ' + HOURS.closeLabel;
      miniText = 'Closing soon';
    } else {
      stateLabel = 'Open now';
      detail = 'We close at ' + HOURS.closeLabel + ', in ' + formatDuration(status.minutesLeft) + '.';
      pillText = 'Open now, until ' + HOURS.closeLabel;
      miniText = 'Open now';
    }

    if (ticketEl) ticketEl.dataset.state = stateName;
    if (ticketStateEl) ticketStateEl.textContent = stateLabel;
    if (ticketDetailEl) ticketDetailEl.textContent = detail;
    if (pillEl) pillEl.dataset.state = stateName;
    if (pillTextEl) pillTextEl.textContent = pillText;
    if (miniStatusEl) {
      miniStatusEl.dataset.state = stateName;
      miniStatusEl.textContent = miniText;
    }

    if (daybarNowEl) {
      const pct = Math.min(100, Math.max(0, status.dayFraction * 100));
      daybarNowEl.style.left = pct + '%';
      daybarNowEl.dataset.edge = pct < 14 ? 'left' : pct > 86 ? 'right' : '';
      daybarNowLabelEl.textContent = 'Now ' + status.clock;
    }

    if (menuClosedNoticeEl) {
      menuClosedNoticeEl.hidden = status.open;
      if (!status.open) {
        menuClosedTextEl.textContent =
          'We are closed right now. ' + closedSentence(status) +
          (ALLOW_BAG_WHEN_CLOSED
            ? ' You can still browse and build your order, but we cannot take it until we open.'
            : ' You can browse the menu until then.');
      }
    }

    if (bagClosedBannerEl) {
      bagClosedBannerEl.hidden = status.open;
      if (!status.open) {
        bagClosedBannerEl.textContent = 'Closed right now. ' + closedSentence(status);
      }
    }

    if (closedDialogEl && closedDialogEl.open) {
      fillClosedDialog(status);
    }

    updateCheckoutButton(status);
    return status;
  }

  function fillClosedDialog(status) {
    closedNextEl.textContent = 'Opens today at ' + HOURS.openLabel + ', in ' + formatDuration(status.minutesLeft);
  }

  function showClosedDialog() {
    const status = getStatus();
    fillClosedDialog(status);
    if (typeof closedDialogEl.showModal === 'function') {
      if (!closedDialogEl.open) closedDialogEl.showModal();
    } else {
      closedDialogEl.setAttribute('open', '');
    }
  }

  /** Returns true when an order action may go ahead. Otherwise explains why. */
  function guardOpen() {
    if (getStatus().open) return true;
    showClosedDialog();
    return false;
  }

  /* ======================================================================
     Order bag
     ====================================================================== */

  const bagDrawer = $('bagDrawer');
  const bagBackdrop = $('bagBackdrop');
  const closeBagBtn = $('closeBagBtn');
  const bagItemsEl = $('bagItems');
  const bagTotalValueEl = $('bagTotalValue');
  const bagDeliveryNoticeEl = $('bagDeliveryNotice');
  const deliveryProgressEl = $('deliveryProgress');
  const deliveryFillEl = $('deliveryFill');
  const bagCheckoutBtn = $('bagCheckoutBtn');
  const clearBagBtn = $('clearBagBtn');
  const orderBar = $('orderBar');
  const bagFieldsEl = $('bagFields');

  let lastBagOpener = null;

  function changeLine(item, selection, delta) {
    const variant = item.variants[selection.variantIdx] || item.variants[0];
    const key = lineKey(item, variant, selection.extraCheese);
    const unitPrice = variant.price + (selection.extraCheese ? EXTRA_CHEESE_PRICE : 0);
    let line = findLine(key);

    if (!line && delta > 0) {
      line = {
        key,
        itemId: item.id,
        name: item.name,
        variantLabel: variant.label,
        showVariant: item.variants.length > 1,
        extraCheese: selection.extraCheese,
        unitPrice,
        qty: 0
      };
      state.bag.push(line);
    }

    if (!line) return;

    line.qty = Math.min(MAX_QTY, line.qty + delta);
    if (line.qty <= 0) {
      state.bag = state.bag.filter((entry) => entry.key !== key);
    }

    renderBag();
    syncAllDishes();
  }

  function changeLineByKey(key, delta) {
    const line = findLine(key);
    if (!line) return;
    line.qty = Math.min(MAX_QTY, line.qty + delta);
    if (line.qty <= 0) {
      state.bag = state.bag.filter((entry) => entry.key !== key);
    }
  }

  function removeLine(key) {
    state.bag = state.bag.filter((entry) => entry.key !== key);
  }

  function buildBagWhatsAppUrl() {
    const customerName = $('customerNameInput').value.trim();
    const customerAddress = $('customerAddressInput').value.trim();
    const total = bagTotals().amount;

    const lines = ['Assalam-o-Alaikum ' + RESTAURANT_NAME + '!', 'I would like to order:'];

    state.bag.forEach((entry, index) => {
      const size = entry.showVariant ? ' (' + entry.variantLabel + ')' : '';
      const cheese = entry.extraCheese ? ' + Extra Cheese Slice' : '';
      lines.push(
        index + 1 + '. ' + entry.name + size + cheese + ' x' + entry.qty + ' \u2014 ' +
          formatPKR(entry.unitPrice * entry.qty)
      );
    });

    lines.push('');
    lines.push('Order Total: ' + formatPKR(total));
    if (total >= FREE_DELIVERY_MIN) {
      lines.push('Delivery: Qualifies for Free Home Delivery (within 3 km)');
    }
    if (customerName) lines.push('Name: ' + customerName);
    if (customerAddress) lines.push('Address: ' + customerAddress);

    return 'https://wa.me/' + WHATSAPP_NUMBER + '?text=' + encodeURIComponent(lines.join('\n'));
  }

  function updateCheckoutButton(status) {
    if (!bagCheckoutBtn) return;
    const open = (status || getStatus()).open;

    if (state.bag.length === 0) {
      bagCheckoutBtn.textContent = 'Add items to order';
      bagCheckoutBtn.setAttribute('aria-disabled', 'true');
      bagCheckoutBtn.removeAttribute('data-blocked');
      bagCheckoutBtn.setAttribute('href', '#');
      return;
    }

    if (!open) {
      bagCheckoutBtn.textContent = 'Closed until ' + HOURS.openLabel;
      bagCheckoutBtn.setAttribute('aria-disabled', 'true');
      bagCheckoutBtn.setAttribute('data-blocked', 'closed');
      bagCheckoutBtn.setAttribute('href', '#');
      return;
    }

    bagCheckoutBtn.textContent = 'Send order on WhatsApp';
    bagCheckoutBtn.removeAttribute('aria-disabled');
    bagCheckoutBtn.removeAttribute('data-blocked');
    bagCheckoutBtn.setAttribute('href', buildBagWhatsAppUrl());
  }

  function renderBag(focusSpec) {
    const totals = bagTotals();

    document.querySelectorAll('[data-bag-count]').forEach((el) => {
      el.textContent = String(totals.items);
      el.dataset.empty = totals.items === 0 ? 'true' : 'false';
    });
    document.querySelectorAll('[data-bag-total]').forEach((el) => {
      el.textContent = formatPKR(totals.amount);
    });
    bagTotalValueEl.textContent = formatPKR(totals.amount);
    orderBar.hidden = totals.items === 0 || !bagDrawer.hidden;

    // Delivery progress
    if (totals.items === 0) {
      bagDeliveryNoticeEl.textContent = 'Free home delivery on orders of Rs. 1,000 or more within 3 km.';
      deliveryProgressEl.classList.remove('is-free');
      deliveryFillEl.style.width = '0%';
    } else if (totals.amount >= FREE_DELIVERY_MIN) {
      bagDeliveryNoticeEl.textContent = 'Free home delivery unlocked (within 3 km).';
      deliveryProgressEl.classList.add('is-free');
      deliveryFillEl.style.width = '100%';
    } else {
      bagDeliveryNoticeEl.textContent =
        'Add ' + formatPKR(FREE_DELIVERY_MIN - totals.amount) + ' more for free home delivery within 3 km.';
      deliveryProgressEl.classList.remove('is-free');
      deliveryFillEl.style.width = Math.round((totals.amount / FREE_DELIVERY_MIN) * 100) + '%';
    }

    // Rows
    bagItemsEl.innerHTML = '';
    bagFieldsEl.hidden = totals.items === 0;
    clearBagBtn.disabled = totals.items === 0;

    if (state.bag.length === 0) {
      bagItemsEl.innerHTML =
        '<div class="bag-empty"><strong>Your order is empty</strong>' +
        'Add dishes from the menu, then come back here to send your order.</div>';
    } else {
      state.bag.forEach((entry) => {
        const row = document.createElement('div');
        row.className = 'bag-row';

        const meta = [];
        if (entry.showVariant) meta.push(entry.variantLabel);
        if (entry.extraCheese) meta.push('Extra cheese');
        meta.push(formatPKR(entry.unitPrice) + ' each');

        row.innerHTML =
          '<div>' +
          '<p class="bag-row-name"></p>' +
          '<p class="bag-row-meta"></p>' +
          '</div>' +
          '<p class="bag-row-sub tabular-nums"></p>' +
          '<div class="bag-row-controls">' +
          '<div class="stepper" role="group">' +
          '<button type="button" data-act="dec">\u2212</button>' +
          '<output class="tabular-nums" aria-live="polite"></output>' +
          '<button type="button" data-act="inc">+</button>' +
          '</div>' +
          '<button type="button" class="bag-remove" data-act="remove">Remove</button>' +
          '</div>';

        row.querySelector('.bag-row-name').textContent = entry.name;
        row.querySelector('.bag-row-meta').textContent = meta.join(', ');
        row.querySelector('.bag-row-sub').textContent = formatPKR(entry.unitPrice * entry.qty);
        row.querySelector('output').textContent = String(entry.qty);

        const dec = row.querySelector('[data-act="dec"]');
        const inc = row.querySelector('[data-act="inc"]');
        const rem = row.querySelector('[data-act="remove"]');
        dec.setAttribute('aria-label', (entry.qty === 1 ? 'Remove ' : 'Decrease quantity of ') + entry.name);
        inc.setAttribute('aria-label', 'Increase quantity of ' + entry.name);
        inc.disabled = entry.qty >= MAX_QTY;
        row.querySelector('.stepper').setAttribute('aria-label', 'Quantity for ' + entry.name);

        dec.addEventListener('click', () => {
          changeLineByKey(entry.key, -1);
          renderBag({ key: entry.key, act: 'dec' });
          syncAllDishes();
        });
        inc.addEventListener('click', () => {
          changeLineByKey(entry.key, 1);
          renderBag({ key: entry.key, act: 'inc' });
          syncAllDishes();
        });
        rem.addEventListener('click', () => {
          removeLine(entry.key);
          renderBag({ key: null });
          syncAllDishes();
        });

        row.dataset.key = entry.key;
        bagItemsEl.appendChild(row);
      });
    }

    updateCheckoutButton();

    // Keep keyboard focus where the guest was working
    if (focusSpec && !bagDrawer.hidden) {
      let target = null;
      if (focusSpec.key) {
        const rows = Array.from(bagItemsEl.querySelectorAll('.bag-row'));
        const row = rows.find((r) => r.dataset.key === focusSpec.key);
        if (row) target = row.querySelector('[data-act="' + focusSpec.act + '"]');
      }
      if (!target) target = bagItemsEl.querySelector('[data-act="inc"]') || closeBagBtn;
      if (target) target.focus();
    }
  }

  function openBag(opener) {
    lastBagOpener = opener || document.activeElement;
    bagBackdrop.hidden = false;
    bagDrawer.hidden = false;
    orderBar.hidden = true;
    document.documentElement.classList.add('is-locked');
    refreshStatus();
    updateCheckoutButton();
    closeBagBtn.focus();
  }

  function closeBag() {
    if (bagDrawer.hidden) return;
    bagBackdrop.hidden = true;
    bagDrawer.hidden = true;
    document.documentElement.classList.remove('is-locked');
    orderBar.hidden = bagTotals().items === 0;
    if (lastBagOpener && typeof lastBagOpener.focus === 'function') lastBagOpener.focus();
  }

  function trapFocus(event) {
    if (event.key !== 'Tab' || bagDrawer.hidden) return;
    const focusable = bagDrawer.querySelectorAll(
      'button:not([disabled]), a[href], input, [tabindex]:not([tabindex="-1"])'
    );
    const visible = Array.from(focusable).filter((el) => el.offsetParent !== null);
    if (visible.length === 0) return;
    const first = visible[0];
    const last = visible[visible.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }

  /* ======================================================================
     Menu
     ====================================================================== */

  const categoryTabsEl = $('categoryTabs');
  const menuContentEl = $('menuContent');
  const menuCountTextEl = $('menuCountText');
  const menuEmptyStateEl = $('menuEmptyState');
  const menuSearchInput = $('menuSearchInput');

  function renderCategoryTabs() {
    categoryTabsEl.innerHTML = '';
    CATEGORIES.forEach((cat) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'tab' + (state.activeCategory === cat.id ? ' is-active' : '');
      btn.dataset.category = cat.id;
      btn.setAttribute('aria-pressed', state.activeCategory === cat.id ? 'true' : 'false');
      btn.textContent = cat.label;
      btn.addEventListener('click', () => {
        state.activeCategory = cat.id;
        updateActiveTab();
        renderMenu();
        scrollMenuIntoView();
      });
      categoryTabsEl.appendChild(btn);
    });
  }

  function updateActiveTab() {
    categoryTabsEl.querySelectorAll('.tab').forEach((btn) => {
      const active = btn.dataset.category === state.activeCategory;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
      if (active) {
        const left = btn.offsetLeft - (categoryTabsEl.clientWidth - btn.offsetWidth) / 2;
        categoryTabsEl.scrollTo({ left: Math.max(0, left), behavior: 'smooth' });
      }
    });
  }

  function scrollMenuIntoView() {
    const header = document.querySelector('.menu-count');
    if (!header) return;
    const top = header.getBoundingClientRect().top + window.scrollY - 130;
    if (window.scrollY > top) window.scrollTo({ top, behavior: 'smooth' });
  }

  function createDish(item) {
    const selection = getSelection(item.id);
    const detail = dishDetail(item);
    const hasSizes = item.variants.length > 1;

    const card = document.createElement('article');
    card.className = 'dish';

    const sizesHtml = hasSizes
      ? '<div class="sizes" role="group" aria-label="Choose a size for ' + item.name + '">' +
        item.variants
          .map(
            (v, idx) =>
              '<button type="button" class="size" data-idx="' + idx + '"><span>' + v.label +
              '</span><b class="tabular-nums">' + formatPKR(v.price) + '</b></button>'
          )
          .join('') +
        '</div>'
      : '';

    const cheeseHtml = item.supportsExtraCheese
      ? '<label class="addon"><input type="checkbox" class="cheese-input" /><span>Extra cheese slice (+Rs. ' +
        EXTRA_CHEESE_PRICE + ')</span></label>'
      : '';

    card.innerHTML =
      '<div>' +
      '<h4 class="dish-name"></h4>' +
      (detail ? '<p class="dish-detail"></p>' : '') +
      '</div>' +
      sizesHtml +
      cheeseHtml +
      '<div class="dish-buy">' +
      '<span class="dish-price tabular-nums"></span>' +
      '<div class="dish-action">' +
      '<button type="button" class="add-btn">Add</button>' +
      '<div class="stepper" role="group" hidden>' +
      '<button type="button" data-act="dec">\u2212</button>' +
      '<output class="tabular-nums" aria-live="polite"></output>' +
      '<button type="button" data-act="inc">+</button>' +
      '</div>' +
      '</div>' +
      '</div>';

    card.querySelector('.dish-name').textContent = item.name;
    if (detail) card.querySelector('.dish-detail').textContent = detail;

    const priceEl = card.querySelector('.dish-price');
    const addBtn = card.querySelector('.add-btn');
    const stepper = card.querySelector('.stepper');
    const qtyEl = stepper.querySelector('output');
    const decBtn = stepper.querySelector('[data-act="dec"]');
    const incBtn = stepper.querySelector('[data-act="inc"]');
    const cheeseInput = card.querySelector('.cheese-input');

    addBtn.setAttribute('aria-label', 'Add ' + item.name + ' to your order');
    stepper.setAttribute('aria-label', 'Quantity for ' + item.name);

    function sync() {
      const variant = item.variants[selection.variantIdx] || item.variants[0];
      const unit = variant.price + (selection.extraCheese ? EXTRA_CHEESE_PRICE : 0);
      const line = findLine(lineKey(item, variant, selection.extraCheese));

      priceEl.textContent = formatPKR(unit);
      card.querySelectorAll('.size').forEach((btn) => {
        btn.classList.toggle('is-selected', Number(btn.dataset.idx) === selection.variantIdx);
        btn.setAttribute('aria-pressed', Number(btn.dataset.idx) === selection.variantIdx ? 'true' : 'false');
      });
      if (cheeseInput) cheeseInput.checked = selection.extraCheese;

      if (line) {
        addBtn.hidden = true;
        stepper.hidden = false;
        qtyEl.textContent = String(line.qty);
        incBtn.disabled = line.qty >= MAX_QTY;
        decBtn.setAttribute('aria-label', line.qty === 1 ? 'Remove ' + item.name : 'Decrease quantity of ' + item.name);
        incBtn.setAttribute('aria-label', 'Increase quantity of ' + item.name);
      } else {
        addBtn.hidden = false;
        stepper.hidden = true;
      }
    }

    card.querySelectorAll('.size').forEach((btn) => {
      btn.addEventListener('click', () => {
        selection.variantIdx = Number(btn.dataset.idx);
        sync();
      });
    });

    if (cheeseInput) {
      cheeseInput.addEventListener('change', () => {
        selection.extraCheese = cheeseInput.checked;
        sync();
      });
    }

    addBtn.addEventListener('click', () => {
      if (!ALLOW_BAG_WHEN_CLOSED && !guardOpen()) return;
      changeLine(item, selection, 1);
      incBtn.focus();
    });

    incBtn.addEventListener('click', () => {
      changeLine(item, selection, 1);
      incBtn.focus();
    });

    decBtn.addEventListener('click', () => {
      changeLine(item, selection, -1);
      const stillThere = !stepper.hidden;
      (stillThere ? decBtn : addBtn).focus();
    });

    dishSyncers.set(item.id, sync);
    sync();
    return card;
  }

  function syncAllDishes() {
    dishSyncers.forEach((fn) => fn());
  }

  function getFilteredItems() {
    const query = state.searchQuery.trim().toLowerCase();
    return MENU_ITEMS.filter((item) => {
      if (state.activeCategory !== 'all' && item.category !== state.activeCategory) return false;
      if (!query) return true;
      const haystack = (item.name + ' ' + item.subtitle + ' ' + (item.description || '')).toLowerCase();
      return haystack.includes(query);
    });
  }

  function renderMenu() {
    const filtered = getFilteredItems();
    const searching = state.searchQuery.trim() !== '';
    menuContentEl.innerHTML = '';
    dishSyncers.clear();

    if (filtered.length === 0) {
      menuEmptyStateEl.hidden = false;
      menuCountTextEl.textContent = 'No dishes found';
      return;
    }

    menuEmptyStateEl.hidden = true;
    const activeCat = CATEGORIES.find((c) => c.id === state.activeCategory);
    menuCountTextEl.textContent =
      state.activeCategory === 'all'
        ? filtered.length + (searching ? ' matching dishes' : ' dishes on the menu')
        : filtered.length + (filtered.length === 1 ? ' dish' : ' dishes') + ' in ' + activeCat.label;

    const categoryIds =
      state.activeCategory === 'all'
        ? CATEGORIES.filter((c) => c.id !== 'all').map((c) => c.id)
        : [state.activeCategory];

    categoryIds.forEach((catId) => {
      const items = filtered.filter((item) => item.category === catId);
      if (items.length === 0) return;

      const info = CATEGORIES.find((c) => c.id === catId);
      const group = document.createElement('section');
      group.className = 'menu-group';
      group.setAttribute('aria-label', info.label);

      const head = document.createElement('div');
      if (searching) {
        head.className = 'group-plain';
        head.innerHTML = '<h3 class="group-title-plain"></h3>';
        head.querySelector('h3').textContent = info.label;
      } else {
        head.className = 'group-banner';
        head.innerHTML =
          '<img alt="" loading="lazy" width="900" height="672" />' +
          '<div class="group-banner-text"><h3 class="group-title"></h3><p class="group-note"></p></div>';
        head.querySelector('img').src = CATEGORY_IMAGES[catId] || '';
        head.querySelector('.group-title').textContent = info.label;
        head.querySelector('.group-note').textContent = CATEGORY_NOTES[catId] || '';
      }
      group.appendChild(head);

      const grid = document.createElement('div');
      grid.className = 'dish-grid';
      items.forEach((item) => grid.appendChild(createDish(item)));
      group.appendChild(grid);
      menuContentEl.appendChild(group);
    });
  }

  /* ======================================================================
     Reviews (English, Urdu, or both in the same review)
     ====================================================================== */

  function renderReviews() {
    const grid = $('reviewsGrid');
    const list = typeof REVIEWS !== 'undefined' && Array.isArray(REVIEWS) ? REVIEWS.filter((r) => r && r.text) : [];

    const titleEl = $('reviewsTitle');
    if (list.length === 0) {
      grid.hidden = true;
      if (titleEl) titleEl.textContent = 'Tell us how we did';
      return;
    }

    const arabicScript = /[\u0600-\u06FF]/g;
    const star =
      '<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4 6.1 20.5l1.2-6.5L2.5 9.4l6.6-.9z"/></svg>';

    grid.innerHTML = '';
    list.forEach((review) => {
      const figure = document.createElement('figure');
      figure.className = 'review';
      figure.style.margin = '0 0 20px';

      const rating = Math.round(Number(review.rating));
      if (rating >= 1 && rating <= 5) {
        const stars = document.createElement('div');
        stars.className = 'review-stars';
        stars.setAttribute('role', 'img');
        stars.setAttribute('aria-label', rating + ' out of 5 stars');
        for (let i = 1; i <= 5; i += 1) {
          const wrap = document.createElement('span');
          wrap.innerHTML = star;
          if (i > rating) wrap.style.opacity = '0.25';
          stars.appendChild(wrap);
        }
        figure.appendChild(stars);
      }

      const quote = document.createElement('blockquote');
      quote.style.margin = '0';
      const text = document.createElement('p');
      text.className = 'review-text';
      text.setAttribute('dir', 'auto');
      const arabicCount = (review.text.match(arabicScript) || []).length;
      if (arabicCount > review.text.length / 2) text.setAttribute('lang', 'ur');
      text.textContent = review.text;
      quote.appendChild(text);
      figure.appendChild(quote);

      const by = document.createElement('figcaption');
      by.className = 'review-by';
      const name = document.createElement('b');
      name.textContent = review.name || 'Guest';
      by.appendChild(name);
      const meta = [review.source, review.date].filter(Boolean).join(', ');
      if (meta) {
        const metaEl = document.createElement('span');
        metaEl.textContent = meta;
        by.appendChild(metaEl);
      }
      figure.appendChild(by);

      grid.appendChild(figure);
    });
    grid.hidden = false;
  }

  /* ======================================================================
     Wiring
     ====================================================================== */

  function initHeader() {
    const toggle = $('menuToggle');
    const nav = $('mobileNav');

    function setNav(open) {
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'Close navigation menu' : 'Open navigation menu');
      nav.hidden = !open;
    }

    toggle.addEventListener('click', () => setNav(toggle.getAttribute('aria-expanded') !== 'true'));
    nav.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => setNav(false)));
    document.addEventListener('click', (event) => {
      if (nav.hidden) return;
      if (!nav.contains(event.target) && !toggle.contains(event.target)) setNav(false);
    });
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && !nav.hidden) {
        setNav(false);
        toggle.focus();
      }
    });
  }

  function initEvents() {
    menuSearchInput.addEventListener('input', (event) => {
      state.searchQuery = event.target.value;
      renderMenu();
    });

    $('clearSearchBtn').addEventListener('click', () => {
      state.activeCategory = 'all';
      state.searchQuery = '';
      menuSearchInput.value = '';
      updateActiveTab();
      renderMenu();
    });

    document.querySelectorAll('[data-open-bag]').forEach((btn) => {
      btn.addEventListener('click', () => openBag(btn));
    });
    closeBagBtn.addEventListener('click', closeBag);
    bagBackdrop.addEventListener('click', closeBag);

    clearBagBtn.addEventListener('click', () => {
      state.bag = [];
      renderBag();
      syncAllDishes();
    });

    ['customerNameInput', 'customerAddressInput'].forEach((id) => {
      $(id).addEventListener('input', () => updateCheckoutButton());
    });

    bagCheckoutBtn.addEventListener('click', (event) => {
      if (state.bag.length === 0) {
        event.preventDefault();
        return;
      }
      // Check the clock again at the moment of sending, not only on page load.
      if (!getStatus().open) {
        event.preventDefault();
        refreshStatus();
        showClosedDialog();
        return;
      }
      bagCheckoutBtn.setAttribute('href', buildBagWhatsAppUrl());
    });

    $('closedOkBtn').addEventListener('click', () => closedDialogEl.close());
    closedDialogEl.addEventListener('click', (event) => {
      if (event.target === closedDialogEl) closedDialogEl.close();
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && !bagDrawer.hidden && !closedDialogEl.open) closeBag();
      trapFocus(event);
    });

    document.addEventListener('visibilitychange', () => {
      if (!document.hidden) refreshStatus();
    });
    window.setInterval(refreshStatus, 30000);
  }

  function init() {
    const yearEl = $('currentYear');
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());

    initHeader();
    renderCategoryTabs();
    renderMenu();
    renderReviews();
    renderBag();
    initEvents();
    refreshStatus();
  }

  init();
})();
