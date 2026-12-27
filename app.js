/* ============================================================
   ELITE SHOE GALLERY — Interactive Storefront Logic
   ============================================================ */

// State (loaded from shared data.js localStorage)
let bag = loadSharedBag();

// DOM Elements
const navbar = document.getElementById('navbar');
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const mobileDrawer = document.getElementById('mobileDrawer');
const bestSellerTrack = document.getElementById('bestSellerTrack');
const bestSellerProgress = document.getElementById('bestSellerProgress');
const bestSellerCounter = document.getElementById('bestSellerCounter');
const sportsTrack = document.getElementById('sportsTrack');

const collectionModal = document.getElementById('collectionModal');
const modalCategoryTitle = document.getElementById('modalCategoryTitle');
const modalProductGrid = document.getElementById('modalProductGrid');
const modalSearchInput = document.getElementById('modalSearchInput');
const closeCollectionModalBtn = document.getElementById('closeCollectionModal');

const bagDrawerBackdrop = document.getElementById('bagDrawerBackdrop');
const bagToggleBtn = document.getElementById('bagToggleBtn');
const closeBagBtn = document.getElementById('closeBagBtn');
const bagItemsContainer = document.getElementById('bagItemsContainer');
const bagCountEl = document.getElementById('bagCount');
const bagSubtotalEl = document.getElementById('bagSubtotal');
const checkoutBtn = document.getElementById('checkoutBtn');
const toastEl = document.getElementById('toast');

let toastTimer = null;
function showToast(message) {
  toastEl.textContent = message;
  toastEl.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2600);
}

// ============================================================
// NAVBAR SCROLL & MOBILE MENU
// ============================================================
window.addEventListener('scroll', () => {
  if (window.scrollY > 40) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});

mobileMenuBtn.addEventListener('click', () => {
  const isOpen = mobileDrawer.classList.toggle('open');
  mobileMenuBtn.setAttribute('aria-expanded', String(isOpen));
  mobileDrawer.setAttribute('aria-hidden', String(!isOpen));
});

// ============================================================
// RENDER HORIZONTAL SLIDERS
// ============================================================
function createStandardCard(product) {
  if (window.StepStore && window.StepStore.createStoreProductCard) {
    return window.StepStore.createStoreProductCard(product, { className: 'ss-card product-card' });
  }
  const card = document.createElement('article');
  card.className = 'product-card';
  const href = `product.html?id=${encodeURIComponent(product.id)}`;
  card.innerHTML = `
    <a href="${href}" class="product-img-link">
      <div class="product-img-wrap">
        <img src="${product.image}" alt="${product.name}" loading="lazy" />
        ${product.badge ? `<span class="product-badge">${product.badge}</span>` : ''}
      </div>
    </a>
    <div class="product-body">
      <span class="product-category">${product.brand ? `${product.brand} &bull; ` : ''}${product.categoryLabel}</span>
      <a href="${href}" class="product-name-link"><h3 class="product-name">${product.name}</h3></a>
      <div class="product-meta-row">
        <span class="product-price">${formatINR(product.price)}</span>
        <button class="add-bag-btn" data-add-id="${product.id}">Add to Bag</button>
      </div>
    </div>
  `;
  return card;
}

function createSportsCard(product) {
  const card = document.createElement('article');
  card.className = 'sports-card';
  const href = `product.html?id=${encodeURIComponent(product.id)}`;
  card.innerHTML = `
    <a href="${href}" class="product-img-link">
      <div class="sports-img-wrap">
        <img src="${product.image}" alt="${product.name}" loading="lazy" />
        <span class="sports-badge">${product.badge}</span>
      </div>
    </a>
    <div class="sports-body">
      <span class="sports-spec">${product.brand ? `${product.brand} &bull; ` : ''}${product.categoryLabel}</span>
      <a href="${href}" class="product-name-link"><h3 class="sports-name">${product.name}</h3></a>
      <div class="product-meta-row">
        <span class="product-price">${formatINR(product.price)}</span>
        <button class="sports-add-btn" data-add-id="${product.id}">Quick Add</button>
      </div>
    </div>
  `;
  return card;
}

