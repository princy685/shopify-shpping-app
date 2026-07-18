import React from 'react';
import { ArrowUpRight, Home, Shirt, Smartphone } from 'lucide-react';

export default function VisualBanners({ onSelectCategory }) {
  const decorItems = [
    { title: 'Luxury Sofas & Armchairs', img: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=600&q=80', dept: 'Furniture' },
    { title: 'Artisan Chandelier Lamps', img: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=600&q=80', dept: 'Home Decor' },
    { title: 'Persian Carpets & Rugs', img: 'https://images.unsplash.com/photo-1600121848594-d8644e57afe4?auto=format&fit=crop&w=600&q=80', dept: 'Home Decor' },
    { title: 'Botanical Plants & Planters', img: 'https://images.unsplash.com/photo-1485955900006-10f4d324d411?auto=format&fit=crop&w=600&q=80', dept: 'Gardening' }
  ];

  const fashionItems = [
    { title: 'Pure Kanjivaram Silk Sarees', img: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=600&q=80', dept: 'Jewellery' },
    { title: 'Titan Chronograph Timepieces', img: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=600&q=80', dept: 'Watches' },
    { title: 'Tuscan Leather Handbags', img: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=600&q=80', dept: 'Fashion' },
    { title: 'Puma Velocity Nitro Sneakers', img: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=600&q=80', dept: 'Sports' }
  ];

  const electronicsItems = [
    { title: 'Samsung Galaxy S24 Ultra 5G', img: 'https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?auto=format&fit=crop&w=600&q=80', dept: 'Mobiles' },
    { title: 'boAt ANC Wireless Audio', img: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&w=600&q=80', dept: 'Audio' },
    { title: 'Samsung 55" Crystal 4K Smart TV', img: 'https://images.unsplash.com/photo-1593784991095-a205069470b6?auto=format&fit=crop&w=600&q=80', dept: 'Electronics' },
    { title: 'Noise AMOLED Smart Watches', img: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=600&q=80', dept: 'Electronics' }
  ];

  return (
    <section style={{ padding: '4rem 0', backgroundColor: '#F9F8F6' }}>
      <div className="container">
        
        {/* 1. Home Decor Paradise Banner Showcase */}
        <div style={{ marginBottom: '5rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
              <Home size={24} color="#D4AF37" />
              <div>
                <span style={{ fontSize: '0.75rem', color: '#D4AF37', fontWeight: 700, textTransform: 'uppercase' }}>INTERIOR ATELIER</span>
                <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: '2rem' }}>🏡 Home Decor Paradise</h2>
              </div>
            </div>
            <button onClick={() => onSelectCategory('Home Decor')} className="btn-secondary" style={{ fontSize: '0.75rem' }}>
              View All 1,800+ Decor Items
            </button>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.5rem' }}>
            {decorItems.map((item, idx) => (
              <div 
                key={idx} 
                className="category-card" 
                onClick={() => onSelectCategory(item.dept)}
                style={{ aspectRatio: '4/5', borderRadius: '4px' }}
              >
                <img src={item.img} alt={item.title} />
                <div className="category-overlay" style={{ padding: '1.25rem' }}>
                  <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: '1.15rem', color: '#FFF' }}>{item.title}</h3>
                  <span style={{ fontSize: '0.75rem', color: '#DDD', display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                    Shop Category <ArrowUpRight size={14} />
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 2. Fashion World Showcase */}
        <div style={{ marginBottom: '5rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
              <Shirt size={24} color="#D4AF37" />
              <div>
                <span style={{ fontSize: '0.75rem', color: '#D4AF37', fontWeight: 700, textTransform: 'uppercase' }}>HIGH LUXURY STYLE</span>
                <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: '2rem' }}>👗 Fashion World</h2>
              </div>
            </div>
            <button onClick={() => onSelectCategory('Fashion')} className="btn-secondary" style={{ fontSize: '0.75rem' }}>
              View All 3,000+ Fashion Items
            </button>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.5rem' }}>
            {fashionItems.map((item, idx) => (
              <div 
                key={idx} 
                className="category-card" 
                onClick={() => onSelectCategory(item.dept)}
                style={{ aspectRatio: '4/5', borderRadius: '4px' }}
              >
                <img src={item.img} alt={item.title} />
                <div className="category-overlay" style={{ padding: '1.25rem' }}>
                  <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: '1.15rem', color: '#FFF' }}>{item.title}</h3>
                  <span style={{ fontSize: '0.75rem', color: '#DDD', display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                    Shop Category <ArrowUpRight size={14} />
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 3. Electronics & Gadgets Showcase */}
        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
              <Smartphone size={24} color="#D4AF37" />
              <div>
                <span style={{ fontSize: '0.75rem', color: '#D4AF37', fontWeight: 700, textTransform: 'uppercase' }}>NEXT-GEN TECH</span>
                <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: '2rem' }}>📱 Electronics Store</h2>
              </div>
            </div>
            <button onClick={() => onSelectCategory('Electronics')} className="btn-secondary" style={{ fontSize: '0.75rem' }}>
              View All 2,000+ Electronic Items
            </button>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.5rem' }}>
            {electronicsItems.map((item, idx) => (
              <div 
                key={idx} 
                className="category-card" 
                onClick={() => onSelectCategory(item.dept)}
                style={{ aspectRatio: '4/5', borderRadius: '4px' }}
              >
                <img src={item.img} alt={item.title} />
                <div className="category-overlay" style={{ padding: '1.25rem' }}>
                  <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: '1.15rem', color: '#FFF' }}>{item.title}</h3>
                  <span style={{ fontSize: '0.75rem', color: '#DDD', display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                    Shop Category <ArrowUpRight size={14} />
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
