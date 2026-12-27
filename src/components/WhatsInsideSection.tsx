import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';

interface LayerSpec {
  id: string;
  name: string;
  material: string;
  targetY: number;
  fill: string;
}

const LAYERS: LayerSpec[] = [
  {
    id: 'upper',
    name: 'Upper',
    material: 'Breathable cotton canvas (sample spec)',
    targetY: -140,
    fill: '#FF5A1F',
  },
  {
    id: 'insole',
    name: 'Insole',
    material: 'Removable open-cell foam footbed',
    targetY: -50,
    fill: '#C9A77C',
  },
  {
    id: 'midsole',
    name: 'Midsole',
    material: 'Shock-absorbing EVA cushion core',
    targetY: 50,
    fill: '#FFFFFF',
  },
  {
    id: 'outsole',
    name: 'Outsole',
    material: 'High-grip vulcanized rubber tread',
    targetY: 140,
    fill: '#17161A',
  },
];

export function WhatsInsideSection() {
  const prefersReduced = useReducedMotion();
  const sectionRef = useRef<HTMLDivElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end'],
  });

  // 0-0.6 expand, 0.6-0.8 hold, 0.8-1 close with small bounce
  const spreadFactor = useTransform(
    scrollYProgress,
    [0, 0.6, 0.8, 0.94, 1],
    [0, 1, 1, -0.06, 0]
  );

  const lineLength = useTransform(scrollYProgress, [0.22, 0.55, 0.82, 0.95], [0, 1, 1, 0]);
  const labelOpacity = useTransform(scrollYProgress, [0.35, 0.55, 0.8, 0.92], [0, 1, 1, 0]);

  const y0 = useTransform(spreadFactor, (f) => f * LAYERS[0].targetY);
  const y1 = useTransform(spreadFactor, (f) => f * LAYERS[1].targetY);
  const y2 = useTransform(spreadFactor, (f) => f * LAYERS[2].targetY);
  const y3 = useTransform(spreadFactor, (f) => f * LAYERS[3].targetY);
  const layerYs = [y0, y1, y2, y3];

  if (prefersReduced) {
    return (
      <section className="py-[72px] md:py-[120px] bg-chalk">
        <div className="max-w-[1280px] mx-auto px-4 md:px-8">
          <h2 className="font-display text-[clamp(2rem,4vw,3.5rem)] font-bold mb-8">
            What&apos;s inside
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {LAYERS.map((layer) => (
              <div key={layer.id} className="p-6 rounded-[16px] bg-white border border-ink/10">
                <div className="w-8 h-3 rounded-full mb-3" style={{ backgroundColor: layer.fill }} />
                <h3 className="font-display text-xl font-bold">{layer.name}</h3>
                <p className="mt-1 text-sm text-ink/70">{layer.material}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section ref={sectionRef} className="relative h-[250vh] bg-chalk">
      <div className="sticky top-0 h-screen flex flex-col justify-center overflow-hidden">
        <div className="max-w-[1280px] mx-auto w-full px-4 md:px-8 grid grid-cols-1 lg:grid-cols-12 items-center gap-8">
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold uppercase tracking-widest text-court">
              Anatomy of a pair
            </p>
            <h2 className="font-display text-[clamp(2rem,4vw,3.5rem)] font-bold leading-tight mt-2">
              What&apos;s inside
            </h2>
            <p className="mt-4 text-base md:text-lg text-ink/70 max-w-[38ch]">
              Scroll to separate all four layers of our sample court sneaker and inspect each build component.
            </p>
          </div>

          <div className="lg:col-span-7 relative h-[420px] flex items-center justify-center">
            {LAYERS.map((layer, idx) => (
              <motion.div
                key={layer.id}
                style={{ y: layerYs[idx] }}
                className="absolute w-full max-w-[520px] flex items-center justify-between gap-4"
              >
                {/* SVG Shoe Layer Slice */}
                <div className="w-60 sm:w-72 shrink-0">
                  <svg viewBox="0 0 280 64" className="w-full h-auto drop-shadow-sm">
                    {idx === 0 && (
                      <path
                        d="M22 54 C24 26, 62 12, 128 12 L162 4 C178 4, 198 22, 232 22 L254 14 L264 54 Z"
                        fill={layer.fill}
                        stroke="#17161A"
                        strokeWidth="3"
                        strokeLinejoin="round"
                      />
                    )}
                    {idx === 1 && (
                      <path
                        d="M26 36 C78 30, 180 30, 258 32 L254 44 C176 46, 76 46, 28 44 Z"
                        fill={layer.fill}
                        stroke="#17161A"
                        strokeWidth="2.5"
                      />
                    )}
                    {idx === 2 && (
                      <rect
                        x="22"
                        y="24"
                        width="240"
                        height="20"
                        rx="8"
                        fill={layer.fill}
                        stroke="#17161A"
                        strokeWidth="3"
                      />
                    )}
                    {idx === 3 && (
                      <path
                        d="M20 28 L264 28 L262 42 C180 46, 80 46, 22 40 Z"
                        fill={layer.fill}
                        stroke="#17161A"
                        strokeWidth="2.5"
                      />
                    )}
                  </svg>
                </div>

                {/* Leader Line SVG pathLength 0 -> 1 + Label */}
                <div className="flex-1 flex items-center gap-3">
                  <svg viewBox="0 0 80 20" className="w-12 sm:w-20 h-5 shrink-0 overflow-visible">
                    <motion.line
                      x1="0"
                      y1="10"
                      x2="80"
                      y2="10"
                      stroke="#17161A"
                      strokeWidth="2"
                      style={{ pathLength: lineLength }}
                    />
                    <motion.circle
                      cx="4"
                      cy="10"
                      r="3.5"
                      fill="#FF5A1F"
                      style={{ opacity: labelOpacity }}
                    />
                  </svg>
                  <motion.div style={{ opacity: labelOpacity }}>
                    <div className="font-display font-bold text-base sm:text-lg text-ink">
                      {layer.name}
                    </div>
                    <div className="text-xs sm:text-sm text-ink/70">{layer.material}</div>
                  </motion.div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
