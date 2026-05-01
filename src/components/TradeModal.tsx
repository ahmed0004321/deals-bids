import React from 'react';
import { X, Send } from 'lucide-react';
import styles from './TradeModal.module.css';

interface TradeModalProps {
  isOpen: boolean;
  onClose: () => void;
  productName: string;
}

export const TradeModal: React.FC<TradeModalProps> = ({ isOpen, onClose, productName }) => {
  if (!isOpen) return null;

  return (
    <div className={styles.overlay} onClick={onClose}>
      <div className={`${styles.modal} glass`} onClick={(e) => e.stopPropagation()}>
        <div className={styles.header}>
          <h2>Propose Trade</h2>
          <button className={styles.closeBtn} onClick={onClose}><X size={20} /></button>
        </div>
        
        <div className={styles.content}>
          <p className={styles.desc}>
            You are proposing a trade for <strong>{productName}</strong>. 
            Describe what you have to offer in exchange.
          </p>
          
          <div className={styles.field}>
            <label>What's your offer?</label>
            <textarea placeholder="Specify brand, model, scale, and condition..." className={styles.textarea}></textarea>
          </div>
          
          <div className={styles.field}>
            <label>Estimated Value ($)</label>
            <input type="number" placeholder="1000" className={styles.input} />
          </div>

          <button className="btn btn-primary btn-full" onClick={onClose}>
            <Send size={16} />
            Send Proposal
          </button>
        </div>
      </div>
    </div>
  );
};
