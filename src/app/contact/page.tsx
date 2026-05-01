import { Navbar } from '@/components/Navbar';
import styles from './page.module.css';
import { Mail, MessageCircle, MapPin, ChevronRight, Send } from 'lucide-react';

export default function Contact() {
  return (
    <main className={styles.main}>
      <Navbar />
      
      <div className={styles.header}>
        <div className={styles.headerContent}>
          <div className={styles.preTitle}><span className={styles.redSlash}>/</span> CONTACT THE PIT WALL</div>
          <h1 className={styles.title}>DIRECT <span className={styles.textRed}>COMMS</span></h1>
          <p className={styles.subtitle}>
            Connect with our specialists for model verification, trade mediation, or market inquiries.
          </p>
        </div>
      </div>

      <div className={styles.container}>
        <div className={styles.grid}>
          <div className={styles.infoCol}>
            <div className={styles.infoCard}>
              <div className={styles.infoIcon}><Mail size={20} /></div>
              <div className={styles.infoText}>
                <div className={styles.infoLabel}>ENCRYPTED EMAIL</div>
                <div className={styles.infoValue}>support@dealsandbids.com</div>
              </div>
            </div>
            
            <div className={styles.infoCard}>
              <div className={styles.infoIcon}><MessageCircle size={20} /></div>
              <div className={styles.infoText}>
                <div className={styles.infoLabel}>SECURE CHAT</div>
                <div className={styles.infoValue}>Live Mon—Fri, 09:00—18:00 CEST</div>
              </div>
            </div>
            
            <div className={styles.infoCard}>
              <div className={styles.infoIcon}><MapPin size={20} /></div>
              <div className={styles.infoText}>
                <div className={styles.infoLabel}>OPERATIONS HUB</div>
                <div className={styles.infoValue}>Modena, Italy — The Heart of Performance</div>
              </div>
            </div>

            <div className={styles.socialPrompt}>
               <div className={styles.promptLabel}>SOCIAL CHANNELS</div>
               <div className={styles.socialLinks}>
                 <a href="#">INSTAGRAM</a>
                 <a href="#">DISCORD</a>
                 <a href="#">TWITTER</a>
               </div>
            </div>
          </div>

          <div className={styles.formCol}>
            <div className={styles.formCard}>
              <div className={styles.formHeader}>
                <h2 className={styles.formTitle}>TRANSMIT MESSAGE</h2>
                <p className={styles.formSubtitle}>Expected response time: 24h</p>
              </div>
              
              <div className={styles.formBody}>
                <div className={styles.inputGroup}>
                  <label className={styles.label}>FULL NAME</label>
                  <input type="text" placeholder="Enzo Ferrari" className={styles.input} />
                </div>
                
                <div className={styles.inputGroup}>
                  <label className={styles.label}>EMAIL ADDRESS</label>
                  <input type="email" placeholder="enzo@ferrari.it" className={styles.input} />
                </div>
                
                <div className={styles.inputGroup}>
                  <label className={styles.label}>NATURE OF INQUIRY</label>
                  <select className={styles.select}>
                    <option>Model Verification</option>
                    <option>Trade Dispute</option>
                    <option>Acquisitions</option>
                    <option>General Support</option>
                  </select>
                </div>
                
                <div className={styles.inputGroup}>
                  <label className={styles.label}>MESSAGE</label>
                  <textarea placeholder="Specify model, scale, and serial if applicable..." className={styles.textarea}></textarea>
                </div>
                
                <button className={styles.submitBtn}>
                  SEND MESSAGE <Send size={16} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