function renderHomeSliders() {
  const bestSellers = PRODUCTS.filter((p) => p.bestSeller);
  bestSellers.forEach((p) => bestSellerTrack.appendChild(createStandardCard(p)));

  const newArrivalsGrid = document.getElementById('newArrivalsGrid');
  if (newArrivalsGrid && window.StepStore) {
    const newDrops = PRODUCTS.filter((p) => p.isNew).slice(0, 8);
    newArrivalsGrid.innerHTML = '';
    newDrops.forEach((p) => newArrivalsGrid.appendChild(window.StepStore.createStoreProductCard(p)));
  }

  const newsletterForm = document.getElementById('newsletterForm');
  if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const input = document.getElementById('newsletterEmail');
      if (input && input.value.trim()) {
        showToast('Subscribed. Use code STEP10 for 10% off your first pair');
        input.value = '';
      }
    });
  }
}

// ============================================================
// SLIDER NAVIGATION (ARROWS + DRAG TO SCROLL + PROGRESS)
// ============================================================
function setupHorizontalSlider(trackEl, prevBtnId, nextBtnId, onScrollUpdate) {
  const prevBtn = document.getElementById(prevBtnId);
  const nextBtn = document.getElementById(nextBtnId);
  const stepAmount = 325;

  prevBtn.addEventListener('click', () => {
    trackEl.scrollBy({ left: -stepAmount, behavior: 'smooth' });
  });

  nextBtn.addEventListener('click', () => {
    trackEl.scrollBy({ left: stepAmount, behavior: 'smooth' });
  });

  // Mouse drag-to-scroll
  let isDown = false;
  let startX = 0;
  let scrollStart = 0;

  trackEl.addEventListener('mousedown', (e) => {
    if (e.target.closest('button')) return;
    isDown = true;
    trackEl.classList.add('dragging');
    startX = e.pageX - trackEl.offsetLeft;
    scrollStart = trackEl.scrollLeft;
  });

  window.addEventListener('mouseup', () => {
    isDown = false;
    trackEl.classList.remove('dragging');
  });

  trackEl.addEventListener('mousemove', (e) => {
    if (!isDown) return;
    e.preventDefault();
    const x = e.pageX - trackEl.offsetLeft;
    const walk = (x - startX) * 1.4;
    trackEl.scrollLeft = scrollStart - walk;
  });

  if (onScrollUpdate) {
    trackEl.addEventListener('scroll', onScrollUpdate, { passive: true });
    onScrollUpdate();
  }
}

function updateBestSellerProgress() {
  const maxScroll = bestSellerTrack.scrollWidth - bestSellerTrack.clientWidth;
  if (maxScroll <= 0) {
    bestSellerProgress.style.width = '100%';
    return;
  }
  const ratio = Math.min(1, Math.max(0, bestSellerTrack.scrollLeft / maxScroll));
  const widthPct = 25 + ratio * 75;
  bestSellerProgress.style.width = `${widthPct}%`;

  const total = PRODUCTS.filter((p) => p.bestSeller).length;
  const activeIdx = Math.min(total, Math.max(1, Math.round(ratio * (total - 1)) + 1));
  bestSellerCounter.textContent = `0${activeIdx} / 0${total}`;
}

// ============================================================
// COLLECTION MODAL (NAVBAR CATEGORIES & FOR HIM / FOR HER)
// ============================================================
const CATEGORY_TITLES = {
  all: 'All Gallery Pieces',
  men: "Men's Collection",
  women: "Women's Collection",
  kids: "Kids' Footwear",
  unisex: 'Unisex Silhouettes',
  belts: 'Italian Leather Belts',
  bags: 'Travel & Carry Bags',
  supplementary: 'Supplementary Care & Accessories',
};

let activeCategory = 'all';

function openCollectionModal(category = 'all', focusSearch = false) {
  activeCategory = category;
  modalCategoryTitle.textContent = CATEGORY_TITLES[category] || 'Collection';
  modalSearchInput.value = '';

  document.querySelectorAll('.filter-pill').forEach((pill) => {
    pill.classList.toggle('active', pill.dataset.category === category);
  });

  renderModalProducts();
  collectionModal.classList.add('open');
  collectionModal.setAttribute('aria-hidden', 'false');
  mobileDrawer.classList.remove('open');

  if (focusSearch) {
    setTimeout(() => modalSearchInput.focus(), 80);
  }
}

function closeCollectionModal() {
  collectionModal.classList.remove('open');
  collectionModal.setAttribute('aria-hidden', 'true');
}

