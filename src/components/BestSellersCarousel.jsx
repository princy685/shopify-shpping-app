import React from 'react';
import ProductCard from './ProductCard';
import { Zap } from 'lucide-react';

export default function BestSellersCarousel({ 
  products, 
  onQuickView, 
  onAddToCart, 
  wishlist, 
  toggleWishlist,
  onOpenVideo 
}) {
  return (
    <section style={{ padding: '5rem 0', backgroundColor: '#FFFFFF' }}>
      <div className="container">
        
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '2.5rem', flexWrap: 'wrap', gap: '1rem' }}>
          <div>
            <span className="badge-gold" style={{ marginBottom: '0.5rem' }}>MOST POPULAR IN INDIA</span>
            <h2 style={{ fontSize: '2.5rem', fontFamily: "'Playfair Display', serif", color: '#0B0B0B' }}>
              Today's Flash Deals & Best Sellers
            </h2>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', background: '#FFF3E0', padding: '0.5rem 1rem', borderRadius: '4px', border: '1px solid #FFE0B2' }}>
            <Zap size={16} color="#E65100" />
            <span style={{ fontSize: '0.85rem', fontWeight: 600, color: '#E65100' }}>Flash Sale Ends in 04h : 18m : 42s</span>
          </div>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(270px, 1fr))',
          gap: '2rem'
        }}>
          {products.map((product) => (
            <ProductCard 
              key={product.id}
              product={product}
              onQuickView={onQuickView}
              onAddToCart={onAddToCart}
              wishlist={wishlist}
              toggleWishlist={toggleWishlist}
              onOpenVideo={onOpenVideo}
            />
          ))}
        </div>

      </div>
    </section>
  );
}
