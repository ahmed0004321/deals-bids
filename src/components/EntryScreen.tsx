'use client';

import React, { useState, useEffect } from 'react';
import styles from './EntryScreen.module.css';

export const EntryScreen: React.FC = () => {
  const [isVisible, setIsVisible] = useState(true);
  const [shouldRender, setShouldRender] = useState(false);

  useEffect(() => {
    // Check if splash has been shown in this session
    const hasShown = sessionStorage.getItem('dycast-entry-shown');
    if (!hasShown) {
      setShouldRender(true);
    } else {
      setIsVisible(false);
      setShouldRender(false);
    }
  }, []);

  const handleDismiss = () => {
    setIsVisible(false);
    sessionStorage.setItem('dycast-entry-shown', 'true');
    setTimeout(() => setShouldRender(false), 800); // Wait for fade out
  };

  useEffect(() => {
    if (shouldRender) {
      const timer = setTimeout(() => {
        // Auto dismiss after 3.5 seconds if they don't click skip
        if (isVisible) handleDismiss();
      }, 3500);
      return () => clearTimeout(timer);
    }
  }, [shouldRender, isVisible]);

  if (!shouldRender) return null;

  return (
    <div className={`${styles.overlay} ${!isVisible ? styles.fadeOut : ''}`}>
      <div className={styles.logoContainer}>
        <div className={styles.logoGlow}></div>
        <div className={styles.dcLogo}>
          <span className={styles.dcText}>DC</span>
          <div className={styles.slashes}>
            <div className={styles.slash}></div>
            <div className={styles.slash}></div>
          </div>
        </div>
      </div>
      
      <h1 className={styles.title}>D Y C A S T</h1>
      <p className={styles.slogan}>COLLECT. TRADE. DOMINATE.</p>
      
      <button className={styles.skipBtn} onClick={handleDismiss}>
        SKIP
      </button>
    </div>
  );
};
