/* ============================================================
   ELITE SHOE GALLERY - Dollop-Inspired Interactive Engine
   ============================================================ */

const PRODUCTS = [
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

const HERO_SHOES = [
  {
    id: 'bs-1',
    giantName: 'MILANO LOW',
    tag: 'EDITION 01 / UNISEX COURT',
    desc: 'Supple ivory Tuscan calfskin paired with brushed sand suede and a hand stitched cupsole.',
    price: 288,
    image: 'assets/images/bestseller-1.jpg',
  },
  {
    id: 'bs-2',
    giantName: 'BRERA BOOT',
    tag: 'EDITION 02 / MENSWEAR ICON',
    desc: 'Hand burnished espresso calfskin Chelsea boot with Goodyear welted storm leather sole.',
    price: 415,
    image: 'assets/images/bestseller-2.jpg',
  },
  {
    id: 'bs-5',
    giantName: 'AMALFI MULE',
    tag: 'EDITION 03 / WOMENSWEAR EDIT',
    desc: 'Architectural ivory leather block heel crafted for poised posture from gallery to dinner.',
    price: 358,
    image: 'assets/images/bestseller-5.jpg',
  },
  {
    id: 'sp-1',
    giantName: 'APEX CARBON',
    tag: 'EDITION 04 / SPORTS MODE ON',
    desc: 'Aerodynamic carbon plate marathon silhouette engineered for fast paced road performance.',
    price: 264,
    image: 'assets/images/runner-1.jpg',
  },
];

const SWATCH_OPTIONS = [
  {
    productId: 'bs-1',
    material: 'Tuscan Ivory Calfskin',
    shoeName: 'Milano Court Low',
    color: '#f3efe6',
    image: 'assets/images/bestseller-1.jpg',
  },
  {
    productId: 'bs-3',
    material: 'Brushed Caramel Suede',
    shoeName: 'Siena Suede Loafer',
    color: '#c5a25d',
    image: 'assets/images/bestseller-3.jpg',
  },
  {
    productId: 'bs-2',
    material: 'Espresso Burnished Calfskin',
    shoeName: 'Brera Chelsea Boot',
    color: '#4a3123',
    image: 'assets/images/bestseller-2.jpg',
  },
  {
    productId: 'bs-4',
    material: 'Sage Nubuck & Cream',
    shoeName: 'Verona Sculpt Runner',
    color: '#9ba898',
    image: 'assets/images/bestseller-4.jpg',
  },
  {
    productId: 'bs-6',
    material: 'Cognac Full Grain Leather',
    shoeName: 'Torino Cognac Low',
    color: '#9e5633',
    image: 'assets/images/bestseller-6.jpg',
  },
];

const REVIEWS = [
  {
    quote: 'Zero break in time on the Milano Low. The ivory calfskin still looks crisp after three months of travel.',
    author: 'Rohan Mehta',
    detail: 'Mumbai Flagship Client',
  },
  {
    quote: 'Paired the Brera Chelsea Boot with the Tuscan belt. The brushed gold hardware and leather tone match seamlessly.',
    author: 'Claire Beaumont',
    detail: 'London Mayfair Client',
  },
  {
    quote: 'Apex Carbon in Sports Mode On cut four minutes off my half marathon personal best with stable heel lockdown.',
    author: 'Marcus Vance',
    detail: 'New York SoHo Client',
  },
  {
    quote: 'The Amalfi Block Mule feels balanced even after ten hours on stone gallery floors.',
    author: 'Elena Conti',
    detail: 'Milan Brera Client',
  },
];

const UNWRAP_LAYERS = [
  {
    step: 'Layer 01 of 03',
    title: 'Rigid Champagne Linen Box',
    desc: 'Double walled archival board sealed with brushed gold ribbon and batch number card.',
    image: 'assets/images/hero-gallery.jpg',
  },
  {
    step: 'Layer 02 of 03',
    title: 'Breathable Cotton Dust Bags',
    desc: 'Individual unbleached ivory cotton pouches protect each shoe from scuffs during storage.',
    image: 'assets/images/for-her.jpg',
  },
  {
    step: 'Layer 03 of 03',
    title: 'Handcrafted Pair & Cedar Care',
    desc: 'Delivered pre conditioned with aromatic cedar shoe trees ready for your first stride.',
    image: 'assets/images/bestseller-1.jpg',
  },
];

const bag = [];
const lookboard = [];
let currentHeroIdx = 0;
let currentSwatchIdx = 0;
let currentUnwrapIdx = 0;

// DOM References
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
// 1. SHOE-SWAPPING HERO
// ============================================================
const heroGiantName = document.getElementById('heroGiantName');
const heroEditionTag = document.getElementById('heroEditionTag');
const heroShoeImg = document.getElementById('heroShoeImg');
const heroShoeDesc = document.getElementById('heroShoeDesc');
const heroShoePrice = document.getElementById('heroShoePrice');
const heroAddBagBtn = document.getElementById('heroAddBagBtn');

function swapHeroShoe(idx) {
  const item = HERO_SHOES[idx];
  if (!item) return;
  currentHeroIdx = idx;

  document.querySelectorAll('.swap-pill').forEach((pill, i) => {
    const active = i === idx;
    pill.classList.toggle('active', active);
    pill.setAttribute('aria-selected', String(active));
  });

  heroGiantName.classList.add('swapping');
  heroShoeImg.classList.add('swapping');

  setTimeout(() => {
    heroGiantName.textContent = item.giantName;
    heroEditionTag.textContent = item.tag;
    heroShoeDesc.textContent = item.desc;
    heroShoePrice.textContent = `$${item.price}`;
    heroShoeImg.src = item.image;
    heroShoeImg.alt = item.giantName;

    heroGiantName.classList.remove('swapping');
    heroShoeImg.classList.remove('swapping');
  }, 220);
}

document.querySelectorAll('.swap-pill').forEach((pill) => {
  pill.addEventListener('click', () => {
    swapHeroShoe(Number(pill.dataset.heroIdx));
  });
});

heroAddBagBtn.addEventListener('click', () => {
  addToBag(HERO_SHOES[currentHeroIdx].id);
});

// ============================================================
// 2. MATERIAL SWATCH STUDIO (THROWS SWATCHES AT THE SHOE)
// ============================================================
const swatchPreviewImg = document.getElementById('swatchPreviewImg');
const swatchMaterialLabel = document.getElementById('swatchMaterialLabel');
const swatchShoeTitle = document.getElementById('swatchShoeTitle');
const swatchFlightLayer = document.getElementById('swatchFlightLayer');

document.querySelectorAll('.swatch-chip').forEach((chip) => {
  chip.addEventListener('click', () => {
    const idx = Number(chip.dataset.swatch);
    const swatch = SWATCH_OPTIONS[idx];
    if (!swatch) return;
    currentSwatchIdx = idx;

    document.querySelectorAll('.swatch-chip').forEach((c, i) => {
      const active = i === idx;
      c.classList.toggle('active', active);
      c.setAttribute('aria-checked', String(active));
    });

    // Spawn flying swatch chip
    const flyer = document.createElement('div');
    flyer.className = 'flying-swatch';
    flyer.style.backgroundColor = swatch.color;
    swatchFlightLayer.appendChild(flyer);

    setTimeout(() => {
      swatchPreviewImg.classList.add('hit');
      swatchPreviewImg.src = swatch.image;
      swatchMaterialLabel.textContent = swatch.material;
      swatchShoeTitle.textContent = swatch.shoeName;
    }, 240);

    setTimeout(() => {
      swatchPreviewImg.classList.remove('hit');
      flyer.remove();
    }, 540);
  });
});

document.getElementById('addSwatchShoeBtn').addEventListener('click', () => {
  addToBag(SWATCH_OPTIONS[currentSwatchIdx].productId);
});

// ============================================================
// 3. DRAG-INTO-YOUR-LOOK OUTFIT PLANNER
// ============================================================
const SHELF_IDS = ['bs-1', 'bs-2', 'bs-5', 'sp-1', 'bl-1', 'bg-1', 'sup-1'];
const shelfItemsEl = document.getElementById('shelfItems');
const plannerCanvas = document.getElementById('plannerCanvas');
const canvasSlots = document.getElementById('canvasSlots');
const lookTotalEl = document.getElementById('lookTotal');

function renderPlannerShelf() {
  shelfItemsEl.innerHTML = '';
  SHELF_IDS.forEach((id) => {
    const p = PRODUCTS.find((item) => item.id === id);
    if (!p) return;
    const btn = document.createElement('button');
    btn.className = 'shelf-item';
    btn.draggable = true;
    btn.dataset.plannerId = p.id;
    btn.innerHTML = `
      <img src="${p.image}" alt="${p.name}" />
      <div>
        <div class="title-4">${p.name}</div>
        <div class="caption-2">$${p.price}</div>
      </div>
    `;
    btn.addEventListener('dragstart', (e) => {
      e.dataTransfer.setData('text/plain', p.id);
    });
    btn.addEventListener('click', () => addToLookboard(p.id));
    shelfItemsEl.appendChild(btn);
  });
}

function addToLookboard(productId) {
  const product = PRODUCTS.find((p) => p.id === productId);
  if (!product) return;
  if (lookboard.some((item) => item.id === productId)) {
    showToast(`${product.name} is already in your lookboard.`);
    return;
  }
  lookboard.push(product);
  renderLookboard();
}

function renderLookboard() {
  const total = lookboard.reduce((sum, item) => sum + item.price, 0);
  lookTotalEl.textContent = `$${total}`;

  if (lookboard.length === 0) {
    canvasSlots.innerHTML =
      '<p class="body-5 canvas-empty">Drop or click items from the shelf to assemble your rotation.</p>';
    return;
  }

  canvasSlots.innerHTML = '';
  lookboard.forEach((item) => {
    const row = document.createElement('div');
    row.className = 'canvas-slot-row';
    row.innerHTML = `
      <div class="canvas-slot-left">
        <img src="${item.image}" alt="${item.name}" />
        <div>
          <div class="title-4">${item.name}</div>
          <div class="caption-2">$${item.price}</div>
        </div>
      </div>
      <button class="caption-3 gold-text" data-remove-look="${item.id}" aria-label="Remove ${item.name}">Remove</button>
    `;
    canvasSlots.appendChild(row);
  });
}

plannerCanvas.addEventListener('dragover', (e) => {
  e.preventDefault();
  plannerCanvas.classList.add('drag-over');
});

plannerCanvas.addEventListener('dragleave', () => {
  plannerCanvas.classList.remove('drag-over');
});

plannerCanvas.addEventListener('drop', (e) => {
  e.preventDefault();
  plannerCanvas.classList.remove('drag-over');
  const id = e.dataTransfer.getData('text/plain');
  if (id) addToLookboard(id);
});

canvasSlots.addEventListener('click', (e) => {
  const rm = e.target.closest('[data-remove-look]');
  if (!rm) return;
  const idx = lookboard.findIndex((item) => item.id === rm.dataset.removeLook);
  if (idx !== -1) {
    lookboard.splice(idx, 1);
    renderLookboard();
  }
});

document.getElementById('clearLookBtn').addEventListener('click', () => {
  lookboard.length = 0;
  renderLookboard();
});

document.getElementById('addLookToBagBtn').addEventListener('click', () => {
  if (lookboard.length === 0) {
    showToast('Add at least one piece to your lookboard first.');
    return;
  }
  lookboard.forEach((item) => addToBag(item.id, true));
  showToast(`Added ${lookboard.length} curated pieces to your bag.`);
});

// ============================================================
// 4. PINNED REVIEW PILE & DUST-BAG UNWRAP STORY
// ============================================================
const reviewPileEl = document.getElementById('reviewPile');
let reviewOrder = [0, 1, 2, 3];

function renderReviewPile() {
  reviewPileEl.innerHTML = '';
  const rotations = [0, -2, 2, -3];
  reviewOrder.forEach((revIdx, stackPos) => {
    const rev = REVIEWS[revIdx];
    const card = document.createElement('article');
    card.className = 'review-card';
    card.style.zIndex = String(REVIEWS.length - stackPos);
    card.style.transform = `translateY(${stackPos * 8}px) rotate(${rotations[stackPos]}deg)`;
    card.style.opacity = stackPos === 0 ? '1' : '0.92';
    card.innerHTML = `
      <span class="gold-pin" aria-hidden="true"></span>
      <p class="title-2">"${rev.quote}"</p>
      <div>
        <div class="body-4">${rev.author}</div>
        <div class="caption-2">${rev.detail}</div>
      </div>
    `;
    reviewPileEl.appendChild(card);
  });
}

function cycleReviewPile() {
  const first = reviewOrder.shift();
  reviewOrder.push(first);
  renderReviewPile();
}

reviewPileEl.addEventListener('click', cycleReviewPile);
reviewPileEl.addEventListener('keydown', (e) => {
  if (e.key === 'Enter' || e.key === ' ') {
    e.preventDefault();
    cycleReviewPile();
  }
});

const unwrapStepLabel = document.getElementById('unwrapStepLabel');
const unwrapTitle = document.getElementById('unwrapTitle');
const unwrapDesc = document.getElementById('unwrapDesc');
const unwrapImg = document.getElementById('unwrapImg');

document.getElementById('unwrapNextBtn').addEventListener('click', () => {
  currentUnwrapIdx = (currentUnwrapIdx + 1) % UNWRAP_LAYERS.length;
  const layer = UNWRAP_LAYERS[currentUnwrapIdx];
  unwrapStepLabel.textContent = layer.step;
  unwrapTitle.textContent = layer.title;
  unwrapDesc.textContent = layer.desc;
  unwrapImg.src = layer.image;
});

// ============================================================
// 5. CATALOG SLIDERS, MOBILE MENU & SCROLL REVEALS
// ============================================================
function toggleMobileDrawer(forceClose = false) {
  const isOpen = forceClose ? false : !mobileDrawer.classList.contains('open');
  mobileDrawer.classList.toggle('open', isOpen);
  mobileMenuBtn.classList.toggle('open', isOpen);
  mobileMenuBtn.setAttribute('aria-expanded', String(isOpen));
  mobileDrawer.setAttribute('aria-hidden', String(!isOpen));

  mobileDrawer.querySelectorAll('.mobile-nav-link').forEach((link, idx) => {
    link.style.transitionDelay = isOpen ? `${Math.min(idx * 50, 350)}ms` : '0ms';
  });
}

mobileMenuBtn.addEventListener('click', () => toggleMobileDrawer());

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

function renderCatalogSliders() {
  PRODUCTS.filter((p) => p.bestSeller).forEach((p, idx) =>
    bestSellerTrack.appendChild(createProductCard(p, idx))
  );
  PRODUCTS.filter((p) => p.sportsMode).forEach((p, idx) =>
    sportsTrack.appendChild(createProductCard(p, idx))
  );
}

function setupHorizontalSlider(trackEl, prevBtnId, nextBtnId, onScrollUpdate) {
  const prevBtn = document.getElementById(prevBtnId);
  const nextBtn = document.getElementById(nextBtnId);
  const stepAmount = 320;

  prevBtn.addEventListener('click', () => trackEl.scrollBy({ left: -stepAmount, behavior: 'smooth' }));
  nextBtn.addEventListener('click', () => trackEl.scrollBy({ left: stepAmount, behavior: 'smooth' }));

  let isDown = false;
  let startX = 0;
  let scrollStart = 0;

  trackEl.addEventListener('mousedown', (e) => {
    if (e.target.closest('button')) return;
    isDown = true;
    startX = e.pageX - trackEl.offsetLeft;
    scrollStart = trackEl.scrollLeft;
  });

  window.addEventListener('mouseup', () => {
    isDown = false;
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
  bestSellerProgress.style.transform = `scaleX(${0.28 + ratio * 0.72})`;

  const total = PRODUCTS.filter((p) => p.bestSeller).length;
  const activeIdx = Math.min(total, Math.max(1, Math.round(ratio * (total - 1)) + 1));
  bestSellerCounter.textContent = `0${activeIdx} / 0${total}`;
}

function setupScrollReveals() {
  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('revealed');
        entry.target.querySelectorAll('.product-card').forEach((c) => c.classList.add('card-visible'));
        obs.unobserve(entry.target);
      });
    },
    { threshold: 0.1 }
  );
  document.querySelectorAll('.reveal-section').forEach((sec) => observer.observe(sec));
}