function renderModalProducts() {
  const query = modalSearchInput.value.trim().toLowerCase();
  const filtered = PRODUCTS.filter((p) => {
    const matchCategory = activeCategory === 'all' || p.category === activeCategory;
    const matchQuery =
      !query ||
      p.name.toLowerCase().includes(query) ||
      p.categoryLabel.toLowerCase().includes(query);
    return matchCategory && matchQuery;
  });

  modalProductGrid.innerHTML = '';
  if (filtered.length === 0) {
    modalProductGrid.innerHTML =
      '<p style="color: var(--text-secondary); grid-column: 1 / -1; padding: 2rem 0;">No pieces matched your search. Try another category.</p>';
    return;
  }
  filtered.forEach((p) => modalProductGrid.appendChild(createStandardCard(p)));
}

document.querySelectorAll('[data-category]').forEach((el) => {
  el.addEventListener('click', (e) => {
    if (el.classList.contains('filter-pill')) {
      activeCategory = el.dataset.category;
      modalCategoryTitle.textContent = CATEGORY_TITLES[activeCategory] || 'Collection';
      document.querySelectorAll('.filter-pill').forEach((p) =>
        p.classList.toggle('active', p.dataset.category === activeCategory)
      );
      renderModalProducts();
      return;
    }
    e.preventDefault();
    openCollectionModal(el.dataset.category);
  });
});

document.getElementById('searchToggleBtn').addEventListener('click', () => {
  openCollectionModal('all', true);
});

modalSearchInput.addEventListener('input', renderModalProducts);
closeCollectionModalBtn.addEventListener('click', closeCollectionModal);
collectionModal.addEventListener('click', (e) => {
  if (e.target === collectionModal) closeCollectionModal();
});

// ============================================================
// SHOPPING BAG LOGIC
// ============================================================
function flyShoeToBag(sourceEl, imageSrc) {
  if (!sourceEl || !bagToggleBtn) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const card = sourceEl.closest('.product-card, .sports-card');
  const imgEl = card ? card.querySelector('img') : null;
  const startRect = (imgEl || sourceEl).getBoundingClientRect();
  const bagRect = bagToggleBtn.getBoundingClientRect();

  const clone = document.createElement('img');
  clone.src = imageSrc;
  clone.alt = '';
  clone.className = 'flying-shoe-clone';
  clone.style.left = `${startRect.left}px`;
  clone.style.top = `${startRect.top}px`;
  clone.style.width = `${Math.min(startRect.width, 120)}px`;
  clone.style.height = `${Math.min(startRect.height, 120)}px`;
  document.body.appendChild(clone);

  const dx = bagRect.left + bagRect.width / 2 - (startRect.left + Math.min(startRect.width, 120) / 2);
  const dy = bagRect.top + bagRect.height / 2 - (startRect.top + Math.min(startRect.height, 120) / 2);

  requestAnimationFrame(() => {
    clone.style.transform = `translate(${dx}px, ${dy}px) scale(0.18) rotate(12deg)`;
    clone.style.opacity = '0.25';
  });

  setTimeout(() => {
    clone.remove();
    bagToggleBtn.classList.remove('bump');
    void bagToggleBtn.offsetWidth;
    bagToggleBtn.classList.add('bump');
  }, 600);
}

function addToBag(productId, triggerEl = null) {
  const product = PRODUCTS.find((p) => p.id === productId);
  if (!product) return;

  if (triggerEl) {
    flyShoeToBag(triggerEl, product.image);
  }

  const existing = bag.find((item) => item.id === productId);
  if (existing) {
    existing.qty += 1;
  } else {
    bag.push({ ...product, qty: 1 });
  }
  saveSharedBag(bag);
  renderBag();
  showToast(`Added "${product.name}" to your bag`);
}

function updateBagQty(productId, delta) {
  const idx = bag.findIndex((item) => item.id === productId);
  if (idx === -1) return;
  bag[idx].qty += delta;
  if (bag[idx].qty <= 0) {
    bag.splice(idx, 1);
  }
  saveSharedBag(bag);
  renderBag();
}

