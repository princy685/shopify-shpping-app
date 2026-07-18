import React from 'react';
import { ShieldCheck, Feather, Globe, Award, Sparkles } from 'lucide-react';

export default function AboutPage({ onExploreShop }) {
  return (
    <div style={{ backgroundColor: '#FFFFFF', minHeight: '80vh' }}>
      
      {/* Hero Header */}
      <section style={{
        backgroundColor: '#0B0B0B',
        color: '#FFFFFF',
        padding: '6rem 0 5rem',
        textAlign: 'center',
        position: 'relative',
        overflow: 'hidden'
      }}>
        <div className="container" style={{ position: 'relative', zIndex: 10, maxWidth: '800px' }}>
          <div className="badge-gold" style={{ marginBottom: '1.25rem' }}>THE HOUSE OF PRINCYY</div>
          <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: '3.25rem', lineHeight: 1.15, marginBottom: '1.5rem' }}>
            Where Uncompromising Quality Meets Timeless Design.
          </h1>
          <p style={{ fontSize: '1.15rem', color: '#BBB', fontWeight: 300, lineHeight: 1.8 }}>
            Princyy was founded to serve the discerning demographic that rejects transient fast fashion in favor of heirloom-quality craftsmanship and honest materials.
          </p>
        </div>
      </section>

      {/* Narrative Section */}
      <section style={{ padding: '6rem 0' }}>
        <div className="container" style={{ maxWidth: '960px' }}>
          
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem', alignItems: 'center', marginBottom: '5rem' }}>
            <div>
              <span style={{ fontSize: '0.75rem', letterSpacing: '0.15em', textTransform: 'uppercase', color: '#D4AF37', fontWeight: 600 }}>
                OUR PHILOSOPHY
              </span>
              <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: '2.25rem', margin: '0.75rem 0 1.25rem' }}>
                Quiet Luxury for the Discerning Individual
              </h2>
              <p style={{ fontSize: '1rem', color: '#555', lineHeight: 1.8, marginBottom: '1rem' }}>
                At Princyy, we believe luxury should be felt rather than announced. We abstain from loud logos and artificial trends, opting instead for clean lines, rich textures, and immaculate finishes.
              </p>
              <p style={{ fontSize: '1rem', color: '#555', lineHeight: 1.8 }}>
                Our clients—primarily aged 45 to 50—possess refined sensibilities and an appreciation for items that age gracefully alongside them.
              </p>
            </div>
            <div>
              <img 
                src="https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=800&q=80" 
                alt="Leather Crafting Detail" 
                style={{ width: '100%', height: '420px', objectFit: 'cover', boxShadow: '0 15px 35px rgba(0,0,0,0.1)' }}
              />
            </div>
          </div>

          {/* Pillars */}
          <div style={{ backgroundColor: '#F9F8F6', padding: '4rem 3rem', border: '1px solid #E8E6E1', marginBottom: '5rem' }}>
            <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: '2rem', textAlign: 'center', marginBottom: '3rem' }}>
              The Four Pillars of Princyy
            </h3>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '2.5rem' }}>
              <div>
                <Feather size={28} color="#D4AF37" style={{ marginBottom: '1rem' }} />
                <h4 style={{ fontSize: '1.1rem', fontFamily: "'Playfair Display', serif", fontWeight: 600, marginBottom: '0.5rem' }}>
                  Grade-A Cashmere
                </h4>
                <p style={{ fontSize: '0.875rem', color: '#666', lineHeight: 1.6 }}>
                  Sourced from outer Mongolian herds during peak winter for long-staple fiber durability.
                </p>
              </div>

              <div>
                <ShieldCheck size={28} color="#D4AF37" style={{ marginBottom: '1rem' }} />
                <h4 style={{ fontSize: '1.1rem', fontFamily: "'Playfair Display', serif", fontWeight: 600, marginBottom: '0.5rem' }}>
                  Tuscan Full-Grain Leather
                </h4>
                <p style={{ fontSize: '0.875rem', color: '#666', lineHeight: 1.6 }}>
                  Naturally vegetable-tanned without harsh chemicals to develop a rich, personal patina.
                </p>
              </div>

              <div>
                <Globe size={28} color="#D4AF37" style={{ marginBottom: '1rem' }} />
                <h4 style={{ fontSize: '1.1rem', fontFamily: "'Playfair Display', serif", fontWeight: 600, marginBottom: '0.5rem' }}>
                  Ethical Artisanal Guilds
                </h4>
                <p style={{ fontSize: '0.875rem', color: '#666', lineHeight: 1.6 }}>
                  Direct fair-trade partnerships with multigenerational family workshops.
                </p>
              </div>

              <div>
                <Award size={28} color="#D4AF37" style={{ marginBottom: '1rem' }} />
                <h4 style={{ fontSize: '1.1rem', fontFamily: "'Playfair Display', serif", fontWeight: 600, marginBottom: '0.5rem' }}>
                  Lifetime Reliability
                </h4>
                <p style={{ fontSize: '0.875rem', color: '#666', lineHeight: 1.6 }}>
                  Every item undergoes rigorous quality audits before receiving the Princyy stamp.
                </p>
              </div>
            </div>
          </div>

          <div style={{ textAlign: 'center' }}>
            <button onClick={onExploreShop} className="btn-primary">
              Explore Our Collections
            </button>
          </div>

        </div>
      </section>

    </div>
  );
}
