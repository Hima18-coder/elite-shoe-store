/* ============================================================
   STEPSTYLE / ELITE SHOE GALLERY — Core Storefront Engine
   Unified USD pricing, ratings, cart, wishlist, auth, orders,
   promos, quick-view, live search, and shared header/footer.
   ============================================================ */

(function () {
  const WISHLIST_KEY = 'esg_wishlist_v1';
  const PROMO_KEY = 'esg_active_promo_v1';
  const USER_KEY = 'esg_user_v1';
  const ORDERS_KEY = 'esg_orders_v1';
  const ADDRESSES_KEY = 'esg_addresses_v1';
  const REVIEWS_KEY = 'esg_reviews_v1';

  const PROMO_CODES = {
    STEP10: { code: 'STEP10', type: 'pct', value: 10, label: '10% off your order' },
    WELCOME20: { code: 'WELCOME20', type: 'pct', value: 20, label: '20% off first order' },
    FREESHIP: { code: 'FREESHIP', type: 'ship', value: 0, label: 'Free express shipping' },
    ELITE25: { code: 'ELITE25', type: 'flat', value: 25, label: '$25 off orders $120+', minSubtotal: 120 },
  };

  // Safe JSON storage helpers
  function readJSON(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      if (!raw) return fallback;
      return JSON.parse(raw);
    } catch {
      return fallback;
    }
  }

  function writeJSON(key, val) {
    try {
      localStorage.setItem(key, JSON.stringify(val));
    } catch {
      // ignore storage quota errors
    }
  }

  // Deterministic hash for stable ratings/reviews across reloads
  function hashStr(str) {
    let h = 2166136261;
    const s = String(str || '');
    for (let i = 0; i < s.length; i++) {
      h ^= s.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return Math.abs(h);
  }

  function usSizeLabel(label) {
    if (!label) return 'US 9';
    return String(label).replace(/^UK\s*/i, 'US ');
  }

  // Enrich PRODUCTS in-place (preserving 100% of original fields)
  if (typeof PRODUCTS !== 'undefined' && Array.isArray(PRODUCTS)) {
    PRODUCTS.forEach((p, idx) => {
      const h = hashStr(p.id || p.name);
      if (p.priceUSD === undefined) {
        p.priceUSD = typeof toUSD === 'function' ? toUSD(p.price) : Math.max(25, Math.round(Number(p.price || 900) / 18));
      }
      if (p.mrpUSD === undefined) {
        const rawMrp = p.mrp && p.mrp > p.price ? p.mrp : Math.round(p.price * 1.18);
        p.mrpUSD = typeof toUSD === 'function' ? toUSD(rawMrp) : Math.max(p.priceUSD + 10, Math.round(rawMrp / 18));
      }
      if (!p.discountPct && p.mrpUSD > p.priceUSD) {
        p.discountPct = Math.round(((p.mrpUSD - p.priceUSD) / p.mrpUSD) * 100);
      }
      if (p.rating === undefined) {
        const steps = [4.2, 4.3, 4.4, 4.5, 4.6, 4.7, 4.8, 4.9];
        p.rating = steps[h % steps.length];
      }
      if (p.reviewCount === undefined) {
        p.reviewCount = 24 + (h % 380);
      }
      if (p.isNew === undefined) {
        p.isNew = idx % 7 === 0 || (h % 9 === 0);
      }
      if (p.popularity === undefined) {
        p.popularity = (p.bestSeller ? 1000 : 0) + (p.sportsMode ? 350 : 0) + p.reviewCount;
      }
      // Provide US sizes display helper without mutating original SKUs
      p.usSizes = (p.sizes && p.sizes.length ? p.sizes : [
        { label: 'UK 6', stock: 12 },
        { label: 'UK 7', stock: 14 },
        { label: 'UK 8', stock: 18 },
        { label: 'UK 9', stock: 16 },
        { label: 'UK 10', stock: 11 },
        { label: 'UK 11', stock: 8 },
      ]).map((s) => ({ ...s, usLabel: usSizeLabel(s.label) }));
    });
  }

  // Normalize bag items so every item always has USD price
  function getNormalizedBag() {
    const raw = typeof loadSharedBag === 'function' ? loadSharedBag() : [];
    return raw.map((item) => {
      const prod = typeof PRODUCTS !== 'undefined' ? PRODUCTS.find((p) => p.id === item.id) : null;
      const priceUSD = item.priceUSD != null
        ? Number(item.priceUSD)
        : prod
          ? prod.priceUSD
          : (typeof toUSD === 'function' ? toUSD(item.price) : Number(item.price || 0));
      return {
        ...item,
        size: usSizeLabel(item.size || (prod && prod.usSizes[0] ? prod.usSizes[0].usLabel : 'US 9')),
        color: item.color || (prod ? prod.color : ''),
        brand: item.brand || (prod ? prod.brand : ''),
        priceUSD,
        qty: Math.max(1, Number(item.qty || 1)),
      };
    });
  }

  function saveNormalizedBag(bag) {
    if (typeof saveSharedBag === 'function') saveSharedBag(bag);
    document.dispatchEvent(new CustomEvent('store:bag-updated', { detail: bag }));
  }

  function getWishlist() {
    return readJSON(WISHLIST_KEY, []);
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
    const prod = PRODUCTS.find((p) => p.id === productId);
    showToast(added ? `Saved ${prod ? prod.name : 'item'} to Wishlist` : 'Removed from Wishlist', added ? 'success' : 'info');
    return added;
  }

  function isWishlisted(productId) {
    return getWishlist().includes(productId);
  }

  function addToCart(productId, options = {}) {
    const prod = PRODUCTS.find((p) => p.id === productId);
    if (!prod) return null;
    const size = usSizeLabel(options.size || (prod.usSizes[0] ? prod.usSizes[0].usLabel : 'US 9'));
    const color = options.color || prod.color || 'Classic';
    const qty = Math.max(1, Number(options.qty || 1));

    const bag = getNormalizedBag();
    const existing = bag.find((item) => item.id === productId && item.size === size);
    if (existing) {
      existing.qty += qty;
    } else {
      bag.push({
        id: prod.id,
        name: prod.name,
        brand: prod.brand || '',
        size,
        color,
        price: prod.price,
        priceUSD: prod.priceUSD,
        image: prod.image,
        qty,
      });
    }
    saveNormalizedBag(bag);
    updateHeaderBadges();
    renderGlobalBagDrawer();
    if (!options.silent) {
      showToast(`Added ${prod.name} (${size}) to Cart`, 'success');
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
    showToast('Item removed from Cart', 'info');
    return bag;
  }

  function getActivePromo() {
    const code = readJSON(PROMO_KEY, null);
    return code && PROMO_CODES[code] ? PROMO_CODES[code] : null;
  }

  function applyPromo(rawCode) {
    const code = String(rawCode || '').trim().toUpperCase();
    if (!code) {
      writeJSON(PROMO_KEY, null);
      return { ok: true, promo: null, message: 'Promo code removed.' };
    }
    const promo = PROMO_CODES[code];
    if (!promo) {
      return { ok: false, promo: null, message: 'Invalid code. Try STEP10, WELCOME20, or FREESHIP.' };
    }
    const totals = computeCartTotals();
    if (promo.minSubtotal && totals.subtotal < promo.minSubtotal) {
      return { ok: false, promo: null, message: `${code} requires a minimum order of ${formatUSD(promo.minSubtotal)}.` };
    }
    writeJSON(PROMO_KEY, code);
    return { ok: true, promo, message: `Applied ${code}: ${promo.label}` };
  }

  function clearPromo() {
    writeJSON(PROMO_KEY, null);
  }

  function computeCartTotals() {
    const bag = getNormalizedBag();
    const subtotal = bag.reduce((sum, i) => sum + i.priceUSD * i.qty, 0);
    const itemCount = bag.reduce((sum, i) => sum + i.qty, 0);
    const promo = getActivePromo();
    let discount = 0;
    let shipping = subtotal === 0 ? 0 : (subtotal >= 100 ? 0 : 9.99);

    if (promo && subtotal > 0) {
      if (promo.type === 'pct') {
        discount = +(subtotal * (promo.value / 100)).toFixed(2);
      } else if (promo.type === 'flat' && (!promo.minSubtotal || subtotal >= promo.minSubtotal)) {
        discount = promo.value;
      } else if (promo.type === 'ship') {
        shipping = 0;
      }
    }

    const total = Math.max(0, +(subtotal - discount + shipping).toFixed(2));
    return { bag, itemCount, subtotal: +subtotal.toFixed(2), discount, shipping, total, promo };
  }

  // Auth helpers
  function getUser() {
    return readJSON(USER_KEY, null);
  }

  function signIn(userObj) {
    const user = {
      name: userObj.name || 'Alex Morgan',
      email: userObj.email || 'alex@stepstyle.com',
      phone: userObj.phone || '+1 (212) 555-0194',
      provider: userObj.provider || 'email',
      joinedAt: userObj.joinedAt || new Date().toISOString(),
    };
    writeJSON(USER_KEY, user);
    document.dispatchEvent(new CustomEvent('store:auth-updated', { detail: user }));
    return user;
  }

  function signOut() {
    localStorage.removeItem(USER_KEY);
    document.dispatchEvent(new CustomEvent('store:auth-updated', { detail: null }));
    showToast('Signed out successfully', 'info');
  }

  // Addresses helpers
  function getAddresses() {
    return readJSON(ADDRESSES_KEY, [
      {
        id: 'addr-1',
        label: 'Home',
        name: 'Alex Morgan',
        phone: '+1 (212) 555-0194',
        street: '142 Mercer Street, Apt 4B',
        city: 'New York',
        state: 'NY',
        zip: '10012',
        country: 'United States',
        isDefault: true,
      },
    ]);
  }

  function saveAddresses(list) {
    writeJSON(ADDRESSES_KEY, list);
  }

  // Orders helpers
  function getOrders() {
    return readJSON(ORDERS_KEY, []);
  }

  function createOrder(payload) {
    const totals = computeCartTotals();
    const orderId = 'SS-' + Date.now().toString().slice(-6) + '-' + Math.floor(100 + Math.random() * 899);
    const estDate = new Date(Date.now() + 4 * 24 * 60 * 60 * 1000);
    const order = {
      id: orderId,
      createdAt: new Date().toISOString(),
      estimatedDelivery: estDate.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' }),
      status: 'Confirmed',
      statusStep: 1, // 1 Confirmed, 2 Packed, 3 Shipped, 4 Delivered
      items: totals.bag,
      subtotal: totals.subtotal,
      discount: totals.discount,
      shipping: totals.shipping,
      total: totals.total,
      promoCode: totals.promo ? totals.promo.code : null,
      shippingAddress: payload.shippingAddress,
      paymentMethod: payload.paymentMethod || 'Credit / Debit Card',
      customerEmail: payload.customerEmail || '',
    };
    const orders = getOrders();
    orders.unshift(order);
    writeJSON(ORDERS_KEY, orders);
    saveNormalizedBag([]);
    clearPromo();
    updateHeaderBadges();
    renderGlobalBagDrawer();
    return order;
  }

  // Reviews helpers
  function getDefaultReviews(product) {
    const h = hashStr(product.id);
    const authors = ['Jordan R.', 'Maya Patel', 'Marcus T.', 'Chloe Chen', 'Daniel K.', 'Priya N.', 'Sam Rivera', 'Elena W.'];
    const titles = [
      'Instant comfort right out of the box',
      'Clean silhouette, great build quality',
      'True to size and super lightweight',
      'Worth every dollar — gets compliments',
      'All-day cushioning feels amazing',
    ];
    const bodies = [
      'Wore these for a full 10-hour city day on the first try with zero break-in pain. The finish looks way more expensive than the price.',
      'Stitching and sole grip are top notch. Shipping arrived two days early and the box packaging felt super premium.',
      'Ordered my usual US size and the fit is spot on. Breathable upper and clean proportions that pair easily with jeans or joggers.',
      'Really impressed by the arch support and cushioning. Definitely picking up another colorway from this line.',
    ];
    return [0, 1, 2].map((i) => ({
      id: `def-${product.id}-${i}`,
      author: authors[(h + i * 3) % authors.length],
      rating: i === 2 ? Math.max(4, Math.floor(product.rating)) : 5,
      date: ['2 weeks ago', '1 month ago', '3 weeks ago'][i],
      title: titles[(h + i * 2) % titles.length],
      body: bodies[(h + i) % bodies.length],
      verified: true,
    }));
  }

  function getReviews(productId) {
    const custom = readJSON(REVIEWS_KEY, {});
    const prod = PRODUCTS.find((p) => p.id === productId);
    const base = prod ? getDefaultReviews(prod) : [];
    const userReviews = custom[productId] || [];
    return [...userReviews, ...base];
  }

  function addReview(productId, review) {
    const custom = readJSON(REVIEWS_KEY, {});
    if (!custom[productId]) custom[productId] = [];
    custom[productId].unshift({
      id: 'rev-' + Date.now(),
      author: review.author || 'Verified Buyer',
      rating: Math.max(1, Math.min(5, Number(review.rating || 5))),
      date: 'Just now',
      title: review.title || 'Solid fit',
      body: review.body || '',
      verified: true,
    });
    writeJSON(REVIEWS_KEY, custom);
    return getReviews(productId);
  }

  // Toast Notification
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

  const STAR_SVG = '<svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" stroke="none" aria-hidden="true"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>';
  const BAG_ICON_SVG = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>';

  // Render crisp star string
  function renderStarsHTML(rating) {
    const full = Math.round(rating);
    let out = '<span class="ss-stars" aria-label="' + rating + ' out of 5 stars">';
    for (let i = 1; i <= 5; i++) {
      out += `<span class="${i <= full ? 'star-on' : 'star-off'}">${STAR_SVG}</span>`;
    }
    out += '</span>';
    return out;
  }

  // Unified crisp Zomato/Swiggy-grade Product Card
  function createStoreProductCard(product, opts = {}) {
    const card = document.createElement('article');
    card.className = opts.className || 'ss-card';
    const href = `product.html?id=${encodeURIComponent(product.id)}`;
    const wished = isWishlisted(product.id);
    const badgeText = product.discountPct >= 15
      ? `${product.discountPct}% off`
      : product.isNew
        ? 'New'
        : product.badge || '';
    const badgeClass = product.discountPct >= 15
      ? 'ss-badge ss-badge-sale'
      : product.isNew
        ? 'ss-badge ss-badge-new'
        : 'ss-badge';

    card.innerHTML = `
      <div class="ss-card-media">
        <a href="${href}" class="ss-card-img-link" aria-label="${product.name}">
          <img src="${product.image}" alt="${product.name}" loading="lazy" />
        </a>
        ${badgeText ? `<span class="${badgeClass}">${badgeText}</span>` : ''}
        <button type="button" class="ss-wish-btn ${wished ? 'active' : ''}" data-wish-id="${product.id}" aria-label="${wished ? 'Remove from wishlist' : 'Add to wishlist'}">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="${wished ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
        </button>
        <button type="button" class="ss-quickview-btn" data-qv-id="${product.id}">Quick View</button>
      </div>
      <div class="ss-card-body">
        <div class="ss-card-top-row">
          <span class="ss-card-brand">${product.brand || 'StepStyle'}</span>
          <span class="ss-rating-pill" title="${product.rating} stars (${product.reviewCount} reviews)">
            <span class="ss-rating-star">${STAR_SVG}</span> ${product.rating.toFixed(1)}
            <span class="ss-rating-count">(${product.reviewCount})</span>
          </span>
        </div>
        <a href="${href}" class="ss-card-title-link"><h3 class="ss-card-title">${product.name}</h3></a>
        <div class="ss-card-sub">${product.categoryLabel || ''}</div>
        <div class="ss-card-footer">
          <div class="ss-price-group">
            <span class="ss-price">${formatUSD(product.priceUSD)}</span>
            ${product.mrpUSD > product.priceUSD ? `<span class="ss-mrp">${formatUSD(product.mrpUSD)}</span>` : ''}
          </div>
          <button type="button" class="ss-add-btn" data-ss-add="${product.id}">+ Add</button>
        </div>
      </div>
    `;
    return card;
  }

  // Quick View Modal
  function ensureQuickViewModal() {
    let backdrop = document.getElementById('ssQuickViewBackdrop');
    if (backdrop) return backdrop;
    backdrop = document.createElement('div');
    backdrop.id = 'ssQuickViewBackdrop';
    backdrop.className = 'ss-modal-backdrop';
    backdrop.setAttribute('aria-hidden', 'true');
    backdrop.innerHTML = `
      <div class="ss-qv-modal" role="dialog" aria-modal="true" aria-label="Quick View">
        <button type="button" class="ss-modal-close" id="ssQvClose" aria-label="Close quick view">&times;</button>
        <div class="ss-qv-grid" id="ssQvBody"></div>
      </div>
    `;
    document.body.appendChild(backdrop);

    backdrop.addEventListener('click', (e) => {
      if (e.target === backdrop) closeQuickView();
    });
    backdrop.querySelector('#ssQvClose').addEventListener('click', closeQuickView);
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && backdrop.classList.contains('open')) closeQuickView();
    });
    return backdrop;
  }

  function openQuickView(productId) {
    const prod = PRODUCTS.find((p) => p.id === productId);
    if (!prod) return;
    const backdrop = ensureQuickViewModal();
    const body = backdrop.querySelector('#ssQvBody');
    let selectedSize = prod.usSizes[0] ? prod.usSizes[0].usLabel : 'US 9';

    body.innerHTML = `
      <div class="ss-qv-media">
        <img src="${prod.image}" alt="${prod.name}" />
        ${prod.discountPct >= 10 ? `<span class="ss-badge ss-badge-sale">${prod.discountPct}% OFF</span>` : ''}
      </div>
      <div class="ss-qv-info">
        <span class="ss-card-brand">${prod.brand || 'StepStyle'} &bull; ${prod.categoryLabel}</span>
        <h2 class="ss-qv-title">${prod.name}</h2>
        <div class="ss-qv-rating">
          ${renderStarsHTML(prod.rating)}
          <strong>${prod.rating.toFixed(1)}</strong>
          <span>(${prod.reviewCount} reviews)</span>
        </div>
        <div class="ss-qv-price-row">
          <span class="ss-qv-price">${formatUSD(prod.priceUSD)}</span>
          ${prod.mrpUSD > prod.priceUSD ? `<span class="ss-qv-mrp">${formatUSD(prod.mrpUSD)}</span>` : ''}
        </div>
        <p class="ss-qv-desc">${prod.storeDescription || prod.longDescription || ''}</p>
        <div class="ss-qv-sizes-wrap">
          <div class="ss-qv-size-label">Select Size (US): <strong id="ssQvSelectedSize">${selectedSize}</strong></div>
          <div class="ss-qv-sizes" id="ssQvSizes">
            ${prod.usSizes.map((s, idx) => `<button type="button" class="ss-size-pill ${idx === 0 ? 'active' : ''}" data-size="${s.usLabel}">${s.usLabel}</button>`).join('')}
          </div>
        </div>
        <div class="ss-qv-actions">
          <button type="button" class="btn btn-primary" id="ssQvAddBtn">Add to Cart &mdash; ${formatUSD(prod.priceUSD)}</button>
          <a href="product.html?id=${encodeURIComponent(prod.id)}" class="btn btn-outline-dark">View Details</a>
        </div>
      </div>
    `;

    body.querySelectorAll('.ss-size-pill').forEach((btn) => {
      btn.addEventListener('click', () => {
        selectedSize = btn.dataset.size;
        body.querySelectorAll('.ss-size-pill').forEach((b) => b.classList.toggle('active', b === btn));
        body.querySelector('#ssQvSelectedSize').textContent = selectedSize;
      });
    });

    body.querySelector('#ssQvAddBtn').addEventListener('click', () => {
      addToCart(prod.id, { size: selectedSize });
      closeQuickView();
      openGlobalBagDrawer();
    });

    backdrop.classList.add('open');
    backdrop.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeQuickView() {
    const backdrop = document.getElementById('ssQuickViewBackdrop');
    if (!backdrop) return;
    backdrop.classList.remove('open');
    backdrop.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  // Global Header Badges updater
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

  // Global Bag Drawer rendering (syncs USD pricing everywhere)
  function renderGlobalBagDrawer() {
    const container = document.getElementById('bagItemsContainer');
    const subtotalEl = document.getElementById('bagSubtotal');
    const countEl = document.getElementById('bagCount');
    if (!container) return;

    const totals = computeCartTotals();
    if (countEl) countEl.textContent = String(totals.itemCount);
    if (subtotalEl) subtotalEl.textContent = formatUSD(totals.subtotal);

    if (totals.bag.length === 0) {
      container.innerHTML = `
        <div class="ss-drawer-empty">
          <div class="ss-empty-icon">${BAG_ICON_SVG}</div>
          <p><strong>Your bag is empty</strong></p>
          <p>Explore sneakers, runners, formals and more</p>
          <a href="shop.html" class="btn btn-primary" style="margin-top:0.75rem;">Shop All Footwear</a>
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
          <div class="bag-item-meta">${item.size}${item.color ? ` &bull; ${item.color}` : ''}</div>
          <div class="bag-item-price">${formatUSD(item.priceUSD * item.qty)}</div>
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

  // Build reusable Navbar HTML for new pages (shop, cart, checkout, order, account, wishlist, search, about)
  function injectSharedHeader(activePage) {
    const mount = document.getElementById('ssHeaderMount');
    if (!mount) return;
    mount.innerHTML = `
      <nav class="navbar scrolled ss-navbar" id="navbar" aria-label="Primary Navigation">
        <div class="nav-inner ss-nav-inner">
          <a href="index.html" class="brand-logo" aria-label="StepStyle — Elite Shoe Gallery Home">
            <img src="assets/images/elite-logo.png" alt="ELITE SHOE GALLERY" class="brand-logo-img" />
          </a>

          <ul class="nav-links ss-nav-links" id="navLinks">
            <li class="ss-has-mega">
              <a href="shop.html" class="nav-link ${activePage === 'shop' ? 'active' : ''}">Shop</a>
              <div class="ss-mega-menu">
                <div class="ss-mega-col">
                  <h5>By Audience</h5>
                  <a href="category.html?cat=men">Men's Footwear</a>
                  <a href="category.html?cat=women">Women's Footwear</a>
                  <a href="category.html?cat=kids">Kids' Footwear</a>
                  <a href="category.html?cat=unisex">Unisex Studio</a>
                </div>
                <div class="ss-mega-col">
                  <h5>By Style</h5>
                  <a href="subcategory.html?sub=sports">Sports &amp; Running</a>
                  <a href="subcategory.html?sub=formal">Formal &amp; Dress</a>
                  <a href="subcategory.html?sub=casual">Casual &amp; Sneakers</a>
                  <a href="subcategory.html?sub=daily-use">Daily Use</a>
                  <a href="subcategory.html?sub=ergonomic">Ergonomic Comfort</a>
                </div>
                <div class="ss-mega-col">
                  <h5>Accessories</h5>
                  <a href="category.html?cat=belts">Leather Belts</a>
                  <a href="category.html?cat=bags">Travel Bags</a>
                  <a href="category.html?cat=supplementary">Shoe Care</a>
                  <a href="shop.html?sort=popular" class="ss-mega-highlight">Best Sellers →</a>
                </div>
              </div>
            </li>
            <li><a href="category.html?cat=men" class="nav-link ${activePage === 'men' ? 'active' : ''}">Men</a></li>
            <li><a href="category.html?cat=women" class="nav-link ${activePage === 'women' ? 'active' : ''}">Women</a></li>
            <li><a href="category.html?cat=kids" class="nav-link ${activePage === 'kids' ? 'active' : ''}">Kids</a></li>
            <li><a href="subcategory.html?sub=sports" class="nav-link">Sports</a></li>
            <li><a href="about.html" class="nav-link ${activePage === 'about' ? 'active' : ''}">About</a></li>
          </ul>

          <form class="ss-nav-search" id="ssHeaderSearchForm" action="search.html" role="search">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
            <input type="search" name="q" id="ssHeaderSearchInput" placeholder="Search Nike, Adidas, runners..." autocomplete="off" aria-label="Search shoes" />
            <div class="ss-search-dropdown" id="ssHeaderSearchDropdown"></div>
          </form>

          <div class="nav-actions ss-nav-actions">
            <a href="wishlist.html" class="icon-btn ss-icon-link ${activePage === 'wishlist' ? 'active' : ''}" aria-label="Wishlist">
              <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
              <span class="bag-count ss-wish-badge" style="display:none;">0</span>
            </a>
            <a href="account.html" class="icon-btn ss-icon-link ${activePage === 'account' ? 'active' : ''}" aria-label="Account">
              <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
            </a>
            <button type="button" class="icon-btn bag-btn" id="bagToggleBtn" aria-label="Open cart">
              <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>
              <span class="bag-count" id="bagCount">0</span>
            </button>
            <button type="button" class="mobile-menu-btn" id="mobileMenuBtn" aria-label="Toggle navigation menu" aria-expanded="false">
              <span></span><span></span><span></span>
            </button>
          </div>
        </div>

        <div class="mobile-drawer" id="mobileDrawer" aria-hidden="true">
          <ul class="mobile-nav-list">
            <li><a href="shop.html" class="mobile-nav-link">Shop All</a></li>
            <li><a href="category.html?cat=men" class="mobile-nav-link">Men</a></li>
            <li><a href="category.html?cat=women" class="mobile-nav-link">Women</a></li>
            <li><a href="category.html?cat=kids" class="mobile-nav-link">Kids</a></li>
            <li><a href="category.html?cat=unisex" class="mobile-nav-link">Unisex</a></li>
            <li><a href="search.html" class="mobile-nav-link">Search</a></li>
            <li><a href="wishlist.html" class="mobile-nav-link">Wishlist</a></li>
            <li><a href="cart.html" class="mobile-nav-link">Shopping Cart</a></li>
            <li><a href="account.html" class="mobile-nav-link">My Account</a></li>
            <li><a href="about.html" class="mobile-nav-link">About &amp; Contact</a></li>
          </ul>
        </div>
      </nav>
    `;

    // Bind mobile menu
    const mBtn = mount.querySelector('#mobileMenuBtn');
    const mDrawer = mount.querySelector('#mobileDrawer');
    if (mBtn && mDrawer) {
      mBtn.addEventListener('click', () => {
        const isOpen = mDrawer.classList.toggle('open');
        mBtn.setAttribute('aria-expanded', String(isOpen));
        mDrawer.setAttribute('aria-hidden', String(!isOpen));
      });
    }

    // Bind instant search dropdown
    wireLiveSearch(mount.querySelector('#ssHeaderSearchInput'), mount.querySelector('#ssHeaderSearchDropdown'));
    updateHeaderBadges();
  }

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
          dropdownEl.innerHTML = `<div class="ss-sd-empty">No matches for "${q}"</div>`;
        } else {
          dropdownEl.innerHTML = matches.map((p) => `
            <a href="product.html?id=${encodeURIComponent(p.id)}" class="ss-sd-item">
              <img src="${p.image}" alt="" />
              <div class="ss-sd-meta">
                <div class="ss-sd-name">${p.name}</div>
                <div class="ss-sd-sub">${p.brand} &bull; ${formatUSD(p.priceUSD)}</div>
              </div>
              <span class="ss-rating-pill ss-sd-rating"><span class="ss-rating-star">${STAR_SVG}</span> ${p.rating.toFixed(1)}</span>
            </a>
          `).join('') + `<a href="search.html?q=${encodeURIComponent(q)}" class="ss-sd-all">View all results for "${q}" →</a>`;
        }
        dropdownEl.classList.add('open');
      }, 120);
    });

    document.addEventListener('click', (e) => {
      if (!e.target.closest('.ss-nav-search')) {
        dropdownEl.classList.remove('open');
      }
    });
  }

  // Build shared footer for new pages
  function injectSharedFooter() {
    const mount = document.getElementById('ssFooterMount');
    if (!mount) return;
    mount.innerHTML = `
      <footer class="site-footer ss-footer">
        <div class="container footer-grid">
          <div class="footer-brand">
            <a href="index.html" class="brand-logo footer-logo">
              <span class="brand-mark">ESG</span>
              <span class="brand-text">STEPSTYLE &middot; ELITE</span>
            </a>
            <p class="footer-tagline">Curated footwear, architectural leather goods, and high-performance athletic silhouettes — priced transparently in USD ($).</p>
            <div class="ss-socials">
              <a href="about.html" aria-label="Instagram">IG</a>
              <a href="about.html" aria-label="X / Twitter">X</a>
              <a href="about.html" aria-label="YouTube">YT</a>
              <a href="about.html" aria-label="Facebook">FB</a>
            </div>
          </div>

          <div class="footer-col">
            <h4>Shop</h4>
            <ul>
              <li><a href="shop.html" class="footer-link">All Footwear</a></li>
              <li><a href="category.html?cat=men" class="footer-link">Men</a></li>
              <li><a href="category.html?cat=women" class="footer-link">Women</a></li>
              <li><a href="category.html?cat=kids" class="footer-link">Kids</a></li>
              <li><a href="category.html?cat=unisex" class="footer-link">Unisex</a></li>
            </ul>
          </div>

          <div class="footer-col">
            <h4>Your Account</h4>
            <ul>
              <li><a href="account.html" class="footer-link">Profile &amp; Orders</a></li>
              <li><a href="wishlist.html" class="footer-link">Wishlist</a></li>
              <li><a href="cart.html" class="footer-link">Shopping Cart</a></li>
              <li><a href="checkout.html" class="footer-link">Checkout</a></li>
              <li><a href="search.html" class="footer-link">Search Catalog</a></li>
            </ul>
          </div>

          <div class="footer-col">
            <h4>Support</h4>
            <ul>
              <li><a href="about.html" class="footer-link">About Us</a></li>
              <li><a href="about.html#contact" class="footer-link">Contact Us</a></li>
              <li><a href="about.html#faq" class="footer-link">FAQ &amp; Returns</a></li>
              <li><a href="index.html#store-locations" class="footer-link">Store Locations</a></li>
              <li class="ss-footer-contact">support@stepstyle.com</li>
            </ul>
          </div>
        </div>
        <div class="container footer-bottom">
          <span>&copy; 2026 StepStyle &middot; ELITE SHOE GALLERY. All rights reserved.</span>
          <span>All prices displayed in USD ($).</span>
        </div>
      </footer>
    `;
  }

  // Ensure global bag drawer exists on pages that don't hardcode it
  function ensureGlobalBagDrawer() {
    if (document.getElementById('bagDrawerBackdrop')) return;
    const bd = document.createElement('div');
    bd.className = 'bag-backdrop';
    bd.id = 'bagDrawerBackdrop';
    bd.setAttribute('aria-hidden', 'true');
    bd.innerHTML = `
      <aside class="bag-drawer" role="dialog" aria-modal="true" aria-labelledby="bagDrawerTitle">
        <div class="bag-header">
          <h3 id="bagDrawerTitle">Your Cart</h3>
          <button type="button" class="close-btn" id="closeBagBtn" aria-label="Close bag">&times;</button>
        </div>
        <div class="bag-items" id="bagItemsContainer"></div>
        <div class="bag-footer">
          <div class="bag-subtotal-row">
            <span>Subtotal</span>
            <strong id="bagSubtotal">$0</strong>
          </div>
          <p class="bag-shipping-note">Free express shipping on orders $100+ &bull; Prices in USD.</p>
          <div class="ss-drawer-btns">
            <a href="cart.html" class="btn btn-outline-dark full-width">View Cart</a>
            <a href="checkout.html" class="btn btn-primary full-width">Checkout</a>
          </div>
        </div>
      </aside>
    `;
    document.body.appendChild(bd);
  }

  // Delegated global listeners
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

    const qvBtn = e.target.closest('[data-qv-id]');
    if (qvBtn) {
      e.preventDefault();
      e.stopPropagation();
      openQuickView(qvBtn.dataset.qvId);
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

  // Auto-init shared header/footer/bag when DOM ready
  document.addEventListener('DOMContentLoaded', () => {
    const activePage = document.body.dataset.page || '';
    injectSharedHeader(activePage);
    injectSharedFooter();
    ensureGlobalBagDrawer();
    updateHeaderBadges();
    renderGlobalBagDrawer();

    // Wire live search on index.html if present
    const idxSearch = document.getElementById('ssHomeSearchInput');
    const idxDrop = document.getElementById('ssHomeSearchDropdown');
    if (idxSearch && idxDrop) wireLiveSearch(idxSearch, idxDrop);
  });

  // Public global API
  window.StepStore = {
    PROMO_CODES,
    getNormalizedBag,
    saveNormalizedBag,
    getWishlist,
    toggleWishlist,
    isWishlisted,
    addToCart,
    updateCartQty,
    removeFromCart,
    getActivePromo,
    applyPromo,
    clearPromo,
    computeCartTotals,
    getUser,
    signIn,
    signOut,
    getAddresses,
    saveAddresses,
    getOrders,
    createOrder,
    getReviews,
    addReview,
    showToast,
    renderStarsHTML,
    createStoreProductCard,
    openQuickView,
    closeQuickView,
    updateHeaderBadges,
    renderGlobalBagDrawer,
    openGlobalBagDrawer,
    closeGlobalBagDrawer,
    wireLiveSearch,
    usSizeLabel,
  };
})();
