import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, ShieldCheck, MapPin, Settings } from 'lucide-react';

const MESSAGES = [
  "🇮🇳 Free Express Delivery Across India on Orders Above ₹999 | Code: FESTIVE200",
  "Pay via UPI (GPay, PhonePe, Paytm) or Cash on Delivery (COD) Nationwide",
  "100% Authentic Indian & Global Brands | 30-Day Easy Returns Guaranteed"
];

export default function AnnouncementBar({ onOpenAdmin }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [pincode, setPincode] = useState('400001');

  return (
    <div style={{
      backgroundColor: '#0B0B0B',
      color: '#E5DFD5',
      fontSize: '0.75rem',
      letterSpacing: '0.05em',
      padding: '0.5rem 1.5rem',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      borderBottom: '1px solid #1E1E1E'
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', flex: 1 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: '#D4AF37' }}>
          <MapPin size={13} />
          <span>Deliver to <strong>India ({pincode})</strong></span>
        </div>
      </div>

      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '0.75rem',
        textAlign: 'center',
        flex: 2
      }}>
        <button 
          onClick={() => setCurrentIndex((prev) => (prev === 0 ? MESSAGES.length - 1 : prev - 1))}
          style={{ color: '#888', padding: '2px' }}
        >
          <ChevronLeft size={14} />
        </button>
        <span style={{ fontWeight: 500, minWidth: '320px', color: '#FFF' }}>
          {MESSAGES[currentIndex]}
        </span>
        <button 
          onClick={() => setCurrentIndex((prev) => (prev + 1) % MESSAGES.length)}
          style={{ color: '#888', padding: '2px' }}
        >
          <ChevronRight size={14} />
        </button>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: '1.25rem', flex: 1 }}>
        <span style={{ fontWeight: 600, color: '#D4AF37' }}>🇮🇳 INR (₹)</span>

        {/* Admin Switcher */}
        <button 
          onClick={onOpenAdmin}
          style={{
            backgroundColor: '#1E1E1E',
            color: '#D4AF37',
            padding: '0.25rem 0.6rem',
            borderRadius: '4px',
            fontSize: '0.75rem',
            display: 'flex',
            alignItems: 'center',
            gap: '0.3rem',
            border: '1px solid #333'
          }}
        >
          <Settings size={12} /> Admin Mode
        </button>
      </div>
    </div>
  );
}
