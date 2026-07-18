import React from 'react';
import { ArrowRight, Sparkles, ShieldCheck, Zap } from 'lucide-react';

export default function Hero({ onShopNow }) {
  return (
    <section className="hero-wrapper" style={{ minHeight: '75vh' }}>
      <img 
        src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=2000&q=90" 
        alt="Princyy Indian Mega Luxury Store" 
        className="hero-bg-img"
      />
      <div className="hero-overlay"></div>
      
      <div className="container" style={{ position: 'relative', zIndex: 10, padding: '4rem 0' }}>
        <div style={{ maxWidth: '720px' }}>
          
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.25rem' }} className="badge-gold">
            <Sparkles size={14} />
            <span>INDIA'S PREMIER LUXURY & ELECTRONICS DESTINATION</span>
          </div>

          <h1 style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: 'clamp(2.5rem, 5vw, 4.25rem)',
            lineHeight: 1.15,
            marginBottom: '1.25rem',
            color: '#FFFFFF',
            fontWeight: 600
          }}>
            Discover Luxury <br />
            <span style={{ fontStyle: 'italic', color: '#F4E8C1' }}>Without Compromise.</span>
          </h1>

          <p style={{
            fontSize: '1.2rem',
            lineHeight: 1.7,
            color: '#E8E6E1',
            marginBottom: '2.5rem',
            fontWeight: 300,
            maxWidth: '620px'
          }}>
            Premium Fashion, Electronics, Home Essentials, Beauty and More. Authenticity guaranteed with Cash on Delivery and Express Delivery across 26,000+ Indian PIN codes.
          </p>

          <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', alignItems: 'center' }}>
            <button onClick={onShopNow} className="btn-gold" style={{ fontSize: '0.95rem', padding: '1.1rem 2.5rem' }}>
              Shop Now <ArrowRight size={18} />
            </button>

            <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', color: '#FFF', fontSize: '0.85rem' }}>
              <span style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}><ShieldCheck size={16} color="#D4AF37" /> 100% Genuine</span>
              <span style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}><Zap size={16} color="#D4AF37" /> Cash on Delivery</span>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