function renderBag() {
  const totalItems = bag.reduce((sum, item) => sum + item.qty, 0);
  const subtotal = bag.reduce((sum, item) => sum + item.price * item.qty, 0);

  bagCountEl.textContent = String(totalItems);
  bagSubtotalEl.textContent = formatINR(subtotal);

  if (bag.length === 0) {
    bagItemsContainer.innerHTML =
      '<p class="bag-empty">Your gallery bag is currently empty.<br/>Explore our Best Sellers or Sports Mode On.</p>';
    return;
  }

  bagItemsContainer.innerHTML = '';
  bag.forEach((item) => {
    const row = document.createElement('div');
    row.className = 'bag-item';
    row.innerHTML = `
      <img src="${item.image}" alt="${item.name}" />
      <div>
        <div class="bag-item-title">${item.name}${item.size ? ` (${item.size})` : ''}</div>
        <div class="bag-item-price">${formatINR(item.price)}</div>
      </div>
      <div class="bag-qty-controls">
        <button class="qty-btn" data-qty-id="${item.id}" data-delta="-1" aria-label="Decrease quantity">&minus;</button>
        <span>${item.qty}</span>
        <button class="qty-btn" data-qty-id="${item.id}" data-delta="1" aria-label="Increase quantity">+</button>
      </div>
    `;
    bagItemsContainer.appendChild(row);
  });
}

document.addEventListener('click', (e) => {
  const addBtn = e.target.closest('[data-add-id]');
  if (addBtn) {
    addToBag(addBtn.dataset.addId, addBtn);
    return;
  }
  const qtyBtn = e.target.closest('[data-qty-id]');
  if (qtyBtn) {
    updateBagQty(qtyBtn.dataset.qtyId, Number(qtyBtn.dataset.delta));
  }
});

bagToggleBtn.addEventListener('click', () => {
  bagDrawerBackdrop.classList.add('open');
  bagDrawerBackdrop.setAttribute('aria-hidden', 'false');
});

closeBagBtn.addEventListener('click', () => {
  bagDrawerBackdrop.classList.remove('open');
  bagDrawerBackdrop.setAttribute('aria-hidden', 'true');
});

bagDrawerBackdrop.addEventListener('click', (e) => {
  if (e.target === bagDrawerBackdrop) {
    bagDrawerBackdrop.classList.remove('open');
    bagDrawerBackdrop.setAttribute('aria-hidden', 'true');
  }
});

checkoutBtn.addEventListener('click', () => {
  if (bag.length === 0) {
    showToast('Add a pair to your bag before checking out.');
    return;
  }
  bag.length = 0;
  saveSharedBag(bag);
  renderBag();
  bagDrawerBackdrop.classList.remove('open');
  showToast('Order request placed');
});

// Store Locations booking interaction
document.querySelectorAll('.location-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    showToast(`Private fitting request noted for ${btn.dataset.store}`);
  });
});

// Close mobile drawer on Store Locations click
document.getElementById('mobileLocationsLink').addEventListener('click', () => {
  mobileDrawer.classList.remove('open');
});

// Keyboard Escape closes modals
window.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    closeCollectionModal();
    bagDrawerBackdrop.classList.remove('open');
    mobileDrawer.classList.remove('open');
  }
});

