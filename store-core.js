/* ============================================================
   ELITE SHOE GALLERY — Shared Storefront Engine (INR ₹)
   - Strict INR (₹) pricing & UK/India sizes everywhere
   - Zero fake reviews or synthetic ratings
   - Owner dashboard products & stock overrides via localStorage
   - Test-mode shipment creation on order confirmation
   - Offer bar, simplified header, and policy footer
   ============================================================ */

(function () {
  const CFG = window.SHOP_CONFIG || {
    name: 'Elite Shoe Gallery',
    tagline: 'Curated footwear for Women, Men and Kids',
    address: '[Add your shop address]',
    hours: '[Add shop hours]',
    phone: '[Add phone number]',
    whatsapp: '',
    email: 'hello@eliteshoegallery.in',
    deliveryPartner: '[Add delivery partner]',
    deliveryTestMode: true,
    paymentTestMode: true,
    offerBarText: 'Free delivery on orders above ₹1,499',
    freeShippingThreshold: 1499,
    flatShippingFee: 99,
    returnWindowDays: 7,
    serviceablePinPrefixes: ['400', '411', '560', '500', '600', '110'],
  };

  const WISHLIST_KEY = 'esg_wishlist_v1';
  const USER_KEY = 'esg_user_v1';
  const ORDERS_KEY = 'esg_orders_v1';
  const ADDRESSES_KEY = 'esg_addresses_v1';
  const REVIEWS_KEY = 'esg_reviews_v1';
  const CUSTOM_PRODUCTS_KEY = 'esg_custom_products_v1';
  const STOCK_OVERRIDES_KEY = 'esg_stock_overrides_v1';

  const STAR_SVG = '<svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" stroke="none" aria-hidden="true"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>';
  const HEART_SVG = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>';
  const BAG_SVG = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>';
  const SEARCH_SVG = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>';
  const USER_SVG = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>';

  function readJSON(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function writeJSON(key, val) {
    try {
      localStorage.setItem(key, JSON.stringify(val));
    } catch {
      // ignore quota errors
    }
  }

  function fmtINR(amount) {
    return '₹' + Math.round(Number(amount || 0)).toLocaleString('en-IN');
  }

  // Merge owner-added custom products & stock overrides into PRODUCTS
  function syncOwnerData() {
    if (typeof PRODUCTS === 'undefined' || !Array.isArray(PRODUCTS)) return;
    const custom = readJSON(CUSTOM_PRODUCTS_KEY, []);
    custom.forEach((cp) => {
      if (!PRODUCTS.some((p) => p.id === cp.id)) {
        PRODUCTS.unshift(cp);
      }
    });
    const overrides = readJSON(STOCK_OVERRIDES_KEY, {});
    PRODUCTS.forEach((p) => {
      p.priceINR = Math.round(Number(p.price || 0));
      p.mrpINR = Math.round(Number(p.mrp || p.price || 0));
      // Keep backward compat aliases strictly in INR
      p.priceUSD = p.priceINR;
      p.mrpUSD = p.mrpINR;
      if (!p.sizes || !p.sizes.length) {
        p.sizes = [
          { label: 'UK 6', stock: 6 },
          { label: 'UK 7', stock: 8 },
          { label: 'UK 8', stock: 10 },
          { label: 'UK 9', stock: 8 },
          { label: 'UK 10', stock: 6 },
        ];
      }
      if (overrides[p.id] !== undefined) {
        const nextTotal = Math.max(0, Number(overrides[p.id]));
        p.totalStock = nextTotal;
        const per = p.sizes.length ? Math.floor(nextTotal / p.sizes.length) : 0;
        p.sizes = p.sizes.map((s, idx) => ({
          ...s,
          stock: idx === 0 ? nextTotal - per * (p.sizes.length - 1) : per,
        }));
      }
      p.ukSizes = p.sizes.map((s) => ({
        ...s,
        displayLabel: String(s.label || '').replace(/^US\s*/i, 'UK '),
      }));
      // Alias for older references
      p.usSizes = p.ukSizes.map((s) => ({ ...s, usLabel: s.displayLabel }));
    });
  }
  syncOwnerData();

  function ukSizeLabel(label) {
    if (!label) return 'UK 8';
    return String(label).replace(/^US\s*/i, 'UK ');
  }

  function getProductById(id) {
    return typeof PRODUCTS !== 'undefined' ? PRODUCTS.find((p) => p.id === id) : null;
  }

  // Cart helpers (INR)
  function getNormalizedBag() {
    const raw = typeof loadSharedBag === 'function' ? loadSharedBag() : [];
    return raw.map((item) => {
      const prod = getProductById(item.id);
      const unitINR = prod ? prod.priceINR : Math.round(Number(item.priceINR || item.price || 0));
      return {
        ...item,
        size: ukSizeLabel(item.size || (prod && prod.ukSizes[0] ? prod.ukSizes[0].displayLabel : 'UK 8')),
        color: item.color || (prod ? prod.color : ''),
        brand: item.brand || (prod ? prod.brand : ''),
        price: unitINR,
        priceINR: unitINR,
        priceUSD: unitINR,
        qty: Math.max(1, Number(item.qty || 1)),
      };
    });
  }

  function saveNormalizedBag(bag) {
    if (typeof saveSharedBag === 'function') saveSharedBag(bag);
    document.dispatchEvent(new CustomEvent('store:bag-updated', { detail: bag }));
  }

  function computeCartTotals() {
    const bag = getNormalizedBag();
    const subtotal = bag.reduce((sum, i) => sum + i.priceINR * i.qty, 0);
    const itemCount = bag.reduce((sum, i) => sum + i.qty, 0);
    const shipping = subtotal === 0 ? 0 : (subtotal >= CFG.freeShippingThreshold ? 0 : CFG.flatShippingFee);
    const total = subtotal + shipping;
    return { bag, itemCount, subtotal, shipping, discount: 0, total, promo: null };
  }

  function addToCart(productId, options = {}) {
    const prod = getProductById(productId);
    if (!prod) return null;
    if (prod.totalStock === 0) {
      showToast('This item is currently out of stock', 'error');
      return null;
    }
    const size = ukSizeLabel(options.size || (prod.ukSizes[0] ? prod.ukSizes[0].displayLabel : 'UK 8'));
    const qty = Math.max(1, Number(options.qty || 1));
    const bag = getNormalizedBag();
    const existing = bag.find((i) => i.id === productId && i.size === size);
    if (existing) {
      existing.qty += qty;
    } else {
      bag.push({
        id: prod.id,
        name: prod.name,
        brand: prod.brand || '',
        size,
        color: options.color || prod.color || '',
        price: prod.priceINR,
        priceINR: prod.priceINR,
        priceUSD: prod.priceINR,
        image: prod.image,
        qty,
      });
    }
    saveNormalizedBag(bag);
    updateHeaderBadges();
    renderGlobalBagDrawer();
    if (!options.silent) {
      showToast(`Added ${prod.name} (${size}) to cart`, 'success');
    }
    return bag;
  }

  function updateCartQty(productId, size, delta) {
    const bag = getNormalizedBag();
    const idx = bag.findIndex((i) => i.id === productId && i.size === size);
    if (idx === -1) return bag;
    bag[idx].qty += delta;
    if (bag[idx].qty <= 0) bag.splice(idx, 1);
    saveNormalizedBag(bag);
    updateHeaderBadges();
    renderGlobalBagDrawer();
    return bag;
  }

  function removeFromCart(productId, size) {
    const bag = getNormalizedBag().filter((i) => !(i.id === productId && i.size === size));
    saveNormalizedBag(bag);
    updateHeaderBadges();
    renderGlobalBagDrawer();
    showToast('Removed from cart', 'info');
    return bag;
  }

  // Wishlist
  function getWishlist() {
    return readJSON(WISHLIST_KEY, []);
  }

  function isWishlisted(productId) {
    return getWishlist().includes(productId);
  }

  function toggleWishlist(productId) {
    const list = getWishlist();
    const idx = list.indexOf(productId);
    let added = false;
    if (idx === -1) {
      list.push(productId);
      added = true;
    } else {
      list.splice(idx, 1);
    }
    writeJSON(WISHLIST_KEY, list);
    document.dispatchEvent(new CustomEvent('store:wishlist-updated', { detail: list }));
    updateHeaderBadges();
    showToast(added ? 'Saved to wishlist' : 'Removed from wishlist', 'info');
    return added;
  }

  // Auth
  function getUser() {
    return readJSON(USER_KEY, null);
  }

  function signIn(userObj) {
    const user = {
      name: userObj.name || 'Customer',
      email: userObj.email || '',
      phone: userObj.phone || '',
      joinedAt: new Date().toISOString(),
    };
    writeJSON(USER_KEY, user);
    document.dispatchEvent(new CustomEvent('store:auth-updated', { detail: user }));
    return user;
  }

  function signOut() {
    localStorage.removeItem(USER_KEY);
    document.dispatchEvent(new CustomEvent('store:auth-updated', { detail: null }));
    showToast('Signed out', 'info');
  }

  // Addresses
  function getAddresses() {
    return readJSON(ADDRESSES_KEY, []);
  }

  function saveAddresses(list) {
    writeJSON(ADDRESSES_KEY, list);
  }

  // Orders & Test-Mode Shipment
  function getOrders() {
    return readJSON(ORDERS_KEY, []);
  }

  function saveOrders(list) {
    writeJSON(ORDERS_KEY, list);
  }

  function createOrder(payload) {
    const totals = computeCartTotals();
    const orderId = 'ESG-' + Date.now().toString().slice(-6);
    const estDate = new Date(Date.now() + 4 * 24 * 60 * 60 * 1000);
    const order = {
      id: orderId,
      createdAt: new Date().toISOString(),
      estimatedDelivery: estDate.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }),
      status: 'Pending Confirmation',
      statusStep: 1,
      shipment: null,
      items: totals.bag,
      subtotal: totals.subtotal,
      shipping: totals.shipping,
      total: totals.total,
      shippingAddress: payload.shippingAddress,
      paymentMethod: payload.paymentMethod || 'Cash on Delivery',
      paymentMode: payload.paymentMethod === 'Cash on Delivery' ? 'COD' : (CFG.paymentTestMode ? 'Test Mode' : 'Live'),
      customerEmail: payload.customerEmail || '',
    };
    const orders = getOrders();
    orders.unshift(order);
    saveOrders(orders);
    saveNormalizedBag([]);
    updateHeaderBadges();
    renderGlobalBagDrawer();
    return order;
  }

  // Owner confirms order -> creates test-mode delivery shipment
  function confirmOrderAndCreateShipment(orderId) {
    const orders = getOrders();
    const idx = orders.findIndex((o) => o.id === orderId);
    if (idx === -1) return null;
    const awb = 'TEST-AWB-' + Math.floor(100000 + Math.random() * 899999);
    orders[idx].status = 'Confirmed — Shipment Created';
    orders[idx].statusStep = 2;
    orders[idx].shipment = {
      partner: CFG.deliveryPartner,
      mode: CFG.deliveryTestMode ? 'Test Mode' : 'Live',
      awb,
      createdAt: new Date().toISOString(),
    };
    saveOrders(orders);
    return orders[idx];
  }

  function updateOrderStatusStep(orderId, step, label) {
    const orders = getOrders();
    const o = orders.find((x) => x.id === orderId);
    if (!o) return null;
    o.statusStep = step;
    o.status = label;
    saveOrders(orders);
    return o;
  }

  // Owner Dashboard: Add product & Update stock
  function addOwnerProduct(data) {
    const custom = readJSON(CUSTOM_PRODUCTS_KEY, []);
    const id = 'OWN-' + Date.now().toString().slice(-5);
    const stock = Math.max(0, Number(data.stock || 10));
    const per = Math.floor(stock / 5);
    const prod = {
      id,
      handle: id.toLowerCase(),
      name: data.name,
      brand: data.brand || CFG.name,
      category: data.category || 'women',
      subcategory: data.subcategory || 'casual',
      categoryLabel: `${capitalize(data.category || 'women')} • ${capitalize(data.subcategory || 'casual')}`,
      price: Math.round(Number(data.price || 1499)),
      mrp: Math.round(Number(data.mrp || data.price || 1499)),
      color: data.color || 'Tan',
      colorHex: data.colorHex || '#A47B52',
      material: data.material || 'Synthetic Leather',
      sizes: [
        { label: 'UK 6', stock: stock - per * 4 },
        { label: 'UK 7', stock: per },
        { label: 'UK 8', stock: per },
        { label: 'UK 9', stock: per },
        { label: 'UK 10', stock: per },
      ],
      totalStock: stock,
      qualifiesForReturns: true,
      storeDescription: data.description || '',
      longDescription: data.description || '',
      image: data.image || 'assets/images/bestseller-1.jpg',
      gallery: [{ label: 'Primary view', src: data.image || 'assets/images/bestseller-1.jpg' }],
      bestSeller: false,
      isNew: true,
    };
    custom.unshift(prod);
    writeJSON(CUSTOM_PRODUCTS_KEY, custom);
    syncOwnerData();
    return prod;
  }

  function updateOwnerStock(productId, newStock) {
    const overrides = readJSON(STOCK_OVERRIDES_KEY, {});
    overrides[productId] = Math.max(0, Number(newStock || 0));
    writeJSON(STOCK_OVERRIDES_KEY, overrides);
    syncOwnerData();
  }

  function capitalize(str) {
    return String(str || '').replace(/\b\w/g, (m) => m.toUpperCase());
  }

  // Genuine user-submitted reviews ONLY (zero fake defaults)
  function getReviews(productId) {
    const custom = readJSON(REVIEWS_KEY, {});
    return custom[productId] || [];
  }

  function addReview(productId, review) {
    const custom = readJSON(REVIEWS_KEY, {});
    if (!custom[productId]) custom[productId] = [];
    custom[productId].unshift({
      id: 'rev-' + Date.now(),
      author: review.author || 'Customer',
      rating: Math.max(1, Math.min(5, Number(review.rating || 5))),
      date: new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }),
      title: review.title || '',
      body: review.body || '',
    });
    writeJSON(REVIEWS_KEY, custom);
    return custom[productId];
  }

  // PIN code serviceability check
  function checkPinCode(rawPin) {
    const pin = String(rawPin || '').replace(/\D/g, '');
    if (pin.length !== 6) {
      return { ok: false, message: 'Enter a valid 6-digit Indian PIN code' };
    }
    const prefix = pin.slice(0, 3);
    const serviceable = (CFG.serviceablePinPrefixes || []).includes(prefix);
    if (serviceable) {
      return {
        ok: true,
        message: `Delivery available to ${pin} via ${CFG.deliveryPartner}${CFG.deliveryTestMode ? ' (test check)' : ''} · Est. 3–5 days`,
      };
    }
    return {
      ok: true,
      message: `Standard shipping available to ${pin} · Est. 5–7 business days`,
    };
  }

  function renderStarsHTML(rating) {
    const full = Math.round(rating);
    let out = '<span class="ss-stars" aria-label="' + rating + ' out of 5">';
    for (let i = 1; i <= 5; i++) {
      out += `<span class="${i <= full ? 'star-on' : 'star-off'}">${STAR_SVG}</span>`;
    }
    out += '</span>';
    return out;
  }

  // Toast
  let toastTimer = null;
  function showToast(message, type = 'success') {
    let el = document.getElementById('toast');
    if (!el) {
      el = document.createElement('div');
      el.id = 'toast';
      el.className = 'toast';
      el.setAttribute('role', 'status');
      el.setAttribute('aria-live', 'polite');
      document.body.appendChild(el);
    }
    el.textContent = message;
    el.dataset.type = type;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), 2800);
  }

  // Product card: photo + second photo on hover + name + price in ₹ + wishlist icon
  function createStoreProductCard(product, opts = {}) {
    const card = document.createElement('article');
    card.className = opts.className || 'ss-card';
    const href = `product.html?id=${encodeURIComponent(product.id)}`;
    const wished = isWishlisted(product.id);
    const secondImg = product.gallery && product.gallery.length > 1 ? product.gallery[1].src : '';
    const hasAlt = secondImg && secondImg !== product.image;

    card.innerHTML = `
      <div class="ss-card-media ${hasAlt ? 'has-alt-img' : ''}">
        <a href="${href}" class="ss-card-img-link" aria-label="${product.name}">
          <img class="ss-img-primary" src="${product.image}" alt="${product.name}" loading="lazy" />
          ${hasAlt ? `<img class="ss-img-secondary" src="${secondImg}" alt="${product.name} alternate view" loading="lazy" />` : ''}
        </a>
        <button type="button" class="ss-wish-btn ${wished ? 'active' : ''}" data-wish-id="${product.id}" aria-label="${wished ? 'Remove from wishlist' : 'Save to wishlist'}">
          ${HEART_SVG}
        </button>
      </div>
      <div class="ss-card-body">
        <a href="${href}" class="ss-card-title-link"><h3 class="ss-card-title">${product.name}</h3></a>
        <div class="ss-card-footer">
          <span class="ss-price">${fmtINR(product.priceINR)}</span>
          ${product.totalStock === 0 ? '<span class="ss-stock-out">Out of stock</span>' : `<button type="button" class="ss-add-btn" data-ss-add="${product.id}">Add</button>`}
        </div>
      </div>
    `;
    if (wished) {
      const svg = card.querySelector('.ss-wish-btn svg');
      if (svg) svg.setAttribute('fill', 'currentColor');
    }
    return card;
  }

  // Header badge sync
  function updateHeaderBadges() {
    const bag = getNormalizedBag();
    const count = bag.reduce((s, i) => s + i.qty, 0);
    document.querySelectorAll('#bagCount, .ss-cart-badge').forEach((el) => {
      el.textContent = String(count);
    });
    const wCount = getWishlist().length;
    document.querySelectorAll('.ss-wish-badge').forEach((el) => {
      el.textContent = String(wCount);
      el.style.display = wCount > 0 ? 'inline-flex' : 'none';
    });
  }

  // Bag drawer
  function renderGlobalBagDrawer() {
    const container = document.getElementById('bagItemsContainer');
    const subtotalEl = document.getElementById('bagSubtotal');
    const countEl = document.getElementById('bagCount');
    if (!container) return;

    const totals = computeCartTotals();
    if (countEl) countEl.textContent = String(totals.itemCount);
    if (subtotalEl) subtotalEl.textContent = fmtINR(totals.subtotal);

    if (totals.bag.length === 0) {
      container.innerHTML = `
        <div class="ss-drawer-empty">
          <div class="ss-empty-icon">${BAG_SVG}</div>
          <p><strong>Your cart is empty</strong></p>
          <p>Browse Women, Men, Kids and Accessories</p>
          <a href="shop.html" class="btn btn-primary" style="margin-top:12px;">Shop now</a>
        </div>
      `;
      return;
    }

    container.innerHTML = '';
    totals.bag.forEach((item) => {
      const row = document.createElement('div');
      row.className = 'bag-item';
      row.innerHTML = `
        <img src="${item.image}" alt="${item.name}" />
        <div>
          <div class="bag-item-title">${item.name}</div>
          <div class="bag-item-meta">${item.size}${item.color ? ` · ${item.color}` : ''}</div>
          <div class="bag-item-price">${fmtINR(item.priceINR * item.qty)}</div>
        </div>
        <div class="bag-qty-controls">
          <button type="button" class="qty-btn" data-ss-qty="${item.id}" data-ss-size="${item.size}" data-delta="-1" aria-label="Decrease quantity">&minus;</button>
          <span>${item.qty}</span>
          <button type="button" class="qty-btn" data-ss-qty="${item.id}" data-ss-size="${item.size}" data-delta="1" aria-label="Increase quantity">+</button>
        </div>
      `;
      container.appendChild(row);
    });
  }

  function openGlobalBagDrawer() {
    renderGlobalBagDrawer();
    const bd = document.getElementById('bagDrawerBackdrop');
    if (bd) {
      bd.classList.add('open');
      bd.setAttribute('aria-hidden', 'false');
    }
  }

  function closeGlobalBagDrawer() {
    const bd = document.getElementById('bagDrawerBackdrop');
    if (bd) {
      bd.classList.remove('open');
      bd.setAttribute('aria-hidden', 'true');
    }
  }

  // Live search dropdown
  function wireLiveSearch(inputEl, dropdownEl) {
    if (!inputEl || !dropdownEl) return;
    let timer = null;
    inputEl.addEventListener('input', () => {
      clearTimeout(timer);
      timer = setTimeout(() => {
        const q = inputEl.value.trim().toLowerCase();
        if (!q) {
          dropdownEl.classList.remove('open');
          dropdownEl.innerHTML = '';
          return;
        }
        const matches = PRODUCTS.filter((p) =>
          p.name.toLowerCase().includes(q) ||
          (p.brand || '').toLowerCase().includes(q) ||
          (p.categoryLabel || '').toLowerCase().includes(q) ||
          (p.color || '').toLowerCase().includes(q)
        ).slice(0, 6);

        if (matches.length === 0) {
          dropdownEl.innerHTML = `<div class="ss-sd-empty">No results for "${q}"</div>`;
        } else {
          dropdownEl.innerHTML = matches.map((p) => `
            <a href="product.html?id=${encodeURIComponent(p.id)}" class="ss-sd-item">
              <img src="${p.image}" alt="${p.name}" />
              <div class="ss-sd-meta">
                <div class="ss-sd-name">${p.name}</div>
                <div class="ss-sd-sub">${p.brand || CFG.name} · ${fmtINR(p.priceINR)}</div>
              </div>
            </a>
          `).join('') + `<a href="search.html?q=${encodeURIComponent(q)}" class="ss-sd-all">View all results</a>`;
        }
        dropdownEl.classList.add('open');
      }, 120);
    });

    document.addEventListener('click', (e) => {
      if (!e.target.closest('.ss-nav-search')) dropdownEl.classList.remove('open');
    });
  }

  // Shared Offer Bar + Header (logo, Women, Men, Kids, Accessories, search, wishlist, cart)
  function injectSharedHeader(activePage) {
    const mount = document.getElementById('ssHeaderMount');
    if (!mount) return;
    mount.innerHTML = `
      <div class="ss-offer-bar">${CFG.offerBarText}</div>
      <nav class="ss-header" id="navbar" aria-label="Primary Navigation">
        <div class="container ss-header-inner">
          <a href="index.html" class="ss-logo" aria-label="${CFG.name} Home">
            <img src="assets/images/elite-logo.png" alt="${CFG.name}" />
          </a>

          <ul class="ss-header-nav" id="navLinks">
            <li><a href="shop.html?cat=women" class="${activePage === 'women' ? 'active' : ''}">Women</a></li>
            <li><a href="shop.html?cat=men" class="${activePage === 'men' ? 'active' : ''}">Men</a></li>
            <li><a href="shop.html?cat=kids" class="${activePage === 'kids' ? 'active' : ''}">Kids</a></li>
            <li><a href="shop.html?cat=accessories" class="${activePage === 'accessories' ? 'active' : ''}">Accessories</a></li>
          </ul>

          <div class="ss-header-actions">
            <form class="ss-nav-search" action="search.html" role="search">
              ${SEARCH_SVG}
              <input type="search" name="q" id="ssHeaderSearchInput" placeholder="Search" autocomplete="off" aria-label="Search footwear" />
              <div class="ss-search-dropdown" id="ssHeaderSearchDropdown"></div>
            </form>
            <a href="wishlist.html" class="ss-icon-btn" aria-label="Wishlist">
              ${HEART_SVG}
              <span class="ss-badge-dot ss-wish-badge" style="display:none;">0</span>
            </a>
            <a href="account.html" class="ss-icon-btn" aria-label="Account">${USER_SVG}</a>
            <button type="button" class="ss-icon-btn" id="bagToggleBtn" aria-label="Cart">
              ${BAG_SVG}
              <span class="ss-badge-dot" id="bagCount">0</span>
            </button>
            <button type="button" class="ss-mobile-btn" id="mobileMenuBtn" aria-label="Menu" aria-expanded="false">
              <span></span><span></span><span></span>
            </button>
          </div>
        </div>

        <div class="ss-mobile-drawer" id="mobileDrawer" aria-hidden="true">
          <a href="shop.html?cat=women">Women</a>
          <a href="shop.html?cat=men">Men</a>
          <a href="shop.html?cat=kids">Kids</a>
          <a href="shop.html?cat=accessories">Accessories</a>
          <a href="shop.html">All footwear</a>
          <a href="search.html">Search</a>
          <a href="wishlist.html">Wishlist</a>
          <a href="account.html">Account &amp; orders</a>
          <a href="about.html">About</a>
          <a href="contact.html">Contact</a>
        </div>
      </nav>
    `;

    const mBtn = mount.querySelector('#mobileMenuBtn');
    const mDrawer = mount.querySelector('#mobileDrawer');
    if (mBtn && mDrawer) {
      mBtn.addEventListener('click', () => {
        const open = mDrawer.classList.toggle('open');
        mBtn.setAttribute('aria-expanded', String(open));
        mDrawer.setAttribute('aria-hidden', String(!open));
      });
    }
    wireLiveSearch(mount.querySelector('#ssHeaderSearchInput'), mount.querySelector('#ssHeaderSearchDropdown'));
    updateHeaderBadges();
  }

  // Shared Footer with policies & contact
  function injectSharedFooter() {
    const mount = document.getElementById('ssFooterMount');
    if (!mount) return;
    mount.innerHTML = `
      <footer class="ss-footer">
        <div class="container ss-footer-grid">
          <div>
            <a href="index.html" class="ss-footer-brand">${CFG.name}</a>
            <p class="ss-footer-note">${CFG.tagline}</p>
            <p class="ss-footer-meta">${CFG.address}</p>
            <p class="ss-footer-meta">${CFG.hours}</p>
            <p class="ss-footer-meta">${CFG.phone} · ${CFG.email}</p>
          </div>
          <div>
            <h4>Shop</h4>
            <ul>
              <li><a href="shop.html?cat=women">Women</a></li>
              <li><a href="shop.html?cat=men">Men</a></li>
              <li><a href="shop.html?cat=kids">Kids</a></li>
              <li><a href="shop.html?cat=accessories">Accessories</a></li>
              <li><a href="shop.html">All footwear</a></li>
            </ul>
          </div>
          <div>
            <h4>Customer care</h4>
            <ul>
              <li><a href="account.html">Account &amp; order tracking</a></li>
              <li><a href="wishlist.html">Wishlist</a></li>
              <li><a href="cart.html">Cart</a></li>
              <li><a href="contact.html">Contact us</a></li>
              <li><a href="about.html">About us</a></li>
            </ul>
          </div>
          <div>
            <h4>Policies</h4>
            <ul>
              <li><a href="returns.html">Returns &amp; exchanges</a></li>
              <li><a href="privacy.html">Privacy policy</a></li>
              <li><a href="terms.html">Terms &amp; conditions</a></li>
              <li><a href="admin.html">Owner dashboard</a></li>
            </ul>
          </div>
        </div>
        <div class="container ss-footer-bottom">
          <span>&copy; 2026 ${CFG.name}</span>
          <span>All prices in ₹ (INR)</span>
        </div>
      </footer>
    `;
  }

  function ensureGlobalBagDrawer() {
    if (document.getElementById('bagDrawerBackdrop')) return;
    const bd = document.createElement('div');
    bd.className = 'bag-backdrop';
    bd.id = 'bagDrawerBackdrop';
    bd.setAttribute('aria-hidden', 'true');
    bd.innerHTML = `
      <aside class="bag-drawer" role="dialog" aria-modal="true" aria-labelledby="bagDrawerTitle">
        <div class="bag-header">
          <h3 id="bagDrawerTitle">Cart</h3>
          <button type="button" class="close-btn" id="closeBagBtn" aria-label="Close cart">&times;</button>
        </div>
        <div class="bag-items" id="bagItemsContainer"></div>
        <div class="bag-footer">
          <div class="bag-subtotal-row">
            <span>Subtotal</span>
            <strong id="bagSubtotal">₹0</strong>
          </div>
          <p class="bag-shipping-note">Free delivery above ${fmtINR(CFG.freeShippingThreshold)}</p>
          <div class="ss-drawer-btns">
            <a href="cart.html" class="btn btn-outline-dark full-width">View cart</a>
            <a href="checkout.html" class="btn btn-primary full-width">Checkout</a>
          </div>
        </div>
      </aside>
    `;
    document.body.appendChild(bd);
  }

  // Global delegated clicks
  document.addEventListener('click', (e) => {
    const wishBtn = e.target.closest('[data-wish-id]');
    if (wishBtn) {
      e.preventDefault();
      e.stopPropagation();
      const added = toggleWishlist(wishBtn.dataset.wishId);
      wishBtn.classList.toggle('active', added);
      const svg = wishBtn.querySelector('svg');
      if (svg) svg.setAttribute('fill', added ? 'currentColor' : 'none');
      return;
    }

    const addBtn = e.target.closest('[data-ss-add]');
    if (addBtn) {
      e.preventDefault();
      e.stopPropagation();
      addToCart(addBtn.dataset.ssAdd);
      openGlobalBagDrawer();
      return;
    }

    const qtyBtn = e.target.closest('[data-ss-qty]');
    if (qtyBtn) {
      e.preventDefault();
      updateCartQty(qtyBtn.dataset.ssQty, qtyBtn.dataset.ssSize, Number(qtyBtn.dataset.delta));
      return;
    }

    if (e.target.closest('#bagToggleBtn')) {
      e.preventDefault();
      openGlobalBagDrawer();
      return;
    }

    if (e.target.closest('#closeBagBtn') || e.target.id === 'bagDrawerBackdrop') {
      closeGlobalBagDrawer();
    }
  });

  document.addEventListener('DOMContentLoaded', () => {
    injectSharedHeader(document.body.dataset.page || '');
    injectSharedFooter();
    ensureGlobalBagDrawer();
    updateHeaderBadges();
    renderGlobalBagDrawer();
  });

  window.StepStore = {
    CFG,
    fmtINR,
    ukSizeLabel,
    usSizeLabel: ukSizeLabel,
    getProductById,
    getNormalizedBag,
    saveNormalizedBag,
    computeCartTotals,
    addToCart,
    updateCartQty,
    removeFromCart,
    getWishlist,
    isWishlisted,
    toggleWishlist,
    getUser,
    signIn,
    signOut,
    getAddresses,
    saveAddresses,
    getOrders,
    saveOrders,
    createOrder,
    confirmOrderAndCreateShipment,
    updateOrderStatusStep,
    addOwnerProduct,
    updateOwnerStock,
    getReviews,
    addReview,
    checkPinCode,
    renderStarsHTML,
    showToast,
    createStoreProductCard,
    updateHeaderBadges,
    renderGlobalBagDrawer,
    openGlobalBagDrawer,
    closeGlobalBagDrawer,
    wireLiveSearch,
  };
})();
