import React from 'react';
import styles from './ProductCard.module.css';
import { Heart, Timer, Gavel, ShoppingCart, Repeat, Eye } from 'lucide-react';

interface ProductCardProps {
  id: string;
  name: string;
  brand: string;
  scale: string;
  condition: string;
  price?: number;
  currentBid?: number;
  timeLeft?: string;
  seekingTradeFor?: string;
  imageUrl: string;
  listingType: 'Auction' | 'BuyItNow' | 'Trade' | 'Sold';
  tag?: { text: string; type: 'yellow' | 'red' | 'gray' };
  onAction?: () => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  name,
  brand,
  scale,
  condition,
  price,
  currentBid,
  timeLeft,
  seekingTradeFor,
  imageUrl,
  listingType,
  tag,
  onAction
}) => {
  return (
    <div className={`${styles.card} card`}>
      {/* Top Tag */}
      {tag && (
        <div className={`${styles.tag} badge-${tag.type}`}>
          {tag.type === 'red' ? <span className={styles.tagDot}></span> : <Timer size={12} />}
          {tag.text}
        </div>
      )}
      
      {/* Wishlist Icon */}
      <button className={styles.wishlistBtn}>
        <Heart size={18} />
      </button>

      {/* Image Section */}
      <div className={styles.imageWrapper}>
        <img src={imageUrl} alt={name} className={styles.image} />
      </div>

      {/* Content Section */}
      <div className={styles.content}>
        <div className={styles.meta}>
          <span className={styles.metaItem}>{scale}</span>
          <span className={styles.metaItem}>{brand}</span>
          <span className={styles.metaItem}>{condition}</span>
        </div>
        
        <h3 className={styles.title}>{name}</h3>
        
        {/* Dynamic Section Based on Listing Type */}
        <div className={styles.details}>
          {listingType === 'Auction' && (
            <div className={styles.auctionInfo}>
              <div>
                <div className={styles.label}>TOP BID (12 BIDS)</div>
                <div className={styles.value}>${currentBid}</div>
              </div>
              <div className={styles.rightAlign}>
                <div className={styles.label}>Time Left</div>
                <div className={`${styles.valueRed} tabular-nums`}>{timeLeft}</div>
              </div>
            </div>
          )}

          {listingType === 'BuyItNow' && (
            <div className={styles.buyInfo}>
              <div>
                <div className={styles.label}>Buy It Now</div>
                <div className={styles.value}>${price}</div>
              </div>
              <div className={styles.rightAlign}>
                <div className={styles.label}>Offers</div>
                <div className={styles.valueSmall}>Accepted</div>
              </div>
            </div>
          )}

          {listingType === 'Trade' && (
            <div className={styles.tradeInfo}>
              <div className={styles.label}>Seeking Trade For</div>
              <div className={styles.valueBold}>{seekingTradeFor}</div>
            </div>
          )}

          {listingType === 'Sold' && (
            <div className={styles.soldInfo}>
              <div className={styles.label}>Winning Bid</div>
              <div className={styles.valueGray}>${currentBid}</div>
            </div>
          )}
        </div>

        {/* Action Buttons */}
        <div className={styles.actions}>
          {listingType === 'Auction' && (
            <button className="btn btn-secondary btn-full" onClick={onAction}>
              <Gavel size={14} />
              Place Bid
            </button>
          )}
          {listingType === 'BuyItNow' && (
            <div className={styles.buttonGroup}>
              <button className="btn btn-primary" style={{ flex: 1 }} onClick={onAction}>
                Buy Now
              </button>
              <button className="btn btn-ghost" style={{ flex: 1 }}>
                Make Offer
              </button>
            </div>
          )}
          {listingType === 'Trade' && (
            <button className="btn btn-ghost btn-full" onClick={onAction}>
              Propose Trade
            </button>
          )}
          {listingType === 'Sold' && (
            <button className="btn btn-ghost btn-full">
              <Eye size={14} />
              View Results
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
