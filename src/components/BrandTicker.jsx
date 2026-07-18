import React from 'react';
import { BRANDS } from '../data/products';
import { Award } from 'lucide-react';

export default function BrandTicker() {
  return (
    <section style={{ padding: '3.5rem 0', backgroundColor: '#F9F8F6', borderTop: '1px solid #E8E6E1', borderBottom: '1px solid #E8E6E1' }}>
      <div className="container">
        
        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', color: '#D4AF37', fontSize: '0.8rem', fontWeight: 600, letterSpacing: '0.1em' }}>
            <Award size={16} />
            <span>OFFICIAL BRAND PARTNERSHIPS</span>
          </div>
          <h3 style={{ fontSize: '1.5rem', fontFamily: "'Playfair Display', serif", marginTop: '0.25rem' }}>
            Top Indian & Global Brands
          </h3>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))',
          gap: '1.25rem',
          alignItems: 'center'
        }}>
          {BRANDS.map((br, idx) => (
            <div key={idx} style={{
              background: '#FFFFFF',
              padding: '1rem',
              border: '1px solid #E8E6E1',
              borderRadius: '4px',
              textAlign: 'center',
              boxShadow: '0 2px 6px rgba(0,0,0,0.02)',
              cursor: 'pointer'
            }}>
              <span style={{ fontFamily: "'Playfair Display', serif", fontSize: '1.15rem', fontWeight: 700, color: '#0B0B0B', letterSpacing: '0.05em' }}>
                {br.name}
              </span>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
