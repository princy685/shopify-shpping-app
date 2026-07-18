import React, { useState } from 'react';
import { Bot, X, Send, Sparkles, ShoppingBag, ShieldCheck, MapPin } from 'lucide-react';

export default function AIChatBot({ onSelectProduct, products }) {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState([
    {
      sender: 'bot',
      text: 'Namaste! I am the Princyy AI Shopping Assistant. How can I help you today? Ask me about top deals under ₹4,999, PIN code delivery, or festival gift recommendations!',
      options: ['Best Electronics under ₹2,000', 'Check PIN Code Delivery', 'Festival Gift Ideas', 'Cash on Delivery Info']
    }
  ]);

  const handleSend = (userText) => {
    const query = (userText || input).trim();
    if (!query) return;

    // Add user message
    const newMsgs = [...messages, { sender: 'user', text: query }];
    setMessages(newMsgs);
    setInput('');

    // Simulate AI reasoning
    setTimeout(() => {
      let botResponse = '';
      let recommendedProds = [];

      const q = query.toLowerCase();

      if (q.includes('under') || q.includes('budget') || q.includes('2000') || q.includes('electronics')) {
        botResponse = 'Here are our top-rated smart electronics under ₹2,000 with Cash on Delivery and 1-Year Warranty:';
        recommendedProds = products.filter(p => p.price <= 2000);
      } else if (q.includes('pin') || q.includes('delivery') || q.includes('location')) {
        botResponse = 'Express Delivery is available across 26,000+ Indian pincodes! Enter your 6-digit PIN code at checkout for exact delivery dates (usually 24–48 hours in tier-1 cities).';
      } else if (q.includes('cod') || q.includes('cash on delivery') || q.includes('pay')) {
        botResponse = 'Yes! Cash on Delivery (COD) is available on 95%+ of products nationwide. You can also pay via Google Pay, PhonePe, Paytm, or Credit Card at your doorstep.';
      } else if (q.includes('gift') || q.includes('festival') || q.includes('diwali')) {
        botResponse = 'For auspicious festive gifting, we recommend our Royal Diwali Gift Box (₹1,999) or Titan Chronograph Watches (₹4,999). Both come with gold-foil gift wrapping.';
        recommendedProds = products.filter(p => p.department === 'Festival Store' || p.brand === 'Titan');
      } else {
        botResponse = `I found some premium options matching "${query}". Princyy guarantees 100% authentic products with easy 30-day returns.`;
        recommendedProds = products.slice(0, 2);
      }

      setMessages(prev => [
        ...prev,
        { sender: 'bot', text: botResponse, products: recommendedProds }
      ]);
    }, 600);
  };

  return (
    <>
      {/* Floating Trigger Button */}
      <button 
        onClick={() => setIsOpen(!isOpen)}
        style={{
          position: 'fixed',
          bottom: '2rem',
          right: '2rem',
          backgroundColor: '#0B0B0B',
          color: '#D4AF37',
          border: '2px solid #D4AF37',
          borderRadius: '50px',
          padding: '0.85rem 1.4rem',
          display: 'flex',
          alignItems: 'center',
          gap: '0.6rem',
          boxShadow: '0 10px 25px rgba(0,0,0,0.3)',
          zIndex: 400,
          cursor: 'pointer',
          fontWeight: 600,
          fontSize: '0.85rem',
          letterSpacing: '0.05em'
        }}
      >
        <Bot size={20} color="#D4AF37" />
        <span>AI ASSISTANT</span>
        <span style={{
          backgroundColor: '#D4AF37',
          color: '#0B0B0B',
          borderRadius: '50%',
          width: '8px',
          height: '8px',
          display: 'inline-block'
        }} />
      </button>

      {/* Chat Window */}
      {isOpen && (
        <div style={{
          position: 'fixed',
          bottom: '5.5rem',
          right: '2rem',
          width: '380px',
          height: '520px',
          backgroundColor: '#FFFFFF',
          borderRadius: '8px',
          boxShadow: '0 20px 50px rgba(0,0,0,0.25)',
          border: '1px solid #E8E6E1',
          zIndex: 401,
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden',
          animation: 'fadeIn 0.25s ease'
        }}>
          
          {/* Header */}
          <div style={{
            backgroundColor: '#0B0B0B',
            color: '#FFFFFF',
            padding: '1rem 1.25rem',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            borderBottom: '1px solid #222'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
              <div style={{ background: '#1A1A1A', padding: '0.4rem', borderRadius: '50%', border: '1px solid #D4AF37' }}>
                <Bot size={18} color="#D4AF37" />
              </div>
              <div>
                <h4 style={{ fontFamily: "'Playfair Display', serif", fontSize: '0.95rem', fontWeight: 600 }}>Princyy AI Concierge</h4>
                <span style={{ fontSize: '0.65rem', color: '#4CAF50', display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                  ● Instant 24/7 Shopping AI
                </span>
              </div>
            </div>
            <button onClick={() => setIsOpen(false)} style={{ color: '#AAA' }}>
              <X size={18} />
            </button>
          </div>

          {/* Messages Body */}
          <div style={{ flex: 1, overflowY: 'auto', padding: '1rem', backgroundColor: '#F9F8F6', display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
            {messages.map((msg, idx) => (
              <div key={idx} style={{
                alignSelf: msg.sender === 'user' ? 'flex-end' : 'flex-start',
                maxWidth: '85%'
              }}>
                <div style={{
                  padding: '0.75rem 1rem',
                  borderRadius: msg.sender === 'user' ? '12px 12px 0 12px' : '12px 12px 12px 0',
                  backgroundColor: msg.sender === 'user' ? '#0B0B0B' : '#FFFFFF',
                  color: msg.sender === 'user' ? '#FFFFFF' : '#1A1A1A',
                  fontSize: '0.85rem',
                  lineHeight: 1.5,
                  boxShadow: '0 2px 6px rgba(0,0,0,0.05)',
                  border: msg.sender === 'bot' ? '1px solid #E8E6E1' : 'none'
                }}>
                  {msg.text}

                  {/* Options suggestions */}
                  {msg.options && (
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', marginTop: '0.75rem' }}>
                      {msg.options.map((opt, i) => (
                        <button 
                          key={i}
                          onClick={() => handleSend(opt)}
                          style={{
                            fontSize: '0.7rem',
                            padding: '0.35rem 0.65rem',
                            backgroundColor: '#F0F0F0',
                            border: '1px solid #DDD',
                            borderRadius: '15px',
                            color: '#333'
                          }}
                        >
                          {opt}
                        </button>
                      ))}
                    </div>
                  )}

                  {/* Recommended Products Carousel inside Chat */}
                  {msg.products && msg.products.length > 0 && (
                    <div style={{ display: 'flex', gap: '0.5rem', marginTop: '0.75rem', overflowX: 'auto', paddingBottom: '0.25rem' }}>
                      {msg.products.map(p => (
                        <div 
                          key={p.id}
                          onClick={() => { onSelectProduct(p); setIsOpen(false); }}
                          style={{
                            minWidth: '130px',
                            background: '#FFF',
                            border: '1px solid #DDD',
                            borderRadius: '4px',
                            padding: '0.5rem',
                            cursor: 'pointer'
                          }}
                        >
                          <img src={p.images[0]} alt={p.name} style={{ width: '100%', height: '80px', objectFit: 'cover' }} />
                          <h5 style={{ fontSize: '0.75rem', fontWeight: 600, color: '#0B0B0B', marginTop: '0.25rem', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{p.name}</h5>
                          <span style={{ fontSize: '0.75rem', color: '#D4AF37', fontWeight: 700 }}>₹{p.price.toLocaleString('en-IN')}</span>
                        </div>
                      ))}
                    </div>
                  )}

                </div>
              </div>
            ))}
          </div>

          {/* Input Box */}
          <form 
            onSubmit={(e) => { e.preventDefault(); handleSend(); }}
            style={{
              padding: '0.75rem',
              backgroundColor: '#FFF',
              borderTop: '1px solid #E8E6E1',
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem'
            }}
          >
            <input 
              type="text" 
              placeholder="Ask AI about products, PIN codes..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              style={{
                flex: 1,
                border: 'none',
                outline: 'none',
                fontSize: '0.85rem',
                fontFamily: "'Inter', sans-serif"
              }}
            />
            <button 
              type="submit" 
              style={{
                backgroundColor: '#0B0B0B',
                color: '#D4AF37',
                padding: '0.5rem 0.75rem',
                borderRadius: '4px'
              }}
            >
              <Send size={16} />
            </button>
          </form>

        </div>
      )}
    </>
  );
}
