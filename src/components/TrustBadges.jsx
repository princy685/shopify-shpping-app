import React from 'react';
import { Truck, RefreshCw, Leaf, Headphones, Star } from 'lucide-react';
import { REVIEWS } from '../data/products';

export default function TrustBadges() {
  return (
    <section style={{ padding: '6rem 0', backgroundColor: '#F9F8F6', borderTop: '1px solid #E8E6E1' }}>
      <div className="container">
        
        {/* Trust Badges Bar */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
          gap: '1.5rem',
          marginBottom: '5rem'
        }}>
          <div className="trust-badge-card">
            <div style={{ color: '#D4AF37', marginBottom: '1rem', display: 'flex', justifyContent: 'center' }}>
              <Truck size={32} />
            </div>
            <h4 style={{ fontSize: '0.95rem', fontWeight: 600, letterSpacing: '0.05em', textTransform: 'uppercase', marginBottom: '0.5rem' }}>
              Free Global Shipping
            </h4>
            <p style={{ fontSize: '0.825rem', color: '#666' }}>Complimentary express delivery on all orders over $150.</p>
          </div>

          <div className="trust-badge-card">
            <div style={{ color: '#D4AF37', marginBottom: '1rem', display: 'flex', justifyContent: 'center' }}>
              <RefreshCw size={32} />
            </div>
            <h4 style={{ fontSize: '0.95rem', fontWeight: 600, letterSpacing: '0.05em', textTransform: 'uppercase', marginBottom: '0.5rem' }}>
              30-Day Guarantee
            </h4>
            <p style={{ fontSize: '0.825rem', color: '#666' }}>Hassle-free exchanges and prepaid returns worldwide.</p>
          </div>

          <div className="trust-badge-card">
            <div style={{ color: '#D4AF37', marginBottom: '1rem', display: 'flex', justifyContent: 'center' }}>
              <Leaf size={32} />
            </div>
            <h4 style={{ fontSize: '0.95rem', fontWeight: 600, letterSpacing: '0.05em', textTransform: 'uppercase', marginBottom: '0.5rem' }}>
              Sustainable Sourcing
            </h4>
            <p style={{ fontSize: '0.825rem', color: '#666' }}>Ethical Grade-A cashmere and vegetable-tanned leather.</p>
          </div>

          <div className="trust-badge-card">
            <div style={{ color: '#D4AF37', marginBottom: '1rem', display: 'flex', justifyContent: 'center' }}>
              <Headphones size={32} />
            </div>
            <h4 style={{ fontSize: '0.95rem', fontWeight: 600, letterSpacing: '0.05em', textTransform: 'uppercase', marginBottom: '0.5rem' }}>
              Private Concierge
            </h4>
            <p style={{ fontSize: '0.825rem', color: '#666' }}>Dedicated support tailored for discerning clientele.</p>
          </div>
        </div>

        {/* Testimonials */}
        <div style={{ textAlignment: 'center', textAlign: 'center', maxWidth: '800px', margin: '0 auto' }}>
          <span className="badge-gold" style={{ marginBottom: '1rem' }}>VERIFIED CLIENT REVIEWS</span>
          <h3 style={{ fontSize: '2.25rem', fontFamily: "'Playfair Display', serif", marginBottom: '2.5rem' }}>
            Trusted by Connoisseurs Worldwide
          </h3>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '2rem' }}>
            {REVIEWS.map((rev) => (
              <div key={rev.id} style={{
                background: '#FFFFFF',
                padding: '2rem',
                border: '1px solid #E8E6E1',
                boxShadow: '0 5px 15px rgba(0,0,0,0.03)',
                textAlign: 'left'
              }}>
                <div style={{ display: 'flex', gap: '0.2rem', color: '#D4AF37', marginBottom: '1rem' }}>
                  {[...Array(rev.rating)].map((_, i) => (
                    <Star key={i} size={16} fill="#D4AF37" />
                  ))}
                </div>
                <h4 style={{ fontSize: '1rem', fontWeight: 600, marginBottom: '0.5rem', fontFamily: "'Playfair Display', serif" }}>
                  "{rev.title}"
                </h4>
                <p style={{ fontSize: '0.875rem', color: '#555', lineHeight: 1.6, marginBottom: '1.25rem' }}>
                  {rev.comment}
                </p>
                <div style={{ fontSize: '0.75rem', color: '#888', borderTop: '1px solid #F0F0F0', paddingTop: '0.75rem' }}>
                  <strong>{rev.author}</strong> • Verified Purchase
                </div>
              </div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
}