// ============================================================
// DOLLOP-STYLE MOTION CHOREOGRAPHY
// ============================================================
function initDollopMotion() {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // 1. Masked word-by-word rise on Hero Title (preserving <br>)
  const heroTitle = document.querySelector('.hero-title');
  if (heroTitle && !prefersReduced) {
    let wordIdx = 0;
    const nodes = Array.from(heroTitle.childNodes);
    heroTitle.innerHTML = '';
    nodes.forEach((node) => {
      if (node.nodeType === Node.TEXT_NODE) {
        const parts = node.textContent.split(/(\s+)/);
        parts.forEach((part) => {
          if (!part) return;
          if (/^\s+$/.test(part)) {
            heroTitle.appendChild(document.createTextNode(part));
          } else {
            const mask = document.createElement('span');
            mask.className = 'hero-word-mask';
            const span = document.createElement('span');
            span.className = 'hero-word';
            span.textContent = part;
            span.style.animationDelay = `${0.14 + wordIdx * 0.065}s`;
            wordIdx += 1;
            mask.appendChild(span);
            heroTitle.appendChild(mask);
          }
        });
      } else {
        heroTitle.appendChild(node.cloneNode(true));
      }
    });
  }

  // 2. Subtle desktop pointer depth on Hero image
  const heroWrapper = document.querySelector('.hero-wrapper');
  const heroImg = document.querySelector('.hero-img');
  if (heroWrapper && heroImg && !prefersReduced) {
    heroWrapper.addEventListener('pointermove', (e) => {
      if (e.pointerType !== 'mouse') return;
      const rect = heroWrapper.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width - 0.5) * -14;
      const y = ((e.clientY - rect.top) / rect.height - 0.5) * -10;
      heroImg.style.transform = `scale(1.04) translate(${x}px, ${y}px)`;
    });
    heroWrapper.addEventListener('pointerleave', () => {
      heroImg.style.transform = 'scale(1.02)';
    });
  }

  // 3. IntersectionObserver staggered reveals
  document.querySelectorAll('.section-header').forEach((el) => el.classList.add('anim-reveal'));
  document.querySelectorAll('#bestSellerTrack .product-card').forEach((el, i) => {
    el.classList.add('anim-card');
    el.style.transitionDelay = `${Math.min(i * 65, 390)}ms`;
  });
  document.querySelectorAll('#sportsTrack .sports-card').forEach((el, i) => {
    el.classList.add('anim-card');
    el.style.transitionDelay = `${Math.min(i * 65, 320)}ms`;
  });
  document.querySelectorAll('.location-card').forEach((el, i) => {
    el.classList.add('anim-card');
    el.style.transitionDelay = `${i * 75}ms`;
  });

  const splitHim = document.getElementById('splitForHim');
  const splitHer = document.getElementById('splitForHer');
  if (splitHim) splitHim.classList.add('anim-split-left');
  if (splitHer) splitHer.classList.add('anim-split-right');

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        obs.unobserve(entry.target);
      });
    },
    { threshold: 0.12 }
  );

  document
    .querySelectorAll('.anim-reveal, .anim-card, .anim-split-left, .anim-split-right')
    .forEach((el) => observer.observe(el));
}

// ============================================================
// VIEW-ONLY 3D SCROLL-DRIVEN HERO (SPORTS? -> FORMALS? -> KIDS?)
// ============================================================
function initHeroCategorySwap() {
  const track = document.getElementById('heroScrollTrack');
  const stage = document.getElementById('snpHeroStage');
  if (!track || !stage) return;

  const shoes = Array.from(document.querySelectorAll('[data-hero-shoe]'));
  const words = Array.from(document.querySelectorAll('[data-hero-word]'));
  const bgLayer = document.getElementById('snpHeroBg');
  const floatEl = document.getElementById('snpHeroFloat');
  const tiltEl = document.getElementById('snpHeroTilt');
  const floorEl = document.getElementById('snpHeroFloor');

  const TINTS = [
    'radial-gradient(55% 65% at 50% 54%, rgba(255, 87, 34, 0.18), transparent 72%)',   // Sports
    'radial-gradient(55% 65% at 50% 54%, rgba(164, 78, 46, 0.18), transparent 72%)',  // Formals
    'radial-gradient(55% 65% at 50% 54%, rgba(14, 165, 233, 0.18), transparent 72%)',  // Kids
  ];

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let current = 0;

  if (window.gsap) {
    shoes.forEach((el, i) => window.gsap.set(el, { autoAlpha: i === 0 ? 1 : 0, yPercent: 0, rotation: 0 }));
    words.forEach((el, i) => window.gsap.set(el, { autoAlpha: i === 0 ? 1 : 0, yPercent: 0 }));

    // Continuous slow 3D float
    if (!prefersReduced && floatEl && floorEl) {
      window.gsap
        .timeline({ repeat: -1, yoyo: true, defaults: { duration: 2.6, ease: 'sine.inOut' } })
        .to(floatEl, { y: -14 }, 0)
        .to(floorEl, { scaleX: 0.88, opacity: 0.62 }, 0);
    }

    if (tiltEl) {
      window.gsap.set(tiltEl, { transformPerspective: 1100 });
    }
  } else {
    shoes.forEach((el, i) => { el.style.opacity = i === 0 ? '1' : '0'; });
    words.forEach((el, i) => { el.style.opacity = i === 0 ? '1' : '0'; });
  }

  function swapTo(next) {
    if (next === current) return;
    const prev = current;
    const dir = next > prev ? 1 : -1;
    current = next;

    if (bgLayer) {
      bgLayer.style.background = TINTS[next] || TINTS[0];
    }

    if (!window.gsap || prefersReduced) {
      shoes.forEach((el, i) => { el.style.opacity = i === next ? '1' : '0'; el.style.visibility = i === next ? 'visible' : 'hidden'; });
      words.forEach((el, i) => { el.style.opacity = i === next ? '1' : '0'; el.style.visibility = i === next ? 'visible' : 'hidden'; });
      return;
    }

    [shoes, words].forEach((list) =>
      list.forEach((el, i) => {
        window.gsap.killTweensOf(el);
        if (i !== prev && i !== next) window.gsap.set(el, { autoAlpha: 0, yPercent: 0, rotation: 0 });
      })
    );

    if (shoes[prev]) {
      window.gsap.to(shoes[prev], {
        yPercent: -130 * dir,
        rotation: -8 * dir,
        autoAlpha: 0,
        duration: 0.42,
        ease: 'power2.in',
      });
    }
    if (shoes[next]) {
      window.gsap.fromTo(
        shoes[next],
        { yPercent: 130 * dir, rotation: 9 * dir, autoAlpha: 0 },
        { yPercent: 0, rotation: 0, autoAlpha: 1, duration: 0.68, ease: 'back.out(1.3)', delay: 0.05 }
      );
    }

    if (words[prev]) {
      window.gsap.to(words[prev], { yPercent: -65 * dir, autoAlpha: 0, duration: 0.48, ease: 'power2.in' });
    }
    if (words[next]) {
      window.gsap.fromTo(
        words[next],
        { yPercent: 65 * dir, autoAlpha: 0 },
        { yPercent: 0, autoAlpha: 1, duration: 0.85, ease: 'power3.out', delay: 0.08 }
      );
    }
  }

  let rafPending = false;
  function onScroll() {
    if (rafPending) return;
    rafPending = true;
    requestAnimationFrame(() => {
      rafPending = false;
      const rect = track.getBoundingClientRect();
      const scrollable = Math.max(1, track.offsetHeight - window.innerHeight);
      const progress = Math.min(1, Math.max(0, -rect.top / scrollable));

      const targetIdx = progress < 0.34 ? 0 : progress < 0.68 ? 1 : 2;
      swapTo(targetIdx);

      // Subtle continuous 3D tilt driven by scroll progress
      if (window.gsap && tiltEl && !prefersReduced) {
        const rotY = Math.sin(progress * Math.PI * 2) * 10;
        const rotX = Math.cos(progress * Math.PI * 2) * 4;
        window.gsap.to(tiltEl, { rotationY: rotY, rotationX: rotX, duration: 0.35, ease: 'power2.out', overwrite: 'auto' });
      }
    });
  }

  window.addEventListener('scroll', onScroll, { passive: true });
}

