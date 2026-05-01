'use client';

import React from 'react';
import { Navbar } from '@/components/Navbar';
import { ProductCard } from '@/components/ProductCard';
import Link from 'next/link';
import { LayoutGrid, Gavel, Repeat, ChevronRight } from 'lucide-react';
import styles from './page.module.css';

const TRENDING_AUCTIONS = [
  {
    id: 't1',
    name: 'Porsche 911 (991) GT3 RS - Lizard Green',
    brand: 'AUTOart',
    scale: '1:18',
    condition: 'Mint',
    currentBid: 485,
    timeLeft: '00:12:42',
    listingType: 'Auction' as const,
    tag: { text: 'ENDING SOON', type: 'yellow' as const },
    imageUrl: 'https://storage.googleapis.com/banani-generated-images/generated-images/fe4bf7c2-2250-4819-8f12-dc8bf8509106.jpg'
  },
  {
    id: 't2',
    name: 'Ferrari F40 Competizione - Le Mans',
    brand: 'Kyosho',
    scale: '1:18',
    condition: 'Used',
    currentBid: 850,
    timeLeft: '04:22:15',
    listingType: 'Auction' as const,
    tag: { text: 'HOT', type: 'red' as const },
    imageUrl: 'https://storage.googleapis.com/banani-generated-images/generated-images/9e53e2a6-62e0-4274-a1ac-f0457056fbda.jpg'
  },
  {
    id: 't3',
    name: 'Nissan Skyline GT-R (R34) V-Spec II',
    brand: 'Ignition Model',
    scale: '1:18',
    condition: 'Mint',
    currentBid: 320,
    timeLeft: '12:05:08',
    listingType: 'Auction' as const,
    imageUrl: 'https://storage.googleapis.com/banani-generated-images/generated-images/fe4bf7c2-2250-4819-8f12-dc8bf8509106.jpg'
  },
  {
    id: 't4',
    name: 'McLaren F1 Road Car - Magnesium Silver',
    brand: 'Minichamps',
    scale: '1:18',
    condition: 'Mint',
    currentBid: 610,
    timeLeft: '00:45:12',
    listingType: 'Auction' as const,
    tag: { text: 'ENDING SOON', type: 'yellow' as const },
    imageUrl: 'https://storage.googleapis.com/banani-generated-images/generated-images/8c018e5e-ade8-46b7-8d3d-58fb9189cfb8.jpg'
  }
];

const FRESH_GRID = [
  {
    id: 'f1',
    name: 'Ferrari 488 Pista - Rosso Corsa',
    brand: 'BBR',
    scale: '1:18',
    condition: 'Mint',
    price: 550,
    listingType: 'BuyItNow' as const,
    imageUrl: 'https://storage.googleapis.com/banani-generated-images/generated-images/9e53e2a6-62e0-4274-a1ac-f0457056fbda.jpg'
  },
  {
    id: 'f2',
    name: 'Mercedes-Benz 300 SLR Uhlenhaut Coupe',
    brand: 'CMC',
    scale: '1:18',
    condition: 'Used',
    seekingTradeFor: 'High-end 1:18',
    listingType: 'Trade' as const,
    imageUrl: 'https://storage.googleapis.com/banani-generated-images/generated-images/8c018e5e-ade8-46b7-8d3d-58fb9189cfb8.jpg'
  },
  {
    id: 'f3',
    name: 'Pagani Zonda F - Full Carbon Fiber',
    brand: 'Almost Real',
    scale: '1:18',
    condition: 'Mint',
    price: 380,
    listingType: 'BuyItNow' as const,
    imageUrl: 'https://storage.googleapis.com/banani-generated-images/generated-images/fe4bf7c2-2250-4819-8f12-dc8bf8509106.jpg'
  },
  {
    id: 'f4',
    name: 'Lamborghini Aventador SVJ - Viola Pasifae',
    brand: 'AUTOart',
    scale: '1:18',
    condition: 'Mint',
    price: 420,
    listingType: 'BuyItNow' as const,
    imageUrl: 'https://storage.googleapis.com/banani-generated-images/generated-images/8c018e5e-ade8-46b7-8d3d-58fb9189cfb8.jpg'
  }
];

