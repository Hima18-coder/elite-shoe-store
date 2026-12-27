/* ============================================================
   ELITE SHOE GALLERY — Interactive Storefront Logic
   ============================================================ */

const PRODUCTS = [
  // Best Sellers (6 featured in horizontal slider)
  {
    id: 'bs-1',
    name: 'Milano Court Low',
    category: 'unisex',
    categoryLabel: 'Unisex Sneakers',
    price: 295,
    badge: 'Best Seller',
    bestSeller: true,
    image: 'assets/images/bestseller-1.jpg',
  },
  {
    id: 'bs-2',
    name: 'Brera Chelsea Boot',
    category: 'men',
    categoryLabel: 'Men • Leather Boots',
    price: 420,
    badge: 'Best Seller',
    bestSeller: true,
    image: 'assets/images/bestseller-2.jpg',
  },
  {
    id: 'bs-3',
    name: 'Siena Suede Loafer',
    category: 'men',
    categoryLabel: 'Men • Loafers',
    price: 340,
    badge: 'Top Rated',
    bestSeller: true,
    image: 'assets/images/bestseller-3.jpg',
  },
  {
    id: 'bs-4',
    name: 'Verona Sculpt Runner',
    category: 'unisex',
    categoryLabel: 'Unisex • Lifestyle',
    price: 315,
    badge: 'Best Seller',
    bestSeller: true,
    image: 'assets/images/bestseller-4.jpg',
  },
  {
    id: 'bs-5',
    name: 'Amalfi Block Mule',
    category: 'women',
    categoryLabel: 'Women • Heels & Mules',
    price: 360,
    badge: 'Editor Pick',
    bestSeller: true,
    image: 'assets/images/bestseller-5.jpg',
  },
  {
    id: 'bs-6',
    name: 'Torino Cognac Low',
    category: 'men',
    categoryLabel: 'Men • Sneakers',
    price: 285,
    badge: 'Best Seller',
    bestSeller: true,
    image: 'assets/images/bestseller-6.jpg',
  },

  // Sports Mode On (Fast-Moving Athletic Shoes)
  {
    id: 'sp-1',
    name: 'Apex Carbon Marathon',
    category: 'unisex',
    categoryLabel: 'Road Racing • 188g • 8mm Drop',
    price: 265,
    badge: 'FAST MOVING',
    sportsMode: true,
    image: 'assets/images/runner-1.jpg',
  },
  {
    id: 'sp-2',
    name: 'AeroKnit Velocity 2.0',
    category: 'women',
    categoryLabel: 'Speed Training • 210g • Knit',
    price: 215,
    badge: 'HIGH DEMAND',
    sportsMode: true,
    image: 'assets/images/runner-2.jpg',
  },
  {
    id: 'sp-3',
    name: 'TerraGrip Ridge GTX',
    category: 'men',
    categoryLabel: 'All-Terrain Trail • Vibram Lug',
    price: 240,
    badge: 'FAST MOVING',
    sportsMode: true,
    image: 'assets/images/runner-3.jpg',
  },
  {
    id: 'sp-4',
    name: 'Pulse Court Agility',
    category: 'unisex',
    categoryLabel: 'Indoor Court • Lateral Lock',
    price: 195,
    badge: 'LOW STOCK',
    sportsMode: true,
    image: 'assets/images/runner-4.jpg',
  },

  // Additional Categories (Kids, Belts, Bags, Supplementary)
  {
    id: 'kd-1',
    name: 'Junior Court Classic',
    category: 'kids',
    categoryLabel: 'Kids • Ages 4–12',
    price: 125,
    badge: 'New Arrival',
    image: 'assets/images/bestseller-1.jpg',
  },
  {
    id: 'kd-2',
    name: 'Junior Velocity Runner',
    category: 'kids',
    categoryLabel: 'Kids • Athletic',
    price: 110,
    badge: 'Fast Moving',
    image: 'assets/images/runner-2.jpg',
  },
  {
    id: 'bl-1',
    name: 'Full-Grain Espresso Belt',
    category: 'belts',
    categoryLabel: 'Belts • Italian Calfskin',
    price: 145,
    badge: 'Signature',
    image: 'assets/images/bestseller-2.jpg',
  },
  {
    id: 'bg-1',
    name: 'Atelier Weekender Holdall',
    category: 'bags',
    categoryLabel: 'Bags • Travel & Gym',
    price: 540,
    badge: 'Limited',
    image: 'assets/images/hero-gallery.jpg',
  },
  {
    id: 'sup-1',
    name: 'Cedar Shoe Trees & Care Kit',
    category: 'supplementary',
    categoryLabel: 'Supplementary • Shoe Care',
    price: 75,
    badge: 'Essential',
    image: 'assets/images/bestseller-3.jpg',
  },
];

// State
const bag = [];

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
  const card = document.createElement('article');
  card.className = 'product-card';
  card.innerHTML = `
    <div class="product-img-wrap">
      <img src="${product.image}" alt="${product.name}" loading="lazy" />
      ${product.badge ? `<span class="product-badge">${product.badge}</span>` : ''}
    </div>
    <div class="product-body">
      <span class="product-category">${product.categoryLabel}</span>
      <h3 class="product-name">${product.name}</h3>
      <div class="product-meta-row">
        <span class="product-price">$${product.price}</span>
        <button class="add-bag-btn" data-add-id="${product.id}">Add to Bag</button>
      </div>
    </div>
  `;
  return card;
}

function createSportsCard(product) {
  const card = document.createElement('article');
  card.className = 'sports-card';
  card.innerHTML = `
    <div class="sports-img-wrap">
      <img src="${product.image}" alt="${product.name}" loading="lazy" />
      <span class="sports-badge">${product.badge}</span>
    </div>
    <div class="sports-body">
      <span class="sports-spec">${product.categoryLabel}</span>
      <h3 class="sports-name">${product.name}</h3>
      <div class="product-meta-row">
        <span class="product-price">$${product.price}</span>
        <button class="sports-add-btn" data-add-id="${product.id}">Quick Add</button>
      </div>
    </div>
  `;
  return card;
}

function renderHomeSliders() {
  const bestSellers = PRODUCTS.filter((p) => p.bestSeller);
  bestSellers.forEach((p) => bestSellerTrack.appendChild(createStandardCard(p)));

  const sportsShoes = PRODUCTS.filter((p) => p.sportsMode);
  sportsShoes.forEach((p) => sportsTrack.appendChild(createSportsCard(p)));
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
  renderBag();
}

function renderBag() {
  const totalItems = bag.reduce((sum, item) => sum + item.qty, 0);
  const subtotal = bag.reduce((sum, item) => sum + item.price * item.qty, 0);

  bagCountEl.textContent = String(totalItems);
  bagSubtotalEl.textContent = `$${subtotal.toLocaleString('en-US', { minimumFractionDigits: 2 })}`;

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
        <div class="bag-item-title">${item.name}</div>
        <div class="bag-item-price">$${item.price}</div>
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
  renderBag();
  bagDrawerBackdrop.classList.remove('open');
  showToast('Thank you! Your ELITE SHOE GALLERY order request has been placed.');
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

// Initialize
renderHomeSliders();
renderBag();
setupHorizontalSlider(bestSellerTrack, 'bestSellerPrev', 'bestSellerNext', updateBestSellerProgress);
setupHorizontalSlider(sportsTrack, 'sportsPrev', 'sportsNext');
initDollopMotion();
