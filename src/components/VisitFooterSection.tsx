import { motion, useReducedMotion } from 'framer-motion';
import { Clock, MapPin, MessageCircle, ExternalLink } from 'lucide-react';
import { SHOP_CONFIG } from '../data/products';
import { motionTokens } from '../motion';

export function VisitFooterSection() {
  const prefersReduced = useReducedMotion();

  return (
    <>
      {/* Visit Section */}
      <section id="visit" className="py-[72px] md:py-[120px] bg-chalk border-t border-ink/10">
        <div className="max-w-[1280px] mx-auto px-4 md:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Shop Illustration / Placeholder Photo */}
          <div className="lg:col-span-6 rounded-[16px] bg-kraft/25 border border-ink/15 p-8 aspect-[4/3] flex flex-col justify-between">
            <span className="inline-block self-start px-3 py-1 rounded-[6px] bg-ink text-chalk text-xs font-semibold uppercase tracking-wider">
              {SHOP_CONFIG.area}, {SHOP_CONFIG.city}
            </span>
            <div>
              <p className="font-display text-3xl font-bold text-ink">
                {SHOP_CONFIG.name}
              </p>
              <p className="text-sm text-ink/70 mt-1">
                Evening-lit Pondy Bazaar storefront · Walk in for a live foot measurement
              </p>
            </div>
          </div>

          {/* Address, Hours, Map & WhatsApp */}
          <div className="lg:col-span-6 space-y-6">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-court">
                Visit the shop
              </p>
              <h2 className="font-display text-[clamp(2rem,4vw,3.5rem)] font-bold leading-tight mt-1">
                Drop by {SHOP_CONFIG.area}
              </h2>
            </div>

            <div className="space-y-3 text-base text-ink/80">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-signal shrink-0 mt-0.5" />
                <span>{SHOP_CONFIG.address}</span>
              </div>
              <div className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-signal shrink-0 mt-0.5" />
                <span>{SHOP_CONFIG.hours}</span>
              </div>
            </div>

            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href={SHOP_CONFIG.mapUrl}
                target="_blank"
                rel="noreferrer"
                className="h-[52px] px-6 rounded-[6px] border-2 border-ink text-ink font-semibold text-sm inline-flex items-center gap-2 hover:bg-ink hover:text-chalk transition-colors"
              >
                <span>Open map</span>
                <ExternalLink className="w-4 h-4" />
              </a>

              <a
                href={`https://wa.me/${SHOP_CONFIG.whatsappDigits}`}
                target="_blank"
                rel="noreferrer"
                className="h-[52px] px-6 rounded-[6px] bg-signal text-ink font-semibold text-sm inline-flex items-center gap-2 hover:brightness-105 transition"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp {SHOP_CONFIG.phone}</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Footer on Ink with Stepping Footprints */}
      <footer className="bg-ink text-chalk py-14">
        <div className="max-w-[1280px] mx-auto px-4 md:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pb-10 border-b border-chalk/15">
            <div>
              <div className="font-display text-2xl font-bold">{SHOP_CONFIG.name}</div>
              <p className="mt-2 text-sm text-chalk/70 max-w-xs">
                {SHOP_CONFIG.address}
              </p>
            </div>

            <div className="flex flex-col gap-2 text-sm">
              <span className="text-xs font-semibold uppercase tracking-wider text-kraft mb-1">
                Explore
              </span>
              <a href="#hero" className="text-chalk/80 hover:text-signal transition-colors">New arrivals</a>
              <a href="#shop" className="text-chalk/80 hover:text-signal transition-colors">Shop all pairs</a>
              <a href="#fit-check" className="text-chalk/80 hover:text-signal transition-colors">Fit check</a>
              <a href="#visit" className="text-chalk/80 hover:text-signal transition-colors">Visit shop</a>
            </div>

            <div className="flex flex-col gap-2 text-sm">
              <span className="text-xs font-semibold uppercase tracking-wider text-kraft mb-1">
                Contact
              </span>
              <span className="text-chalk/80">{SHOP_CONFIG.phone}</span>
              <span className="text-chalk/60">{SHOP_CONFIG.hours}</span>
            </div>
          </div>

          {/* Row of footprints stepping across once when entering view */}
          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
            <span className="text-xs text-chalk/50">
              &copy; 2026 {SHOP_CONFIG.name}, {SHOP_CONFIG.area}, {SHOP_CONFIG.city}.
            </span>

            <div className="flex items-center gap-3" aria-hidden="true">
              {[0, 1, 2, 3, 4, 5].map((step) => (
                <motion.span
                  key={step}
                  initial={prefersReduced ? { opacity: 0.4 } : { opacity: 0, y: step % 2 === 0 ? -4 : 4 }}
                  whileInView={{ opacity: 0.65, y: step % 2 === 0 ? -2 : 2 }}
                  viewport={{ once: true, amount: 0.8 }}
                  transition={{
                    delay: step * 0.1,
                    duration: 0.3,
                    ease: motionTokens.easeOut,
                  }}
                  className="w-4 h-2.5 rounded-full bg-kraft inline-block"
                />
              ))}
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
