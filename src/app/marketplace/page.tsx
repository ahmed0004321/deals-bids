'use client';

import { useState, useMemo } from 'react';
import { Navbar } from '@/components/Navbar';
import { ProductCard } from '@/components/ProductCard';
import { TradeModal } from '@/components/TradeModal';
import { Search, ChevronDown, RotateCcw } from 'lucide-react';
import styles from './page.module.css';

const PRODUCTS = [
  {
    id: '1',
    name: 'Ferrari LaFerrari Aperta - Rosso Corsa Edition',
    brand: 'BBR Models',
    scale: '1:18',
    condition: 'Excellent',
    currentBid: 650,
    timeLeft: '42M 15S',
    listingType: 'Auction' as const,
    tag: { text: 'ENDING SOON', type: 'yellow' as const },
    imageUrl: 'https://storage.googleapis.com/banani-generated-images/generated-images/9e53e2a6-62e0-4274-a1ac-f0457056fbda.jpg'
  },
  {
    id: '2',
    name: 'Porsche 911 GT3 RS (992) - Matte Black Exclusive',
    brand: 'Tarmac Works',
    scale: '1:43',
    condition: 'Mint in Box (MIB)',
    price: 45,
    listingType: 'BuyItNow' as const,
    tag: { text: 'HOT', type: 'red' as const },
    imageUrl: 'https://storage.googleapis.com/banani-generated-images/generated-images/fe4bf7c2-2250-4819-8f12-dc8bf8509106.jpg'
  },
  {
    id: '3',
    name: 'McLaren P1 Volcano Orange - Signature Series',
    brand: 'AutoArt',
    scale: '1:18',
    condition: 'Excellent',
    seekingTradeFor: 'F40 LM ORENZO',
    listingType: 'Trade' as const,
    tag: { text: 'TRADE ONLY', type: 'gray' as const },
    imageUrl: 'https://storage.googleapis.com/banani-generated-images/generated-images/8c018e5e-ade8-46b7-8d3d-58fb9189cfb8.jpg'
  },
  {
    id: '4',
    name: 'Ford GT40 Mk I - Gulf Oil Livery (Le Mans 1968)',
    brand: 'CMC',
    scale: '1:18',
    condition: 'Excellent',
    price: 890,
    listingType: 'BuyItNow' as const,
    imageUrl: 'https://storage.googleapis.com/banani-generated-images/generated-images/9e53e2a6-62e0-4274-a1ac-f0457056fbda.jpg'
  },
  {
    id: '5',
    name: 'Aston Martin DB5 - Silver Birch',
    brand: 'Minichamps',
    scale: '1:43',
    condition: 'Mint in Box (MIB)',
    currentBid: 120,
    timeLeft: '6D 14H',
    listingType: 'Auction' as const,
    tag: { text: 'AUCTION', type: 'yellow' as const },
    imageUrl: 'https://storage.googleapis.com/banani-generated-images/generated-images/fe4bf7c2-2250-4819-8f12-dc8bf8509106.jpg'
  },
  {
    id: '6',
    name: 'Lamborghini Countach LP400 - White',
    brand: 'Kyosho',
    scale: '1:18',
    condition: 'Excellent',
    currentBid: 310,
    listingType: 'Sold' as const,
    tag: { text: 'SOLD', type: 'gray' as const },
    imageUrl: 'https://storage.googleapis.com/banani-generated-images/generated-images/8c018e5e-ade8-46b7-8d3d-58fb9189cfb8.jpg'
  }
];

