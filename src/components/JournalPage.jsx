import React from 'react';
import { JOURNAL_POSTS } from '../data/products';
import { ArrowRight, BookOpen } from 'lucide-react';

export default function JournalPage({ onShopNow }) {
  return (
    <div style={{ backgroundColor: '#FFFFFF', minHeight: '80vh', padding: '4rem 0 6rem' }}>
      <div className="container">
        
        <div style={{ textAlign: 'center', maxWidth: '700px', margin: '0 auto 4rem' }}>
          <div className="badge-gold" style={{ marginBottom: '1rem' }}>THE PRINCYY JOURNAL</div>
          <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: '3rem', color: '#0B0B0B', marginBottom: '1rem' }}>
            Stories of Style, Material & Living Well
          </h1>
          <p style={{ fontSize: '1rem', color: '#666', fontWeight: 300, lineHeight: 1.7 }}>
            Reflections on slow travel, fiber integrity, curated interiors, and modern elegance.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '3rem' }}>
          {JOURNAL_POSTS.map(post => (
            <article key={post.id} style={{ border: '1px solid #E8E6E1', background: '#FFF' }}>
              <img src={post.image} alt={post.title} style={{ width: '100%', aspectRatio: '16/10', objectFit: 'cover' }} />
              <div style={{ padding: '2rem' }}>
                <span style={{ fontSize: '0.75rem', color: '#D4AF37', fontWeight: 600, letterSpacing: '0.12em', textTransform: 'uppercase' }}>
                  {post.category} • {post.date}
                </span>
                <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: '1.4rem', margin: '0.75rem 0', color: '#0B0B0B', lineHeight: 1.3 }}>
                  {post.title}
                </h2>
                <p style={{ fontSize: '0.9rem', color: '#666', lineHeight: 1.7, marginBottom: '1.5rem' }}>
                  {post.snippet}
                </p>
                <button 
                  onClick={onShopNow} 
                  style={{ fontSize: '0.85rem', fontWeight: 600, color: '#0B0B0B', display: 'flex', alignItems: 'center', gap: '0.4rem' }}
                >
                  Read Full Article <ArrowRight size={14} color="#D4AF37" />
                </button>
              </div>
            </article>
          ))}
        </div>

      </div>
    </div>
  );
}