// ============================================================
// DYNAMIC SUBCATEGORY MODE SWITCHER (SECTION 3)
// ============================================================
function initDynamicSubcategoryMode() {
  const section = document.getElementById('sports-mode');
  const rail = document.getElementById('modeSubcatRail');
  const prevBtn = document.getElementById('modePrevSubcat');
  const nextBtn = document.getElementById('modeNextSubcat');
  const eyebrowEl = document.getElementById('sportsModeEyebrow');
  const headingEl = document.getElementById('sportsModeHeading');
  const subtitleEl = document.getElementById('sportsModeSubtitle');
  const viewAllEl = document.getElementById('modeViewAllLink');

  if (!section || !rail || !sportsTrack) return;

  const MODE_META = [
    {
      key: 'sports',
      label: 'Sports',
      eyebrow: 'HIGH VELOCITY • FAST MOVING',
      heading: 'SPORTS MODE ON',
      subtitle: 'Our fastest-moving athletic silhouettes — engineered for marathon pace, trail grip, and explosive court agility.',
    },
    {
      key: 'formal',
      label: 'Formal',
      eyebrow: 'BOARDROOM CRAFT • TAILORED',
      heading: 'FORMAL ATELIER',
      subtitle: 'Best-selling architectural Chelsea boots, wholecut oxfords, and sculpted heels crafted in full-grain leather.',
    },
    {
      key: 'casual',
      label: 'Casual',
      eyebrow: 'RELAXED FORM • WEEKEND',
      heading: 'CASUAL STUDIO',
      subtitle: 'Best-selling minimalist court sneakers and supple suede lows designed for effortless everyday polish.',
    },
    {
      key: 'ergonomic',
      label: 'Ergonomic',
      eyebrow: 'CONTOURED ARCH • ZERO FATIGUE',
      heading: 'ERGONOMIC LAB',
      subtitle: 'Best-selling anatomical silhouettes with cloud-density cushioning and all-day arch alignment.',
    },
    {
      key: 'semi-formal',
      label: 'Semi Formal',
      eyebrow: 'SUEDE & SMART • VERSATILE',
      heading: 'SEMI FORMAL EDIT',
      subtitle: 'Best-selling unlined suede loafers and transitional pairs that bridge gallery evenings and smart tailoring.',
    },
    {
      key: 'daily-use',
      label: 'Daily Use',
      eyebrow: 'ALL-WEATHER • LIGHTWEIGHT',
      heading: 'DAILY USE',
      subtitle: 'Best-selling breathable daily staples built to handle long commutes with enduring comfort.',
    },
  ];

  let activeIndex = 0;
  const prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Build horizontal subcategory pills
  rail.innerHTML = '';
  MODE_META.forEach((item, idx) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'mode-subcat-pill' + (idx === 0 ? ' active' : '');
    btn.setAttribute('role', 'tab');
    btn.setAttribute('aria-selected', idx === 0 ? 'true' : 'false');
    btn.dataset.subKey = item.key;
    btn.textContent = item.label;
    btn.addEventListener('click', () => setMode(idx));
    rail.appendChild(btn);
  });

  function setMode(idx, animate = true) {
    const safeIdx = ((idx % MODE_META.length) + MODE_META.length) % MODE_META.length;
    activeIndex = safeIdx;
    const meta = MODE_META[safeIdx];

    // 1. Update section colour theme
    section.setAttribute('data-mode-theme', meta.key);

    // 2. Update active pill & center it horizontally in the rail
    const pills = rail.querySelectorAll('.mode-subcat-pill');
    pills.forEach((pill, i) => {
      const isActive = i === safeIdx;
      pill.classList.toggle('active', isActive);
      pill.setAttribute('aria-selected', isActive ? 'true' : 'false');
      if (isActive && animate) {
        pill.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
      }
    });

    // 3. Update heading, eyebrow, subtitle & explore link
    if (eyebrowEl) eyebrowEl.textContent = meta.eyebrow;
    if (headingEl) headingEl.textContent = meta.heading;
    if (subtitleEl) subtitleEl.textContent = meta.subtitle;
    if (viewAllEl) viewAllEl.href = `subcategory.html?sub=${encodeURIComponent(meta.key)}`;

    if (animate && window.gsap && !prefersReduced) {
      window.gsap.fromTo(
        [eyebrowEl, headingEl, subtitleEl].filter(Boolean),
        { y: 12, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.42, stagger: 0.04, ease: 'power3.out', overwrite: 'auto' }
      );
    }

    // 4. Filter & sort best sellers for the selected subcategory
    const items = PRODUCTS
      .filter((p) => p.subcategory === meta.key)
      .sort((a, b) => {
        if (meta.key === 'sports' && a.sportsMode !== b.sportsMode) return a.sportsMode ? -1 : 1;
        if (a.bestSeller !== b.bestSeller) return a.bestSeller ? -1 : 1;
        return 0;
      });

    sportsTrack.innerHTML = '';
    items.forEach((p) => sportsTrack.appendChild(createSportsCard(p)));
    sportsTrack.scrollLeft = 0;

    if (animate && window.gsap && !prefersReduced) {
      const cards = sportsTrack.querySelectorAll('.sports-card');
      window.gsap.fromTo(
        cards,
        { y: 18, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.45, stagger: 0.055, ease: 'power3.out', overwrite: 'auto' }
      );
    }
  }

  if (prevBtn) {
    prevBtn.addEventListener('click', () => setMode(activeIndex - 1));
  }
  if (nextBtn) {
    nextBtn.addEventListener('click', () => setMode(activeIndex + 1));
  }

  // Allow mouse-wheel horizontal scrolling on the subcategory rail
  rail.addEventListener('wheel', (e) => {
    if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
      rail.scrollLeft += e.deltaY;
      e.preventDefault();
    }
  }, { passive: false });

  // Initial render (Sports Mode On) without entrance flicker
  setMode(0, false);
}

// Initialize
renderHomeSliders();
initDynamicSubcategoryMode();
renderBag();
setupHorizontalSlider(bestSellerTrack, 'bestSellerPrev', 'bestSellerNext', updateBestSellerProgress);
setupHorizontalSlider(sportsTrack, 'sportsPrev', 'sportsNext');
initDollopMotion();
initHeroCategorySwap();
