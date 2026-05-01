import { Navbar } from '@/components/Navbar';
import styles from './page.module.css';
import { Lock, Mail, ArrowRight, UserPlus } from 'lucide-react';
import Link from 'next/link';

export default function Login() {
  return (
    <main className={styles.main}>
      <Navbar />
      
      <div className={styles.background}></div>

      <div className={styles.content}>
        <div className={styles.loginCard}>
          <div className={styles.loginHeader}>
            <div className={styles.preTitle}><span className={styles.redSlash}>/</span> AUTHENTICATION REQUIRED</div>
            <h1 className={styles.title}>ACCESS <span className={styles.textRed}>HUB</span></h1>
            <p className={styles.subtitle}>Enter your credentials to access the collector's pit wall.</p>
          </div>
          
          <div className={styles.formBody}>
            <div className={styles.inputGroup}>
              <label className={styles.label}>COLLECTOR IDENTITY (EMAIL)</label>
              <div className={styles.inputWrapper}>
                <Mail size={16} className={styles.inputIcon} />
                <input type="email" placeholder="collector@grid.com" className={styles.input} />
              </div>
            </div>
            
            <div className={styles.inputGroup}>
              <div className={styles.labelRow}>
                <label className={styles.label}>SECURE PASSPHRASE</label>
                <a href="#" className={styles.forgot}>RECOVER?</a>
              </div>
              <div className={styles.inputWrapper}>
                <Lock size={16} className={styles.inputIcon} />
                <input type="password" placeholder="••••••••" className={styles.input} />
              </div>
            </div>

            <div className={styles.rememberRow}>
              <label className={styles.checkboxContainer}>
                <input type="checkbox" />
                <span className={styles.checkmark}></span>
                <span className={styles.checkboxText}>PERSIST SESSION</span>
              </label>
            </div>

            <button className={styles.submitBtn}>
              ESTABLISH CONNECTION <ArrowRight size={18} />
            </button>
          </div>
          
          <div className={styles.loginFooter}>
            <p>NEW TO THE GRID? <Link href="#" className={styles.joinLink}>JOIN THE CLUB</Link></p>
          </div>
        </div>

        <div className={styles.sideInfo}>
           <div className={styles.infoBadge}>ESTABLISHED 2026</div>
           <h2 className={styles.sideTitle}>THE GRID <br />IS WAITING.</h2>
           <p className={styles.sideText}>
             Manage your garage, track your bids, and negotiate trades in real-time.
           </p>
        </div>
      </div>
    </main>
  );
}
