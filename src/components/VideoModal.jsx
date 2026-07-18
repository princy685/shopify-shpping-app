import React from 'react';
import { X, ShoppingBag, Star } from 'lucide-react';

export default function VideoModal({ product, onClose, onAddToCart }) {
  if (!product) return null;

  return (
    <div className="drawer-overlay" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1.5rem', zIndex: 350 }}>
      <div style={{
        background: '#0B0B0B',
        color: '#FFFFFF',
        width: '100%',
        maxWidth: '820px',
        borderRadius: '8px',
        overflow: 'hidden',
        position: 'relative',
        boxShadow: '0 25px 60px rgba(0,0,0,0.5)',
        border: '1px solid #333'
      }}>
        
        <button 
          onClick={onClose}
          style={{ position: 'absolute', top: '1rem', right: '1rem', background: 'rgba(0,0,0,0.6)', color: '#FFF', borderRadius: '50%', padding: '0.4rem', zIndex: 10 }}
        >
          <X size={20} />
        </button>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))' }}>
          
          {/* Video Player */}
          <div style={{ backgroundColor: '#000', display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '380px' }}>
            <video 
              src={product.videoUrl || 'https://assets.mixkit.co/videos/preview/mixkit-headphones-lying-on-a-table-41557-large.mp4'} 
              controls 
              autoPlay 
              muted 
              loop
              style={{ width: '100%', height: '100%', maxHeight: '450px', objectFit: 'cover' }}
            />
          </div>

          {/* Details */}
          <div style={{ padding: '2rem', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
            <div>
              <span className="badge-gold" style={{ marginBottom: '0.75rem' }}>OFFICIAL PRODUCT SHOWCASE</span>
              <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: '1.6rem', margin: '0.5rem 0' }}>{product.name}</h3>
              
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.25rem' }}>
                <span style={{ fontSize: '1.5rem', fontWeight: 700, color: '#D4AF37' }}>₹{product.price.toLocaleString('en-IN')}</span>
                {product.originalPrice && (
                  <span style={{ fontSize: '0.9rem', color: '#777', textDecoration: 'line-through' }}>₹{product.originalPrice.toLocaleString('en-IN')}</span>
                )}
              </div>

              <p style={{ fontSize: '0.875rem', color: '#CCC', lineHeight: 1.6, marginBottom: '1.5rem' }}>
                {product.description}
              </p>
            </div>

            <button 
              onClick={() => { onAddToCart(product); onClose(); }} 
              className="btn-gold" 
              style={{ width: '100%', textAlign: 'center' }}
            >
              <ShoppingBag size={18} /> Add to Bag • ₹{product.price.toLocaleString('en-IN')}
            </button>
          </div>

        </div>

      </div>
    </div>
  );
}
