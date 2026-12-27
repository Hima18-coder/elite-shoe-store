import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ShoppingBag, Menu, X } from 'lucide-react';
import { useBag } from '../context/BagContext';
import { SHOP_CONFIG } from '../data/products';
import { motionTokens } from '../motion';

const NAV_ITEMS = [
  { label: 'New', href: '#hero' },
  { label: 'Shop', href: '#shop' },
  { label: 'Fit', href: '#fit-check' },
  { label: 'Visit', href: '#visit' },
];

export function Header() {
  const { totalCount, openBag, bagIconRef, bagBumpKey } = useBag();
  const prefersReduced = useReducedMotion();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    let lastY = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 40);
      if (y > 120 && y > lastY && !mobileOpen) {
        setHidden(true);
      } else if (y < lastY) {
        setHidden(false);
      }
      lastY = y;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [mobileOpen]);

  return (
    <>
      <motion.header
        initial={false}
        animate={{
          y: hidden ? '-100%' : '0%',
          height: scrolled ? 60 : 80,
          backgroundColor: scrolled ? 'rgba(244, 241, 234, 0.85)' : 'rgba(244, 241, 234, 0)',
        }}
        transition={{ duration: 0.25, ease: motionTokens.easeOut }}
        className={`fixed top-0 inset-x-0 z-40 transition-[backdrop-filter] duration-200 ${
          scrolled ? 'backdrop-blur-md border-b border-ink/10' : ''
        }`}
      >
        <div className="max-w-[1280px] mx-auto h-full px-4 md:px-8 flex items-center justify-between">
          {/* Logo Left (28px high) */}
          <a
            href="#hero"
            className="h-7 flex items-center gap-2 focus-visible:outline-2 focus-visible:outline-ink focus-visible:outline-offset-3 rounded-[6px]"
          >
            <span className="inline-flex h-7 w-7 items-center justify-center rounded-[6px] bg-ink text-chalk font-display font-extrabold text-xs">
              ES
            </span>
            <span className="font-display font-bold text-base tracking-tight text-ink">
              {SHOP_CONFIG.name}
            </span>
          </a>

          {/* Desktop Links (gap 32px, 15px / 500, orange underline from left 0.18s) */}
          <nav className="hidden md:flex items-center gap-8" aria-label="Main navigation">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="group relative py-2 text-[15px] font-medium text-ink focus-visible:outline-2 focus-visible:outline-ink focus-visible:outline-offset-3 rounded-[6px]"
              >
                {item.label}
                <span className="absolute left-0 bottom-1 h-[2px] w-full bg-signal origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-[180ms] ease-out" />
              </a>
            ))}
          </nav>

          {/* Right: Bag Icon (44px button, 24px icon, 18px orange badge) + Mobile Menu Button */}
          <div className="flex items-center gap-2">
            <motion.button
              ref={bagIconRef}
              key={bagBumpKey}
              animate={bagBumpKey > 0 && !prefersReduced ? { scale: [1, 1.25, 1] } : {}}
              transition={{ duration: 0.3, ease: motionTokens.easeOut }}
              onClick={openBag}
              aria-label={`Open shopping bag (${totalCount} items)`}
              className="relative w-11 h-11 rounded-[6px] flex items-center justify-center text-ink hover:bg-ink/5 active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-ink focus-visible:outline-offset-3 transition-colors"
            >
              <ShoppingBag className="w-6 h-6" strokeWidth={1.9} />
              <AnimatePresence mode="popLayout">
                <motion.span
                  key={totalCount}
                  initial={{ scale: 0.6, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.6, opacity: 0 }}
                  transition={{ duration: 0.18 }}
                  className="absolute top-1 right-1 min-w-[18px] h-[18px] px-1 rounded-full bg-signal text-ink text-[11px] font-bold flex items-center justify-center"
                >
                  {totalCount}
                </motion.span>
              </AnimatePresence>
            </motion.button>

            <button
              onClick={() => setMobileOpen((o) => !o)}
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileOpen}
              className="md:hidden w-11 h-11 rounded-[6px] flex items-center justify-center text-ink hover:bg-ink/5 active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-ink focus-visible:outline-offset-3"
            >
              {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile Full-Screen Clip-Path Circle Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={prefersReduced ? { opacity: 0 } : { clipPath: 'circle(0% at calc(100% - 36px) 36px)' }}
            animate={prefersReduced ? { opacity: 1 } : { clipPath: 'circle(150% at calc(100% - 36px) 36px)' }}
            exit={prefersReduced ? { opacity: 0 } : { clipPath: 'circle(0% at calc(100% - 36px) 36px)' }}
            transition={{ duration: 0.45, ease: motionTokens.easeOut }}
            className="fixed inset-0 z-30 bg-ink text-chalk flex flex-col justify-center px-8 md:hidden"
          >
            <nav className="flex flex-col gap-6" aria-label="Mobile navigation">
              {NAV_ITEMS.map((item, idx) => (
                <motion.a
                  key={item.label}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 + idx * motionTokens.stagger, duration: 0.4, ease: motionTokens.easeOut }}
                  className="font-display text-4xl font-bold tracking-tight hover:text-signal transition-colors"
                >
                  {item.label}
                </motion.a>
              ))}
            </nav>
            <div className="mt-12 pt-6 border-t border-chalk/15 text-sm text-chalk/70">
              <p>{SHOP_CONFIG.address}</p>
              <p className="mt-1">{SHOP_CONFIG.hours}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
