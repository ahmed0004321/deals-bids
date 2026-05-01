import { Navbar } from '@/components/Navbar';
import styles from './page.module.css';
import { ChevronRight, ShieldCheck, Globe, Award } from 'lucide-react';

export default function About() {
  return (
    <main className={styles.main}>
      <Navbar />
      
      <section className={styles.hero}>
        <div className={styles.heroContent}>
          <div className={styles.preTitle}><span className={styles.redSlash}>/</span> OUR HERITAGE</div>
          <h1 className={styles.title}>THE <span className={styles.textRed}>GRID</span> PHILOSOPHY</h1>
          <p className={styles.subtitle}>
             Born in Modena, raised on the global stage. We are the digital pit lane for the world's most serious automotive miniature collectors.
          </p>
        </div>
      </section>

      <section className={styles.container}>
        <div className={styles.grid}>
          <div className={styles.textCol}>
            <h2 className={styles.sectionTitle}>BEYOND THE CLASSIFIEDS</h2>
            <p className={styles.bodyText}>
              Deals&Bids wasn't built to be another auction site. It was built to be a standard. 
              We believe that 1:18 and 1:43 masterpieces deserve a platform that matches their level of engineering.
              From die-cast to resin, from CMC to BBR, we provide the trust and technical tools required to manage a world-class garage.
            </p>
            
            <div className={styles.valueGrid}>
              <div className={styles.valueItem}>
                <ShieldCheck className={styles.valueIcon} size={24} />
                <div>
                  <h4 className={styles.valueTitle}>VERIFIED PROVENANCE</h4>
                  <p className={styles.valueText}>Every listing is vetted for accuracy and collector-grade condition.</p>
                </div>
              </div>
              
              <div className={styles.valueItem}>
                <Globe className={styles.valueIcon} size={24} />
                <div>
                  <h4 className={styles.valueTitle}>GLOBAL CIRCLE</h4>
                  <p className={styles.valueText}>Connecting collectors from Tokyo to Maranello in a single trade hub.</p>
                </div>
              </div>
              
              <div className={styles.valueItem}>
                <Award className={styles.valueIcon} size={24} />
                <div>
                  <h4 className={styles.valueTitle}>CURATED EXCELLENCE</h4>
                  <p className={styles.valueText}>A focus on premium brands and limited-run historical iterations.</p>
                </div>
              </div>
            </div>
          </div>
          
          <div className={styles.imageCol}>
            <div className={styles.imageWrapper}>
              <div className={styles.glassLabel}>MODENA OPS CENTRE</div>
              <img src="https://storage.googleapis.com/banani-generated-images/generated-images/fe4bf7c2-2250-4819-8f12-dc8bf8509106.jpg" alt="Heritage" />
            </div>
          </div>
        </div>
      </section>

      <section className={styles.statsSection}>
        <div className={styles.statLine}></div>
        <div className={styles.statsGrid}>
          <div className={styles.statBox}>
            <div className={styles.statVal}>2026</div>
            <div className={styles.statLab}>ESTABLISHED</div>
          </div>
          <div className={styles.statBox}>
            <div className={styles.statVal}>85k+</div>
            <div className={styles.statLab}>TRADES MEDIATED</div>
          </div>
          <div className={styles.statBox}>
            <div className={styles.statVal}>142</div>
            <div className={styles.statLab}>COUNTRIES ACTIVE</div>
          </div>
          <div className={styles.statBox}>
            <div className={styles.statVal}>100%</div>
            <div className={styles.statLab}>COLLECTOR FOCUS</div>
          </div>
        </div>
      </section>
    </main>
  );
}