function setupTaglineWordReveal() {
  const container = document.getElementById('taglineRevealText');
  if (!container) return;

  const words = container.textContent.trim().split(/\s+/);
  container.innerHTML = '';
  const spans = words.map((word) => {
    const s = document.createElement('span');
    s.className = 'reveal-word';
    s.textContent = word;
    container.appendChild(s);
    return s;
  });

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    spans.forEach((s) => s.classList.add('active'));
    return;
  }

  let ticking = false;
  function updateWords() {
    ticking = false;
    const triggerY = window.innerHeight * 0.82;
    spans.forEach((span, idx) => {
      if (span.getBoundingClientRect().top <= triggerY - (idx % 3) * 6) {
        span.classList.add('active');
      }
    });
  }

  window.addEventListener(
    'scroll',
    () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(updateWords);
      }
    },
    { passive: true }
  );
  requestAnimationFrame(updateWords);
}

// ============================================================
// 6. COLLECTION MODAL, BAG DRAWER, FORM & LEGAL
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
  if (focusSearch) setTimeout(() => modalSearchInput.focus(), 80);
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

document.getElementById('searchToggleBtn').addEventListener('click', () => openCollectionModal('all', true));
modalSearchInput.addEventListener('input', renderModalProducts);
closeCollectionModalBtn.addEventListener('click', closeCollectionModal);
collectionModal.addEventListener('click', (e) => {
  if (e.target === collectionModal) closeCollectionModal();
});