export default function Marketplace() {
  // Filters State
  const [selectedTypes, setSelectedTypes] = useState<string[]>(['Buy It Now', 'Live Auctions']);
  const [selectedScale, setSelectedScale] = useState<string>('1:18');
  const [selectedBrands, setSelectedBrands] = useState<string[]>(['AutoArt', 'BBR Models']);
  const [selectedConditions, setSelectedConditions] = useState<string[]>(['Excellent']);

  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState('');

  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter(p => {
      const typeMatch = (selectedTypes.includes('Buy It Now') && p.listingType === 'BuyItNow') ||
                       (selectedTypes.includes('Live Auctions') && p.listingType === 'Auction') ||
                       (selectedTypes.includes('Trades Accepted') && p.listingType === 'Trade') ||
                       (selectedTypes.length === 0);
      
      const scaleMatch = !selectedScale || p.scale === selectedScale;
      const brandMatch = selectedBrands.length === 0 || selectedBrands.includes(p.brand);
      const conditionMatch = selectedConditions.length === 0 || selectedConditions.includes(p.condition);

      return typeMatch && scaleMatch && brandMatch && conditionMatch;
    });
  }, [selectedTypes, selectedScale, selectedBrands, selectedConditions]);

  const toggleFilter = (set: React.Dispatch<React.SetStateAction<string[]>>, val: string) => {
    set(prev => prev.includes(val) ? prev.filter(v => v !== val) : [...prev, val]);
  };

  const handleAction = (name: string, type: string) => {
    if (type === 'Trade') {
      setSelectedProduct(name);
      setIsModalOpen(true);
    } else {
      alert(`${type} action triggered for ${name}`);
    }
  };

  return (
    <main className={styles.main}>
      <Navbar />

      {/* Header Section */}
      <section className={styles.header}>
        <div className={styles.headerContent}>
          <div className={styles.preTitle}><span className={styles.redSlash}>/</span> THE GRID MARKETPLACE</div>
          <h1 className={styles.title}>
            FIND YOUR NEXT <br />
            <span className={styles.textRed}>MASTERPIECE</span>
          </h1>
          <p className={styles.subtitle}>
             Browse the world's most curated collection of scale models. 
             Filter by scale, brand, or condition to find exactly what your garage is missing.
          </p>
        </div>
      </section>

      {/* Main Content Layout */}
      <div className={styles.container}>
        {/* Sidebar Filters */}
        <aside className={styles.sidebar}>
          <div className={styles.sidebarHeader}>
            <h3><span className={styles.redSlash}>/</span> FILTERS</h3>
            <button className={styles.resetBtn} onClick={() => {
              setSelectedTypes([]); setSelectedScale('1:18'); setSelectedBrands([]); setSelectedConditions([]);
            }}>
              <RotateCcw size={12} /> RESET
            </button>
          </div>

          {/* Listing Type */}
          <div className={styles.filterSection}>
            <h4 className={styles.filterLabel}>LISTING TYPE</h4>
            {['Buy It Now', 'Live Auctions', 'Trades Accepted'].map(t => (
              <label key={t} className={styles.checkboxLabel}>
                <div className={styles.checkboxWrapper}>
                  <input 
                    type="checkbox" 
                    checked={selectedTypes.includes(t)} 
                    onChange={() => toggleFilter(setSelectedTypes, t)} 
                  />
                  <div className={styles.customCheckbox}></div>
                </div>
                <span className={styles.checkboxText}>{t}</span>
              </label>
            ))}
          </div>

          {/* Scale */}
          <div className={styles.filterSection}>
            <h4 className={styles.filterLabel}>SCALE</h4>
            <div className={styles.scaleGrid}>
              {['1:18', '1:43', '1:64', '1:12'].map(s => (
                <button 
                  key={s} 
                  className={`${styles.scaleBtn} ${selectedScale === s ? styles.activeScale : ''}`}
                  onClick={() => setSelectedScale(s)}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          {/* Brand */}
          <div className={styles.filterSection}>
            <h4 className={styles.filterLabel}>BRAND</h4>
            {['AutoArt', 'BBR Models', 'CMC', 'Kyosho', 'Minichamps'].map(b => (
              <label key={b} className={styles.checkboxLabel}>
                 <div className={styles.checkboxWrapper}>
                  <input 
                    type="checkbox" 
                    checked={selectedBrands.includes(b)} 
                    onChange={() => toggleFilter(setSelectedBrands, b)} 
                  />
                  <div className={styles.customCheckbox}></div>
                </div>
                <span className={styles.checkboxText}>{b}</span>
              </label>
            ))}
            <button className={styles.showMore}>+ SHOW 24 MORE</button>
          </div>

          {/* Condition */}
          <div className={styles.filterSection}>
            <h4 className={styles.filterLabel}>CONDITION</h4>
            {['Mint in Box (MIB)', 'Excellent', 'Used / Loose'].map(c => (
              <label key={c} className={styles.checkboxLabel}>
                 <div className={styles.checkboxWrapper}>
                  <input 
                    type="checkbox" 
                    checked={selectedConditions.includes(c)} 
                    onChange={() => toggleFilter(setSelectedConditions, c)} 
                  />
                  <div className={styles.customCheckbox}></div>
                </div>
                <span className={styles.checkboxText}>{c}</span>
              </label>
            ))}
          </div>
        </aside>

        {/* Product Feed */}
        <section className={styles.feed}>
          <div className={styles.feedHeader}>
             <div className={styles.resultsCount}>
                SHOWING <strong>{filteredProducts.length}</strong> MODELS
             </div>
             <div className={styles.sort}>
                <span>SORT BY:</span>
                <button className={styles.sortBtn}>
                  ENDING SOONEST <ChevronDown size={14} />
                </button>
             </div>
          </div>

          <div className={styles.grid}>
            {filteredProducts.map(p => (
              <ProductCard 
                key={p.id} 
                {...p} 
                onAction={() => handleAction(p.name, p.listingType)} 
              />
            ))}
          </div>
        </section>
      </div>

      <TradeModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        productName={selectedProduct} 
      />
    </main>
  );
}
