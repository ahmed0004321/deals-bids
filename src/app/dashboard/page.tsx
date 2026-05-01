import { Navbar } from '@/components/Navbar';
import styles from './page.module.css';
import { Gavel, Heart, Repeat, LayoutGrid, Settings, LogOut, ChevronRight, TrendingUp } from 'lucide-react';
import { ProductCard } from '@/components/ProductCard';

const ACTIVE_BIDS = [
  {
    id: 'b1',
    name: 'Ferrari F40 LM - Rosso Corsa',
    brand: 'BBR Models',
    scale: '1:18',
    condition: 'MIB',
    currentBid: 1250,
    listingType: 'Auction' as const,
    tag: { text: 'HIGH BIDDER', type: 'red' as const },
    imageUrl: 'https://storage.googleapis.com/banani-generated-images/generated-images/9e53e2a6-62e0-4274-a1ac-f0457056fbda.jpg'
  },
  {
    id: 'b2',
    name: 'Porsche 911 (992) GT3 RS',
    brand: 'AutoArt',
    scale: '1:18',
    condition: 'Excellent',
    currentBid: 420,
    listingType: 'Auction' as const,
    tag: { text: 'OUTBID', type: 'yellow' as const },
    imageUrl: 'https://storage.googleapis.com/banani-generated-images/generated-images/fe4bf7c2-2250-4819-8f12-dc8bf8509106.jpg'
  }
];

export default function Dashboard() {
  return (
    <main className={styles.main}>
      <Navbar />
      
      <div className={styles.container}>
        {/* Profile Sidebar */}
        <aside className={styles.sidebar}>
          <div className={styles.profileCard}>
            <div className={styles.avatar}>EF</div>
            <div className={styles.profileInfo}>
              <div className={styles.profileName}>Enzo Ferrari</div>
              <div className={styles.profileRole}>PRO COLLECTOR</div>
            </div>
          </div>

          <nav className={styles.nav}>
            <div className={`${styles.navItem} ${styles.active}`}>
              <LayoutGrid size={18} /> OVERVIEW
            </div>
            <div className={styles.navItem}>
              <Gavel size={18} /> ACTIVE BIDS <span className={styles.navBadge}>2</span>
            </div>
            <div className={styles.navItem}>
              <Heart size={18} /> WATCHLIST <span className={styles.navBadge}>14</span>
            </div>
            <div className={styles.navItem}>
              <Repeat size={18} /> PENDING TRADES <span className={styles.navBadge}>3</span>
            </div>
            <div className={styles.navItem}>
              <Settings size={18} /> GARAGE SETTINGS
            </div>
            <div className={styles.divider}></div>
            <div className={styles.navItemLogout}>
              <LogOut size={18} /> LOGOUT
            </div>
          </nav>
        </aside>

        {/* Main Dashboard Area */}
        <section className={styles.content}>
          <div className={styles.header}>
            <div>
              <div className={styles.preTitle}><span className={styles.redSlash}>/</span> PIT WALL SESSION</div>
              <h1 className={styles.title}>GARAGE <span className={styles.textRed}>OVERVIEW</span></h1>
            </div>
            <button className="btn btn-primary">LIST NEW MODEL</button>
          </div>

          <div className={styles.statsGrid}>
            <div className={styles.statCard}>
              <div className={styles.statIcon}><Gavel size={20} /></div>
              <div className={styles.statInfo}>
                <div className={styles.statLabel}>BIDS IN FLIGHT</div>
                <div className={styles.statValue}>02</div>
              </div>
            </div>
            <div className={styles.statCard}>
              <div className={styles.statIcon}><TrendingUp size={20} /></div>
              <div className={styles.statInfo}>
                <div className={styles.statLabel}>PORTFOLIO VALUE</div>
                <div className={styles.statValue}>$12,740</div>
              </div>
            </div>
            <div className={styles.statCard}>
              <div className={styles.statIcon}><Repeat size={20} /></div>
              <div className={styles.statInfo}>
                <div className={styles.statLabel}>PENDING SWAPS</div>
                <div className={styles.statValue}>03</div>
              </div>
            </div>
          </div>

          <div className={styles.sectionHeader}>
            <h2 className={styles.sectionTitle}>ACTIVE ENGAGEMENTS</h2>
            <div className={styles.viewLink}>VIEW FULL HISTORY <ChevronRight size={14} /></div>
          </div>

          <div className={styles.grid}>
            {ACTIVE_BIDS.map(p => (
              <ProductCard key={p.id} {...p} />
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