function addToBag(productId, silent = false) {
  const product = PRODUCTS.find((p) => p.id === productId);
  if (!product) return;
  const existing = bag.find((item) => item.id === productId);
  if (existing) existing.qty += 1;
  else bag.push({ ...product, qty: 1 });
  renderBag();
  if (!silent) showToast(`${product.name} added to your bag.`);
}

function updateBagQty(productId, delta) {
  const idx = bag.findIndex((item) => item.id === productId);
  if (idx === -1) return;
  bag[idx].qty += delta;
  if (bag[idx].qty <= 0) bag.splice(idx, 1);
  renderBag();
}

function renderBag() {
  const totalItems = bag.reduce((sum, item) => sum + item.qty, 0);
  const subtotal = bag.reduce((sum, item) => sum + item.price * item.qty, 0);

  bagCountEl.textContent = String(totalItems);
  bagSubtotalEl.textContent = `$${subtotal.toLocaleString('en-US', { minimumFractionDigits: 2 })}`;

  if (bag.length === 0) {
    bagItemsContainer.innerHTML =
      '<p class="bag-empty body-5">Your gallery bag is empty. Select a pair from the hero or catalog to begin.</p>';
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
  if (qtyBtn) updateBagQty(qtyBtn.dataset.qtyId, Number(qtyBtn.dataset.delta));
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

document.querySelectorAll('.location-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    document.getElementById('fittingStore').value = btn.dataset.store;
    document.getElementById('fittingFormCard').scrollIntoView({ behavior: 'smooth' });
    document.getElementById('fittingEmail').focus();
  });
});

