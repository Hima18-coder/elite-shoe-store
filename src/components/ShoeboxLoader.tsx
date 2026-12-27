import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { SHOP_CONFIG } from '../data/products';
import { motionTokens } from '../motion';

export function ShoeboxLoader({ onComplete }: { onComplete: () => void }) {
  const prefersReduced = useReducedMotion();
  const [phase, setPhase] = useState<'box' | 'lid' | 'dive' | 'done'>(() => {
    try {
      if (sessionStorage.getItem('esg_loader_seen')) return 'done';
    } catch {
      // ignore
    }
    return 'box';
  });

  useEffect(() => {
    if (phase === 'done') {
      onComplete();
      return;
    }

    if (prefersReduced) {
      const t = setTimeout(() => {
        try { sessionStorage.setItem('esg_loader_seen', '1'); } catch { /* ignore */ }
        setPhase('done');
        onComplete();
      }, 250);
      return () => clearTimeout(t);
    }

    const t1 = setTimeout(() => setPhase('lid'), 300);
    const t2 = setTimeout(() => setPhase('dive'), 900);
    const t3 = setTimeout(() => {
      try { sessionStorage.setItem('esg_loader_seen', '1'); } catch { /* ignore */ }
      setPhase('done');
      onComplete();
    }, 1400);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, [phase, prefersReduced, onComplete]);

  return (
    <AnimatePresence>
      {phase !== 'done' && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center bg-ink overflow-hidden"
          initial={{ opacity: 1 }}
          animate={{ opacity: phase === 'dive' ? 0 : 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.45, ease: motionTokens.easeOut }}
          aria-hidden="true"
        >
          <motion.div
            style={{ perspective: 900 }}
            initial={{ scale: 0.9 }}
            animate={{
              scale: phase === 'dive' ? 8 : 1,
            }}
            transition={{
              duration: phase === 'dive' ? 0.5 : 0.3,
              ease: motionTokens.easeOut,
            }}
            className="relative w-56 h-36"
          >
            {/* Box Base */}
            <div className="absolute inset-0 top-4 rounded-[6px] bg-kraft border-2 border-ink/20 shadow-2xl flex items-center justify-center">
              <span className="font-display text-sm tracking-widest uppercase text-ink/80 font-bold">
                {SHOP_CONFIG.name}
              </span>
            </div>

            {/* Hinged Lid rotating on its back edge */}
            <motion.div
              className="absolute inset-x-0 top-0 h-12 rounded-t-[6px] bg-[#D6B68D] border-2 border-ink/20 origin-top flex items-center justify-center"
              style={{ transformStyle: 'preserve-3d' }}
              initial={{ rotateX: 0 }}
              animate={{
                rotateX: phase === 'lid' || phase === 'dive' ? -110 : 0,
              }}
              transition={{ duration: 0.6, ease: motionTokens.easeOut }}
            >
              <div className="w-12 h-1.5 rounded-full bg-signal" />
            </motion.div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
