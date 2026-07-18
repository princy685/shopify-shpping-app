import React, { useState } from 'react';
import { Search, ShoppingBag, Heart, Menu, X, ChevronDown, Mic, Camera, Grid, Sparkles } from 'lucide-react';
import { DEPARTMENTS } from '../data/products';

export default function Navbar({ 
  activeTab, 
  setActiveTab, 
  cartCount, 
  openCart, 
  wishlistCount, 
  searchQuery, 
  setSearchQuery,
  onSelectDepartment,
  onOpenVoiceSearch,
  onOpenAdmin
}) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isDeptHovered, setIsDeptHovered] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  const handleNavClick = (tab) => {
    setActiveTab(tab);
    setIsMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="header-glass" style={{ sticky: 'top', position: 'sticky', top: 0, zIndex: 90 }}>
      <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: '80px' }}>
        
        {/* Left: Brand Logo & Department Mega Trigger */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '2rem' }}>
          
          <button 
            onClick={() => handleNavClick('home')}
            style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: '1.85rem',
              fontWeight: 700,
              letterSpacing: '0.2em',
              color: '#0B0B0B',
              textTransform: 'uppercase'
            }}
          >
            PRINCYY
          </button>

          {/* Department Mega Dropdown Trigger */}
          <div 
            style={{ position: 'relative' }}
            onMouseEnter={() => setIsDeptHovered(true)}
            onMouseLeave={() => setIsDeptHovered(false)}
          >
            <button 
              onClick={() => handleNavClick('shop')}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.4rem',
                backgroundColor: '#0B0B0B',
                color: '#FFFFFF',
                padding: '0.55rem 1rem',
                borderRadius: '4px',
                fontSize: '0.8rem',
                letterSpacing: '0.08em',
                fontWeight: 600,
                textTransform: 'uppercase'
              }}
            >
              <Grid size={15} color="#D4AF37" /> All Departments <ChevronDown size={14} />
            </button>

            {/* Department Mega Menu */}
            {isDeptHovered && (
              <div style={{
                position: 'absolute',
                top: '100%',
                left: 0,
                width: '750px',
                background: '#FFFFFF',
                boxShadow: '0 20px 40px rgba(0,0,0,0.15)',
                border: '1px solid #E8E6E1',
                padding: '1.75rem',
                display: 'grid',
                gridTemplateColumns: 'repeat(3, 1fr)',
                gap: '1.5rem',
                zIndex: 100,
                animation: 'fadeIn 0.2s ease'
              }}>
                {DEPARTMENTS.map((dept) => (
                  <div key={dept.id} style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
                    <img src={dept.image} alt={dept.name} style={{ width: '45px', height: '45px', objectFit: 'cover', borderRadius: '4px' }} />
                    <div>
                      <button 
                        onClick={() => { onSelectDepartment(dept.id); handleNavClick('shop'); setIsDeptHovered(false); }}
                        style={{ fontSize: '0.85rem', fontWeight: 600, color: '#0B0B0B', textAlign: 'left', display: 'block' }}
                      >
                        {dept.name}
                      </button>
                      <span style={{ fontSize: '0.7rem', color: '#888' }}>{dept.count}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

        </div>

        {/* Center Search Input with AI Triggers */}
        <div style={{ flex: 1, maxWidth: '480px', margin: '0 1.5rem', position: 'relative' }}>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            backgroundColor: '#F5F5F0',
            border: '1px solid #DDD',
            borderRadius: '4px',
            padding: '0.45rem 0.85rem'
          }}>
            <Search size={18} color="#888" style={{ marginRight: '0.5rem' }} />
            <input 
              type="text"
              placeholder="Search boAt earbuds, Titan watches, Prestige air fryer..."
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                if (activeTab !== 'shop') setActiveTab('shop');
              }}
              style={{
                border: 'none',
                outline: 'none',
                width: '100%',
                background: 'transparent',
                fontSize: '0.85rem',
                fontFamily: "'Inter', sans-serif"
              }}
            />

            {/* AI Voice & Visual Search Icons */}
            <div style={{ display: 'flex', gap: '0.4rem', borderLeft: '1px solid #CCC', paddingLeft: '0.5rem' }}>
              <button 
                onClick={onOpenVoiceSearch}
                style={{ color: '#D4AF37', padding: '2px' }}
                title="AI Voice & Visual Search"
              >
                <Mic size={16} />
              </button>
              <button 
                onClick={onOpenVoiceSearch}
                style={{ color: '#0B0B0B', padding: '2px' }}
                title="Visual Image Search"
              >
                <Camera size={16} />
              </button>
            </div>
          </div>
        </div>

        {/* Right Navigation & Cart */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem' }}>
          
          <button 
            onClick={() => handleNavClick('shop')}
            style={{ fontSize: '0.825rem', letterSpacing: '0.1em', uppercase: 'true', fontWeight: activeTab === 'shop' ? 600 : 400 }}
          >
            Festive Store
          </button>

          <button 
            onClick={() => handleNavClick('about')}
            style={{ fontSize: '0.825rem', letterSpacing: '0.1em', uppercase: 'true', fontWeight: activeTab === 'about' ? 600 : 400 }}
          >
            About Us
          </button>

          {/* Wishlist */}
          <button 
            onClick={() => handleNavClick('shop')} 
            style={{ position: 'relative', color: '#0B0B0B', padding: '0.25rem' }}
          >
            <Heart size={20} />
            {wishlistCount > 0 && (
              <span style={{
                position: 'absolute',
                top: -4,
                right: -6,
                background: '#D4AF37',
                color: '#0B0B0B',
                fontSize: '0.65rem',
                fontWeight: 700,
                width: '16px',
                height: '16px',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                {wishlistCount}
              </span>
            )}
          </button>

          {/* Cart Bag */}
          <button 
            onClick={openCart}
            style={{
              position: 'relative',
              backgroundColor: '#0B0B0B',
              color: '#FFFFFF',
              padding: '0.6rem 1.1rem',
              borderRadius: '2px',
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              fontSize: '0.8rem',
              letterSpacing: '0.1em',
              fontWeight: 500
            }}
          >
            <ShoppingBag size={18} />
            <span>BAG</span>
            <span style={{
              backgroundColor: '#D4AF37',
              color: '#0B0B0B',
              fontSize: '0.7rem',
              fontWeight: 700,
              padding: '0.1rem 0.45rem',
              borderRadius: '10px'
            }}>
              {cartCount}
            </span>
          </button>

        </div>

      </div>
    </header>
  );
}
