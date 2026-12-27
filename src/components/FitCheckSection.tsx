import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Minus, Plus } from 'lucide-react';
import { cmToUkSize } from '../data/sizes';
import { motionTokens } from '../motion';

export function FitCheckSection({
  onFilterBySize,
}: {
  onFilterBySize: (ukSize: number) => void;
}) {
  const prefersReduced = useReducedMotion();
  const [cm, setCm] = useState(25.8);

  const clampedCm = Math.min(29.5, Math.max(23.0, Number(cm.toFixed(1))));
  const matched = cmToUkSize(clampedCm);
  const footScaleX = 0.78 + ((clampedCm - 23.0) / 6.5) * 0.34;

  const adjustCm = (delta: number) => {
    setCm((prev) => Math.min(29.5, Math.max(23.0, Number((prev + delta).toFixed(1)))));
  };

  const handleShowInSize = () => {
    onFilterBySize(matched.uk);
    document.getElementById('shop')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="fit-check" className="py-[72px] md:py-[120px] bg-kraft/20 border-y border-ink/10">
      <div className="max-w-[1280px] mx-auto px-4 md:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        {/* Left: Instructions & Odometer UK Size */}
        <div className="lg:col-span-5">
          <span className="inline-block px-2.5 py-1 rounded-[6px] bg-ink/10 text-ink text-xs font-semibold uppercase tracking-wider">
            Placeholder chart
          </span>
          <h2 className="font-display text-[clamp(2rem,4vw,3.5rem)] font-bold leading-tight mt-3">
            Fit check
          </h2>
          <ol className="mt-4 space-y-2 text-base text-ink/80 list-decimal list-inside">
            <li>Stand flat on a sheet of paper against a wall.</li>
            <li>Mark your heel and longest toe, then measure in cm.</li>
            <li>Measure both feet and use the longer reading.</li>
          </ol>

          <div className="mt-8 p-6 rounded-[16px] bg-chalk border border-ink/15 flex items-center justify-between">
            <div>
              <span className="text-xs font-semibold uppercase tracking-wider text-ink/60">
                Suggested UK Size (placeholder)
              </span>
              <div className="mt-1 flex items-baseline gap-2">
                <span className="font-display text-2xl font-bold">UK</span>
                <div className="h-12 overflow-hidden flex items-center">
                  <AnimatePresence mode="popLayout">
                    <motion.span
                      key={matched.uk}
                      initial={prefersReduced ? { opacity: 0 } : { y: 28, opacity: 0 }}
                      animate={prefersReduced ? { opacity: 1 } : { y: 0, opacity: 1 }}
                      exit={prefersReduced ? { opacity: 0 } : { y: -28, opacity: 0 }}
                      transition={{ duration: 0.25, ease: motionTokens.easeOut }}
                      className="font-display text-5xl font-extrabold text-signal inline-block"
                    >
                      {matched.uk}
                    </motion.span>
                  </AnimatePresence>
                </div>
              </div>
              <span className="text-xs text-ink/60">EU {matched.eu} · {clampedCm.toFixed(1)} cm</span>
            </div>

            <button
              onClick={handleShowInSize}
              className="h-12 px-5 rounded-[6px] bg-signal text-ink font-semibold text-sm hover:brightness-105 active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-ink focus-visible:outline-offset-3 cursor-pointer transition"
            >
              Show pairs in my size
            </button>
          </div>
        </div>

        {/* Right: Interactive Foot Outline & Ruler */}
        <div className="lg:col-span-7 p-6 md:p-10 rounded-[16px] bg-chalk border border-ink/15">
          {/* Stretching Foot Outline */}
          <div className="h-36 flex items-center justify-start overflow-hidden mb-6 bg-kraft/20 rounded-[12px] px-6 border border-ink/10">
            <motion.svg
              viewBox="0 0 260 100"
              className="h-24 w-64 origin-left"
              animate={{ scaleX: footScaleX }}
              transition={motionTokens.spring}
              aria-hidden="true"
            >
              <path
                d="M16 58 C16 32, 48 24, 90 26 C135 28, 175 18, 215 24 C238 28, 246 42, 240 58 C234 74, 202 82, 165 78 C122 74, 82 84, 44 80 C24 78, 16 70, 16 58 Z"
                fill="#C9A77C"
                fillOpacity="0.45"
                stroke="#17161A"
                strokeWidth="3"
              />
            </motion.svg>
          </div>

          {/* Ruler Slider + Controls */}
          <div className="space-y-4">
            <div className="flex items-center justify-between gap-4 flex-wrap">
              <label htmlFor="footLengthRange" className="text-sm font-semibold">
                Foot length (cm)
              </label>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => adjustCm(-0.2)}
                  aria-label="Decrease foot length"
                  className="w-11 h-11 rounded-[6px] border border-ink/20 flex items-center justify-center hover:bg-ink/5 active:scale-[0.97]"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <input
                  type="number"
                  step="0.1"
                  min={23.0}
                  max={29.5}
                  value={clampedCm}
                  onChange={(e) => setCm(parseFloat(e.target.value) || 25.0)}
                  aria-label="Foot length in centimeters"
                  className="w-20 h-11 text-center rounded-[6px] border border-ink/20 bg-white font-semibold"
                />
                <button
                  type="button"
                  onClick={() => adjustCm(0.2)}
                  aria-label="Increase foot length"
                  className="w-11 h-11 rounded-[6px] border border-ink/20 flex items-center justify-center hover:bg-ink/5 active:scale-[0.97]"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>
            </div>

            <input
              id="footLengthRange"
              type="range"
              min={23.0}
              max={29.5}
              step={0.1}
              value={clampedCm}
              onChange={(e) => setCm(parseFloat(e.target.value))}
              className="w-full accent-[#FF5A1F] cursor-pointer h-3"
            />

            <div className="flex justify-between text-xs text-ink/50 font-mono">
              <span>23 cm</span>
              <span>25 cm</span>
              <span>27 cm</span>
              <span>29.5 cm</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
