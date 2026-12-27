import { useRef, useState } from 'react';
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'framer-motion';
import { motionTokens } from '../motion';

const STOPS = [
  { id: 'placed', label: 'Order placed', threshold: 0.1 },
  { id: 'confirmed', label: 'Shop confirms', threshold: 0.38 },
  { id: 'picked', label: 'Picked up', threshold: 0.66 },
  { id: 'delivered', label: 'Delivered', threshold: 0.9 },
];

const ROUTE_PATH = 'M 60 80 C 240 20, 320 140, 500 80 C 680 20, 760 140, 940 80';

export function DeliveryRouteSection() {
  const prefersReduced = useReducedMotion();
  const ref = useRef<HTMLDivElement | null>(null);
  const [progress, setProgress] = useState(0);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 80%', 'end 40%'],
  });

  const pathLength = useTransform(scrollYProgress, [0, 1], [0, 1]);
  const offsetDistance = useTransform(scrollYProgress, [0, 1], ['0%', '100%']);

  useMotionValueEvent(scrollYProgress, 'change', (v) => {
    setProgress(v);
  });

  return (
    <section ref={ref} className="py-[72px] md:py-[120px] bg-kraft/15 border-t border-ink/10">
      <div className="max-w-[1280px] mx-auto px-4 md:px-8">
        <div className="max-w-xl mb-12">
          <p className="text-xs font-semibold uppercase tracking-widest text-court">
            Chennai local dispatch
          </p>
          <h2 className="font-display text-[clamp(2rem,4vw,3.5rem)] font-bold leading-tight mt-2">
            From our shelf to your door
          </h2>
        </div>

        {/* Curvy SVG Route */}
        <div className="relative py-8">
          <svg
            viewBox="0 0 1000 160"
            className="w-full h-36 overflow-visible hidden md:block"
            aria-hidden="true"
          >
            <path
              d={ROUTE_PATH}
              fill="none"
              stroke="#17161A"
              strokeOpacity="0.15"
              strokeWidth="4"
              strokeDasharray="8 8"
            />
            <motion.path
              d={ROUTE_PATH}
              fill="none"
              stroke="#1F6F50"
              strokeWidth="4"
              strokeLinecap="round"
              style={{ pathLength: prefersReduced ? 1 : pathLength }}
            />
          </svg>

          {/* Travelling Kraft Shoebox along CSS offset-path (Desktop) */}
          {!prefersReduced && (
            <motion.div
              className="hidden md:flex w-10 h-7 rounded-[4px] bg-kraft border-2 border-ink items-center justify-center shadow-md absolute top-8 left-0 pointer-events-none"
              style={{
                offsetPath: `path('${ROUTE_PATH}')`,
                offsetDistance,
              }}
              aria-hidden="true"
            >
              <div className="w-4 h-1 rounded-full bg-signal" />
            </motion.div>
          )}

          {/* 4 Stops */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-4 md:-mt-8 relative z-10">
            {STOPS.map((stop, idx) => {
              const reached = prefersReduced || progress >= stop.threshold;
              return (
                <motion.div
                  key={stop.id}
                  animate={{
                    scale: reached ? 1 : 0.92,
                  }}
                  transition={motionTokens.spring}
                  className="p-4 rounded-[12px] bg-chalk border border-ink/15 flex items-center gap-3"
                >
                  <motion.span
                    animate={{
                      scale: reached ? 1 : 0.6,
                      backgroundColor: reached ? '#1F6F50' : '#E5E0D5',
                      color: reached ? '#F4F1EA' : '#17161A',
                    }}
                    transition={motionTokens.spring}
                    className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold shrink-0"
                  >
                    {idx + 1}
                  </motion.span>
                  <span className="font-semibold text-sm text-ink">{stop.label}</span>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
