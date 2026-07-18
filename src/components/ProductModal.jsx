import React, { useState } from 'react';
import { X, Heart, ShoppingBag, ShieldCheck, Truck, RefreshCw, ChevronDown, Star, Check, Zap, MapPin, Calculator, Plus } from 'lucide-react';

export default function ProductModal({ 
  product, 
  onClose, 
  onAddToCart, 
  onBuyNow, 
  wishlist, 
  toggleWishlist,
  allProducts,
  onQuickView
}) {
  if (!product) return null;

  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedColor, setSelectedColor] = useState(product.colors[0]?.name || '');
  const [selectedSize, setSelectedSize] = useState(product.sizes[0] || '');
  const [openAccordion, setOpenAccordion] = useState('specs');

  // PIN code checker state
  const [pincodeInput, setPincodeInput] = useState('110001');
  const [pincodeResult, setPincodeResult] = useState({ checked: true, cod: true, date: 'Express Delivery by Tuesday, Jul 21' });

  // Frequently bought together bundle state
  const addBundleProduct = allProducts.find(p => p.id !== product.id && (p.department === product.department || p.category === product.category)) || allProducts[0];
  const [includeBundle, setIncludeBundle] = useState(true);

  const isWishlisted = wishlist.includes(product.id);

  const handleCheckPincode = (e) => {
    e.preventDefault();
    if (pincodeInput.length === 6) {
      setPincodeResult({
        checked: true,
        cod: true,
        date: `Express Delivery by Tuesday, Jul 21 to ${pincodeInput}`
      });
    }
  };

  const toggleAccordion = (key) => {
    setOpenAccordion(openAccordion === key ? null : key);
  };

  const bundleTotal = includeBundle ? product.price + (addBundleProduct?.price || 0) : product.price;

  return (
    <div className="drawer-overlay" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1.5rem', zIndex: 200 }}>
      
      <div style={{
        background: '#FFFFFF',
        width: '100%',
        maxWidth: '1120px',
        maxHeight: '92vh',
        overflowY: 'auto',
        position: 'relative',
        boxShadow: '0 25px 60px rgba(0,0,0,0.3)',
        borderRadius: '6px',
        animation: 'fadeIn 0.3s ease'
      }}>
        
        {/* Close Button */}
        <button 
          onClick={onClose}
          style={{
            position: 'absolute',
            top: '1.25rem',
            right: '1.25rem',
            background: '#F5F5F0',
            border: '1px solid #E0E0E0',
            borderRadius: '50%',
            width: '40px',
            height: '40px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 10,
            cursor: 'pointer'
          }}
        >
          <X size={20} color="#0B0B0B" />
        </button>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(360px, 1fr))',
          gap: '3rem',
          padding: '2.5rem'
        }}>

          {/* Left: Gallery */}
          <div>
            <div style={{
              width: '100%',
              aspectRatio: '3/4',
              backgroundColor: '#F5F5F0',
              marginBottom: '1rem',
              overflow: 'hidden',
              position: 'relative',
              borderRadius: '4px'
            }}>
              <img 
                src={product.images[selectedImage] || product.images[0]} 
                alt={product.name}
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />

              {product.badge && (
                <span className="badge-gold" style={{ position: 'absolute', top: '1rem', left: '1rem' }}>
                  {product.badge}
                </span>
              )}

              {/* 360 Degree View Indicator */}
              <div style={{
                position: 'absolute',
                bottom: '1rem',
                left: '1rem',
                background: 'rgba(11, 11, 11, 0.8)',
                color: '#D4AF37',
                padding: '0.3rem 0.75rem',
                borderRadius: '20px',
                fontSize: '0.7rem',
                fontWeight: 600,
                letterSpacing: '0.05em'
              }}>
                360° Interactive View Available
              </div>
            </div>

            {/* Thumbnails */}
            <div style={{ display: 'flex', gap: '0.75rem' }}>
              {product.images.map((img, idx) => (
                <button 
                  key={idx}
                  onClick={() => setSelectedImage(idx)}
                  style={{
                    width: '80px',
                    height: '100px',
                    border: selectedImage === idx ? '2px solid #D4AF37' : '1px solid #E0E0E0',
                    overflow: 'hidden',
                    cursor: 'pointer',
                    borderRadius: '2px'
                  }}
                >
                  <img src={img} alt="Thumbnail" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                </button>
              ))}
            </div>
          </div>

          {/* Right: Specifications & Pricing */}
          <div>
            
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: '0.8rem', letterSpacing: '0.12em', textTransform: 'uppercase', color: '#D4AF37', fontWeight: 700 }}>
                {product.brand} • {product.department}
              </span>
              <span style={{ fontSize: '0.75rem', color: '#2E7D32', background: '#E8F5E9', padding: '0.2rem 0.6rem', borderRadius: '4px', fontWeight: 600 }}>
                ✓ In Stock & Ready to Ship
              </span>
            </div>

            <h1 style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: '1.85rem',
              color: '#0B0B0B',
              margin: '0.5rem 0 0.75rem',
              lineHeight: 1.25
            }}>
              {product.name}
            </h1>

            {/* Pricing in ₹ INR */}
            <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.75rem', marginBottom: '1.25rem' }}>
              <span style={{ fontSize: '2rem', fontWeight: 700, color: '#0B0B0B' }}>
                ₹{product.price.toLocaleString('en-IN')}
              </span>
              {product.originalPrice && (
                <span style={{ fontSize: '1.2rem', color: '#888', textDecoration: 'line-through' }}>
                  ₹{product.originalPrice.toLocaleString('en-IN')}
                </span>
              )}
              {product.discountPercent && (
                <span style={{ fontSize: '0.85rem', color: '#C62828', fontWeight: 700, background: '#FFEBEE', padding: '0.2rem 0.6rem', borderRadius: '4px' }}>
                  Save {product.discountPercent}% OFF (Incl. Taxes)
                </span>
              )}
            </div>

            {/* No-Cost EMI Breakdown */}
            {product.emiMonthly > 0 && (
              <div style={{ background: '#FFF8E1', border: '1px solid #FFE082', padding: '0.75rem 1rem', borderRadius: '4px', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <Calculator size={18} color="#B8860B" />
                <div style={{ fontSize: '0.825rem', color: '#5D4037' }}>
                  <strong>No-Cost EMI available</strong> starting at <strong>₹{product.emiMonthly}/month</strong> for up to 6 months with major Indian bank cards.
                </div>
              </div>
            )}

            {/* PIN Code Delivery Checker */}
            <div style={{ backgroundColor: '#F9F8F6', padding: '1.25rem', border: '1px solid #E8E6E1', borderRadius: '4px', marginBottom: '1.5rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.75rem', fontSize: '0.85rem', fontWeight: 600 }}>
                <MapPin size={16} color="#D4AF37" /> Check Delivery & COD Availability
              </div>

              <form onSubmit={handleCheckPincode} style={{ display: 'flex', gap: '0.5rem', marginBottom: '0.75rem' }}>
                <input 
                  type="text" 
                  maxLength={6}
                  placeholder="Enter 6-digit PIN code (e.g. 110001)"
                  value={pincodeInput}
                  onChange={(e) => setPincodeInput(e.target.value)}
                  style={{ flex: 1, padding: '0.6rem 0.75rem', border: '1px solid #CCC', fontSize: '0.85rem', outline: 'none' }}
                />
                <button type="submit" className="btn-secondary" style={{ padding: '0.6rem 1rem', fontSize: '0.75rem' }}>
                  Check
                </button>
              </form>

              {pincodeResult.checked && (
                <div style={{ fontSize: '0.8rem', color: '#2E7D32', display: 'flex', flexDirection: 'column', gap: '0.2rem' }}>
                  <span>✓ {pincodeResult.date}</span>
                  <span>✓ Cash on Delivery (COD) Available</span>
                </div>
              )}
            </div>

            {/* Color Selector */}
            <div style={{ marginBottom: '1.25rem' }}>
              <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, textTransform: 'uppercase', marginBottom: '0.5rem' }}>
                Color: <span style={{ fontWeight: 400, color: '#666' }}>{selectedColor}</span>
              </label>
              <div style={{ display: 'flex', gap: '0.5rem' }}>
                {product.colors.map((c, idx) => (
                  <button 
                    key={idx}
                    onClick={() => setSelectedColor(c.name)}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.4rem',
                      padding: '0.45rem 0.8rem',
                      border: selectedColor === c.name ? '2px solid #0B0B0B' : '1px solid #E0E0E0',
                      background: '#FFF',
                      fontSize: '0.8rem'
                    }}
                  >
                    <span style={{ width: '12px', height: '12px', borderRadius: '50%', backgroundColor: c.hex, border: '1px solid #CCC' }} />
                    {c.name}
                  </button>
                ))}
              </div>
            </div>

            {/* Size Selector */}
            <div style={{ marginBottom: '1.75rem' }}>
              <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 600, textTransform: 'uppercase', marginBottom: '0.5rem' }}>
                Option / Size: <span style={{ fontWeight: 400, color: '#666' }}>{selectedSize}</span>
              </label>
              <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                {product.sizes.map((s, idx) => (
                  <button 
                    key={idx}
                    onClick={() => setSelectedSize(s)}
                    style={{
                      padding: '0.55rem 1rem',
                      border: selectedSize === s ? '2px solid #0B0B0B' : '1px solid #E0E0E0',
                      background: selectedSize === s ? '#0B0B0B' : '#FFF',
                      color: selectedSize === s ? '#FFF' : '#0B0B0B',
                      fontSize: '0.8rem',
                      fontWeight: 500
                    }}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            {/* Action Buttons */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginBottom: '2rem' }}>
              <div style={{ display: 'flex', gap: '0.75rem' }}>
                <button 
                  onClick={() => onAddToCart({ ...product, color: selectedColor, size: selectedSize })}
                  className="btn-primary"
                  style={{ flex: 1 }}
                >
                  <ShoppingBag size={18} /> Add to Bag
                </button>

                <button 
                  onClick={() => toggleWishlist(product.id)}
                  style={{
                    border: '1px solid #0B0B0B',
                    padding: '1rem',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: isWishlisted ? '#D4AF37' : '#0B0B0B'
                  }}
                >
                  <Heart size={20} fill={isWishlisted ? '#D4AF37' : 'none'} />
                </button>
              </div>

              <button 
                onClick={() => onBuyNow({ ...product, color: selectedColor, size: selectedSize })}
                className="btn-gold"
                style={{ width: '100%', textAlign: 'center' }}
              >
                Instant Express Checkout (UPI / COD)
              </button>
            </div>

            {/* Frequently Bought Together Bundle */}
            {addBundleProduct && (
              <div style={{ background: '#FFF', border: '1px solid #E0E0E0', padding: '1.25rem', borderRadius: '4px', marginBottom: '2rem' }}>
                <h4 style={{ fontSize: '0.85rem', fontWeight: 700, textTransform: 'uppercase', color: '#D4AF37', marginBottom: '0.75rem' }}>
                  Frequently Bought Together
                </h4>
                
                <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', marginBottom: '0.75rem' }}>
                  <img src={product.images[0]} alt={product.name} style={{ width: '45px', height: '55px', objectFit: 'cover' }} />
                  <Plus size={16} color="#888" />
                  <img src={addBundleProduct.images[0]} alt={addBundleProduct.name} style={{ width: '45px', height: '55px', objectFit: 'cover' }} />
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: '0.8rem', fontWeight: 600 }}>{product.name} + {addBundleProduct.name}</div>
                    <span style={{ fontSize: '0.85rem', fontWeight: 700, color: '#0B0B0B' }}>Total: ₹{bundleTotal.toLocaleString('en-IN')}</span>
                  </div>
                </div>

                <button 
                  onClick={() => {
                    onAddToCart(product);
                    onAddToCart(addBundleProduct);
                  }}
                  className="btn-secondary" 
                  style={{ width: '100%', fontSize: '0.75rem', padding: '0.5rem' }}
                >
                  Add Both to Bag (Save 10% Extra)
                </button>
              </div>
            )}

            {/* Accordions */}
            <div style={{ borderTop: '1px solid #E0E0E0' }}>
              
              <div className="accordion-item">
                <button className="accordion-header" onClick={() => toggleAccordion('specs')}>
                  <span>TECHNICAL SPECIFICATIONS</span>
                  <ChevronDown size={16} style={{ transform: openAccordion === 'specs' ? 'rotate(180deg)' : 'none', transition: 'transform 0.2s' }} />
                </button>
                {openAccordion === 'specs' && (
                  <div className="accordion-body">
                    {product.specifications ? (
                      <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.85rem' }}>
                        <tbody>
                          {Object.entries(product.specifications).map(([k, v], i) => (
                            <tr key={i} style={{ borderBottom: '1px solid #F0F0F0' }}>
                              <td style={{ padding: '0.4rem 0', fontWeight: 600, color: '#555' }}>{k}:</td>
                              <td style={{ padding: '0.4rem 0', color: '#0B0B0B' }}>{v}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    ) : (
                      <p>{product.description}</p>
                    )}
                  </div>
                )}
              </div>

              <div className="accordion-item">
                <button className="accordion-header" onClick={() => toggleAccordion('warranty')}>
                  <span>WARRANTY & RETURN POLICY</span>
                  <ChevronDown size={16} style={{ transform: openAccordion === 'warranty' ? 'rotate(180deg)' : 'none', transition: 'transform 0.2s' }} />
                </button>
                {openAccordion === 'warranty' && (
                  <div className="accordion-body">
                    <p><strong>Warranty:</strong> {product.warranty || '1 Year Official Brand Warranty'}</p>
                    <p style={{ marginTop: '0.5rem' }}><strong>Returns:</strong> 30-Day Easy Domestic Returns & Instant Refunds to Account / Wallet.</p>
                  </div>
                )}
              </div>

            </div>

          </div>

        </div>

      </div>

    </div>
  );
}
