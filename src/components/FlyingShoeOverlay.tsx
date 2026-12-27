import { AnimatePresence, motion } from 'framer-motion';
import { useBag } from '../context/BagContext';
import { motionTokens } from '../motion';
import { ShoeArtwork } from './ShoeArtwork';

export function FlyingShoeOverlay() {
  const { flyingShoe } = useBag();

  return (
    <AnimatePresence>
      {flyingShoe && (
        <motion.div
          key={flyingShoe.id}
          initial={{
            position: 'fixed',
            left: flyingShoe.fromX - 60,
            top: flyingShoe.fromY - 40,
            width: 120,
            scale: 1,
            opacity: 1,
            zIndex: 60,
            pointerEvents: 'none',
          }}
          animate={{
            left: flyingShoe.toX - 60,
            top: flyingShoe.toY - 40,
            scale: 0.15,
            opacity: 0.85,
          }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6, ease: motionTokens.easeOut }}
        >
          <ShoeArtwork category={flyingShoe.category} hex={flyingShoe.hex} />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
