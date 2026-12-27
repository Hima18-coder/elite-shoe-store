/* ============================================================
   ELITE SHOE GALLERY - Interactive Storefront & Motion Engine
   ============================================================ */

const PRODUCTS = [
  // Best Sellers (6 featured in horizontal slider)
  {
    id: 'bs-1',
    name: 'Milano Court Low',
    category: 'unisex',
    categoryLabel: 'Unisex Sneakers',
    price: 288,
    badge: 'Best Seller',
    bestSeller: true,
    image: 'assets/images/bestseller-1.jpg',
  },
  {
    id: 'bs-2',
    name: 'Brera Chelsea Boot',
    category: 'men',
    categoryLabel: 'Men Leather Boots',
    price: 415,
    badge: 'Best Seller',
    bestSeller: true,
    officeWear: true,
    image: 'assets/images/bestseller-2.jpg',
  },
  {
    id: 'bs-3',
    name: 'Siena Suede Loafer',
    category: 'men',
    categoryLabel: 'Men Suede Loafers',
    price: 336,
    badge: 'Top Rated',
    bestSeller: true,
    officeWear: true,
    image: 'assets/images/bestseller-3.jpg',
  },
  {
    id: 'bs-4',
    name: 'Verona Sculpt Runner',
    category: 'unisex',
    categoryLabel: 'Unisex Lifestyle',
    price: 312,
    badge: 'Best Seller',
    bestSeller: true,
    image: 'assets/images/bestseller-4.jpg',
  },
  {
    id: 'bs-5',
    name: 'Amalfi Block Mule',
    category: 'women',
    categoryLabel: 'Women Heels and Mules',
    price: 358,
    badge: 'Editor Pick',
    bestSeller: true,
    officeWear: true,
    image: 'assets/images/bestseller-5.jpg',
  },
  {
    id: 'bs-6',
    name: 'Torino Cognac Low',
    category: 'men',
    categoryLabel: 'Men Sneakers',
    price: 276,
    badge: 'Best Seller',
    bestSeller: true,
    image: 'assets/images/bestseller-6.jpg',
  },

  // Sports Mode On (Fast Moving Athletic Shoes)
  {
    id: 'sp-1',
    name: 'Apex Carbon Marathon',
    category: 'unisex',
    categoryLabel: 'Road Racing / 188g',
    price: 264,
    badge: 'Fast Moving',
    sportsMode: true,
    image: 'assets/images/runner-1.jpg',
  },
  {
    id: 'sp-2',
    name: 'AeroKnit Velocity',
    category: 'women',
    categoryLabel: 'Speed Training / 210g',
    price: 214,
    badge: 'High Demand',
    sportsMode: true,
    image: 'assets/images/runner-2.jpg',
  },
  {
    id: 'sp-3',
    name: 'TerraGrip Ridge',
    category: 'men',
    categoryLabel: 'Trail Running / Lug Sole',
    price: 238,
    badge: 'Fast Moving',
    sportsMode: true,
    image: 'assets/images/runner-3.jpg',
  },
  {
    id: 'sp-4',
    name: 'Pulse Court Agility',
    category: 'unisex',
    categoryLabel: 'Indoor Court / Lateral Lock',
    price: 196,
    badge: 'Low Stock',
    sportsMode: true,
    image: 'assets/images/runner-4.jpg',
  },

  // Additional Categories (Kids, Belts, Bags, Supplementary)
  {
    id: 'kd-1',
    name: 'Junior Court Classic',
    category: 'kids',
    categoryLabel: 'Kids Ages 4 to 12',
    price: 124,
    badge: 'New Arrival',
    image: 'assets/images/bestseller-1.jpg',
  },
  {
    id: 'kd-2',
    name: 'Junior Velocity Runner',
    category: 'kids',
    categoryLabel: 'Kids Athletic',
    price: 108,
    badge: 'Fast Moving',
    image: 'assets/images/runner-2.jpg',
  },
  {
    id: 'bl-1',
    name: 'Tuscan Calfskin Belt',
    category: 'belts',
    categoryLabel: 'Belts Italian Leather',
    price: 142,
    badge: 'Signature',
    image: 'assets/images/bestseller-2.jpg',
  },
  {
    id: 'bg-1',
    name: 'Atelier Weekender Bag',
    category: 'bags',
    categoryLabel: 'Bags Travel and Carry',
    price: 536,
    badge: 'Limited',
    image: 'assets/images/hero-gallery.jpg',
  },
  {
    id: 'sup-1',
    name: 'Cedar Shoe Trees Kit',
    category: 'supplementary',
    categoryLabel: 'Supplementary Shoe Care',
    price: 74,
    badge: 'Essential',
    image: 'assets/images/bestseller-3.jpg',
  },
];

