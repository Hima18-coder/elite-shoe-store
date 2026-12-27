import { useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from 'framer-motion';
import { PRODUCTS, type Product } from '../data/products';
import { useBag } from '../context/BagContext';
import { motionTokens } from '../motion';
import { ShoeArtwork } from './ShoeArtwork';

const HERO_SHOES: Product[] = [
  PRODUCTS[0], // Marina Court Low
  PRODUCTS[1], // Besant Dawn Runner
  PRODUCTS[2], // Mylapore Penny Loafer
  PRODUCTS[4], // Bazaar Arch Slide
];

export function HeroTurntable({
  onSelectShoeForQuickView,
}: {
  onSelectShoeForQuickView: (product: Product) => void;
}) {
  const prefersReduced = useReducedMotion();
  const { addItem } = useBag();
  const [activeIndex, setActiveIndex] = useState(0);
  const [locked, setLocked] = useState(false);
  const [btnState, setBtnState] = useState<'idle' | 'adding' | 'added'>('idle');
  const shoeRef = useRef<HTMLDivElement | null>(null);

  const activeShoe = HERO_SHOES[activeIndex];
  const activeColour = activeShoe.colours[0];

  // Pointer tilt (desktop only, up to 8deg, smoothed with spring)
  const rawRotateX = useMotionValue(0);
  const rawRotateY = useMotionValue(0);
  const rotateX = useSpring(rawRotateX, motionTokens.spring);
  const rotateY = useSpring(rawRotateY, motionTokens.spring);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (prefersReduced || e.pointerType !== 'mouse') return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    rawRotateY.set(px * 16); // -8 to +8 deg
    rawRotateX.set(-py * 16);
  };

  const handlePointerLeave = () => {
    rawRotateX.set(0);
    rawRotateY.set(0);
  };

  const handleChangeShoe = (idx: number) => {
    if (idx === activeIndex || locked) return;
    setLocked(true);
    setActiveIndex(idx);
    setTimeout(() => setLocked(false), 600);
  };

  const handleHeroAddToBag = () => {
    if (btnState !== 'idle') return;
    setBtnState('adding');
    const firstInStock = activeShoe.sizes.find((s) => s.stock > 0)?.uk ?? 8;
    const rect = shoeRef.current?.getBoundingClientRect() ?? null;
    addItem(
      {
        productId: activeShoe.id,
        name: activeShoe.name,
        category: activeShoe.category,
        colourName: activeColour.name,
        colourHex: activeColour.hex,
        price: activeShoe.price,
        ukSize: firstInStock,
      },
      rect
    );
    setTimeout(() => setBtnState('added'), 800);
    setTimeout(() => setBtnState('idle'), 2000);
  };

  const headlineWords = ['Find', 'your', 'pair.', 'Walk', 'out', 'happy.'];

  return (
    <motion.section
      id="hero"
      animate={{ backgroundColor: activeColour.bgTint }}
      transition={{ duration: 0.5, ease: motionTokens.easeOut }}
      className="relative min-h-[100svh] pt-24 pb-16 md:pb-24 overflow-hidden flex items-center"
    >
      <div className="max-w-[1280px] mx-auto w-full px-4 md:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Text Columns 1-5 */}
        <div className="lg:col-span-5 order-1 flex flex-col items-start">
          <h1 className="font-display font-extrabold text-[clamp(2.5rem,6vw,5rem)] leading-[1] tracking-tight text-ink max-w-[14ch]">
            {headlineWords.map((word, idx) => (
              <span key={word + idx} className="inline-block overflow-hidden mr-[0.22em] pb-1">
                <motion.span
                  className="inline-block"
                  initial={prefersReduced ? { opacity: 0 } : { y: '100%' }}
                  animate={prefersReduced ? { opacity: 1 } : { y: '0%' }}
                  transition={{
                    delay: 0.1 + idx * motionTokens.stagger,
                    duration: motionTokens.slow,
                    ease: motionTokens.easeOut,
                  }}
                >
                  {word}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 0.7, y: 0 }}
            transition={{ delay: 0.45, duration: motionTokens.base, ease: motionTokens.easeOut }}
            className="mt-6 text-[18px] leading-relaxed text-ink/70 max-w-[40ch]"
          >
            Honest pairs for Chennai streets, office desks, and evening walks in T. Nagar.
          </motion.p>

          {/* Departure-board vertical slide for active shoe name, price & line */}
          <div className="mt-6 h-16 overflow-hidden w-full">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeShoe.id}
                initial={{ y: 24, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -24, opacity: 0 }}
                transition={{ duration: 0.25, ease: motionTokens.easeOut }}
                className="flex flex-col"
              >
                <div className="flex items-baseline gap-3">
                  <button
                    onClick={() => onSelectShoeForQuickView(activeShoe)}
                    className="font-display font-bold text-xl text-ink hover:text-signal transition-colors text-left"
                  >
                    {activeShoe.name}
                  </button>
                  <span className="font-semibold text-base text-ink/80">
                    ₹{activeShoe.price.toLocaleString('en-IN')}
                  </span>
                </div>
                <span className="text-sm text-ink/60">{activeShoe.shortLine}</span>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Action Buttons: 52px high, 28px side padding, 12px gap */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.55, duration: motionTokens.base, ease: motionTokens.easeOut }}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <motion.button
              whileHover={prefersReduced ? {} : { y: -2 }}
              whileTap={prefersReduced ? {} : { scale: 0.97 }}
              onClick={handleHeroAddToBag}
              className="h-[52px] px-7 rounded-[6px] bg-signal text-ink font-semibold text-base inline-flex items-center justify-center gap-2 focus-visible:outline-2 focus-visible:outline-ink focus-visible:outline-offset-3 cursor-pointer"
            >
              {btnState === 'idle' && 'Add to bag'}
              {btnState === 'adding' && 'Adding...'}
              {btnState === 'added' && '✓ Added'}
            </motion.button>

            <motion.a
              href="#fit-check"
              whileHover={prefersReduced ? {} : { y: -2 }}
              whileTap={prefersReduced ? {} : { scale: 0.97 }}
              className="h-[52px] px-7 rounded-[6px] border-2 border-ink text-ink font-semibold text-base inline-flex items-center justify-center hover:bg-ink hover:text-chalk transition-colors focus-visible:outline-2 focus-visible:outline-ink focus-visible:outline-offset-3"
            >
              Check my size
            </motion.a>
          </motion.div>
        </div>

        {/* Shoe Turntable Columns 5-11 */}
        <div
          className="lg:col-span-6 order-2 flex flex-col items-center justify-center relative py-6"
          onPointerMove={handlePointerMove}
          onPointerLeave={handlePointerLeave}
          style={{ perspective: 1000 }}
        >
          <div
            ref={shoeRef}
            className="relative w-[92vw] sm:w-[70vw] lg:w-[min(52vw,720px)] max-w-full flex flex-col items-center"
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={activeShoe.id}
                style={prefersReduced ? {} : { rotateX, rotateY, transformStyle: 'preserve-3d' }}
                initial={
                  prefersReduced
                    ? { opacity: 0 }
                    : { x: 260, y: -120, rotate: -12, scaleY: 0.94, opacity: 0 }
                }
                animate={
                  prefersReduced
                    ? { opacity: 1 }
                    : { x: 0, y: 0, rotate: 0, scaleY: 1, opacity: 1 }
                }
                exit={
                  prefersReduced
                    ? { opacity: 0 }
                    : { x: -250, rotate: 8, opacity: 0 }
                }
                transition={motionTokens.softSpring}
                className="w-full relative z-10"
              >
                <motion.div
                  animate={prefersReduced ? {} : { y: [0, -12, 0] }}
                  transition={{
                    delay: 1.0,
                    duration: 3.5,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                >
                  <ShoeArtwork
                    category={activeShoe.category}
                    hex={activeColour.hex}
                    label={`${activeShoe.name} in ${activeColour.name}`}
                  />
                </motion.div>
              </motion.div>
            </AnimatePresence>

            {/* Contact Shadow (60% width, 24px tall, blur 18px, Ink 30%) */}
            <motion.div
              animate={prefersReduced ? {} : { scale: [1, 0.86, 1] }}
              transition={{ delay: 1.0, duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
              className="w-[60%] h-6 rounded-full bg-ink/30 blur-[18px] -mt-4 relative z-[2]"
              aria-hidden="true"
            />

            {/* Elliptical Kraft Plinth (80% width, 60px tall) */}
            <div
              className="w-[80%] h-[60px] rounded-[50%] bg-kraft border border-ink/15 -mt-5 relative z-[1] shadow-inner"
              aria-hidden="true"
            />
          </div>
        </div>

        {/* Thumbnail Rail Column 12 (Horizontal on mobile) */}
        <div className="lg:col-span-1 order-3 flex lg:flex-col items-center justify-center gap-3">
          {HERO_SHOES.map((shoe, idx) => {
            const isActive = idx === activeIndex;
            return (
              <motion.button
                key={shoe.id}
                initial={{ opacity: 0, x: 24 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{
                  delay: 0.65 + idx * motionTokens.stagger,
                  duration: motionTokens.base,
                  ease: motionTokens.easeOut,
                }}
                onClick={() => handleChangeShoe(idx)}
                aria-label={`Select ${shoe.name}`}
                aria-pressed={isActive}
                className="relative w-[72px] h-[72px] rounded-[8px] bg-chalk/80 p-1.5 flex items-center justify-center focus-visible:outline-2 focus-visible:outline-ink focus-visible:outline-offset-3 cursor-pointer"
              >
                {isActive && (
                  <motion.span
                    layoutId="hero-rail-ring"
                    transition={motionTokens.spring}
                    className="absolute inset-0 rounded-[8px] ring-2 ring-signal pointer-events-none"
                  />
                )}
                <ShoeArtwork
                  category={shoe.category}
                  hex={shoe.colours[0].hex}
                  label={shoe.name}
                />
              </motion.button>
            );
          })}
        </div>
      </div>
    </motion.section>
  );
}
