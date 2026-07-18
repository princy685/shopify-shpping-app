import React, { useState } from 'react';
import { X, Trash2, Plus, Minus, ShoppingBag, ArrowRight, ShieldCheck, Tag, Zap } from 'lucide-react';

export default function CartDrawer({ 
  isOpen, 
  onClose, 
  cartItems, 
  updateQuantity, 
  removeItem, 
  onProceedToCheckout 
}) {
  if (!isOpen) return null;

  const [promoCode, setPromoCode] = useState('');
  const [discountVal, setDiscountVal] = useState(0);
  const [promoSuccess, setPromoSuccess] = useState('');
  const [promoError, setPromoError] = useState('');

  const subtotal = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const freeShippingThreshold = 999;
  const progressPercent = Math.min(100, (subtotal / freeShippingThreshold) * 100);
  const remainingForFreeShipping = Math.max(0, freeShippingThreshold - subtotal);

  const finalTotal = Math.max(0, subtotal - discountVal);

  const handleApplyPromo = (e) => {
    e.preventDefault();
    const code = promoCode.trim().toUpperCase();
    if (code === 'FESTIVE200' || code === 'PRINCYY200') {
      setDiscountVal(200);
      setPromoSuccess('₹200 Festive Discount Applied!');
      setPromoError('');
    } else if (code === 'PRINCYY10') {
      setDiscountVal(Math.round(subtotal * 0.1));
      setPromoSuccess('10% Luxury Discount Applied!');
      setPromoError('');
    } else {
      setPromoError('Invalid coupon code. Try FESTIVE200.');
      setPromoSuccess('');
    }
  };

  return (
    <>
      <div className="drawer-overlay" onClick={onClose} />
      
      <div className="drawer-content">
        
        {/* Header */}
        <div style={{
          padding: '1.5rem 2rem',
          borderBottom: '1px solid #E8E6E1',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          background: '#0B0B0B',
          color: '#FFF'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <ShoppingBag size={20} color="#D4AF37" />
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: '1.25rem', letterSpacing: '0.05em' }}>
              Your Bag ({cartItems.reduce((acc, i) => acc + i.quantity, 0)} Items)
            </h2>
          </div>
          <button onClick={onClose} style={{ color: '#FFF' }}>
            <X size={22} />
          </button>
        </div>

        {/* Free Shipping Meter above ₹999 */}
        <div style={{
          padding: '1rem 2rem',
          backgroundColor: '#F9F8F6',
          borderBottom: '1px solid #E8E6E1',
          fontSize: '0.825rem'
        }}>
          {remainingForFreeShipping > 0 ? (
            <p style={{ color: '#444', marginBottom: '0.5rem' }}>
              Add <strong>₹{remainingForFreeShipping.toLocaleString('en-IN')}</strong> more for <strong>Free Express Shipping across India</strong>
            </p>
          ) : (
            <p style={{ color: '#1B5E20', fontWeight: 600, marginBottom: '0.5rem' }}>
              ✓ You unlocked Free Express Delivery & COD Nationwide!
            </p>
          )}

          <div style={{ width: '100%', height: '5px', backgroundColor: '#E0E0E0', borderRadius: '3px', overflow: 'hidden' }}>
            <div style={{
              width: `${progressPercent}%`,
              height: '100%',
              backgroundColor: '#D4AF37',
              transition: 'width 0.4s ease'
            }} />
          </div>
        </div>

        {/* Cart Items */}
        <div style={{ flex: 1, overflowY: 'auto', padding: '1.5rem 2rem' }}>
          {cartItems.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '3rem 1rem' }}>
              <ShoppingBag size={48} color="#CCC" style={{ marginBottom: '1rem' }} />
              <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: '1.25rem', marginBottom: '0.5rem' }}>Your shopping bag is empty</h3>
              <p style={{ fontSize: '0.875rem', color: '#777', marginBottom: '1.5rem' }}>Discover top electronics, fashion, and home essentials.</p>
              <button onClick={onClose} className="btn-primary">
                Explore Products
              </button>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              {cartItems.map((item, index) => (
                <div key={index} style={{
                  display: 'flex',
                  gap: '1rem',
                  paddingBottom: '1rem',
                  borderBottom: '1px solid #F0F0F0'
                }}>
                  <img src={item.images[0]} alt={item.name} style={{ width: '75px', height: '90px', objectFit: 'cover', background: '#F5F5F0', borderRadius: '2px' }} />
                  
                  <div style={{ flex: 1 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.2rem' }}>
                      <h4 style={{ fontFamily: "'Playfair Display', serif", fontSize: '0.95rem', fontWeight: 600 }}>{item.name}</h4>
                      <button onClick={() => removeItem(index)} style={{ color: '#999' }}>
                        <Trash2 size={16} />
                      </button>
                    </div>

                    <p style={{ fontSize: '0.75rem', color: '#777', marginBottom: '0.4rem' }}>
                      Brand: {item.brand || 'Princyy'} | Option: {item.color || 'Standard'}
                    </p>

                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                      <div style={{ display: 'flex', alignItems: 'center', border: '1px solid #DDD' }}>
                        <button 
                          onClick={() => updateQuantity(index, item.quantity - 1)}
                          style={{ padding: '0.2rem 0.5rem', color: '#555' }}
                        >
                          <Minus size={12} />
                        </button>
                        <span style={{ fontSize: '0.85rem', fontWeight: 600, padding: '0 0.5rem' }}>{item.quantity}</span>
                        <button 
                          onClick={() => updateQuantity(index, item.quantity + 1)}
                          style={{ padding: '0.2rem 0.5rem', color: '#555' }}
                        >
                          <Plus size={12} />
                        </button>
                      </div>

                      <span style={{ fontWeight: 700, fontSize: '1rem', color: '#0B0B0B' }}>
                        ₹{(item.price * item.quantity).toLocaleString('en-IN')}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer Summary */}
        {cartItems.length > 0 && (
          <div style={{
            padding: '1.5rem 2rem',
            borderTop: '1px solid #E8E6E1',
            backgroundColor: '#FFF'
          }}>
            
            {/* Coupon Code Input */}
            <form onSubmit={handleApplyPromo} style={{ display: 'flex', gap: '0.5rem', marginBottom: '1rem' }}>
              <div style={{ flex: 1, position: 'relative' }}>
                <Tag size={14} color="#888" style={{ position: 'absolute', top: '50%', left: '0.75rem', transform: 'translateY(-50%)' }} />
                <input 
                  type="text"
                  placeholder="Coupon Code (e.g. FESTIVE200)"
                  value={promoCode}
                  onChange={(e) => setPromoCode(e.target.value)}
                  style={{
                    width: '100%',
                    padding: '0.65rem 0.75rem 0.65rem 2.25rem',
                    border: '1px solid #DDD',
                    fontSize: '0.8rem',
                    outline: 'none',
                    textTransform: 'uppercase'
                  }}
                />
              </div>
              <button type="submit" className="btn-secondary" style={{ padding: '0.65rem 1rem', fontSize: '0.75rem' }}>
                Apply
              </button>
            </form>
            {promoSuccess && <p style={{ fontSize: '0.75rem', color: '#2E7D32', marginBottom: '0.5rem' }}>{promoSuccess}</p>}
            {promoError && <p style={{ fontSize: '0.75rem', color: '#C62828', marginBottom: '0.5rem' }}>{promoError}</p>}

            {/* Calculations in ₹ INR */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem', fontSize: '0.875rem', marginBottom: '1.25rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', color: '#666' }}>
                <span>Bag Subtotal</span>
                <span>₹{subtotal.toLocaleString('en-IN')}</span>
              </div>

              {discountVal > 0 && (
                <div style={{ display: 'flex', justifyContent: 'space-between', color: '#D4AF37', fontWeight: 600 }}>
                  <span>Festive Coupon Savings</span>
                  <span>-₹{discountVal.toLocaleString('en-IN')}</span>
                </div>
              )}

              <div style={{ display: 'flex', justifyContent: 'space-between', color: '#666' }}>
                <span>Delivery Charge</span>
                <span>{remainingForFreeShipping === 0 ? 'FREE' : '₹99'}</span>
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '1.15rem', fontWeight: 700, color: '#0B0B0B', borderTop: '1px solid #F0F0F0', paddingTop: '0.5rem', marginTop: '0.25rem' }}>
                <span>Grand Total</span>
                <span>₹{(finalTotal + (remainingForFreeShipping === 0 ? 0 : 99)).toLocaleString('en-IN')}</span>
              </div>
            </div>

            <button 
              onClick={() => { onClose(); onProceedToCheckout({ cartItems, finalTotal }); }}
              className="btn-gold"
              style={{ width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}
            >
              Proceed to Checkout (UPI / COD) <ArrowRight size={18} />
            </button>

            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.4rem', marginTop: '0.75rem', fontSize: '0.75rem', color: '#888' }}>
              <ShieldCheck size={14} color="#D4AF37" />
              <span>Supports PhonePe, Google Pay, Paytm, Cards & COD</span>
            </div>

          </div>
        )}

      </div>
    </>
  );
}