const fittingForm = document.getElementById('fittingForm');
fittingForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const email = document.getElementById('fittingEmail').value.trim();
  const store = document.getElementById('fittingStore').value;
  const emailErr = document.getElementById('fittingEmailError');
  const storeErr = document.getElementById('fittingStoreError');
  const status = document.getElementById('fittingStatus');

  emailErr.textContent = '';
  storeErr.textContent = '';
  status.textContent = '';

  let valid = true;
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    emailErr.textContent = 'Enter a valid email address.';
    valid = false;
  }
  if (!store) {
    storeErr.textContent = 'Select a gallery location.';
    valid = false;
  }
  if (!valid) return;

  status.textContent = `Fitting pass reserved for ${store}. Check ${email}.`;
  fittingForm.reset();
});

function openLegalModal(title, text) {
  legalModalTitle.textContent = title;
  legalModalBody.textContent = text;
  legalModal.classList.add('open');
  legalModal.setAttribute('aria-hidden', 'false');
}

document.getElementById('privacyPolicyBtn').addEventListener('click', () => {
  openLegalModal(
    'Privacy Policy',
    'ELITE SHOE GALLERY collects only the email address and gallery preference you provide when reserving a fitting or requesting order updates.'
  );
});

document.getElementById('termsBtn').addEventListener('click', () => {
  openLegalModal(
    'Terms of Service',
    'All footwear purchases include a 30 day wear guarantee and complimentary size exchanges across our New York, London, Mumbai, and Milan galleries.'
  );
});

closeLegalModalBtn.addEventListener('click', () => {
  legalModal.classList.remove('open');
  legalModal.setAttribute('aria-hidden', 'true');
});

document.getElementById('mobileLocationsLink').addEventListener('click', () => toggleMobileDrawer(true));

window.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    closeCollectionModal();
    bagDrawerBackdrop.classList.remove('open');
    legalModal.classList.remove('open');
    toggleMobileDrawer(true);
  }
});

// Initialize
renderCatalogSliders();
renderPlannerShelf();
renderLookboard();
renderReviewPile();
renderBag();
setupHorizontalSlider(bestSellerTrack, 'bestSellerPrev', 'bestSellerNext', updateBestSellerProgress);
setupHorizontalSlider(sportsTrack, 'sportsPrev', 'sportsNext');
setupScrollReveals();
setupTaglineWordReveal();