const bag = [];

// DOM References
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const mobileDrawer = document.getElementById('mobileDrawer');
const bestSellerTrack = document.getElementById('bestSellerTrack');
const bestSellerProgress = document.getElementById('bestSellerProgress');
const bestSellerCounter = document.getElementById('bestSellerCounter');
const sportsTrack = document.getElementById('sportsTrack');
const officeGrid = document.getElementById('officeGrid');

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

const legalModal = document.getElementById('legalModal');
const legalModalTitle = document.getElementById('legalModalTitle');
const legalModalBody = document.getElementById('legalModalBody');
const closeLegalModalBtn = document.getElementById('closeLegalModal');

const toastEl = document.getElementById('toast');
let toastTimer = null;

function showToast(message) {
  toastEl.textContent = message;
  toastEl.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2600);
}

// ============================================================
// MOBILE MENU WITH STAGGERED ENTRANCE (Capped at 400ms)
// ============================================================
function toggleMobileDrawer(forceClose = false) {
  const isOpen = forceClose ? false : !mobileDrawer.classList.contains('open');
  mobileDrawer.classList.toggle('open', isOpen);
  mobileMenuBtn.classList.toggle('open', isOpen);
  mobileMenuBtn.setAttribute('aria-expanded', String(isOpen));
  mobileDrawer.setAttribute('aria-hidden', String(!isOpen));

  const links = mobileDrawer.querySelectorAll('.mobile-nav-link');
  links.forEach((link, idx) => {
    const delay = Math.min(idx * 50, 350);
    link.style.transitionDelay = isOpen ? `${delay}ms` : '0ms';
  });
}

mobileMenuBtn.addEventListener('click', () => toggleMobileDrawer());

// ============================================================
// PRODUCT CARD BUILDERS
// ============================================================
function createProductCard(product, index = 0) {
  const card = document.createElement('article');
  card.className = 'product-card';
  card.style.transitionDelay = `${Math.min(index * 60, 360)}ms`;
  card.innerHTML = `
    <div class="product-img-wrap">
      <img src="${product.image}" alt="${product.name}" loading="lazy" />
      ${product.badge ? `<span class="product-badge caption-3">${product.badge}</span>` : ''}
    </div>
    <div class="product-body">
      <span class="product-category caption-4">${product.categoryLabel}</span>
      <h3 class="product-name title-1">${product.name}</h3>
      <div class="product-meta-row">
        <span class="body-1">$${product.price}</span>
        <button class="btn-primary button-xsm" data-add-id="${product.id}">Add to Bag</button>
      </div>
    </div>
  `;
  return card;
}

function renderCatalogSections() {
  const bestSellers = PRODUCTS.filter((p) => p.bestSeller);
  bestSellers.forEach((p, idx) => bestSellerTrack.appendChild(createProductCard(p, idx)));

  const sportsShoes = PRODUCTS.filter((p) => p.sportsMode);
  sportsShoes.forEach((p, idx) => sportsTrack.appendChild(createProductCard(p, idx)));

  const officeShoes = PRODUCTS.filter((p) => p.officeWear);
  officeShoes.forEach((p, idx) => officeGrid.appendChild(createProductCard(p, idx)));
}

// ============================================================
// HORIZONTAL SLIDERS (ARROWS + DRAG TO SCROLL + PROGRESS)
// ============================================================
function setupHorizontalSlider(trackEl, prevBtnId, nextBtnId, onScrollUpdate) {
  const prevBtn = document.getElementById(prevBtnId);
  const nextBtn = document.getElementById(nextBtnId);
  const stepAmount = 320;

  prevBtn.addEventListener('click', () => {
    trackEl.scrollBy({ left: -stepAmount, behavior: 'smooth' });
  });

  nextBtn.addEventListener('click', () => {
    trackEl.scrollBy({ left: stepAmount, behavior: 'smooth' });
  });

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
    trackEl.scrollLeft = scrollStart - (x - startX) * 1.3;
  });

  if (onScrollUpdate) {
    let rafPending = false;
    trackEl.addEventListener('scroll', () => {
      if (rafPending) return;
      rafPending = true;
      requestAnimationFrame(() => {
        onScrollUpdate();
        rafPending = false;
      });
    }, { passive: true });
    onScrollUpdate();
  }
}

