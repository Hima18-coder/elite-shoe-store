/* ============================================================
   ELITE SHOE GALLERY — Dedicated Product Detail Page Controller
   ============================================================ */

(function () {
  const params = new URLSearchParams(window.location.search);
  const queryId = params.get('id');
  const queryHandle = params.get('handle');

  const product =
    PRODUCTS.find((p) => p.id === queryId || p.handle === queryHandle) ||
    PRODUCTS[0];

  if (!product) return;

  const catInfo = CATEGORY_CONFIG[product.category] || CATEGORY_CONFIG.men;
  const subInfo = SUBCATEGORIES.find((s) => s.key === product.subcategory);

  document.title = `${product.name} | ELITE SHOE GALLERY`;
  if (catInfo?.themeClass) {
    document.body.classList.add(catInfo.themeClass);
  }

  // Highlight active category in navbar
  document.querySelectorAll('[data-nav-cat]').forEach((link) => {
    link.classList.toggle('active', link.dataset.navCat === product.category);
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

  // Toast
  const toastEl = document.getElementById('toast');
  let toastTimer = null;
  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2600);
  }

  // Breadcrumbs & Back link
  const pdCatLink = document.getElementById('pdCatLink');
  const pdSubLink = document.getElementById('pdSubLink');
  const pdBreadcrumbName = document.getElementById('pdBreadcrumbName');
  const pdBackSubBtn = document.getElementById('pdBackSubBtn');

  if (pdCatLink) {
    pdCatLink.href = `category.html?cat=${product.category}`;
    pdCatLink.textContent = catInfo ? catInfo.title : product.category;
  }
  if (pdSubLink) {
    if (catInfo?.hasSubcategories && subInfo) {
      pdSubLink.href = `subcategory.html?cat=${product.category}&sub=${product.subcategory}`;
      pdSubLink.textContent = subInfo.title;
    } else {
      pdSubLink.href = `category.html?cat=${product.category}`;
      pdSubLink.textContent = catInfo ? catInfo.title : 'Collection';
    }
  }
  if (pdBreadcrumbName) pdBreadcrumbName.textContent = product.name;
  if (pdBackSubBtn) {
    pdBackSubBtn.href = catInfo?.hasSubcategories
      ? `subcategory.html?cat=${product.category}&sub=${product.subcategory}`
      : `category.html?cat=${product.category}`;
  }

  // Photo Gallery (Horizontally Scrollable)
  const photoRail = document.getElementById('pdPhotoRail');
  const thumbStrip = document.getElementById('pdThumbStrip');
  const photoCounter = document.getElementById('pdPhotoCounter');
  const prevPhotoBtn = document.getElementById('pdGalleryPrev');
  const nextPhotoBtn = document.getElementById('pdGalleryNext');

  const photos = (product.gallery && product.gallery.length)
    ? product.gallery
    : [{ label: 'Primary View', src: product.image }];

  let currentPhotoIdx = 0;

  function updatePhotoUI(idx) {
    currentPhotoIdx = Math.max(0, Math.min(photos.length - 1, idx));
    if (photoCounter) {
      photoCounter.textContent = `${currentPhotoIdx + 1} / ${photos.length}`;
    }
    if (thumbStrip) {
      thumbStrip.querySelectorAll('.pd-thumb-btn').forEach((btn, i) => {
        btn.classList.toggle('active', i === currentPhotoIdx);
      });
    }
  }

  function scrollToPhoto(idx) {
    const clamped = Math.max(0, Math.min(photos.length - 1, idx));
    const slide = photoRail?.children[clamped];
    if (slide) {
      photoRail.scrollTo({ left: slide.offsetLeft, behavior: 'smooth' });
      updatePhotoUI(clamped);
    }
  }

  if (photoRail && thumbStrip) {
    photoRail.innerHTML = '';
    thumbStrip.innerHTML = '';

    photos.forEach((ph, idx) => {
      const slide = document.createElement('figure');
      slide.className = 'pd-photo-slide';
      slide.innerHTML = `
        <img src="${ph.src}" alt="${product.name} — ${ph.label}" />
        <figcaption class="pd-photo-caption">${ph.label}</figcaption>
      `;
      photoRail.appendChild(slide);

      const thumb = document.createElement('button');
      thumb.type = 'button';
      thumb.className = 'pd-thumb-btn' + (idx === 0 ? ' active' : '');
      thumb.setAttribute('aria-label', `View ${ph.label}`);
      thumb.innerHTML = `<img src="${ph.src}" alt="" />`;
      thumb.addEventListener('click', () => scrollToPhoto(idx));
      thumbStrip.appendChild(thumb);
    });

    updatePhotoUI(0);

    photoRail.addEventListener('scroll', () => {
      if (!photoRail.clientWidth) return;
      const idx = Math.round(photoRail.scrollLeft / photoRail.clientWidth);
      updatePhotoUI(idx);
    }, { passive: true });

    photoRail.addEventListener('wheel', (e) => {
      if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
        photoRail.scrollLeft += e.deltaY;
        e.preventDefault();
      }
    }, { passive: false });

    if (prevPhotoBtn) prevPhotoBtn.addEventListener('click', () => scrollToPhoto(currentPhotoIdx - 1));
    if (nextPhotoBtn) nextPhotoBtn.addEventListener('click', () => scrollToPhoto(currentPhotoIdx + 1));
  }

  // Size Bubbles (below photos)
  const sizeBubblesEl = document.getElementById('pdSizeBubbles');
  const sizeStockEl = document.getElementById('pdSizeStock');
  const skuChipEl = document.getElementById('pdSkuChip');
  const ctaSizeEl = document.getElementById('pdCtaSize');
  const addToBagBtn = document.getElementById('pdAddToBagBtn');

  const sizes = (product.sizes && product.sizes.length)
    ? product.sizes
    : [{ label: 'UK 7', sku: product.baseSku || product.id, stock: 10 }];

  let selectedSize = sizes.find((s) => s.stock > 0) || sizes[0];

  function renderSizeSelection() {
    if (!sizeBubblesEl) return;
    sizeBubblesEl.querySelectorAll('.pd-size-bubble').forEach((btn) => {
      const isSelected = btn.dataset.sizeLabel === selectedSize.label;
      btn.classList.toggle('active', isSelected);
      btn.setAttribute('aria-pressed', isSelected ? 'true' : 'false');
    });

    if (sizeStockEl) {
      if (selectedSize.stock <= 0) {
        sizeStockEl.textContent = 'Sold out in this size';
        sizeStockEl.dataset.tone = 'out';
      } else if (selectedSize.stock <= 5) {
        sizeStockEl.textContent = `Only ${selectedSize.stock} pairs left`;
        sizeStockEl.dataset.tone = 'low';
      } else {
        sizeStockEl.textContent = `${selectedSize.stock} pairs in stock`;
        sizeStockEl.dataset.tone = 'ok';
      }
    }

    if (skuChipEl) {
      skuChipEl.textContent = `SKU: ${selectedSize.sku || product.baseSku || product.id}`;
    }
    if (ctaSizeEl) {
      ctaSizeEl.textContent = window.StepStore ? window.StepStore.usSizeLabel(selectedSize.label) : selectedSize.label;
    }
    if (addToBagBtn) {
      addToBagBtn.disabled = selectedSize.stock <= 0;
    }
  }

  if (sizeBubblesEl) {
    sizeBubblesEl.innerHTML = '';
    sizes.forEach((sz) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'pd-size-bubble';
      btn.dataset.sizeLabel = sz.label;
      btn.disabled = sz.stock <= 0;
      btn.textContent = window.StepStore ? window.StepStore.usSizeLabel(sz.label) : sz.label;
      btn.addEventListener('click', () => {
        selectedSize = sz;
        renderSizeSelection();
      });
      sizeBubblesEl.appendChild(btn);
    });
    renderSizeSelection();
  }

  // Product Info & Excel Specifications
  document.getElementById('pdBrand').textContent = product.brand || 'ELITE SHOE GALLERY';
  document.getElementById('pdTitle').textContent = product.name;
  document.getElementById('pdSellingPrice').textContent = formatINR(product.price);

  const mrpEl = document.getElementById('pdMrp');
  const discountEl = document.getElementById('pdDiscount');
  if (product.mrp && product.mrp > product.price) {
    mrpEl.textContent = formatINR(product.mrp);
    mrpEl.style.display = 'inline';
    const pct = product.discountPct || Math.round(((product.mrp - product.price) / product.mrp) * 100);
    discountEl.textContent = `${pct}% OFF`;
    discountEl.style.display = 'inline-flex';
  } else {
    mrpEl.style.display = 'none';
    discountEl.style.display = 'none';
  }

  document.getElementById('pdTaxNote').textContent =
    `Free express shipping on orders $100+ • ${product.qualifiesForReturns !== false ? '30-day easy returns' : 'Final sale'} • Prices in USD`;

  // Quantity Selector, Buy Now, Wishlist & Customer Reviews
  let pdQty = 1;
  const qtyValEl = document.getElementById('pdQtyVal');
  document.getElementById('pdQtyDec')?.addEventListener('click', () => {
    pdQty = Math.max(1, pdQty - 1);
    if (qtyValEl) qtyValEl.textContent = String(pdQty);
  });
  document.getElementById('pdQtyInc')?.addEventListener('click', () => {
    pdQty = Math.min(10, pdQty + 1);
    if (qtyValEl) qtyValEl.textContent = String(pdQty);
  });

  document.getElementById('pdBuyNowBtn')?.addEventListener('click', () => {
    if (window.StepStore) {
      window.StepStore.addToCart(product.id, { size: selectedSize.label, color: product.color, qty: pdQty, silent: true });
      window.location.href = 'checkout.html';
    }
  });

  const wishBtn = document.getElementById('pdWishlistBtn');
  function syncWishBtn() {
    if (!wishBtn || !window.StepStore) return;
    const active = window.StepStore.isWishlisted(product.id);
    wishBtn.textContent = active ? 'Saved' : 'Save';
    wishBtn.style.borderColor = active ? 'var(--ss-accent)' : '';
    wishBtn.style.color = active ? 'var(--ss-accent)' : '';
  }
  if (wishBtn) {
    syncWishBtn();
    wishBtn.addEventListener('click', () => {
      if (window.StepStore) {
        window.StepStore.toggleWishlist(product.id);
        syncWishBtn();
      }
    });
  }

  // Reviews rendering & live submission
  function renderReviews() {
    const listEl = document.getElementById('pdReviewsList');
    const avgEl = document.getElementById('pdAvgRating');
    const avgStarsEl = document.getElementById('pdAvgStars');
    const countTextEl = document.getElementById('pdReviewCountText');
    const barsEl = document.getElementById('pdRatingBars');
    if (!listEl || !window.StepStore) return;

    const reviews = window.StepStore.getReviews(product.id);
    if (avgEl) avgEl.textContent = (product.rating || 4.6).toFixed(1);
    if (avgStarsEl) avgStarsEl.innerHTML = window.StepStore.renderStarsHTML(product.rating || 4.6);
    if (countTextEl) countTextEl.textContent = `Based on ${product.reviewCount + Math.max(0, reviews.length - 3)} verified reviews`;

    if (barsEl) {
      const dist = [72, 18, 6, 3, 1];
      barsEl.innerHTML = [5, 4, 3, 2, 1].map((stars, i) => `
        <div class="ss-rating-bar-row">
          <span>${stars} star</span>
          <div class="ss-rating-bar-track"><div class="ss-rating-bar-fill" style="width:${dist[i]}%"></div></div>
          <span style="width:32px;text-align:right;color:var(--ss-ink-muted);">${dist[i]}%</span>
        </div>
      `).join('');
    }

    listEl.innerHTML = reviews.map((r) => `
      <article class="ss-review-card">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:0.5rem;margin-bottom:0.35rem;">
          <div>
            <strong>${r.author}</strong>
            ${r.verified ? `<span style="font-size:0.72rem;color:var(--ss-green);margin-left:0.4rem;font-weight:700;">✓ Verified Buyer</span>` : ''}
          </div>
          <span style="font-size:0.78rem;color:var(--ss-ink-muted);">${r.date}</span>
        </div>
        <div style="margin-bottom:0.35rem;">${window.StepStore.renderStarsHTML(r.rating)}</div>
        <h4 style="font-size:0.96rem;margin-bottom:0.25rem;">${r.title}</h4>
        <p style="font-size:0.9rem;color:var(--ss-ink-soft);">${r.body}</p>
      </article>
    `).join('');
  }
  renderReviews();

  document.getElementById('pdReviewForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!window.StepStore) return;
    window.StepStore.addReview(product.id, {
      author: document.getElementById('revAuthor').value.trim(),
      rating: document.getElementById('revRating').value,
      title: document.getElementById('revTitle').value.trim(),
      body: document.getElementById('revBody').value.trim(),
    });
    e.target.reset();
    renderReviews();
    window.StepStore.showToast('Review published', 'success');
  });

  const colorDot = document.getElementById('pdColorDot');
  if (colorDot) colorDot.style.backgroundColor = product.colorHex || '#1A1A1A';
  document.getElementById('pdColorName').textContent = product.color || 'Signature';
  document.getElementById('pdMaterial').textContent = product.material || 'Premium Leather';
  document.getElementById('pdStoreDesc').textContent = product.storeDescription || '';
  document.getElementById('pdLongDesc').textContent = product.longDescription || product.storeDescription || '';

  // Full Excel Specification Grid
  const specsGrid = document.getElementById('pdSpecsGrid');
  if (specsGrid) {
    const dims = product.dimensionsCm || { l: 32, w: 21, h: 12 };
    const specs = [
      ['Product ID', product.id],
      ['Brand', product.brand || 'ELITE SHOE GALLERY'],
      ['Category', product.categoryLabel || product.category],
      ['Base SKU', product.baseSku || product.id],
      ['Colour', `${product.color || 'Standard'} (${product.colorHex || '#1A1A1A'})`],
      ['Material', product.material || 'N/A'],
      ['HSN Code', product.hsnCode || '640359'],
      ['GST Rate', `${product.gstPct || 18}%`],
      ['Package Weight', `${product.weightG || 850} g`],
      ['Package Dimensions', `${dims.l} × ${dims.w} × ${dims.h} cm`],
      ['Total Stock', `${product.totalStock || sizes.reduce((s, x) => s + x.stock, 0)} pairs`],
      ['Returns', product.qualifiesForReturns !== false ? 'Eligible for Returns' : 'Non-returnable'],
    ];

    specsGrid.innerHTML = specs
      .map(
        ([k, v]) => `
        <div class="pd-spec-item">
          <dt>${k}</dt>
          <dd>${v}</dd>
        </div>`
      )
      .join('');
  }

  // Tags
  const tagsRow = document.getElementById('pdTagsRow');
  if (tagsRow && product.tags) {
    const tagList = product.tags.split(',').map((t) => t.trim()).filter(Boolean);
    tagsRow.innerHTML = tagList.map((t) => `<span class="pd-tag-chip">${t}</span>`).join('');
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
          <button class="qty-btn" data-qty-key="${item.bagKey || item.id}" data-delta="-1" aria-label="Decrease quantity">&minus;</button>
          <span>${item.qty}</span>
          <button class="qty-btn" data-qty-key="${item.bagKey || item.id}" data-delta="1" aria-label="Increase quantity">+</button>
        </div>
      `;
      bagItemsContainer.appendChild(row);
    });
  }

  if (addToBagBtn) {
    addToBagBtn.addEventListener('click', () => {
      const bagKey = `${product.id}__${selectedSize.label}`;
      const existing = bag.find((item) => (item.bagKey || item.id) === bagKey);
      if (existing) {
        existing.qty += 1;
      } else {
        bag.push({
          id: product.id,
          bagKey,
          name: product.name,
          size: selectedSize.label,
          price: product.price,
          image: product.image,
          qty: 1,
        });
      }
      saveSharedBag(bag);
      renderBag();
      showToast(`${product.name} (${selectedSize.label}) added to bag`);
    });
  }

  if (bagItemsContainer) {
    bagItemsContainer.addEventListener('click', (e) => {
      const qtyBtn = e.target.closest('[data-qty-key]');
      if (!qtyBtn) return;
      const key = qtyBtn.dataset.qtyKey;
      const delta = Number(qtyBtn.dataset.delta);
      const item = bag.find((i) => (i.bagKey || i.id) === key);
      if (!item) return;
      item.qty += delta;
      if (item.qty <= 0) bag = bag.filter((i) => (i.bagKey || i.id) !== key);
      saveSharedBag(bag);
      renderBag();
    });
  }

  if (bagToggleBtn) bagToggleBtn.addEventListener('click', () => bagDrawerBackdrop.classList.add('open'));
  if (closeBagBtn) closeBagBtn.addEventListener('click', () => bagDrawerBackdrop.classList.remove('open'));
  if (bagDrawerBackdrop) {
    bagDrawerBackdrop.addEventListener('click', (e) => {
      if (e.target === bagDrawerBackdrop) bagDrawerBackdrop.classList.remove('open');
    });
  }
  if (checkoutBtn) {
    checkoutBtn.addEventListener('click', () => {
      if (bag.length === 0) {
        showToast('Your gallery bag is empty.');
        return;
      }
      showToast('Proceeding to Elite Shoe Gallery checkout...');
    });
  }

  // Related Products
  const relatedGrid = document.getElementById('pdRelatedGrid');
  if (relatedGrid) {
    const related = PRODUCTS.filter(
      (p) => p.id !== product.id && p.category === product.category && p.subcategory === product.subcategory
    ).slice(0, 4);

    related.forEach((rel) => {
      const card = document.createElement('article');
      card.className = 'product-card';
      card.innerHTML = `
        <a href="product.html?id=${encodeURIComponent(rel.id)}" class="product-card-link">
          <div class="product-img-wrap">
            <img src="${rel.image}" alt="${rel.name}" loading="lazy" />
            ${rel.badge ? `<span class="product-badge">${rel.badge}</span>` : ''}
          </div>
          <div class="product-body">
            <span class="product-category">${rel.brand || rel.categoryLabel}</span>
            <h3 class="product-name">${rel.name}</h3>
            <div class="product-meta-row">
              <span class="product-price">${formatINR(rel.price)}</span>
              <span class="add-bag-btn">View Pair</span>
            </div>
          </div>
        </a>
      `;
      relatedGrid.appendChild(card);
    });
  }

  renderBag();
})();
