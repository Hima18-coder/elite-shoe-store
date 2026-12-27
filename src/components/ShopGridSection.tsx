import { useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { MessageCircle, X } from 'lucide-react';
import { PRODUCTS, SHOP_CONFIG, type Product, type ShoeCategory } from '../data/products';
import { useBag } from '../context/BagContext';
import { motionTokens } from '../motion';
import { ShoeArtwork } from './ShoeArtwork';

const CATEGORY_CHIPS: { key: 'all' | ShoeCategory; label: string }[] = [
  { key: 'all', label: 'All pairs' },
  { key: 'sneaker', label: 'Sneakers' },
  { key: 'formal', label: 'Formals' },
  { key: 'sandal', label: 'Sandals' },
  { key: 'kids', label: 'Kids' },
];

export function ShopGridSection({
  activeCategory,
  onCategoryChange,
  activeSizeFilter,
  onClearSizeFilter,
  quickViewProduct,
  onOpenQuickView,
  onCloseQuickView,
}: {
  activeCategory: 'all' | ShoeCategory;
  onCategoryChange: (cat: 'all' | ShoeCategory) => void;
  activeSizeFilter: number | null;
  onClearSizeFilter: () => void;
  quickViewProduct: Product | null;
  onOpenQuickView: (p: Product) => void;
  onCloseQuickView: () => void;
}) {
  const prefersReduced = useReducedMotion();
  const [cardColourIdx, setCardColourIdx] = useState<Record<string, number>>({});

  const filtered = PRODUCTS.filter((p) => {
    const matchCat = activeCategory === 'all' || p.category === activeCategory;
    const matchSize =
      activeSizeFilter === null ||
      p.sizes.some((s) => s.uk === activeSizeFilter && s.stock > 0);
    return matchCat && matchSize;
  });

  return (
    <section id="shop" className="py-[72px] md:py-[120px] bg-chalk">
      <div className="max-w-[1280px] mx-auto px-4 md:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-court">
              Sample catalog
            </p>
            <h2 className="font-display text-[clamp(2rem,4vw,3.5rem)] font-bold leading-tight mt-1">
              The shop grid
            </h2>
          </div>

          {/* Filter Chips with Sliding Active Pill (layoutId) */}
          <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="Filter shoes by category">
            {CATEGORY_CHIPS.map((chip) => {
              const active = activeCategory === chip.key;
              return (
                <button
                  key={chip.key}
                  role="tab"
                  aria-selected={active}
                  onClick={() => onCategoryChange(chip.key)}
                  className={`relative h-11 px-4 rounded-[6px] text-sm font-semibold transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-ink focus-visible:outline-offset-3 ${
                    active ? 'text-ink' : 'text-ink/70 hover:text-ink'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="shop-filter-pill"
                      transition={motionTokens.spring}
                      className="absolute inset-0 rounded-[6px] bg-signal z-0"
                    />
                  )}
                  <span className="relative z-10">{chip.label}</span>
                </button>
              );
            })}

            {activeSizeFilter !== null && (
              <button
                onClick={onClearSizeFilter}
                className="h-11 px-3 rounded-[6px] bg-court text-chalk text-sm font-semibold inline-flex items-center gap-1.5 cursor-pointer"
              >
                <span>UK {activeSizeFilter}</span>
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        {/* Empty Filter State */}
        {filtered.length === 0 ? (
          <div className="p-12 rounded-[16px] bg-white border border-ink/10 text-center">
            <p className="font-display text-2xl font-bold text-ink">
              No pairs in this size right now
            </p>
            <p className="mt-2 text-ink/70">
              Ask our T. Nagar counter directly on WhatsApp for incoming stock.
            </p>
            <a
              href={`https://wa.me/${SHOP_CONFIG.whatsappDigits}?text=${encodeURIComponent(
                `Hi ${SHOP_CONFIG.name}, do you have UK ${activeSizeFilter ?? ''} pairs in stock?`
              )}`}
              target="_blank"
              rel="noreferrer"
              className="mt-6 h-12 px-6 rounded-[6px] bg-court text-chalk font-semibold text-sm inline-flex items-center gap-2"
            >
              <MessageCircle className="w-4 h-4" />
              Ask on WhatsApp
            </a>
          </div>
        ) : (
          /* 4 columns desktop, 2 columns mobile; gap 24px desktop, 12px mobile */
          <motion.div
            layout
            className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-6"
          >
            {filtered.map((product, idx) => {
              const cIdx = cardColourIdx[product.id] ?? 0;
              const colour = product.colours[cIdx] ?? product.colours[0];

              return (
                <motion.article
                  key={product.id}
                  layout
                  initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    delay: Math.min(idx * motionTokens.stagger, 0.35),
                    duration: motionTokens.base,
                    ease: motionTokens.easeOut,
                  }}
                  onClick={() => onOpenQuickView(product)}
                  className="group cursor-pointer rounded-[16px] bg-white border border-ink/10 p-3 md:p-4 flex flex-col justify-between hover:border-ink/30 transition-colors"
                >
                  {/* 4:3 Image Area on light tint, 24px inner padding */}
                  <motion.div
                    layoutId={`card-image-${product.id}`}
                    style={{ backgroundColor: colour.bgTint }}
                    className="relative aspect-[4/3] rounded-[12px] p-4 md:p-6 flex items-center justify-center overflow-hidden"
                  >
                    <motion.div
                      whileHover={prefersReduced ? {} : { rotate: -8, y: -10 }}
                      transition={motionTokens.spring}
                      className="w-full"
                    >
                      <AnimatePresence mode="wait">
                        <motion.div
                          key={colour.name}
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          transition={{ duration: 0.25 }}
                        >
                          <ShoeArtwork
                            category={product.category}
                            hex={colour.hex}
                            label={`${product.name} in ${colour.name}`}
                          />
                        </motion.div>
                      </AnimatePresence>
                    </motion.div>

                    {/* Colour dots slide up on hover */}
                    <div
                      className="absolute bottom-2.5 left-3 flex items-center gap-1.5 md:opacity-0 md:translate-y-2 md:group-hover:opacity-100 md:group-hover:translate-y-0 transition-all duration-200"
                      onClick={(e) => e.stopPropagation()}
                    >
                      {product.colours.map((c, i) => (
                        <button
                          key={c.name}
                          onClick={() =>
                            setCardColourIdx((prev) => ({ ...prev, [product.id]: i }))
                          }
                          aria-label={`Select ${c.name} colour`}
                          className={`w-4 h-4 rounded-full border border-ink/30 cursor-pointer ${
                            i === cIdx ? 'ring-2 ring-signal ring-offset-1' : ''
                          }`}
                          style={{ backgroundColor: c.hex }}
                        />
                      ))}
                    </div>
                  </motion.div>

                  {/* Card Footer */}
                  <div className="mt-3 pt-1">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="text-[15px] md:text-[17px] font-semibold leading-snug text-ink">
                        {product.name}
                      </h3>
                      <span className="text-[15px] md:text-[16px] font-semibold text-ink shrink-0">
                        ₹{product.price.toLocaleString('en-IN')}
                      </span>
                    </div>
                    <p className="text-xs text-ink/60 mt-1 line-clamp-1">{product.shortLine}</p>
                  </div>
                </motion.article>
              );
            })}
          </motion.div>
        )}
      </div>

      {/* Shared-layoutId Quick View Modal */}
      <AnimatePresence>
        {quickViewProduct && (
          <QuickViewModal
            product={quickViewProduct}
            onClose={onCloseQuickView}
          />
        )}
      </AnimatePresence>
    </section>
  );
}

function QuickViewModal({
  product,
  onClose,
}: {
  product: Product;
  onClose: () => void;
}) {
  const { addItem } = useBag();
  const [colourIdx, setColourIdx] = useState(0);
  const [selectedSize, setSelectedSize] = useState<number | null>(null);
  const [shakeSizes, setShakeSizes] = useState(false);
  const [btnState, setBtnState] = useState<'idle' | 'adding' | 'added'>('idle');
  const imgWrapRef = useRef<HTMLDivElement | null>(null);

  const colour = product.colours[colourIdx];

  const handleAdd = () => {
    if (selectedSize === null) {
      setShakeSizes(true);
      setTimeout(() => setShakeSizes(false), 450);
      return;
    }
    if (btnState !== 'idle') return;
    setBtnState('adding');
    const rect = imgWrapRef.current?.getBoundingClientRect() ?? null;
    addItem(
      {
        productId: product.id,
        name: product.name,
        category: product.category,
        colourName: colour.name,
        colourHex: colour.hex,
        price: product.price,
        ukSize: selectedSize,
      },
      rect
    );
    setTimeout(() => setBtnState('added'), 800);
    setTimeout(() => setBtnState('idle'), 2000);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      className="fixed inset-0 z-50 bg-ink/60 backdrop-blur-sm flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label={`${product.name} quick view`}
    >
      <motion.div
        initial={{ scale: 0.96, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.96, opacity: 0 }}
        transition={{ duration: 0.25, ease: motionTokens.easeOut }}
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-[960px] rounded-[16px] bg-chalk border border-ink/15 p-5 md:p-8 grid grid-cols-1 md:grid-cols-2 gap-8 relative max-h-[90vh] overflow-y-auto"
      >
        <button
          onClick={onClose}
          aria-label="Close quick view"
          className="absolute top-4 right-4 w-11 h-11 rounded-[6px] bg-white border border-ink/15 flex items-center justify-center hover:bg-ink/5 cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Left Image */}
        <motion.div
          ref={imgWrapRef}
          layoutId={`card-image-${product.id}`}
          style={{ backgroundColor: colour.bgTint }}
          className="aspect-[4/3] rounded-[12px] p-8 flex items-center justify-center"
        >
          <ShoeArtwork
            category={product.category}
            hex={colour.hex}
            label={`${product.name} in ${colour.name}`}
          />
        </motion.div>

        {/* Right Details */}
        <div className="flex flex-col justify-between">
          <div>
            <span className="text-xs font-semibold uppercase tracking-widest text-court">
              {product.category} · Sample item
            </span>
            <h3 className="font-display text-3xl font-bold mt-1">{product.name}</h3>
            <p className="text-xl font-bold mt-2">₹{product.price.toLocaleString('en-IN')}</p>
            <p className="text-sm text-ink/70 mt-2">{product.shortLine}</p>

            {/* Colours */}
            <div className="mt-6">
              <span className="text-xs font-semibold uppercase tracking-wider text-ink/60">
                Colour: {colour.name}
              </span>
              <div className="mt-2 flex items-center gap-2.5">
                {product.colours.map((c, i) => (
                  <button
                    key={c.name}
                    onClick={() => setColourIdx(i)}
                    aria-label={c.name}
                    className={`w-8 h-8 rounded-full border border-ink/30 cursor-pointer ${
                      i === colourIdx ? 'ring-2 ring-signal ring-offset-2' : ''
                    }`}
                    style={{ backgroundColor: c.hex }}
                  />
                ))}
              </div>
            </div>

            {/* Sizes: 48px square buttons, 8px gap, sold out struck through */}
            <div className="mt-6">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-wider text-ink/60">
                  Select UK Size
                </span>
                {shakeSizes && (
                  <span className="text-xs font-semibold text-signal">
                    Pick a size first
                  </span>
                )}
              </div>
              <motion.div
                animate={shakeSizes ? { x: [-6, 6, -5, 5, 0] } : {}}
                transition={{ duration: 0.35 }}
                className="mt-2 flex flex-wrap gap-2"
              >
                {product.sizes.map((s) => {
                  const soldOut = s.stock === 0;
                  const active = selectedSize === s.uk;
                  return (
                    <button
                      key={s.uk}
                      disabled={soldOut}
                      onClick={() => setSelectedSize(s.uk)}
                      className={`w-12 h-12 rounded-[6px] border text-sm font-semibold transition cursor-pointer ${
                        soldOut
                          ? 'border-ink/10 bg-ink/5 text-ink/30 line-through cursor-not-allowed'
                          : active
                          ? 'border-signal bg-signal text-ink'
                          : 'border-ink/20 bg-white text-ink hover:border-ink'
                      }`}
                    >
                      {s.uk}
                    </button>
                  );
                })}
              </motion.div>
              <p className="mt-2 text-xs text-court font-medium">
                {selectedSize
                  ? `UK ${selectedSize}: ${
                      product.sizes.find((s) => s.uk === selectedSize)?.stock ?? 0
                    } pairs in our T. Nagar shelf`
                  : 'In-stock sizes ship same day in Chennai'}
              </p>
            </div>
          </div>

          <motion.button
            whileTap={{ scale: 0.97 }}
            onClick={handleAdd}
            className="mt-8 h-[52px] w-full rounded-[6px] bg-signal text-ink font-semibold text-base cursor-pointer"
          >
            {btnState === 'idle' && 'Add to bag'}
            {btnState === 'adding' && 'Adding...'}
            {btnState === 'added' && '✓ Added'}
          </motion.button>
        </div>
      </motion.div>
    </motion.div>
  );
}