function updateBestSellerProgress() {
  const maxScroll = bestSellerTrack.scrollWidth - bestSellerTrack.clientWidth;
  if (maxScroll <= 0) {
    bestSellerProgress.style.transform = 'scaleX(1)';
    return;
  }
  const ratio = Math.min(1, Math.max(0, bestSellerTrack.scrollLeft / maxScroll));
  const scaleX = 0.28 + ratio * 0.72;
  bestSellerProgress.style.transform = `scaleX(${scaleX})`;

  const total = PRODUCTS.filter((p) => p.bestSeller).length;
  const activeIdx = Math.min(total, Math.max(1, Math.round(ratio * (total - 1)) + 1));
  bestSellerCounter.textContent = `0${activeIdx} / 0${total}`;
}

// ============================================================
// INTERSECTION OBSERVER SCROLL REVEALS & WORD TAGLINE REVEAL
// ============================================================
function setupScrollReveals() {
  const sectionObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('revealed');
        entry.target.querySelectorAll('.product-card').forEach((card) => {
          card.classList.add('card-visible');
        });
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.12 }
  );

  document.querySelectorAll('.reveal-section').forEach((section) => {
    sectionObserver.observe(section);
  });
}

function setupTaglineWordReveal() {
  const container = document.getElementById('taglineRevealText');
  if (!container) return;

  const words = container.textContent.trim().split(/\s+/);
  container.innerHTML = '';
  const wordSpans = words.map((word) => {
    const span = document.createElement('span');
    span.className = 'reveal-word';
    span.textContent = word;
    container.appendChild(span);
    return span;
  });

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    wordSpans.forEach((s) => s.classList.add('active'));
    return;
  }

  let ticking = false;
  function updateWordsOnFrame() {
    ticking = false;
    const vh = window.innerHeight;
    const triggerY = vh * 0.78;
    wordSpans.forEach((span, idx) => {
      const rect = span.getBoundingClientRect();
      if (rect.top <= triggerY - (idx % 3) * 6) {
        span.classList.add('active');
      }
    });
  }

  const taglineObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          requestAnimationFrame(updateWordsOnFrame);
        }
      });
    },
    { threshold: Array.from({ length: 11 }, (_, i) => i / 10) }
  );

  taglineObserver.observe(container);
  window.addEventListener(
    'scroll',
    () => {
      const rect = container.getBoundingClientRect();
      if (rect.top < window.innerHeight && rect.bottom > 0 && !ticking) {
        ticking = true;
        requestAnimationFrame(updateWordsOnFrame);
      }
    },
    { passive: true }
  );
}

// ============================================================
// COLLECTION MODAL & CATEGORY FILTERING
// ============================================================
const CATEGORY_TITLES = {
  all: 'All Gallery Pieces',
  men: 'Men Collection',
  women: 'Women Collection',
  kids: 'Kids Footwear',
  unisex: 'Unisex Silhouettes',
  belts: 'Italian Leather Belts',
  bags: 'Travel and Carry Bags',
  supplementary: 'Supplementary Care and Accessories',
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
  toggleMobileDrawer(true);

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
      '<p class="body-5" style="grid-column: 1 / -1; padding: 24px 0;">No pieces matched your search. Select another category above.</p>';
    return;
  }
  filtered.forEach((p, idx) => modalProductGrid.appendChild(createProductCard(p, idx)));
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
// SHOPPING BAG DRAWER
// ============================================================
function addToBag(productId) {
  const product = PRODUCTS.find((p) => p.id === productId);
  if (!product) return;

  const existing = bag.find((item) => item.id === productId);
  if (existing) {
    existing.qty += 1;
  } else {
    bag.push({ ...product, qty: 1 });
  }
  renderBag();
  showToast(`${product.name} added to your bag.`);
}

function updateBagQty(productId, delta) {
  const idx = bag.findIndex((item) => item.id === productId);
  if (idx === -1) return;
  bag[idx].qty += delta;
  if (bag[idx].qty <= 0) {
    bag.splice(idx, 1);
  }
  renderBag();
}

