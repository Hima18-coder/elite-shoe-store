import type { Transition } from 'framer-motion';

export const motionTokens = {
  easeOut: [0.22, 1, 0.36, 1] as const,
  fast: 0.18,
  base: 0.4,
  slow: 0.8,
  spring: { type: 'spring', stiffness: 260, damping: 24 } as Transition,
  softSpring: { type: 'spring', stiffness: 120, damping: 18 } as Transition,
  stagger: 0.07,
};
