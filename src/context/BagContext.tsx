import React, { createContext, useContext, useEffect, useRef, useState } from 'react';
import type { ShoeCategory } from '../data/products';

export interface BagLine {
  key: string;
  productId: string;
  name: string;
  category: ShoeCategory;
  colourName: string;
  colourHex: string;
  price: number;
  ukSize: number;
  qty: number;
}

export interface FlyingShoeState {
  id: number;
  fromX: number;
  fromY: number;
  toX: number;
  toY: number;
  hex: string;
  category: ShoeCategory;
}

interface BagContextValue {
  lines: BagLine[];
  totalCount: number;
  totalPrice: number;
  isBagOpen: boolean;
  openBag: () => void;
  closeBag: () => void;
  addItem: (
    line: Omit<BagLine, 'key' | 'qty'>,
    sourceRect?: DOMRect | null
  ) => void;
  updateQty: (key: string, delta: number) => void;
  removeLine: (key: string) => void;
  clearBag: () => void;
  bagIconRef: React.RefObject<HTMLButtonElement | null>;
  bagBumpKey: number;
  flyingShoe: FlyingShoeState | null;
}

const STORAGE_KEY = 'esg_chennai_bag_v1';

const BagContext = createContext<BagContextValue | null>(null);

export function BagProvider({ children }: { children: React.ReactNode }) {
  const [lines, setLines] = useState<BagLine[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  });

  const [isBagOpen, setIsBagOpen] = useState(false);
  const [bagBumpKey, setBagBumpKey] = useState(0);
  const [flyingShoe, setFlyingShoe] = useState<FlyingShoeState | null>(null);
  const bagIconRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(lines));
    } catch {
      // Ignore storage quota or private browsing errors
    }
  }, [lines]);

  const totalCount = lines.reduce((sum, l) => sum + l.qty, 0);
  const totalPrice = lines.reduce((sum, l) => sum + l.price * l.qty, 0);

  const addItem = (
    item: Omit<BagLine, 'key' | 'qty'>,
    sourceRect?: DOMRect | null
  ) => {
    const key = `${item.productId}__${item.colourName}__${item.ukSize}`;

    if (sourceRect && bagIconRef.current) {
      const bagRect = bagIconRef.current.getBoundingClientRect();
      const flyId = Date.now();
      setFlyingShoe({
        id: flyId,
        fromX: sourceRect.left + sourceRect.width / 2,
        fromY: sourceRect.top + sourceRect.height / 2,
        toX: bagRect.left + bagRect.width / 2,
        toY: bagRect.top + bagRect.height / 2,
        hex: item.colourHex,
        category: item.category,
      });

      setTimeout(() => {
        setBagBumpKey((k) => k + 1);
      }, 600);

      setTimeout(() => {
        setFlyingShoe((curr) => (curr?.id === flyId ? null : curr));
      }, 680);
    } else {
      setBagBumpKey((k) => k + 1);
    }

    setLines((prev) => {
      const existing = prev.find((l) => l.key === key);
      if (existing) {
        return prev.map((l) => (l.key === key ? { ...l, qty: l.qty + 1 } : l));
      }
      return [...prev, { ...item, key, qty: 1 }];
    });
  };

  const updateQty = (key: string, delta: number) => {
    setLines((prev) =>
      prev
        .map((l) => (l.key === key ? { ...l, qty: l.qty + delta } : l))
        .filter((l) => l.qty > 0)
    );
  };

  const removeLine = (key: string) => {
    setLines((prev) => prev.filter((l) => l.key !== key));
  };

  const clearBag = () => setLines([]);

  return (
    <BagContext.Provider
      value={{
        lines,
        totalCount,
        totalPrice,
        isBagOpen,
        openBag: () => setIsBagOpen(true),
        closeBag: () => setIsBagOpen(false),
        addItem,
        updateQty,
        removeLine,
        clearBag,
        bagIconRef,
        bagBumpKey,
        flyingShoe,
      }}
    >
      {children}
    </BagContext.Provider>
  );
}

export function useBag() {
  const ctx = useContext(BagContext);
  if (!ctx) throw new Error('useBag must be used inside BagProvider');
  return ctx;
}
