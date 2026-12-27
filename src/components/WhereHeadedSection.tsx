import { useRef, useState } from 'react';
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'framer-motion';
import type { ShoeCategory } from '../data/products';
import { motionTokens } from '../motion';
import { ShoeArtwork } from './ShoeArtwork';

interface Scene {
  id: string;
  title: string;
  line: string;
  category: ShoeCategory;
  hex: string;
}

const SCENES: Scene[] = [
  {
    id: 'college',
    title: 'College',
    line: 'Lightweight court sneakers built for campus stairs and canteen runs.',
    category: 'sneaker',
    hex: '#EFECE4',
  },
  {
    id: 'office',
    title: 'Office',
    line: 'Cushioned penny loafers that stay sharp from 9 AM to evening metro.',
    category: 'formal',
    hex: '#C9A77C',
  },
  {
    id: 'wedding',
    title: 'Wedding',
    line: 'Clean almond-toe derbies crafted for mandap mornings and receptions.',
    category: 'formal',
    hex: '#17161A',
  },
  {
    id: 'morning-run',
    title: 'Morning run',
    line: 'Dual-density EVA trainers tuned for Marina Beach dawn loops.',
    category: 'sneaker',
    hex: '#FF5A1F',
  },
];

export function WhereHeadedSection({
  onFilterCategory,
}: {
  onFilterCategory: (cat: ShoeCategory) => void;
}) {
  const prefersReduced = useReducedMotion();
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [activeSceneIdx, setActiveSceneIdx] = useState(0);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  const trackX = useTransform(scrollYProgress, [0, 1], ['0%', '-75%']);
  const bgX = useTransform(scrollYProgress, [0, 1], ['0%', '-30%']); // 0.4x parallax speed
  const walkRotate = useTransform(scrollYProgress, (v) => Math.sin(v * Math.PI * 16) * 6);
  const walkHop = useTransform(scrollYProgress, (v) => -Math.abs(Math.sin(v * Math.PI * 16)) * 12);

  useMotionValueEvent(scrollYProgress, 'change', (v) => {
    const idx = Math.min(3, Math.max(0, Math.floor(v * 3.99)));
    if (idx !== activeSceneIdx) setActiveSceneIdx(idx);
  });

  const handleSeeThese = (category: ShoeCategory) => {
    onFilterCategory(category);
    const shopEl = document.getElementById('shop');
    shopEl?.scrollIntoView({ behavior: 'smooth' });
  };

  if (prefersReduced) {
    return (
      <section className="py-[72px] md:py-[120px] bg-ink text-chalk">
        <div className="max-w-[1280px] mx-auto px-4 md:px-8">
          <h2 className="font-display text-[clamp(2rem,4vw,3.5rem)] font-bold mb-8">
            Where are you headed?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {SCENES.map((scene) => (
              <div key={scene.id} className="p-6 rounded-[16px] bg-chalk/5 border border-chalk/15">
                <h3 className="font-display text-2xl font-bold">{scene.title}</h3>
                <p className="mt-2 text-chalk/75">{scene.line}</p>
                <button
                  onClick={() => handleSeeThese(scene.category)}
                  className="mt-4 h-11 px-5 rounded-[6px] bg-signal text-ink font-semibold text-sm"
                >
                  See these
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="bg-ink text-chalk relative">
      {/* Desktop 300vh Pinned Horizontal Scroll */}
      <div ref={containerRef} className="hidden md:block relative h-[300vh]">
        <div className="sticky top-0 h-screen overflow-hidden flex flex-col justify-between py-12">
          {/* Parallax 0.4x Flat SVG Skyline */}
          <motion.div
            style={{ x: bgX }}
            className="absolute inset-x-0 bottom-24 w-[180%] opacity-15 pointer-events-none"
            aria-hidden="true"
          >
            <svg viewBox="0 0 1600 180" className="w-full h-36 fill-kraft">
              <rect x="40" y="60" width="90" height="120" rx="4" />
              <rect x="160" y="30" width="120" height="150" rx="4" />
              <circle cx="380" cy="110" r="60" />
              <rect x="500" y="50" width="140" height="130" rx="4" />
              <rect x="700" y="20" width="110" height="160" rx="4" />
              <polygon points="900,180 960,40 1020,180" />
              <rect x="1100" y="65" width="130" height="115" rx="4" />
              <rect x="1300" y="35" width="160" height="145" rx="4" />
            </svg>
          </motion.div>

          <div className="max-w-[1280px] mx-auto w-full px-8 z-10">
            <p className="text-xs font-semibold uppercase tracking-widest text-kraft">
              Four Chennai moments
            </p>
            <h2 className="font-display text-[clamp(2rem,4vw,3.5rem)] font-bold leading-tight">
              Where are you headed?
            </h2>
          </div>

          {/* 4-Scene Horizontal Track */}
          <motion.div style={{ x: trackX }} className="flex w-[400%] z-10">
            {SCENES.map((scene) => (
              <div key={scene.id} className="w-screen px-8 flex items-center">
                <div className="max-w-[1280px] mx-auto w-full grid grid-cols-12 items-center">
                  <div className="col-start-6 col-span-6 p-10 rounded-[16px] bg-chalk/5 border border-chalk/15 backdrop-blur-sm">
                    <span className="inline-block px-3 py-1 rounded-[6px] bg-kraft/20 text-kraft text-xs font-semibold uppercase tracking-wider mb-4">
                      {scene.category}
                    </span>
                    <h3 className="font-display text-4xl font-bold">{scene.title}</h3>
                    <p className="mt-3 text-lg text-chalk/80">{scene.line}</p>
                    <button
                      onClick={() => handleSeeThese(scene.category)}
                      className="mt-6 h-12 px-6 rounded-[6px] bg-signal text-ink font-semibold text-sm hover:brightness-105 active:scale-[0.97] transition cursor-pointer"
                    >
                      See these
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </motion.div>

          {/* Lower-Left Walking Shoe + Fading Footprints */}
          <div className="max-w-[1280px] mx-auto w-full px-8 relative z-20 flex items-end gap-6">
            <motion.div
              style={{ rotate: walkRotate, y: walkHop }}
              className="w-44 shrink-0"
            >
              <ShoeArtwork
                category={SCENES[activeSceneIdx].category}
                hex={SCENES[activeSceneIdx].hex}
                label={SCENES[activeSceneIdx].title}
              />
            </motion.div>
            <div className="flex items-center gap-4 pb-4" aria-hidden="true">
              {[0, 1, 2].map((fp) => (
                <motion.span
                  key={fp}
                  animate={{
                    opacity: activeSceneIdx % 3 === fp ? [0.2, 0.9, 0.2] : 0.25,
                    scale: activeSceneIdx % 3 === fp ? 1.1 : 0.9,
                  }}
                  transition={{ duration: 0.4, ease: motionTokens.easeOut }}
                  className="w-5 h-3 rounded-full bg-kraft/60 inline-block"
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Swipeable Snap Carousel */}
      <div className="md:hidden py-[72px] px-4">
        <p className="text-xs font-semibold uppercase tracking-widest text-kraft">
          Four Chennai moments
        </p>
        <h2 className="font-display text-[clamp(2rem,4vw,3.5rem)] font-bold leading-tight mb-6">
          Where are you headed?
        </h2>
        <div className="flex gap-4 overflow-x-auto snap-x snap-mandatory no-scrollbar pb-2">
          {SCENES.map((scene) => (
            <div
              key={scene.id}
              className="snap-start shrink-0 w-[84vw] p-6 rounded-[16px] bg-chalk/5 border border-chalk/15 flex flex-col justify-between"
            >
              <div className="w-40 mx-auto mb-4">
                <ShoeArtwork category={scene.category} hex={scene.hex} label={scene.title} />
              </div>
              <div>
                <h3 className="font-display text-2xl font-bold">{scene.title}</h3>
                <p className="mt-2 text-sm text-chalk/80">{scene.line}</p>
                <button
                  onClick={() => handleSeeThese(scene.category)}
                  className="mt-4 h-11 px-5 rounded-[6px] bg-signal text-ink font-semibold text-sm"
                >
                  See these
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
