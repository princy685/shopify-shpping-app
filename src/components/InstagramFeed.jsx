import React from 'react';
import { Camera, ShoppingBag } from 'lucide-react';

const InstagramIcon = ({ size = 20, color = 'currentColor' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
  </svg>
);

const INSTA_POSTS = [
  { id: 1, image: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=600&q=80', handle: '@princyy_official', tag: 'Executive Weekender' },
  { id: 2, image: 'https://images.unsplash.com/photo-1520903920243-00d872a2d1c9?auto=format&fit=crop&w=600&q=80', handle: '@princyy_official', tag: 'Cashmere Scarf' },
  { id: 3, image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=600&q=80', handle: '@princyy_official', tag: 'Mulberry Silk' },
  { id: 4, image: 'https://images.unsplash.com/photo-1615873968403-89e068629265?auto=format&fit=crop&w=600&q=80', handle: '@princyy_official', tag: 'Japanese Ceramics' },
  { id: 5, image: 'https://images.unsplash.com/photo-1576995853123-5a10305d93c0?auto=format&fit=crop&w=600&q=80', handle: '@princyy_official', tag: 'Mongolian Sweater' }
];

export default function InstagramFeed({ onShopNow }) {
  return (
    <section style={{ padding: '5rem 0', backgroundColor: '#FFFFFF' }}>
      <div className="container">
        
        <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', color: '#D4AF37', marginBottom: '0.5rem' }}>
            <InstagramIcon size={18} />
            <span style={{ fontSize: '0.8rem', letterSpacing: '0.15em', fontWeight: 600, textTransform: 'uppercase' }}>@PRINCYYLIFESTYLE</span>
          </div>
          <h3 style={{ fontSize: '2rem', fontFamily: "'Playfair Display', serif" }}>
            As Seen In World Capitals
          </h3>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '1rem'
        }}>
          {INSTA_POSTS.map((post) => (
            <div 
              key={post.id} 
              style={{ position: 'relative', aspectRatio: '1/1', overflow: 'hidden', cursor: 'pointer' }}
              className="product-card"
              onClick={onShopNow}
            >
              <img 
                src={post.image} 
                alt="Princyy Instagram Lifestyle"
                style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.5s ease' }}
              />
              <div style={{
                position: 'absolute',
                inset: 0,
                background: 'rgba(11, 11, 11, 0.5)',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#FFF',
                opacity: 0,
                transition: 'opacity 0.3s ease'
              }}
              className="quick-add-btn"
              >
                <InstagramIcon size={28} color="#D4AF37" style={{ marginBottom: '0.5rem' }} />
                <span style={{ fontSize: '0.75rem', letterSpacing: '0.1em', fontWeight: 600 }}>{post.tag}</span>
                <span style={{ fontSize: '0.7rem', color: '#CCC', display: 'flex', alignItems: 'center', gap: '0.2rem', marginTop: '0.25rem' }}>
                  <ShoppingBag size={12} /> Shop Look
                </span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
