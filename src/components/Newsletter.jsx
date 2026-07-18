import React, { useState } from 'react';
import { Mail, CheckCircle } from 'lucide-react';

export default function Newsletter() {
  const [email, setEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email.trim()) {
      setIsSubscribed(true);
    }
  };

  return (
    <section style={{
      backgroundColor: '#0B0B0B',
      color: '#FFFFFF',
      padding: '5.5rem 0',
      position: 'relative',
      overflow: 'hidden'
    }}>
      <div className="container" style={{ position: 'relative', zIndex: 10, textAlign: 'center', maxWidth: '680px' }}>
        
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', color: '#D4AF37', marginBottom: '1rem' }} className="badge-gold">
          <Mail size={14} />
          <span>EXCLUSIVE INSIDER ACCESS</span>
        </div>

        <h2 style={{
          fontSize: '2.5rem',
          fontFamily: "'Playfair Display', serif",
          color: '#FFFFFF',
          marginBottom: '1rem'
        }}>
          Join the Princyy Circle
        </h2>

        <p style={{
          fontSize: '1rem',
          color: '#BBB',
          marginBottom: '2.5rem',
          fontWeight: 300,
          lineHeight: 1.7
        }}>
          Receive private invitations to seasonal trunk shows, early access to limited artisanal drops, and <strong>10% off your initial order</strong>.
        </p>

        {isSubscribed ? (
          <div style={{
            background: 'rgba(212, 175, 55, 0.15)',
            border: '1px solid #D4AF37',
            padding: '1.5rem',
            borderRadius: '4px',
            color: '#F4E8C1',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '0.75rem'
          }}>
            <CheckCircle size={24} color="#D4AF37" />
            <div>
              <h4 style={{ fontSize: '1rem', fontWeight: 600 }}>Welcome to the Princyy Circle</h4>
              <p style={{ fontSize: '0.85rem', color: '#EEE' }}>Your 10% discount code <strong>PRINCYY10</strong> has been applied to your bag.</p>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
            <input 
              type="email"
              placeholder="Enter your email address..."
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              style={{
                flex: 1,
                minWidth: '280px',
                padding: '1.1rem 1.5rem',
                backgroundColor: '#1A1A1A',
                border: '1px solid #333',
                color: '#FFF',
                fontSize: '0.9rem',
                fontFamily: "'Inter', sans-serif",
                outline: 'none'
              }}
            />
            <button type="submit" className="btn-gold" style={{ padding: '1.1rem 2rem' }}>
              Subscribe
            </button>
          </form>
        )}

        <p style={{ fontSize: '0.75rem', color: '#666', marginTop: '1.5rem' }}>
          We honor your privacy. Unsubscribe at any time with a single click.
        </p>

      </div>
    </section>
  );
}