export default function Home() {
  return (
    <main className={styles.main}>
      <Navbar />

      {/* Hero Section */}
      <section className={styles.hero}>
        <div className={styles.heroOverlay}></div>
        <div className={styles.heroHeader}>
           <div className={styles.premiumBadge}>
             <span className={styles.liveDot}></span> PREMIUM COLLECTOR MARKETPLACE
           </div>
           <h1 className={styles.heroTitle}>
             TRADE.<br />
             COLLECT.<br />
             <span className={styles.heroTitleRed}>DOMINATE.</span>
           </h1>
           <p className={styles.heroSubtitle}>
             The exclusive marketplace for serious die-cast collectors. Buy, sell, trade, and bid on the world's most sought-after miniature masterpieces.
           </p>
           <div className={styles.heroActions}>
             <button className="btn btn-outline" style={{ background: '#fff', color: '#000', border: 'none' }}>BROWSE ALL</button>
             <button className="btn btn-primary">LIVE AUCTIONS</button>
             <button className="btn btn-outline" style={{ background: 'rgba(255,255,255,0.1)', backdropFilter: 'blur(10px)' }}>OPEN TRADES</button>
           </div>
           
           <div className={styles.heroStats}>
             <div className={styles.hStat}>
               <div className={styles.hStatLabel}>ACTIVE AUCTIONS</div>
               <div className={styles.hStatValue}>184</div>
             </div>
             <div className={styles.hStat}>
               <div className={styles.hStatLabel}>LISTING VOLUME</div>
               <div className={styles.hStatValue}>92</div>
             </div>
             <div className={styles.hStat}>
               <div className={styles.hStatLabel}>OPEN TRADES NOW</div>
               <div className={styles.hStatValue}>31</div>
             </div>
           </div>
        </div>
      </section>

      {/* Trending Auctions */}
      <section className={styles.section}>
        <div className={styles.sectionHeader}>
          <div>
            <div className={styles.sectionPreTitle}><span className={styles.redSlash}>/</span> TRENDING NOW</div>
            <h2 className={styles.sectionTitle}>TRENDING AUCTIONS</h2>
            <p className={styles.sectionSubtitle}>The most heated battles on the grid right now. Fast closing listings, premium scales, and collector grade condition.</p>
          </div>
          <div className={styles.viewAll}>VIEW ALL <ChevronRight size={14} /></div>
        </div>
        <div className={styles.grid}>
          {TRENDING_AUCTIONS.map(p => (
            <ProductCard key={p.id} {...p} />
          ))}
        </div>
      </section>

      {/* Fresh on the Grid */}
      <section className={styles.section}>
        <div className={styles.sectionHeader}>
          <div>
            <div className={styles.sectionPreTitle}><span className={styles.redSlash}>/</span> NEW ARRIVALS</div>
            <h2 className={styles.sectionTitle}>FRESH ON THE GRID</h2>
            <p className={styles.sectionSubtitle}>Latest sales and trade offers from the community. From sealed collector grade pieces to serious swap opportunities.</p>
          </div>
          <div className={styles.viewAll}>VIEW ALL <ChevronRight size={14} /></div>
        </div>
        <div className={styles.grid}>
          {TRENDING_AUCTIONS.map(p => (
            <ProductCard key={p.id} {...p} />
          ))}
        </div>
      </section>

      {/* Built for Serious Collectors */}
      <section className={styles.section}>
        <div className={styles.featureHeader}>
          <div className={styles.sectionPreTitle}><span className={styles.redSlash}>/</span> CLUB ADVANTAGE</div>
          <h2 className={styles.sectionTitle} style={{ fontSize: '42px' }}>BUILT FOR SERIOUS COLLECTORS</h2>
          <p className={styles.sectionSubtitle}>Management utility for your garage, verified seller trust, trade matching, and auction data that feels closer to a pit wall than a classifieds page.</p>
        </div>
        
        <div className={styles.featureGrid}>
          <div className={styles.featureCard}>
            <div className={styles.featureLabel}><span className={styles.redSlash}>/</span> MARKET PULSE</div>
            <h3 className={styles.featureTitle}>TRACK THE GRID BEFORE THE HAMMER DROPS</h3>
            <div className={styles.featureStats}>
              <div className={styles.fStat}>
                <div className={styles.fStatValue}>2.4x</div>
                <div className={styles.fStatLabel}>ADOPTION VELOCITY</div>
              </div>
              <div className={styles.fStat}>
                <div className={styles.fStatValue}>87%</div>
                <div className={styles.fStatLabel}>ID REALIZED RATE</div>
              </div>
              <div className={styles.fStat}>
                <div className={styles.fStatValue}>11m</div>
                <div className={styles.fStatLabel}>AVG FINAL BIDS</div>
              </div>
            </div>
          </div>
          
          <div className={styles.featureCard}>
            <div className={styles.featureIcon}><Gavel size={24} /></div>
            <h3 className={styles.featureTitle}>VERIFIED PROVENANCE</h3>
            <p className={styles.featureText}>Detailed collector histories, item views, production year, and seller reputation surfaced up-front.</p>
            <div className={styles.featureLink}>EXPLORE TRUST TOOLS <ChevronRight size={12} /></div>
          </div>
          
          <div className={styles.featureCard}>
            <div className={styles.featureIcon}><Repeat size={24} /></div>
            <h3 className={styles.featureTitle}>SMARTER TRADE MATCHING</h3>
            <div className={styles.featureText}>Attach your latest lists, offer items directly to user wishlists, or view instances you already trade.</div>
            <div className={styles.featureLink}>OPEN TRADE HUB <ChevronRight size={12} /></div>
          </div>
        </div>
      </section>

      {/* Top Garages */}
      <section className={styles.section}>
        <div className={styles.sectionHeader}>
          <div>
            <div className={styles.sectionPreTitle}><span className={styles.redSlash}>/</span> SELLER SPOTLIGHT</div>
            <h2 className={styles.sectionTitle}>TOP GARAGES TO WATCH</h2>
            <p className={styles.sectionSubtitle}>Curated sellers known for rare drops, accurate condition reporting, and collector grade packaging.</p>
          </div>
          <div className={styles.viewAll}>SEE ALL GARAGES <ChevronRight size={14} /></div>
        </div>
        
        <div className={styles.garageGrid}>
          {[
            { name: 'Marco Bellini', loc: 'Modena, Italy', deals: 147, img: 'https://ui-avatars.com/api/?name=MB&background=e31b23&color=fff' },
            { name: 'Yuki Sato', loc: 'Tokyo, Japan', deals: 89, img: 'https://ui-avatars.com/api/?name=YS&background=111&color=fff' },
            { name: 'Rafael Correa', loc: 'Sao Paulo, Brazil', deals: 56, img: 'https://ui-avatars.com/api/?name=RC&background=e31b23&color=fff' }
          ].map((g, i) => (
            <div key={i} className={styles.garageCard}>
              <div className={styles.garageInfo}>
                <img src={g.img} alt={g.name} className={styles.garageAvatar} />
                <div>
                  <div className={styles.garageName}>{g.name}</div>
                  <div className={styles.garageMeta}>{g.loc} • {g.deals} Active Listings • 100% Reputation</div>
                </div>
              </div>
              <p className={styles.garageText}>Known for JDM rarities, exclusive Ignition Models, and rare Autoart color schemes in collector condition.</p>
              <div className={styles.garageActions}>
                <button className="btn btn-primary" style={{ flex: 1, padding: '8px' }}>VIEW GARAGE</button>
                <button className="btn btn-outline" style={{ flex: 1, padding: '8px' }}>NOTIFY ON DROP</button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Collector Journal */}
      <section className={styles.section}>
        <div className={styles.sectionHeader}>
          <div>
            <div className={styles.sectionPreTitle}><span className={styles.redSlash}>/</span> EDITORIAL LINE</div>
            <h2 className={styles.sectionTitle}>COLLECTOR JOURNAL</h2>
            <p className={styles.sectionSubtitle}>A little more context, a little less conduct—guides, drops, and market notes for collectors who know the difference.</p>
          </div>
          <div className={styles.viewAll}>READ ALL STORIES <ChevronRight size={14} /></div>
        </div>
        
        <div className={styles.journalGrid}>
          <div className={styles.journalCard}>
            <div className={styles.journalImg} style={{ backgroundImage: "url('https://storage.googleapis.com/banani-generated-images/generated-images/fe4bf7c2-2250-4819-8f12-dc8bf8509106.jpg')" }}></div>
            <div className={styles.journalContent}>
              <div className={styles.journalTag}>GUIDES</div>
              <h3 className={styles.journalTitle}>How to Grade Mint, Near-Mint, and Display-Only Pieces</h3>
              <p className={styles.journalText}>A deeper check on paint, panel fit, packaging, and limited-run authenticity before you buy or list.</p>
            </div>
          </div>
          <div className={styles.journalCard}>
             <div className={styles.journalImg} style={{ backgroundImage: "url('https://storage.googleapis.com/banani-generated-images/generated-images/9e53e2a6-62e0-4274-a1ac-f0457056fbda.jpg')" }}></div>
             <div className={styles.journalContent}>
              <div className={styles.journalTag}>MARKET DATA</div>
              <h3 className={styles.journalTitle}>Why Sealed 1:18 GT Legends Are Outpacing Modern Hypercars</h3>
              <p className={styles.journalText}>Limited stock, nostalgic, and low condition premiums are shifting how serious buyers prize the grid.</p>
            </div>
          </div>
          <div className={styles.journalCard}>
             <div className={styles.journalImg} style={{ backgroundImage: "url('https://storage.googleapis.com/banani-generated-images/generated-images/8c018e5e-ade8-46b7-8d3d-58fb9189cfb8.jpg')" }}></div>
             <div className={styles.journalContent}>
              <div className={styles.journalTag}>STUDIO TIP</div>
              <h3 className={styles.journalTitle}>Shoot Your Listing Like a Launch Car, Not a Garage Shelf</h3>
              <p className={styles.journalText}>Lighting angles, background materials, and lens choices that make scale models look properly high-spec.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className={styles.ctaBanner}>
        <div className={styles.ctaContent}>
          <div className={styles.ctaPre}><span className={styles.redSlash}>/</span> READY TO LIST?</div>
          <h2 className={styles.ctaTitle}>YOUR GARAGE DESERVES <br />THE MAIN STRAIGHT</h2>
          <p className={styles.ctaText}>Create a premium listing with photo uploads, trade preferences, or auction setup in minutes.</p>
        </div>
        <div className={styles.ctaActions}>
          <button className="btn btn-primary" style={{ padding: '16px 32px' }}>CREATE LISTING</button>
          <button className="btn btn-outline" style={{ border: 'none' }}>VIEW SELLER DASHBOARD</button>
        </div>
      </section>

      {/* Footer */}
      <footer className={styles.footer}>
        <div className={styles.footerContainer}>
          <div className={styles.footerCol}>
            <div className={styles.footerLogo}>DEALS<span>&</span>BIDS</div>
            <p className={styles.footerText}>Premium marketplace for the elite diecast circle. Buy, sell, trade, track, and dominate the rare miniature lane.</p>
            <div className={styles.copyright}>© 2026 Deals&Bids. Premium diecast marketplace.</div>
          </div>
          <div className={styles.footerCol}>
            <h4 className={styles.footerHeading}>MARKETPLACE</h4>
            <div className={styles.footerLinks}>
              <Link href="#">Browse All Wings</Link>
              <Link href="#">Live Auctions</Link>
              <Link href="#">Open Trades</Link>
              <Link href="#">Seller Rankings</Link>
            </div>
          </div>
          <div className={styles.footerCol}>
            <h4 className={styles.footerHeading}>COLLECTOR TOOLS</h4>
            <div className={styles.footerLinks}>
              <Link href="#">Guide Library</Link>
              <Link href="#">Market Data</Link>
              <Link href="#">Archivary</Link>
              <Link href="#">Trade Offers</Link>
            </div>
          </div>
          <div className={styles.footerCol}>
            <h4 className={styles.footerHeading}>CLUB</h4>
            <div className={styles.footerLinks}>
              <Link href="#">Collector Journal</Link>
              <Link href="#">Exhibition Grade</Link>
              <Link href="#">Authentication</Link>
              <Link href="#">Community Standards</Link>
            </div>
          </div>
          <div className={styles.footerCol}>
            <h4 className={styles.footerHeading}>SUPPORT</h4>
            <div className={styles.footerLinks}>
              <Link href="#">Help Center</Link>
              <Link href="#">Shipping & Returns</Link>
              <Link href="#">Seller Protection</Link>
              <Link href="#">Contact</Link>
            </div>
          </div>
        </div>
        <div className={styles.footerTerms}>
          <Link href="#">Terms</Link> • <Link href="#">Privacy</Link> • <Link href="#">Collector Safety</Link> • <Link href="#">Worldwide Shipping</Link>
        </div>
      </footer>
    </main>
  );
}
