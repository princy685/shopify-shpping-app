import React, { useState } from 'react';
import { Heart, Eye, ShoppingBag, Star, PlayCircle, Zap } from 'lucide-react';

export default function ProductCard({ 
  product, 
  onQuickView, 
  onAddToCart, 
  wishlist, 
  toggleWishlist,
  onOpenVideo
}) {
  const [isHovered, setIsHovered] = useState(false);
  const isWishlisted = wishlist.includes(product.id);

  const primaryImg = product.images[0];
  const secondaryImg = product.images[1] || product.images[0];

  return (
    <div 
      className="product-card"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{
        background: '#FFFFFF',
        border: '1px solid #E8E6E1',
        borderRadius: '6px',
        overflow: 'hidden',
        boxShadow: isHovered ? '0 12px 30px rgba(0,0,0,0.1)' : '0 2px 8px rgba(0,0,0,0.03)',
        transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)'
      }}
    >
      <div className="product-img-wrapper" style={{ position: 'relative', aspectRatio: '3/4', overflow: 'hidden', backgroundColor: '#F5F5F0' }}>
        
        {/* Offer & Stock Badges */}
        <div style={{ position: 'absolute', top: '0.75rem', left: '0.75rem', zIndex: 3, display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
          {product.badge && (
            <span style={{
              background: '#0B0B0B',
              color: '#D4AF37',
              border: '1px solid #D4AF37',
              fontSize: '0.65rem',
              fontWeight: 700,
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              padding: '0.35rem 0.65rem',
              borderRadius: '2px'
            }}>
              {product.badge}
            </span>
          )}

          {product.stockStatus && (
            <span style={{
              background: '#FFF3E0',
              color: '#E65100',
              border: '1px solid #FFE0B2',
              fontSize: '0.6rem',
              fontWeight: 700,
              padding: '0.2rem 0.5rem',
              borderRadius: '2px'
            }}>
              {product.stockStatus}
            </span>
          )}
        </div>

        {/* Wishlist Button */}
        <button 
          onClick={(e) => { e.stopPropagation(); toggleWishlist(product.id); }}
          style={{
            position: 'absolute',
            top: '0.75rem',
            right: '0.75rem',
            background: '#FFFFFF',
            borderRadius: '50%',
            width: '36px',
            height: '36px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 4px 10px rgba(0,0,0,0.12)',
            zIndex: 3,
            color: isWishlisted ? '#D4AF37' : '#0B0B0B',
            cursor: 'pointer'
          }}
          aria-label="Wishlist"
        >
          <Heart size={18} fill={isWishlisted ? '#D4AF37' : 'none'} />
        </button>

        {/* Video Preview Button */}
        {product.videoUrl && (
          <button 
            onClick={(e) => { e.stopPropagation(); onOpenVideo(product); }}
            style={{
              position: 'absolute',
              bottom: '4rem',
              right: '0.75rem',
              background: 'rgba(11,11,11,0.85)',
              color: '#FFF',
              borderRadius: '20px',
              padding: '0.3rem 0.65rem',
              display: 'flex',
              alignItems: 'center',
              gap: '0.3rem',
              fontSize: '0.65rem',
              fontWeight: 600,
              zIndex: 3
            }}
          >
            <PlayCircle size={14} color="#D4AF37" /> Video
          </button>
        )}

        {/* Hover Image Swap effect */}
        <img 
          src={isHovered ? secondaryImg : primaryImg} 
          alt={product.name} 
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            transition: 'opacity 0.4s ease, transform 0.6s ease',
            transform: isHovered ? 'scale(1.06)' : 'scale(1.0)'
          }}
          onClick={() => onQuickView(product)}
        />

        {/* Quick Add Overlay */}
        <div className="quick-add-btn" style={{ display: 'flex', gap: '0.5rem', zIndex: 4 }}>
          <button 
            onClick={() => onAddToCart(product)}
            className="btn-primary"
            style={{ flex: 1, padding: '0.75rem', fontSize: '0.75rem' }}
          >
            <ShoppingBag size={14} /> Quick Add
          </button>
          <button 
            onClick={() => onQuickView(product)}
            style={{
              background: '#FFF',
              border: '1px solid #0B0B0B',
              padding: '0.75rem',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}
          >
            <Eye size={16} />
          </button>
        </div>
      </div>

      {/* Details Footer */}
      <div style={{ padding: '1.25rem' }}>
        
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.35rem' }}>
          <span style={{ fontSize: '0.75rem', color: '#D4AF37', fontWeight: 700, textTransform: 'uppercase' }}>
            {product.brand}
          </span>
          <span style={{ fontSize: '0.7rem', color: '#2E7D32', fontWeight: 600 }}>
            ✓ COD Ready
          </span>
        </div>

        <h3 
          onClick={() => onQuickView(product)}
          style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: '1.05rem',
            fontWeight: 600,
            marginBottom: '0.5rem',
            lineHeight: 1.3,
            cursor: 'pointer',
            height: '2.7rem',
            overflow: 'hidden'
          }}
        >
          {product.name}
        </h3>

        {/* Pricing in ₹ INR */}
        <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.5rem', marginBottom: '0.5rem' }}>
          <span style={{ fontSize: '1.25rem', fontWeight: 700, color: '#0B0B0B' }}>
            ₹{product.price.toLocaleString('en-IN')}
          </span>
          {product.originalPrice && (
            <span style={{ fontSize: '0.85rem', color: '#888', textDecoration: 'line-through' }}>
              ₹{product.originalPrice.toLocaleString('en-IN')}
            </span>
          )}
          {product.discountPercent && (
            <span style={{ fontSize: '0.75rem', color: '#C62828', fontWeight: 700 }}>
              ({product.discountPercent}% OFF)
            </span>
          )}
        </div>

        {/* Rating & EMI */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: '0.8rem', borderTop: '1px solid #F5F5F0', paddingTop: '0.5rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.2rem', color: '#D4AF37' }}>
            <Star size={14} fill="#D4AF37" />
            <span style={{ color: '#0B0B0B', fontWeight: 600 }}>{product.rating}</span>
            <span style={{ color: '#888', fontSize: '0.75rem' }}>({product.reviewCount})</span>
          </div>

          {product.emiMonthly > 0 && (
            <span style={{ fontSize: '0.7rem', color: '#555', background: '#F5F5F0', padding: '0.15rem 0.4rem', borderRadius: '3px' }}>
              EMI ₹{product.emiMonthly}/mo
            </span>
          )}
        </div>

      </div>

    </div>
  );
}
