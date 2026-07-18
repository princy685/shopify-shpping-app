import React, { useState } from 'react';
import AnnouncementBar from './components/AnnouncementBar';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import FeaturedCollections from './components/FeaturedCollections';
import VisualBanners from './components/VisualBanners';
import BrandTicker from './components/BrandTicker';
import BestSellersCarousel from './components/BestSellersCarousel';
import AboutSection from './components/AboutSection';
import TrustBadges from './components/TrustBadges';
import Newsletter from './components/Newsletter';
import InstagramFeed from './components/InstagramFeed';
import Footer from './components/Footer';
import ProductModal from './components/ProductModal';
import VideoModal from './components/VideoModal';
import CartDrawer from './components/CartDrawer';
import CheckoutModal from './components/CheckoutModal';
import ShopPage from './components/ShopPage';
import AboutPage from './components/AboutPage';
import JournalPage from './components/JournalPage';
import ContactPage from './components/ContactPage';
import AdminDashboard from './components/AdminDashboard';
import AIChatBot from './components/AIChatBot';
import AISearchModal from './components/AISearchModal';

import { PRODUCTS } from './data/products';
import { CheckCircle } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState('home'); // 'home' | 'shop' | 'about' | 'journal' | 'contact' | 'admin'
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  // Modals & Drawers State
  const [cartItems, setCartItems] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState(null);
  const [videoProduct, setVideoProduct] = useState(null);
  const [isVoiceSearchOpen, setIsVoiceSearchOpen] = useState(false);

  // Toast Notification State
  const [toastMessage, setToastMessage] = useState('');

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(''), 3000);
  };

  const handleAddToCart = (product) => {
    setCartItems((prev) => {
      const existingIdx = prev.findIndex(item => item.id === product.id && item.color === product.color && item.size === product.size);
      if (existingIdx > -1) {
        const updated = [...prev];
        updated[existingIdx].quantity += (product.quantity || 1);
        return updated;
      } else {
        return [...prev, { ...product, quantity: product.quantity || 1 }];
      }
    });
    showToast(`Added "${product.name}" to your Bag.`);
  };

  const handleBuyNow = (product) => {
    handleAddToCart(product);
    setQuickViewProduct(null);
    setIsCartOpen(false);
    setIsCheckoutOpen(true);
  };

  const handleUpdateQuantity = (index, newQty) => {
    if (newQty <= 0) {
      handleRemoveItem(index);
    } else {
      setCartItems((prev) => {
        const updated = [...prev];
        updated[index].quantity = newQty;
        return updated;
      });
    }
  };

  const handleRemoveItem = (index) => {
    setCartItems((prev) => prev.filter((_, i) => i !== index));
  };

  const toggleWishlist = (productId) => {
    setWishlist((prev) => {
      if (prev.includes(productId)) {
        showToast('Removed from Wishlist');
        return prev.filter(id => id !== productId);
      } else {
        showToast('Saved to Wishlist');
        return [...prev, productId];
      }
    });
  };

  const handleSelectDepartment = (dept) => {
    setSelectedCategory(dept);
    setActiveTab('shop');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  // Admin Dashboard Mode
  if (activeTab === 'admin') {
    return <AdminDashboard onExitAdmin={() => setActiveTab('home')} />;
  }

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      
      {/* Toast Notification */}
      {toastMessage && (
        <div style={{
          position: 'fixed',
          bottom: '2rem',
          left: '2rem',
          backgroundColor: '#0B0B0B',
          color: '#FFFFFF',
          padding: '1rem 1.5rem',
          borderRadius: '4px',
          boxShadow: '0 10px 30px rgba(0,0,0,0.25)',
          display: 'flex',
          alignItems: 'center',
          gap: '0.75rem',
          zIndex: 500,
          borderLeft: '4px solid #D4AF37',
          animation: 'fadeIn 0.3s ease'
        }}>
          <CheckCircle size={18} color="#D4AF37" />
          <span style={{ fontSize: '0.875rem', fontWeight: 500 }}>{toastMessage}</span>
        </div>
      )}

      {/* Announcement Bar */}
      <AnnouncementBar onOpenAdmin={() => setActiveTab('admin')} />

      {/* Main Navbar */}
      <Navbar 
        activeTab={activeTab} 
        setActiveTab={setActiveTab}
        cartCount={cartCount}
        openCart={() => setIsCartOpen(true)}
        wishlistCount={wishlist.length}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        onSelectDepartment={handleSelectDepartment}
        onOpenVoiceSearch={() => setIsVoiceSearchOpen(true)}
        onOpenAdmin={() => setActiveTab('admin')}
      />

      {/* Storefront Views */}
      <main style={{ flex: 1 }}>
        {activeTab === 'home' && (
          <>
            <Hero onShopNow={() => { setActiveTab('shop'); window.scrollTo({ top: 0, behavior: 'smooth' }); }} />
            <BrandTicker />
            <FeaturedCollections onSelectDepartment={handleSelectDepartment} />
            <VisualBanners onSelectCategory={handleSelectDepartment} />
            <BestSellersCarousel 
              products={PRODUCTS}
              onQuickView={(p) => setQuickViewProduct(p)}
              onAddToCart={handleAddToCart}
              wishlist={wishlist}
              toggleWishlist={toggleWishlist}
              onOpenVideo={(p) => setVideoProduct(p)}
            />
            <AboutSection onLearnMore={() => { setActiveTab('about'); window.scrollTo({ top: 0, behavior: 'smooth' }); }} />
            <TrustBadges />
            <Newsletter />
            <InstagramFeed onShopNow={() => { setActiveTab('shop'); window.scrollTo({ top: 0, behavior: 'smooth' }); }} />
          </>
        )}

        {activeTab === 'shop' && (
          <ShopPage 
            products={PRODUCTS}
            onQuickView={(p) => setQuickViewProduct(p)}
            onAddToCart={handleAddToCart}
            wishlist={wishlist}
            toggleWishlist={toggleWishlist}
            selectedCategory={selectedCategory}
            setSelectedCategory={setSelectedCategory}
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
            onOpenVideo={(p) => setVideoProduct(p)}
          />
        )}

        {activeTab === 'about' && (
          <AboutPage onExploreShop={() => { setActiveTab('shop'); window.scrollTo({ top: 0, behavior: 'smooth' }); }} />
        )}

        {activeTab === 'journal' && (
          <JournalPage onShopNow={() => { setActiveTab('shop'); window.scrollTo({ top: 0, behavior: 'smooth' }); }} />
        )}

        {activeTab === 'contact' && (
          <ContactPage />
        )}
      </main>

      {/* Footer */}
      <Footer onNavigate={(tab) => { setActiveTab(tab); window.scrollTo({ top: 0, behavior: 'smooth' }); }} />

      {/* Quick View Product Modal */}
      {quickViewProduct && (
        <ProductModal 
          product={quickViewProduct}
          onClose={() => setQuickViewProduct(null)}
          onAddToCart={handleAddToCart}
          onBuyNow={handleBuyNow}
          wishlist={wishlist}
          toggleWishlist={toggleWishlist}
          allProducts={PRODUCTS}
          onQuickView={(p) => setQuickViewProduct(p)}
        />
      )}

      {/* Product Video Preview Modal */}
      {videoProduct && (
        <VideoModal 
          product={videoProduct}
          onClose={() => setVideoProduct(null)}
          onAddToCart={handleAddToCart}
        />
      )}

      {/* Cart Drawer */}
      <CartDrawer 
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        updateQuantity={handleUpdateQuantity}
        removeItem={handleRemoveItem}
        onProceedToCheckout={() => setIsCheckoutOpen(true)}
      />

      {/* Checkout Modal */}
      <CheckoutModal 
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        cartItems={cartItems}
        onOrderComplete={() => {
          setCartItems([]);
          setActiveTab('home');
        }}
      />

      {/* Floating AI Assistant Chatbot */}
      <AIChatBot 
        products={PRODUCTS}
        onSelectProduct={(p) => setQuickViewProduct(p)} 
      />

      {/* AI Voice & Image Search Modal */}
      <AISearchModal 
        isOpen={isVoiceSearchOpen}
        onClose={() => setIsVoiceSearchOpen(false)}
        onSearchSubmit={(q) => {
          setSearchQuery(q);
          setActiveTab('shop');
        }}
      />

    </div>
  );
}
