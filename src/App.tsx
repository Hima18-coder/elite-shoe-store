import { useState } from 'react';
import { BagProvider } from './context/BagContext';
import type { Product, ShoeCategory } from './data/products';
import { ShoeboxLoader } from './components/ShoeboxLoader';
import { Header } from './components/Header';
import { HeroTurntable } from './components/HeroTurntable';
import { WhereHeadedSection } from './components/WhereHeadedSection';
import { WhatsInsideSection } from './components/WhatsInsideSection';
import { FitCheckSection } from './components/FitCheckSection';
import { ShopGridSection } from './components/ShopGridSection';
import { DeliveryRouteSection } from './components/DeliveryRouteSection';
import { VisitFooterSection } from './components/VisitFooterSection';
import { BagDrawer } from './components/BagDrawer';
import { FlyingShoeOverlay } from './components/FlyingShoeOverlay';

export function App() {
  const [, setLoaderDone] = useState(false);
  const [activeCategory, setActiveCategory] = useState<'all' | ShoeCategory>('all');
  const [activeSizeFilter, setActiveSizeFilter] = useState<number | null>(null);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);

  return (
    <BagProvider>
      <ShoeboxLoader onComplete={() => setLoaderDone(true)} />
      <Header />
      <main>
        <HeroTurntable onSelectShoeForQuickView={(p) => setQuickViewProduct(p)} />
        <WhereHeadedSection onFilterCategory={(cat) => setActiveCategory(cat)} />
        <WhatsInsideSection />
        <FitCheckSection onFilterBySize={(uk) => setActiveSizeFilter(uk)} />
        <ShopGridSection
          activeCategory={activeCategory}
          onCategoryChange={setActiveCategory}
          activeSizeFilter={activeSizeFilter}
          onClearSizeFilter={() => setActiveSizeFilter(null)}
          quickViewProduct={quickViewProduct}
          onOpenQuickView={(p) => setQuickViewProduct(p)}
          onCloseQuickView={() => setQuickViewProduct(null)}
        />
        <DeliveryRouteSection />
        <VisitFooterSection />
      </main>
      <BagDrawer />
      <FlyingShoeOverlay />
    </BagProvider>
  );
}

export default App;
