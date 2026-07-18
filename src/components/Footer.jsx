import React from 'react';
import { ShieldCheck, Heart } from 'lucide-react';

const InstagramIcon = ({ size = 20, color = 'currentColor' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
  </svg>
);

export default function Footer({ onNavigate }) {
  return (
    <footer style={{
      backgroundColor: '#0B0B0B',
      color: '#FFFFFF',
      padding: '5rem 0 3rem',
      borderTop: '1px solid #1A1A1A'
    }}>
      <div className="container">
        
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '3rem',
          marginBottom: '4rem'
        }}>
          
          {/* Brand Info */}
          <div>
            <span style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: '1.75rem',
              fontWeight: 700,
              letterSpacing: '0.2em',
              color: '#FFF',
              display: 'block',
              marginBottom: '1rem'
            }}>
              PRINCYY
            </span>
            <p style={{ fontSize: '0.875rem', color: '#999', lineHeight: 1.7, marginBottom: '1.5rem', fontWeight: 300 }}>
              Curated luxury for the discerning individual. Handcrafted from Grade-A Mongolian cashmere, Tuscan leather, and fine silk.
            </p>
            <div style={{ display: 'flex', gap: '1rem', color: '#D4AF37' }}>
              <a href="#instagram" aria-label="Instagram"><InstagramIcon size={20} /></a>
            </div>
          </div>

          {/* Customer Care */}
          <div>
            <h4 style={{ fontSize: '0.75rem', letterSpacing: '0.15em', textTransform: 'uppercase', color: '#D4AF37', marginBottom: '1.25rem' }}>
              Customer Care
            </h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.75rem', fontSize: '0.875rem', color: '#CCC' }}>
              <li><button onClick={() => onNavigate('contact')}>Shipping & Express Delivery</button></li>
              <li><button onClick={() => onNavigate('contact')}>30-Day Returns & Exchanges</button></li>
              <li><button onClick={() => onNavigate('contact')}>Track Your Order</button></li>
              <li><button onClick={() => onNavigate('contact')}>Frequently Asked Questions</button></li>
              <li><button onClick={() => onNavigate('contact')}>Concierge Live Support</button></li>
            </ul>
          </div>

          {/* Catalog Links */}
          <div>
            <h4 style={{ fontSize: '0.75rem', letterSpacing: '0.15em', textTransform: 'uppercase', color: '#D4AF37', marginBottom: '1.25rem' }}>
              Shop Collections
            </h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.75rem', fontSize: '0.875rem', color: '#CCC' }}>
              <li><button onClick={() => onNavigate('shop')}>Grade-A Cashmere</button></li>
              <li><button onClick={() => onNavigate('shop')}>Full-Grain Italian Leather</button></li>
              <li><button onClick={() => onNavigate('shop')}>Pure Mulberry Silk</button></li>
              <li><button onClick={() => onNavigate('shop')}>Artisanal Ceramics & Scents</button></li>
              <li><button onClick={() => onNavigate('shop')}>New Arrivals & Best Sellers</button></li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 style={{ fontSize: '0.75rem', letterSpacing: '0.15em', textTransform: 'uppercase', color: '#D4AF37', marginBottom: '1.25rem' }}>
              Legal & Privacy
            </h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.75rem', fontSize: '0.875rem', color: '#CCC' }}>
              <li><a href="#privacy">Privacy Policy</a></li>
              <li><a href="#terms">Terms of Service</a></li>
              <li><a href="#accessibility">Accessibility Statement</a></li>
              <li><a href="#cookies">Cookie Preferences</a></li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar */}
        <div style={{
          borderTop: '1px solid #1E1E1E',
          paddingTop: '2rem',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '1rem',
          fontSize: '0.75rem',
          color: '#666'
        }}>
          <div>
            © {new Date().getFullYear()} PRINCYY LUXURY GROUP. ALL RIGHTS RESERVED.
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: '#888' }}>
            <span>Crafted with precision for luxury e-commerce excellence</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
