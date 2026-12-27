/* ============================================================
   ELITE SHOE GALLERY — Category & Subcategory Page Controller
   ============================================================ */

(function () {
  const params = new URLSearchParams(window.location.search);
  const catKey = CATEGORY_CONFIG[params.get('cat')] ? params.get('cat') : 'men';
  const catInfo = CATEGORY_CONFIG[catKey];
  const subKey = params.get('sub') || 'sports';

  // Apply category-specific theme to body
  document.body.classList.add(catInfo.themeClass);

  // Highlight active category in navbar
  document.querySelectorAll('[data-nav-cat]').forEach((link) => {
    link.classList.toggle('active', link.dataset.navCat === catKey);
  });

  // Mobile Menu
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const mobileDrawer = document.getElementById('mobileDrawer');
  if (mobileMenuBtn && mobileDrawer) {
    mobileMenuBtn.addEventListener('click', () => {
      const isOpen = mobileDrawer.classList.toggle('open');
      mobileMenuBtn.setAttribute('aria-expanded', String(isOpen));
      mobileDrawer.setAttribute('aria-hidden', String(!isOpen));
    });
  }

  // Bag State & Drawer
  let bag = loadSharedBag();
  const bagDrawerBackdrop = document.getElementById('bagDrawerBackdrop');
  const bagToggleBtn = document.getElementById('bagToggleBtn');
  const closeBagBtn = document.getElementById('closeBagBtn');
  const bagItemsContainer = document.getElementById('bagItemsContainer');
  const bagCountEl = document.getElementById('bagCount');
  const bagSubtotalEl = document.getElementById('bagSubtotal');
  const checkoutBtn = document.getElementById('checkoutBtn');
  const toastEl = document.getElementById('toast');

  let toastTimer = null;
  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2500);
  }

  function flyShoeToBag(sourceEl, imageSrc) {
    if (!sourceEl || !bagToggleBtn) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const card = sourceEl.closest('.product-card');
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

  function renderBag() {
    const totalItems = bag.reduce((sum, item) => sum + item.qty, 0);
    const subtotal = bag.reduce((sum, item) => sum + item.price * item.qty, 0);
    bagCountEl.textContent = String(totalItems);
    bagSubtotalEl.textContent = formatINR(subtotal);

    if (bag.length === 0) {
      bagItemsContainer.innerHTML =
        '<p class="bag-empty">Your gallery bag is currently empty.<br/>Explore our curated pairs.</p>';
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

  function addToBag(productId, triggerEl) {
    const product = PRODUCTS.find((p) => p.id === productId);
    if (!product) return;
    if (triggerEl) flyShoeToBag(triggerEl, product.image);

    const existing = bag.find((item) => item.id === productId);
    if (existing) existing.qty += 1;
    else bag.push({ ...product, qty: 1 });
    saveSharedBag(bag);
    renderBag();
    showToast(`Added "${product.name}" to your bag`);
  }

  document.addEventListener('click', (e) => {
    const addBtn = e.target.closest('[data-add-id]');
    if (addBtn) {
      addToBag(addBtn.dataset.addId, addBtn);
      return;
    }
    const qtyBtn = e.target.closest('[data-qty-id]');
    if (qtyBtn) {
      const idx = bag.findIndex((item) => item.id === qtyBtn.dataset.qtyId);
      if (idx !== -1) {
        bag[idx].qty += Number(qtyBtn.dataset.delta);
        if (bag[idx].qty <= 0) bag.splice(idx, 1);
        saveSharedBag(bag);
        renderBag();
      }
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
    bag = [];
    saveSharedBag(bag);
    renderBag();
    bagDrawerBackdrop.classList.remove('open');
    showToast('Thank you! Your ELITE SHOE GALLERY order request has been placed.');
  });

  function createProductCard(product, idx = 0) {
    const card = document.createElement('article');
    card.className = 'product-card anim-card';
    card.style.transitionDelay = `${Math.min(idx * 65, 390)}ms`;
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

  // Render Category Page
  if (document.body.classList.contains('category-page')) {
    document.title = `${catInfo.title} | ELITE SHOE GALLERY`;
    document.getElementById('breadcrumbCat').textContent = catInfo.title;
    document.getElementById('catEyebrow').textContent = catInfo.eyebrow;
    document.getElementById('catHeadline').textContent = catInfo.headline;
    document.getElementById('catSubtitle').textContent = catInfo.subtitle;
    const heroImg = document.getElementById('catHeroImg');
    heroImg.src = catInfo.heroImage;
    heroImg.alt = catInfo.headline;

    const subSection = document.getElementById('subcategoriesSection');
    const bubblesTrack = document.getElementById('subcategoryBubblesTrack');

    if (catInfo.hasSubcategories) {
      document.getElementById('subcategoriesHeading').textContent = `${catInfo.title.endsWith('s') ? `${catInfo.title}'` : `${catInfo.title}'s`} Subcategories`;
      SUBCATEGORIES.forEach((sub, idx) => {
        const a = document.createElement('a');
        a.href = `subcategory.html?cat=${catKey}&sub=${sub.key}`;
        a.className = 'subcategory-bubble anim-card';
        a.style.transitionDelay = `${idx * 45}ms`;
        a.innerHTML = `
          <span class="bubble-thumb">
            <img src="${sub.image}" alt="${catInfo.title} ${sub.title}" loading="lazy" />
          </span>
          <span class="bubble-label">${sub.title}</span>
        `;
        bubblesTrack.appendChild(a);
      });

      const prevBtn = document.getElementById('bubblePrevBtn');
      const nextBtn = document.getElementById('bubbleNextBtn');
      if (prevBtn && nextBtn) {
        prevBtn.addEventListener('click', () => bubblesTrack.scrollBy({ left: -240, behavior: 'smooth' }));
        nextBtn.addEventListener('click', () => bubblesTrack.scrollBy({ left: 240, behavior: 'smooth' }));
      }
    } else {
      subSection.style.display = 'none';
    }

    const catProducts = PRODUCTS.filter((p) => p.category === catKey);
    const bestSellersSection = document.getElementById('catBestSellersSection');
    const bestSellersGrid = document.getElementById('catBestSellersGrid');
    const bestSellers = catProducts.filter((p) => p.bestSeller);

    if (bestSellers.length > 0) {
      document.getElementById('catBestSellersHeading').textContent = `Best Sellers in ${catInfo.title}`;
      bestSellers.forEach((p, idx) => bestSellersGrid.appendChild(createProductCard(p, idx)));
    } else {
      bestSellersSection.style.display = 'none';
    }

    document.getElementById('catProductsHeading').textContent = `All ${catInfo.title} Pieces`;
    const catGrid = document.getElementById('categoryProductGrid');
    catProducts.forEach((p, idx) => catGrid.appendChild(createProductCard(p, idx)));
  }

  // Render Subcategory Page
  if (document.body.classList.contains('subcategory-page')) {
    const subInfo = SUBCATEGORIES.find((s) => s.key === subKey) || SUBCATEGORIES[0];
    document.title = `${catInfo.title} — ${subInfo.title} | ELITE SHOE GALLERY`;

    const catLink = document.getElementById('breadcrumbCatLink');
    catLink.href = `category.html?cat=${catKey}`;
    catLink.textContent = catInfo.title;
    document.getElementById('breadcrumbSub').textContent = subInfo.title;

    document.getElementById('subcatEyebrow').textContent = `${catInfo.title.toUpperCase()} COLLECTION`;
    document.getElementById('subcatTitle').textContent = `${catInfo.title}'s ${subInfo.title}`;
    document.getElementById('subcatTagline').textContent = subInfo.tagline;
    document.getElementById('backToCatBtn').href = `category.html?cat=${catKey}`;
    document.getElementById('backToCatBtn').textContent = `All ${catInfo.title}`;

    // Sibling Subcategory Switcher (real page links)
    const switcher = document.getElementById('subcatSwitcher');
    SUBCATEGORIES.forEach((sub) => {
      const a = document.createElement('a');
      a.href = `subcategory.html?cat=${catKey}&sub=${sub.key}`;
      a.className = `subcat-pill ${sub.key === subInfo.key ? 'active' : ''}`;
      a.textContent = sub.title;
      switcher.appendChild(a);
    });

    const prodGrid = document.getElementById('subcategoryProductGrid');
    const matching = PRODUCTS.filter((p) => p.category === catKey && p.subcategory === subInfo.key);
    if (matching.length === 0) {
      prodGrid.innerHTML = `<p style="color: var(--text-secondary);">New ${catInfo.title} ${subInfo.title} pairs arriving soon.</p>`;
    } else {
      matching.forEach((p, idx) => prodGrid.appendChild(createProductCard(p, idx)));
    }
  }

  // Trigger Dollop scroll reveals
  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        obs.unobserve(entry.target);
      });
    },
    { threshold: 0.08 }
  );
  document.querySelectorAll('.anim-reveal, .anim-card').forEach((el) => observer.observe(el));

  renderBag();
})();
