import React from 'react';
import { DEPARTMENTS } from '../data/products';
import { ArrowUpRight, Grid } from 'lucide-react';

export default function FeaturedCollections({ onSelectDepartment }) {
  return (
    <section style={{ padding: '5rem 0', backgroundColor: '#FFFFFF' }}>
      <div className="container">
        
        <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <span className="badge-gold" style={{ marginBottom: '0.75rem' }}>EXPLORE BY DEPARTMENT</span>
          <h2 style={{ fontSize: '2.5rem', fontFamily: "'Playfair Display', serif", color: '#0B0B0B' }}>
            Browse All Mega Departments
          </h2>
          <div style={{ width: '60px', height: '2px', backgroundColor: '#D4AF37', margin: '0.75rem auto 0' }}></div>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))',
          gap: '1.5rem'
        }}>
          {DEPARTMENTS.map((dept) => (
            <div 
              key={dept.id}
              onClick={() => onSelectDepartment(dept.id)}
              className="category-card"
              style={{ aspectRatio: '3/4', borderRadius: '4px' }}
            >
              <img src={dept.image} alt={dept.name} />
              <div className="category-overlay" style={{ padding: '1.25rem' }}>
                <span style={{ fontSize: '0.7rem', letterSpacing: '0.12em', color: '#D4AF37', textTransform: 'uppercase', fontWeight: 600 }}>
                  {dept.count}
                </span>
                <h3 style={{ fontSize: '1.2rem', fontFamily: "'Playfair Display', serif", color: '#FFF', margin: '0.2rem 0 0.4rem' }}>
                  {dept.name}
                </h3>
                <span style={{ fontSize: '0.75rem', color: '#DDD', display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                  Explore Collection <ArrowUpRight size={14} />
                </span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