function renderBag() {
  const totalItems = bag.reduce((sum, item) => sum + item.qty, 0);
  const subtotal = bag.reduce((sum, item) => sum + item.price * item.qty, 0);

  bagCountEl.textContent = String(totalItems);
  bagSubtotalEl.textContent = `$${subtotal.toLocaleString('en-US', { minimumFractionDigits: 2 })}`;

  if (bag.length === 0) {
    bagItemsContainer.innerHTML =
      '<p class="bag-empty body-5">Your gallery bag is empty. Select a pair from Best Sellers or Sports Mode On to begin.</p>';
    return;
  }

  bagItemsContainer.innerHTML = '';
  bag.forEach((item) => {
    const row = document.createElement('div');
    row.className = 'bag-item';
    row.innerHTML = `
      <img src="${item.image}" alt="${item.name}" />
      <div>
        <div class="title-4">${item.name}</div>
        <div class="caption-2">$${item.price}</div>
      </div>
      <div class="bag-qty-controls">
        <button class="qty-btn caption-3" data-qty-id="${item.id}" data-delta="-1" aria-label="Decrease quantity">-</button>
        <span class="caption-1">${item.qty}</span>
        <button class="qty-btn caption-3" data-qty-id="${item.id}" data-delta="1" aria-label="Increase quantity">+</button>
      </div>
    `;
    bagItemsContainer.appendChild(row);
  });
}

document.addEventListener('click', (e) => {
  const addBtn = e.target.closest('[data-add-id]');
  if (addBtn) {
    addToBag(addBtn.dataset.addId);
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
  renderBag();
  bagDrawerBackdrop.classList.remove('open');
  showToast('Order request recorded. Confirmation details are ready.');
});

// ============================================================
// FAQ ACCORDION & CLIENT SIDE FORM VALIDATION
// ============================================================
document.querySelectorAll('.faq-trigger').forEach((trigger) => {
  trigger.addEventListener('click', () => {
    const item = trigger.closest('.faq-item');
    const isOpen = item.classList.toggle('open');
    trigger.setAttribute('aria-expanded', String(isOpen));
  });
});

document.querySelectorAll('.location-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    const storeSelect = document.getElementById('fittingStore');
    storeSelect.value = btn.dataset.store;
    document.getElementById('fittingFormCard').scrollIntoView({ behavior: 'smooth' });
    document.getElementById('fittingEmail').focus();
  });
});

const fittingForm = document.getElementById('fittingForm');
const fittingEmail = document.getElementById('fittingEmail');
const fittingStore = document.getElementById('fittingStore');
const fittingEmailError = document.getElementById('fittingEmailError');
const fittingStoreError = document.getElementById('fittingStoreError');
const fittingStatus = document.getElementById('fittingStatus');

fittingForm.addEventListener('submit', (e) => {
  e.preventDefault();
  fittingEmailError.textContent = '';
  fittingStoreError.textContent = '';
  fittingStatus.textContent = '';

  const emailVal = fittingEmail.value.trim();
  const storeVal = fittingStore.value;
  const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailVal);

  let valid = true;
  if (!emailValid) {
    fittingEmailError.textContent = 'Enter a valid email address.';
    valid = false;
  }
  if (!storeVal) {
    fittingStoreError.textContent = 'Select a gallery location.';
    valid = false;
  }
  if (!valid) return;

  fittingStatus.textContent = `Fitting pass reserved for ${storeVal}. Check ${emailVal}.`;
  fittingForm.reset();
});

// ============================================================
// LEGAL MODALS & KEYBOARD ESCAPE
// ============================================================
function openLegalModal(title, text) {
  legalModalTitle.textContent = title;
  legalModalBody.textContent = text;
  legalModal.classList.add('open');
  legalModal.setAttribute('aria-hidden', 'false');
}

document.getElementById('privacyPolicyBtn').addEventListener('click', () => {
  openLegalModal(
    'Privacy Policy',
    'ELITE SHOE GALLERY collects only the email address and gallery preference you provide when reserving a fitting or requesting order updates. We never sell or share client data with third parties.'
  );
});

document.getElementById('termsBtn').addEventListener('click', () => {
  openLegalModal(
    'Terms of Service',
    'All footwear purchases include a 30 day wear guarantee and complimentary size exchanges. In store fittings are scheduled in 30 minute intervals at our New York, London, Mumbai, and Milan galleries.'
  );
});

closeLegalModalBtn.addEventListener('click', () => {
  legalModal.classList.remove('open');
  legalModal.setAttribute('aria-hidden', 'true');
});

document.getElementById('mobileLocationsLink').addEventListener('click', () => {
  toggleMobileDrawer(true);
});

window.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    closeCollectionModal();
    bagDrawerBackdrop.classList.remove('open');
    legalModal.classList.remove('open');
    toggleMobileDrawer(true);
  }
});

// Initialize
renderCatalogSections();
renderBag();
setupHorizontalSlider(bestSellerTrack, 'bestSellerPrev', 'bestSellerNext', updateBestSellerProgress);
setupHorizontalSlider(sportsTrack, 'sportsPrev', 'sportsNext');
setupScrollReveals();
setupTaglineWordReveal();
