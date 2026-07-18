import React, { useState } from 'react';
import { X, ShieldCheck, CheckCircle2, Lock, CreditCard, Sparkles, Smartphone, Wallet, Truck } from 'lucide-react';
import confetti from 'canvas-confetti';

export default function CheckoutModal({ isOpen, onClose, cartItems, onOrderComplete }) {
  if (!isOpen) return null;

  const [step, setStep] = useState('checkout'); // 'checkout' | 'success'
  const [paymentMethod, setPaymentMethod] = useState('UPI'); // 'UPI' | 'COD' | 'CARD' | 'NETBANKING'
  const [upiApp, setUpiApp] = useState('GPay'); // 'GPay' | 'PhonePe' | 'Paytm'

  const [formData, setFormData] = useState({
    email: 'client@princyy-luxe.com',
    fullName: 'Rajesh Kumar',
    phone: '98765 43210',
    pincode: '400001',
    address: 'Flat 402, Royal Residency, Bandra West',
    city: 'Mumbai',
    state: 'Maharashtra',
    upiId: 'rajesh@okicici'
  });

  const subtotal = cartItems.reduce((acc, i) => acc + i.price * (i.quantity || 1), 0);

  const handleSubmitOrder = (e) => {
    e.preventDefault();
    setStep('success');
    
    try {
      confetti({
        particleCount: 120,
        spread: 80,
        origin: { y: 0.6 },
        colors: ['#D4AF37', '#0B0B0B', '#F3E5AB']
      });
    } catch (err) {
      console.log('Confetti triggered');
    }
  };

  return (
    <div className="drawer-overlay" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1rem', zIndex: 300 }}>
      <div style={{
        background: '#FFFFFF',
        width: '100%',
        maxWidth: '900px',
        maxHeight: '92vh',
        overflowY: 'auto',
        borderRadius: '6px',
        position: 'relative',
        boxShadow: '0 25px 60px rgba(0,0,0,0.4)'
      }}>
        
        {/* Header */}
        <div style={{
          padding: '1.25rem 2rem',
          backgroundColor: '#0B0B0B',
          color: '#FFF',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          borderBottom: '1px solid #222'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <span style={{ fontFamily: "'Playfair Display', serif", fontSize: '1.5rem', fontWeight: 700, letterSpacing: '0.15em', color: '#FFF' }}>
              PRINCYY
            </span>
            <span style={{ fontSize: '0.75rem', color: '#D4AF37', letterSpacing: '0.1em', textTransform: 'uppercase', borderLeft: '1px solid #333', paddingLeft: '0.75rem' }}>
              Express Checkout (India)
            </span>
          </div>

          <button onClick={onClose} style={{ color: '#FFF' }}>
            <X size={20} />
          </button>
        </div>

        {step === 'checkout' ? (
          <form onSubmit={handleSubmitOrder} style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: '2rem', padding: '2rem' }}>
            
            {/* Left: Customer Info & Indian Payments */}
            <div>
              <h3 style={{ fontSize: '1.1rem', fontFamily: "'Playfair Display', serif", marginBottom: '1.25rem' }}>
                1. Delivery Address (India)
              </h3>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '2rem' }}>
                <input 
                  type="text"
                  placeholder="Full Name"
                  value={formData.fullName}
                  onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                  required
                  style={{ padding: '0.8rem 1rem', border: '1px solid #DDD', fontSize: '0.875rem' }}
                />

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                  <input 
                    type="tel" 
                    placeholder="Mobile Number (+91)" 
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    required 
                    style={{ padding: '0.8rem 1rem', border: '1px solid #DDD', fontSize: '0.875rem' }} 
                  />
                  <input 
                    type="text" 
                    placeholder="PIN Code (e.g. 400001)" 
                    value={formData.pincode}
                    onChange={(e) => setFormData({ ...formData, pincode: e.target.value })}
                    required 
                    style={{ padding: '0.8rem 1rem', border: '1px solid #DDD', fontSize: '0.875rem' }} 
                  />
                </div>

                <input 
                  type="text" 
                  placeholder="Street Address / House No. / Landmark" 
                  value={formData.address}
                  onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                  required 
                  style={{ padding: '0.8rem 1rem', border: '1px solid #DDD', fontSize: '0.875rem' }} 
                />

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                  <input 
                    type="text" 
                    placeholder="City" 
                    value={formData.city}
                    onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                    required 
                    style={{ padding: '0.8rem 1rem', border: '1px solid #DDD', fontSize: '0.875rem' }} 
                  />
                  <input 
                    type="text" 
                    placeholder="State" 
                    value={formData.state}
                    onChange={(e) => setFormData({ ...formData, state: e.target.value })}
                    required 
                    style={{ padding: '0.8rem 1rem', border: '1px solid #DDD', fontSize: '0.875rem' }} 
                  />
                </div>
              </div>

              <h3 style={{ fontSize: '1.1rem', fontFamily: "'Playfair Display', serif", marginBottom: '1.25rem' }}>
                2. Select Payment Method
              </h3>

              {/* Payment Tabs */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem', marginBottom: '1.5rem' }}>
                <button
                  type="button"
                  onClick={() => setPaymentMethod('UPI')}
                  style={{
                    padding: '0.85rem',
                    border: paymentMethod === 'UPI' ? '2px solid #D4AF37' : '1px solid #DDD',
                    background: paymentMethod === 'UPI' ? '#FFF8E1' : '#FFF',
                    fontWeight: 600,
                    fontSize: '0.85rem',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '0.4rem'
                  }}
                >
                  <Smartphone size={16} color="#D4AF37" /> Instant UPI (GPay / PhonePe)
                </button>

                <button
                  type="button"
                  onClick={() => setPaymentMethod('COD')}
                  style={{
                    padding: '0.85rem',
                    border: paymentMethod === 'COD' ? '2px solid #D4AF37' : '1px solid #DDD',
                    background: paymentMethod === 'COD' ? '#FFF8E1' : '#FFF',
                    fontWeight: 600,
                    fontSize: '0.85rem',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '0.4rem'
                  }}
                >
                  <Truck size={16} color="#4CAF50" /> Cash on Delivery (COD)
                </button>
              </div>

              {/* UPI Form */}
              {paymentMethod === 'UPI' && (
                <div style={{ background: '#F9F8F6', padding: '1.25rem', border: '1px solid #E0E0E0', marginBottom: '1.5rem' }}>
                  <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, marginBottom: '0.5rem' }}>
                    Select UPI App:
                  </label>
                  <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1rem' }}>
                    {['GPay', 'PhonePe', 'Paytm', 'BHIM'].map(app => (
                      <button 
                        key={app}
                        type="button"
                        onClick={() => setUpiApp(app)}
                        style={{
                          padding: '0.5rem 0.8rem',
                          border: upiApp === app ? '2px solid #0B0B0B' : '1px solid #CCC',
                          background: upiApp === app ? '#0B0B0B' : '#FFF',
                          color: upiApp === app ? '#FFF' : '#0B0B0B',
                          fontSize: '0.8rem',
                          fontWeight: 600
                        }}
                      >
                        {app}
                      </button>
                    ))}
                  </div>

                  <input 
                    type="text"
                    placeholder="Enter UPI ID (e.g. name@upi)"
                    value={formData.upiId}
                    onChange={(e) => setFormData({ ...formData, upiId: e.target.value })}
                    style={{ width: '100%', padding: '0.75rem', border: '1px solid #CCC', fontSize: '0.85rem' }}
                  />
                </div>
              )}

              {/* COD Notice */}
              {paymentMethod === 'COD' && (
                <div style={{ background: '#E8F5E9', padding: '1.25rem', border: '1px solid #C8E6C9', color: '#2E7D32', fontSize: '0.85rem', marginBottom: '1.5rem' }}>
                  <strong>✓ Cash on Delivery Verified:</strong> You can inspect your Princyy shipment upon delivery and pay via cash or UPI directly to the delivery executive.
                </div>
              )}

              <button type="submit" className="btn-gold" style={{ width: '100%', padding: '1.1rem', fontSize: '0.95rem' }}>
                Complete Order • ₹{subtotal.toLocaleString('en-IN')}
              </button>
            </div>

            {/* Right: Order Summary */}
            <div style={{ backgroundColor: '#F9F8F6', padding: '1.75rem', border: '1px solid #E8E6E1' }}>
              <h3 style={{ fontSize: '1.1rem', fontFamily: "'Playfair Display', serif", marginBottom: '1.25rem' }}>
                Order Summary ({cartItems.length} Items)
              </h3>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '1.5rem', maxHeight: '280px', overflowY: 'auto' }}>
                {cartItems.map((item, idx) => (
                  <div key={idx} style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                    <img src={item.images[0]} alt={item.name} style={{ width: '50px', height: '65px', objectFit: 'cover' }} />
                    <div style={{ flex: 1 }}>
                      <h4 style={{ fontSize: '0.85rem', fontWeight: 600 }}>{item.name}</h4>
                      <p style={{ fontSize: '0.75rem', color: '#777' }}>Brand: {item.brand} • Qty: {item.quantity || 1}</p>
                    </div>
                    <span style={{ fontSize: '0.9rem', fontWeight: 700 }}>₹{(item.price * (item.quantity || 1)).toLocaleString('en-IN')}</span>
                  </div>
                ))}
              </div>

              <div style={{ borderTop: '1px solid #DDD', paddingTop: '1rem', display: 'flex', flexDirection: 'column', gap: '0.5rem', fontSize: '0.85rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', color: '#666' }}>
                  <span>Subtotal</span>
                  <span>₹{subtotal.toLocaleString('en-IN')}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', color: '#666' }}>
                  <span>Express India Delivery</span>
                  <span style={{ color: '#2E7D32', fontWeight: 600 }}>FREE</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '1.15rem', fontWeight: 700, color: '#0B0B0B', borderTop: '1px solid #DDD', paddingTop: '0.75rem' }}>
                  <span>Total Amount</span>
                  <span>₹{subtotal.toLocaleString('en-IN')} INR</span>
                </div>
              </div>

            </div>

          </form>
        ) : (
          <div style={{ textAlign: 'center', padding: '4rem 2rem' }}>
            <div style={{ color: '#D4AF37', marginBottom: '1.5rem', display: 'flex', justifyContent: 'center' }}>
              <CheckCircle2 size={64} />
            </div>

            <span className="badge-gold" style={{ marginBottom: '1rem' }}>ORDER CONFIRMED #PR-IN-92817</span>

            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: '2.5rem', marginBottom: '1rem', color: '#0B0B0B' }}>
              Dhanyawad, {formData.fullName}!
            </h2>

            <p style={{ fontSize: '1.05rem', color: '#555', maxWidth: '540px', margin: '0 auto 2rem', lineHeight: '1.7' }}>
              Your order has been dispatched via Express Air Courier to <strong>{formData.city}, {formData.pincode}</strong>. Order tracking updates will be sent via SMS & WhatsApp to <strong>+91 {formData.phone}</strong>.
            </p>

            <button 
              onClick={() => { onOrderComplete(); onClose(); }} 
              className="btn-primary"
            >
              Continue Shopping on Princyy
            </button>
          </div>
        )}

      </div>
    </div>
  );
}
