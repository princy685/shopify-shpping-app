import React, { useState } from 'react';
import { Mail, Phone, MapPin, Clock, MessageSquare, ChevronDown, CheckCircle } from 'lucide-react';

const FAQS = [
  { q: "How long does shipping take?", a: "We provide Complimentary 2-Day Express Shipping for all domestic orders over $150. International shipping typically takes 3-5 business days via DHL Express." },
  { q: "What is your return policy?", a: "We offer a 30-day complimentary return policy on all unworn items in original packaging. Return shipping labels are pre-printed inside every Princyy package." },
  { q: "How do I care for Grade-A Cashmere?", a: "Hand wash cold with dedicated wool detergent or dry clean professionally. Lay flat to dry on a natural towel away from direct sunlight." },
  { q: "Can I request custom leather monogramming?", a: "Yes, our Tuscan leather weekender and folios offer complimentary blind embossing of up to 3 initials upon checkout request." }
];

export default function ContactPage() {
  const [openFaq, setOpenFaq] = useState(null);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div style={{ backgroundColor: '#FFFFFF', minHeight: '80vh', padding: '4rem 0 6rem' }}>
      <div className="container" style={{ maxWidth: '1000px' }}>
        
        <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <div className="badge-gold" style={{ marginBottom: '1rem' }}>CONCIERGE & SUPPORT</div>
          <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: '3rem', color: '#0B0B0B', marginBottom: '1rem' }}>
            At Your Service
          </h1>
          <p style={{ fontSize: '1rem', color: '#666', fontWeight: 300, maxWidth: '600px', margin: '0 auto' }}>
            Our dedicated concierge team is available to assist with styling advice, order tracking, bespoke inquiries, and care recommendations.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '3.5rem', marginBottom: '5rem' }}>
          
          {/* Contact Information & Channels */}
          <div>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: '1.75rem', marginBottom: '1.5rem' }}>
              Direct Contact Channels
            </h2>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.75rem' }}>
              <div style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                <div style={{ background: '#F9F8F6', padding: '0.75rem', color: '#D4AF37', border: '1px solid #E8E6E1' }}><Mail size={22} /></div>
                <div>
                  <h4 style={{ fontSize: '0.95rem', fontWeight: 600 }}>Email Concierge</h4>
                  <p style={{ fontSize: '0.85rem', color: '#666' }}>concierge@princyy-luxe.com</p>
                  <span style={{ fontSize: '0.75rem', color: '#888' }}>Average response time: &lt; 2 hours</span>
                </div>
              </div>

              <div style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                <div style={{ background: '#F9F8F6', padding: '0.75rem', color: '#D4AF37', border: '1px solid #E8E6E1' }}><Phone size={22} /></div>
                <div>
                  <h4 style={{ fontSize: '0.95rem', fontWeight: 600 }}>Private Client Line</h4>
                  <p style={{ fontSize: '0.85rem', color: '#666' }}>+1 (800) 555-PRNC (7762)</p>
                  <span style={{ fontSize: '0.75rem', color: '#888' }}>Mon–Fri, 9:00 AM – 8:00 PM EST</span>
                </div>
              </div>

              <div style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                <div style={{ background: '#F9F8F6', padding: '0.75rem', color: '#D4AF37', border: '1px solid #E8E6E1' }}><MapPin size={22} /></div>
                <div>
                  <h4 style={{ fontSize: '0.95rem', fontWeight: 600 }}>Flagship Atelier</h4>
                  <p style={{ fontSize: '0.85rem', color: '#666' }}>740 Madison Avenue, New York, NY 10065</p>
                </div>
              </div>
            </div>

          </div>

          {/* Form */}
          <div style={{ backgroundColor: '#F9F8F6', padding: '2.5rem', border: '1px solid #E8E6E1' }}>
            <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: '1.5rem', marginBottom: '1.25rem' }}>
              Send an Inquiry
            </h3>

            {submitted ? (
              <div style={{ textAlign: 'center', padding: '2rem 1rem' }}>
                <CheckCircle size={48} color="#D4AF37" style={{ marginBottom: '1rem' }} />
                <h4 style={{ fontFamily: "'Playfair Display', serif", fontSize: '1.25rem', marginBottom: '0.5rem' }}>Inquiry Received</h4>
                <p style={{ fontSize: '0.875rem', color: '#666' }}>A Princyy concierge representative will respond to your message shortly.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <input 
                  type="text" 
                  placeholder="Your Full Name" 
                  required
                  style={{ padding: '0.8rem 1rem', border: '1px solid #DDD', fontSize: '0.875rem', background: '#FFF' }}
                />
                <input 
                  type="email" 
                  placeholder="Email Address" 
                  required
                  style={{ padding: '0.8rem 1rem', border: '1px solid #DDD', fontSize: '0.875rem', background: '#FFF' }}
                />
                <select style={{ padding: '0.8rem 1rem', border: '1px solid #DDD', fontSize: '0.875rem', background: '#FFF', color: '#555' }}>
                  <option>General Inquiry</option>
                  <option>Order & Shipping Assistance</option>
                  <option>Styling & Material Guidance</option>
                  <option>Custom Monogramming Request</option>
                </select>
                <textarea 
                  rows={4}
                  placeholder="How can our concierge assist you today?"
                  required
                  style={{ padding: '0.8rem 1rem', border: '1px solid #DDD', fontSize: '0.875rem', background: '#FFF', fontFamily: "'Inter', sans-serif" }}
                />
                <button type="submit" className="btn-primary" style={{ marginTop: '0.5rem' }}>
                  Submit Inquiry
                </button>
              </form>
            )}
          </div>

        </div>

        {/* FAQ Accordions */}
        <div style={{ borderTop: '1px solid #E8E6E1', paddingTop: '4rem' }}>
          <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: '2rem', textAlign: 'center', marginBottom: '2.5rem' }}>
            Frequently Asked Questions
          </h2>

          <div style={{ maxWidth: '800px', margin: '0 auto' }}>
            {FAQS.map((faq, i) => (
              <div key={i} className="accordion-item">
                <button className="accordion-header" onClick={() => setOpenFaq(openFaq === i ? null : i)}>
                  <span style={{ fontSize: '1rem', fontWeight: 600 }}>{faq.q}</span>
                  <ChevronDown size={18} style={{ transform: openFaq === i ? 'rotate(180deg)' : 'none', transition: 'transform 0.2s' }} />
                </button>
                {openFaq === i && (
                  <div className="accordion-body">
                    <p>{faq.a}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
