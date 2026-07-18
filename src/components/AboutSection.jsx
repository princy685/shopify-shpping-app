import React from 'react';
import { Award, Feather, ShieldCheck } from 'lucide-react';

export default function AboutSection({ onLearnMore }) {
  return (
    <section style={{ padding: '6rem 0', backgroundColor: '#F9F8F6', borderTop: '1px solid #E8E6E1', borderBottom: '1px solid #E8E6E1' }}>
      <div className="container">
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))',
          gap: '4rem',
          alignItems: 'center'
        }}>
          
          {/* Left Column: Image Stack */}
          <div style={{ position: 'relative' }}>
            <div style={{
              width: '100%',
              aspectRatio: '4/5',
              backgroundColor: '#0B0B0B',
              overflow: 'hidden',
              boxShadow: '0 20px 40px rgba(0,0,0,0.1)'
            }}>
              <img 
                src="https://images.unsplash.com/photo-1558769132-cb1aea458c5e?auto=format&fit=crop&w=1000&q=80" 
                alt="Princyy Master Craftsman at Work"
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
            </div>

            <div style={{
              position: 'absolute',
              bottom: '-2rem',
              right: '-1.5rem',
              backgroundColor: '#0B0B0B',
              color: '#FFFFFF',
              padding: '1.75rem 2rem',
              maxWidth: '280px',
              boxShadow: '0 15px 35px rgba(0,0,0,0.2)',
              borderLeft: '3px solid #D4AF37'
            }}>
              <p style={{ fontFamily: "'Playfair Display', serif", fontSize: '1.2rem', fontStyle: 'italic', marginBottom: '0.5rem' }}>
                "Quality is not an accident; it is the result of intelligent effort."
              </p>
              <span style={{ fontSize: '0.75rem', letterSpacing: '0.1em', textTransform: 'uppercase', color: '#D4AF37' }}>
                — Princyy House Manifesto
              </span>
            </div>
          </div>

          {/* Right Column: Story Text */}
          <div>
            <span className="badge-gold" style={{ marginBottom: '1rem' }}>HERITAGE & CRAFTSMANSHIP</span>
            <h2 style={{
              fontSize: '2.75rem',
              fontFamily: "'Playfair Display', serif",
              lineHeight: 1.2,
              marginBottom: '1.5rem',
              color: '#0B0B0B'
            }}>
              Crafted for Quality. <br />
              <span style={{ fontStyle: 'italic', fontWeight: 400 }}>Built for a Lifetime.</span>
            </h2>

            <p style={{ fontSize: '1.05rem', color: '#555', lineHeight: 1.8, marginBottom: '1.5rem', fontWeight: 300 }}>
              Princyy was founded on a simple principle: to champion uncompromising quality over transient trends. We partner exclusively with heritage artisans across Mongolia, Tuscany, and Kyoto who have spent generations perfecting their trade.
            </p>

            <p style={{ fontSize: '1.05rem', color: '#555', lineHeight: 1.8, marginBottom: '2rem', fontWeight: 300 }}>
              Every fiber of our Grade-A cashmere is ethically harvested during peak winter seasons, and every hide of our full-grain leather is vegetable-tanned using traditional plant extracts. We design for individuals who recognize that true luxury lies in subtle details.
            </p>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1.5rem', marginBottom: '2.5rem' }}>
              <div>
                <div style={{ color: '#D4AF37', marginBottom: '0.5rem' }}><Feather size={24} /></div>
                <h4 style={{ fontSize: '0.9rem', fontWeight: 600 }}>100% Grade-A</h4>
                <p style={{ fontSize: '0.75rem', color: '#777' }}>Long-staple fiber cashmere</p>
              </div>

              <div>
                <div style={{ color: '#D4AF37', marginBottom: '0.5rem' }}><ShieldCheck size={24} /></div>
                <h4 style={{ fontSize: '0.9rem', fontWeight: 600 }}>Tuscan Leather</h4>
                <p style={{ fontSize: '0.75rem', color: '#777' }}>Vegetable-tanned full grain</p>
              </div>

              <div>
                <div style={{ color: '#D4AF37', marginBottom: '0.5rem' }}><Award size={24} /></div>
                <h4 style={{ fontSize: '0.9rem', fontWeight: 600 }}>Zero Compromise</h4>
                <p style={{ fontSize: '0.75rem', color: '#777' }}>Ethically audited workshops</p>
              </div>
            </div>

            <button onClick={onLearnMore} className="btn-primary">
              Discover Our Story
            </button>
          </div>

        </div>
      </div>
    </section>
  );
}
