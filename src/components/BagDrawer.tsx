import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Minus, Plus, Trash2, X } from 'lucide-react';
import { useBag } from '../context/BagContext';
import { motionTokens } from '../motion';
import { ShoeArtwork } from './ShoeArtwork';

export function BagDrawer() {
  const {
    lines,
    totalPrice,
    isBagOpen,
    closeBag,
    updateQty,
    removeLine,
    clearBag,
  } = useBag();

  const [checkoutMode, setCheckoutMode] = useState(false);
  const [orderPlaced, setOrderPlaced] = useState(false);

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [pincode, setPincode] = useState('');
  const [payment, setPayment] = useState<'upi' | 'cod'>('upi');
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isBagOpen) closeBag();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isBagOpen, closeBag]);

  const validateField = (field: string, value: string) => {
    let msg = '';
    if (field === 'name' && value.trim().length < 2) {
      msg = 'Enter your full name';
    } else if (field === 'phone' && !/^[6-9]\d{9}$/.test(value.trim())) {
      msg = 'Enter a valid 10-digit Indian mobile number';
    } else if (field === 'address' && value.trim().length < 8) {
      msg = 'Enter street and area in Chennai';
    } else if (field === 'pincode' && !/^\d{6}$/.test(value.trim())) {
      msg = 'Enter a 6-digit pincode';
    }
    setErrors((prev) => ({ ...prev, [field]: msg }));
    return msg === '';
  };

  const handlePlaceDemoOrder = (e: React.FormEvent) => {
    e.preventDefault();
    const ok =
      validateField('name', name) &&
      validateField('phone', phone) &&
      validateField('address', address) &&
      validateField('pincode', pincode);
    if (!ok) return;

    clearBag();
    setOrderPlaced(true);
  };

  const resetAndClose = () => {
    setOrderPlaced(false);
    setCheckoutMode(false);
    closeBag();
  };

  return (
    <AnimatePresence>
      {isBagOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={resetAndClose}
          className="fixed inset-0 z-50 bg-ink/55 backdrop-blur-xs flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-label="Shopping bag drawer"
        >
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={motionTokens.spring}
            onClick={(e) => e.stopPropagation()}
            className="w-full sm:w-[440px] h-full bg-chalk border-l border-ink/15 flex flex-col"
          >
            {/* Header 72px */}
            <div className="h-[72px] px-6 border-b border-ink/10 flex items-center justify-between shrink-0">
              <h2 className="font-display text-2xl font-bold">Your bag</h2>
              <button
                onClick={resetAndClose}
                aria-label="Close bag"
                className="w-11 h-11 rounded-[6px] flex items-center justify-center hover:bg-ink/5 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto px-6 py-4">
              {orderPlaced ? (
                <div className="py-16 text-center">
                  <div className="w-14 h-14 mx-auto rounded-full bg-court text-chalk flex items-center justify-center text-2xl font-bold">
                    ✓
                  </div>
                  <h3 className="font-display text-2xl font-bold mt-4">Demo order recorded</h3>
                  <p className="mt-2 text-sm text-ink/70">
                    Demo: no payment was taken. Your T. Nagar local dispatch preview is ready.
                  </p>
                  <button
                    onClick={resetAndClose}
                    className="mt-6 h-12 px-6 rounded-[6px] bg-signal text-ink font-semibold text-sm cursor-pointer"
                  >
                    Back to shop
                  </button>
                </div>
              ) : lines.length === 0 ? (
                <div className="py-16 text-center">
                  {/* Open shoebox SVG */}
                  <svg viewBox="0 0 120 90" className="w-28 mx-auto mb-4" aria-hidden="true">
                    <rect x="20" y="34" width="80" height="44" rx="4" fill="#C9A77C" stroke="#17161A" strokeWidth="2.5" />
                    <path d="M16 34 L34 12 L106 12 L100 34 Z" fill="#D8BA92" stroke="#17161A" strokeWidth="2.5" />
                  </svg>
                  <p className="font-display text-xl font-bold">Nothing in here yet</p>
                  <p className="text-sm text-ink/60 mt-1">Pick a pair from the shelf to test the bag.</p>
                  <a
                    href="#shop"
                    onClick={closeBag}
                    className="mt-6 h-12 px-6 rounded-[6px] bg-signal text-ink font-semibold text-sm inline-flex items-center"
                  >
                    Go to shop
                  </a>
                </div>
              ) : checkoutMode ? (
                <form id="demoCheckoutForm" onSubmit={handlePlaceDemoOrder} className="space-y-4">
                  <div className="p-3 rounded-[6px] bg-kraft/30 border border-ink/15 text-xs font-semibold text-ink">
                    Demo: no payment is taken
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider mb-1">
                      Full name
                    </label>
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      onBlur={(e) => validateField('name', e.target.value)}
                      className="w-full h-11 px-3 rounded-[6px] border border-ink/20 bg-white text-sm"
                      placeholder="Karthik Subramanian"
                    />
                    {errors.name && <p className="text-xs text-signal mt-1">{errors.name}</p>}
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider mb-1">
                      Mobile (10 digits)
                    </label>
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      onBlur={(e) => validateField('phone', e.target.value)}
                      className="w-full h-11 px-3 rounded-[6px] border border-ink/20 bg-white text-sm"
                      placeholder="9840012345"
                    />
                    {errors.phone && <p className="text-xs text-signal mt-1">{errors.phone}</p>}
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider mb-1">
                      Delivery address
                    </label>
                    <input
                      type="text"
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      onBlur={(e) => validateField('address', e.target.value)}
                      className="w-full h-11 px-3 rounded-[6px] border border-ink/20 bg-white text-sm"
                      placeholder="14 Usman Road, T. Nagar, Chennai"
                    />
                    {errors.address && <p className="text-xs text-signal mt-1">{errors.address}</p>}
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider mb-1">
                      Pincode (6 digits)
                    </label>
                    <input
                      type="text"
                      value={pincode}
                      onChange={(e) => setPincode(e.target.value)}
                      onBlur={(e) => validateField('pincode', e.target.value)}
                      className="w-full h-11 px-3 rounded-[6px] border border-ink/20 bg-white text-sm"
                      placeholder="600017"
                    />
                    {errors.pincode && <p className="text-xs text-signal mt-1">{errors.pincode}</p>}
                  </div>

                  <div>
                    <span className="block text-xs font-semibold uppercase tracking-wider mb-2">
                      Payment choice
                    </span>
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => setPayment('upi')}
                        className={`h-11 rounded-[6px] border text-sm font-semibold cursor-pointer ${
                          payment === 'upi' ? 'border-signal bg-signal text-ink' : 'border-ink/20 bg-white'
                        }`}
                      >
                        UPI
                      </button>
                      <button
                        type="button"
                        onClick={() => setPayment('cod')}
                        className={`h-11 rounded-[6px] border text-sm font-semibold cursor-pointer ${
                          payment === 'cod' ? 'border-signal bg-signal text-ink' : 'border-ink/20 bg-white'
                        }`}
                      >
                        Cash on delivery
                      </button>
                    </div>
                  </div>
                </form>
              ) : (
                <AnimatePresence initial={false}>
                  {lines.map((line) => (
                    <motion.div
                      key={line.key}
                      layout
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.25, ease: motionTokens.easeOut }}
                      className="overflow-hidden"
                    >
                      <div className="py-3 border-b border-ink/10 flex items-center gap-3">
                        {/* Line image 88px square */}
                        <div className="w-[88px] h-[88px] rounded-[8px] bg-white border border-ink/10 p-2 shrink-0 flex items-center justify-center">
                          <ShoeArtwork category={line.category} hex={line.colourHex} label={line.name} />
                        </div>

                        <div className="flex-1 min-w-0">
                          <div className="font-semibold text-sm text-ink truncate">{line.name}</div>
                          <div className="text-xs text-ink/60">
                            {line.colourName} · UK {line.ukSize}
                          </div>
                          <div className="text-sm font-semibold mt-1">
                            ₹{(line.price * line.qty).toLocaleString('en-IN')}
                          </div>

                          <div className="mt-2 flex items-center gap-2">
                            <button
                              onClick={() => updateQty(line.key, -1)}
                              aria-label="Decrease quantity"
                              className="w-8 h-8 rounded-[6px] border border-ink/20 flex items-center justify-center hover:bg-ink/5"
                            >
                              <Minus className="w-3.5 h-3.5" />
                            </button>
                            <span className="text-sm font-semibold w-5 text-center">{line.qty}</span>
                            <button
                              onClick={() => updateQty(line.key, 1)}
                              aria-label="Increase quantity"
                              className="w-8 h-8 rounded-[6px] border border-ink/20 flex items-center justify-center hover:bg-ink/5"
                            >
                              <Plus className="w-3.5 h-3.5" />
                            </button>
                            <button
                              onClick={() => removeLine(line.key)}
                              aria-label="Remove item"
                              className="ml-auto w-8 h-8 rounded-[6px] text-ink/50 hover:text-signal flex items-center justify-center"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              )}
            </div>

            {/* Fixed Footer */}
            {lines.length > 0 && !orderPlaced && (
              <div className="p-6 border-t border-ink/10 bg-chalk shrink-0">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-sm text-ink/70">Total</span>
                  <motion.span
                    key={totalPrice}
                    initial={{ y: 6, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    className="font-display text-2xl font-bold"
                  >
                    ₹{totalPrice.toLocaleString('en-IN')}
                  </motion.span>
                </div>

                {checkoutMode ? (
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => setCheckoutMode(false)}
                      className="h-14 px-4 rounded-[6px] border border-ink/20 text-sm font-semibold cursor-pointer"
                    >
                      Back
                    </button>
                    <button
                      type="submit"
                      form="demoCheckoutForm"
                      className="flex-1 h-14 rounded-[6px] bg-signal text-ink font-semibold text-base cursor-pointer"
                    >
                      Place demo order
                    </button>
                  </div>
                ) : (
                  <button
                    onClick={() => setCheckoutMode(true)}
                    className="w-full h-14 rounded-[6px] bg-signal text-ink font-semibold text-base cursor-pointer"
                  >
                    Checkout (Demo)
                  </button>
                )}
              </div>
            )}
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
