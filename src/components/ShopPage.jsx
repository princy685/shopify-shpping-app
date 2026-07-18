import React, { useState } from 'react';
import { SlidersHorizontal, Search } from 'lucide-react';
import ProductCard from './ProductCard';
import { DEPARTMENTS, BRANDS } from '../data/products';

export default function ShopPage({ 
  products, 
  onQuickView, 
  onAddToCart, 
  wishlist, 
  toggleWishlist,
  selectedCategory,
  setSelectedCategory,
  searchQuery,
  setSearchQuery,
  onOpenVideo
}) {
  const [selectedBrand, setSelectedBrand] = useState('All');
  const [priceRange, setPriceRange] = useState('All');
  const [sortBy, setSortBy] = useState('featured');

  // Filtering logic
  let filtered = products.filter(product => {
    // Department / Category match
    if (selectedCategory && selectedCategory !== 'All') {
      const q = selectedCategory.toLowerCase();
      const matchDept = product.department?.toLowerCase() === q;
      const matchCat = product.category?.toLowerCase() === q;
      if (!matchDept && !matchCat) return false;
    }

    // Brand filter
    if (selectedBrand !== 'All' && product.brand !== selectedBrand) {
      return false;
    }

    // Price tier filter
    if (priceRange === 'Budget' && product.price > 999) return false;
    if (priceRange === 'Mid' && (product.price < 1000 || product.price > 5000)) return false;
    if (priceRange === 'Premium' && (product.price < 5000 || product.price > 20000)) return false;
    if (priceRange === 'Luxury' && product.price < 20000) return false;

    // Search query
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const matchName = product.name.toLowerCase().includes(q);
      const matchBrand = product.brand?.toLowerCase().includes(q);
      const matchDept = product.department?.toLowerCase().includes(q);
      if (!matchName && !matchBrand && !matchDept) return false;
    }

    return true;
  });

  // Sorting
  if (sortBy === 'price-low') {
    filtered.sort((a, b) => a.price - b.price);
  } else if (sortBy === 'price-high') {
    filtered.sort((a, b) => b.price - a.price);
  } else if (sortBy === 'rating') {
    filtered.sort((a, b) => b.rating - a.rating);
  }

  return (
    <div style={{ backgroundColor: '#FFFFFF', minHeight: '80vh', padding: '3rem 0 6rem' }}>
      <div className="container">
        
        {/* Breadcrumbs */}
        <div style={{ marginBottom: '2.5rem', borderBottom: '1px solid #E8E6E1', paddingBottom: '1.5rem' }}>
          <span style={{ fontSize: '0.75rem', color: '#888', letterSpacing: '0.1em', uppercase: 'true' }}>
            HOME / STORE CATALOG / {selectedCategory || 'ALL DEPARTMENTS'}
          </span>
          
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginTop: '0.5rem', flexWrap: 'wrap', gap: '1rem' }}>
            <div>
              <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: '2.5rem', color: '#0B0B0B' }}>
                {selectedCategory === 'All' || !selectedCategory ? 'All 20 Mega Departments' : selectedCategory}
              </h1>
              <p style={{ fontSize: '0.9rem', color: '#666', marginTop: '0.25rem' }}>
                Showing {filtered.length} products across 20,000+ total scale inventory
              </p>
            </div>

            {/* Sorting */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <SlidersHorizontal size={16} color="#888" />
              <span style={{ fontSize: '0.85rem', color: '#555' }}>Sort By:</span>
              <select 
                value={sortBy} 
                onChange={(e) => setSortBy(e.target.value)}
                style={{
                  padding: '0.5rem 1rem',
                  border: '1px solid #CCC',
                  fontSize: '0.85rem',
                  outline: 'none',
                  backgroundColor: '#FFF'
                }}
              >
                <option value="featured">Featured Deals</option>
                <option value="price-low">Price: Low to High (₹)</option>
                <option value="price-high">Price: High to Low (₹)</option>
                <option value="rating">Highest Rated</option>
              </select>
            </div>
          </div>
        </div>

        {/* Sidebar + Catalog */}
        <div style={{ display: 'grid', gridTemplateColumns: '260px 1fr', gap: '3rem' }}>
          
          {/* Sidebar */}
          <aside style={{ borderRight: '1px solid #F0F0F0', paddingRight: '1.5rem' }}>
            
            {/* Search */}
            <div style={{ marginBottom: '2rem' }}>
              <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '0.5rem' }}>
                Search Store
              </label>
              <div style={{ position: 'relative' }}>
                <Search size={14} color="#888" style={{ position: 'absolute', top: '50%', left: '0.65rem', transform: 'translateY(-50%)' }} />
                <input 
                  type="text" 
                  placeholder="Keywords..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  style={{
                    width: '100%',
                    padding: '0.55rem 0.65rem 0.55rem 2rem',
                    border: '1px solid #DDD',
                    fontSize: '0.825rem',
                    outline: 'none'
                  }}
                />
              </div>
            </div>

            {/* Department Filter */}
            <div style={{ marginBottom: '2rem' }}>
              <h3 style={{ fontSize: '0.85rem', fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '1rem', color: '#D4AF37' }}>
                20 Mega Departments
              </h3>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.4rem', fontSize: '0.85rem', maxHeight: '350px', overflowY: 'auto' }}>
                <li>
                  <button 
                    onClick={() => setSelectedCategory('All')}
                    style={{ fontWeight: selectedCategory === 'All' ? 700 : 400, color: selectedCategory === 'All' ? '#0B0B0B' : '#666' }}
                  >
                    All Departments (20,000+)
                  </button>
                </li>
                {DEPARTMENTS.map((dept) => (
                  <li key={dept.id}>
                    <button 
                      onClick={() => setSelectedCategory(dept.id)}
                      style={{
                        color: selectedCategory === dept.id ? '#0B0B0B' : '#666',
                        fontWeight: selectedCategory === dept.id ? 700 : 400,
                        textAlign: 'left'
                      }}
                    >
                      {dept.name}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Price Range Filter */}
            <div style={{ marginBottom: '2rem' }}>
              <h3 style={{ fontSize: '0.85rem', fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '1rem', color: '#D4AF37' }}>
                Price Range (₹)
              </h3>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.5rem', fontSize: '0.85rem' }}>
                {[
                  { label: 'All Prices', val: 'All' },
                  { label: 'Budget (₹199 – ₹999)', val: 'Budget' },
                  { label: 'Mid Range (₹1,000 – ₹5,000)', val: 'Mid' },
                  { label: 'Premium (₹5,000 – ₹20,000)', val: 'Premium' },
                  { label: 'Luxury (₹20,000+)', val: 'Luxury' }
                ].map(tier => (
                  <li key={tier.val}>
                    <button 
                      onClick={() => setPriceRange(tier.val)}
                      style={{ color: priceRange === tier.val ? '#0B0B0B' : '#666', fontWeight: priceRange === tier.val ? 700 : 400, textAlign: 'left' }}
                    >
                      {tier.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Brand Filter */}
            <div style={{ marginBottom: '2rem' }}>
              <h3 style={{ fontSize: '0.85rem', fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '1rem', color: '#D4AF37' }}>
                Top Brands
              </h3>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.4rem', fontSize: '0.85rem' }}>
                <li>
                  <button onClick={() => setSelectedBrand('All')} style={{ fontWeight: selectedBrand === 'All' ? 700 : 400, color: selectedBrand === 'All' ? '#0B0B0B' : '#666' }}>All Brands</button>
                </li>
                {BRANDS.map(br => (
                  <li key={br.name}>
                    <button 
                      onClick={() => setSelectedBrand(br.name)}
                      style={{ color: selectedBrand === br.name ? '#0B0B0B' : '#666', fontWeight: selectedBrand === br.name ? 700 : 400, textAlign: 'left' }}
                    >
                      {br.name}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Reset */}
            {(selectedCategory !== 'All' || selectedBrand !== 'All' || priceRange !== 'All' || searchQuery) && (
              <button 
                onClick={() => { setSelectedCategory('All'); setSelectedBrand('All'); setPriceRange('All'); setSearchQuery(''); }}
                className="btn-secondary"
                style={{ width: '100%', fontSize: '0.75rem', padding: '0.5rem' }}
              >
                Reset Filters
              </button>
            )}

          </aside>

          {/* Catalog Grid */}
          <div>
            {filtered.length === 0 ? (
              <div style={{ textAlign: 'center', padding: '5rem 2rem', background: '#F9F8F6', border: '1px dashed #CCC' }}>
                <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: '1.5rem', marginBottom: '0.5rem' }}>No products match your criteria</h3>
                <p style={{ fontSize: '0.9rem', color: '#777', marginBottom: '1.5rem' }}>Try adjusting price ranges or brand filters.</p>
                <button onClick={() => { setSelectedCategory('All'); setSelectedBrand('All'); setPriceRange('All'); setSearchQuery(''); }} className="btn-primary">
                  View All Products
                </button>
              </div>
            ) : (
              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))',
                gap: '2rem'
              }}>
                {filtered.map((product) => (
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
            )}
          </div>

        </div>

      </div>
    </div>
  );
}
