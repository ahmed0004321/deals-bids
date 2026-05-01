'use client';

import React from 'react';
import Link from 'next/link';
import { Bell, Search, Sun, Moon } from 'lucide-react';
import { useTheme } from './ThemeProvider';
import styles from './Navbar.module.css';

export const Navbar: React.FC = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <div className={styles.wrapper}>
      {/* Red Ticker */}
      <div className="ticker">
         ⚡ LIVE AUCTION: FERRARI 250 GTO 1:18 | ENDS IN 00:15:43 | CURRENT BID: $4,500 <span style={{ textDecoration: 'underline', marginLeft: '12px', cursor: 'pointer' }}>VIEW ROOM</span>
      </div>

      <nav className={styles.nav}>
        <div className={styles.navContent}>
          <Link href="/" className={styles.logo}>
            <span className={styles.logoRed}>/</span> DEALS<span style={{ color: 'var(--primary)' }}>&</span>BIDS
          </Link>
          
          <div className={styles.navLinks}>
            <Link href="/marketplace" className={styles.navLink}>MARKETPLACE</Link>
            <Link href="/marketplace" className={styles.navLink}>
              AUCTIONS <span className={styles.liveIndicator}><span className={styles.liveDot}></span>LIVE</span>
            </Link>
            <Link href="/marketplace" className={styles.navLink}>TRADES</Link>
            <Link href="/dashboard" className={styles.navLink}>COLLECTIONS</Link>
          </div>
          
          {/* Search */}
          <div className={styles.searchBar}>
            <Search size={16} className={styles.searchIcon} />
            <input type="text" placeholder="Search models, brands, or users..." className={styles.searchInput} />
            <button className={styles.searchBtn}>SEARCH</button>
          </div>

          {/* Actions */}
          <div className={styles.actions}>
            <button className={styles.iconBtn} onClick={toggleTheme} title="Toggle Theme">
              {theme === 'black' ? <Sun size={20} /> : <Moon size={20} />}
            </button>
            <button className={styles.iconBtn}>
              <Bell size={20} />
              <span className={styles.dot}></span>
            </button>
            <Link href="/dashboard" className={styles.user}>
              <img src={`https://ui-avatars.com/api/?name=Enzo+Ferrari&background=e31b23&color=fff`} alt="User" className={styles.avatar} />
            </Link>
            <button className="btn btn-primary" style={{ padding: '8px 16px', fontSize: '11px' }}>
              + LIST ITEM
            </button>
          </div>
        </div>
      </nav>
      
    </div>
  );
};
