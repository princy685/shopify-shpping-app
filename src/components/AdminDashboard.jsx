import React, { useState } from 'react';
import { DollarSign, Package, ShoppingBag, Users, TrendingUp, ShieldCheck, Tag, ArrowLeft, RefreshCw } from 'lucide-react';
import { PRODUCTS } from '../data/products';

export default function AdminDashboard({ onExitAdmin }) {
  const [activeSubTab, setActiveSubTab] = useState('overview');

  const stats = [
    { title: 'Total Sales Revenue', value: '₹24,85,900', growth: '+18.4% this month', icon: DollarSign, color: '#D4AF37' },
    { title: 'Total Orders Delivered', value: '1,420 Orders', growth: '+12.1% from last month', icon: ShoppingBag, color: '#4CAF50' },
    { title: 'Active Products', value: '500+ Items', growth: 'Across 12 Departments', icon: Package, color: '#2196F3' },
    { title: 'Active Customers', value: '8,940 Indian Clients', growth: '94% Satisfaction Rate', icon: Users, color: '#9C27B0' }
  ];

  const recentOrders = [
    { id: '#PR-92817', customer: 'Eleanor Vance', city: 'Mumbai', items: 2, total: 6298, payment: 'UPI (GPay)', status: 'Processing' },
    { id: '#PR-92816', customer: 'Rajesh Kumar', city: 'Bengaluru', items: 1, total: 1299, payment: 'Cash on Delivery', status: 'Shipped' },
    { id: '#PR-92815', customer: 'Priya Sharma', city: 'Delhi NCR', items: 3, total: 14997, payment: 'Credit Card (EMI)', status: 'Delivered' },
    { id: '#PR-92814', customer: 'Ananya Gupta', city: 'Hyderabad', items: 1, total: 4999, payment: 'UPI (PhonePe)', status: 'Delivered' }
  ];

  return (
    <div style={{ backgroundColor: '#F9F8F6', minHeight: '100vh', paddingBottom: '5rem' }}>
      
      {/* Admin Top Header */}
      <div style={{ backgroundColor: '#0B0B0B', color: '#FFF', padding: '1.25rem 2rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: '1px solid #222' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <button 
            onClick={onExitAdmin}
            style={{ color: '#D4AF37', display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.85rem', fontWeight: 600 }}
          >
            <ArrowLeft size={16} /> Back to Storefront
          </button>
          <span style={{ borderLeft: '1px solid #333', paddingLeft: '1rem', fontFamily: "'Playfair Display', serif", fontSize: '1.25rem', fontWeight: 700, letterSpacing: '0.1em' }}>
            PRINCYY ADMIN DASHBOARD
          </span>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', fontSize: '0.8rem', color: '#AAA' }}>
          <span style={{ background: 'rgba(212,175,55,0.15)', color: '#D4AF37', padding: '0.3rem 0.75rem', borderRadius: '4px', border: '1px solid #D4AF37' }}>
            LIVE INR CURRENCY ENGINE (₹)
          </span>
          <span>Logged in as <strong>Store Manager</strong></span>
        </div>
      </div>

      <div className="container" style={{ paddingTop: '2.5rem' }}>
        
        {/* Navigation Sub-Tabs */}
        <div style={{ display: 'flex', gap: '1rem', marginBottom: '2rem', borderBottom: '1px solid #E0E0E0', paddingBottom: '0.5rem' }}>
          {['overview', 'orders', 'inventory', 'analytics'].map(tab => (
            <button 
              key={tab}
              onClick={() => setActiveSubTab(tab)}
              style={{
                padding: '0.6rem 1.2rem',
                fontSize: '0.875rem',
                fontWeight: activeSubTab === tab ? 700 : 400,
                color: activeSubTab === tab ? '#0B0B0B' : '#666',
                borderBottom: activeSubTab === tab ? '3px solid #D4AF37' : 'none',
                textTransform: 'uppercase',
                letterSpacing: '0.05em'
              }}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Stats Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.5rem', marginBottom: '3rem' }}>
          {stats.map((st, i) => (
            <div key={i} style={{ background: '#FFF', padding: '1.75rem', border: '1px solid #E8E6E1', boxShadow: '0 4px 12px rgba(0,0,0,0.03)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                <span style={{ fontSize: '0.8rem', color: '#777', textTransform: 'uppercase', letterSpacing: '0.05em' }}>{st.title}</span>
                <st.icon size={22} color={st.color} />
              </div>
              <h3 style={{ fontSize: '1.85rem', fontFamily: "'Playfair Display', serif", fontWeight: 700, color: '#0B0B0B' }}>{st.value}</h3>
              <span style={{ fontSize: '0.75rem', color: '#4CAF50', fontWeight: 600 }}>{st.growth}</span>
            </div>
          ))}
        </div>

        {/* Orders Table */}
        <div style={{ background: '#FFF', padding: '2rem', border: '1px solid #E8E6E1', boxShadow: '0 4px 12px rgba(0,0,0,0.03)', marginBottom: '3rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
            <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: '1.4rem' }}>Recent Indian Orders & Fulfillment</h3>
            <button style={{ fontSize: '0.8rem', color: '#D4AF37', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
              <RefreshCw size={14} /> Refresh Data
            </button>
          </div>

          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.875rem' }}>
            <thead>
              <tr style={{ borderBottom: '2px solid #F0F0F0', color: '#777', fontSize: '0.75rem', textTransform: 'uppercase' }}>
                <th style={{ padding: '0.75rem' }}>Order ID</th>
                <th style={{ padding: '0.75rem' }}>Client</th>
                <th style={{ padding: '0.75rem' }}>City</th>
                <th style={{ padding: '0.75rem' }}>Items</th>
                <th style={{ padding: '0.75rem' }}>Total Value</th>
                <th style={{ padding: '0.75rem' }}>Payment Method</th>
                <th style={{ padding: '0.75rem' }}>Status</th>
              </tr>
            </thead>
            <tbody>
              {recentOrders.map((ord, idx) => (
                <tr key={idx} style={{ borderBottom: '1px solid #F0F0F0' }}>
                  <td style={{ padding: '1rem 0.75rem', fontWeight: 600 }}>{ord.id}</td>
                  <td style={{ padding: '1rem 0.75rem' }}>{ord.customer}</td>
                  <td style={{ padding: '1rem 0.75rem', color: '#666' }}>{ord.city}</td>
                  <td style={{ padding: '1rem 0.75rem' }}>{ord.items}</td>
                  <td style={{ padding: '1rem 0.75rem', fontWeight: 700, color: '#0B0B0B' }}>₹{ord.total.toLocaleString('en-IN')}</td>
                  <td style={{ padding: '1rem 0.75rem', color: '#555' }}>{ord.payment}</td>
                  <td style={{ padding: '1rem 0.75rem' }}>
                    <span style={{
                      padding: '0.25rem 0.65rem',
                      borderRadius: '12px',
                      fontSize: '0.7rem',
                      fontWeight: 600,
                      backgroundColor: ord.status === 'Delivered' ? '#E8F5E9' : ord.status === 'Shipped' ? '#E3F2FD' : '#FFF3E0',
                      color: ord.status === 'Delivered' ? '#2E7D32' : ord.status === 'Shipped' ? '#1565C0' : '#E65100'
                    }}>
                      {ord.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Inventory Summary */}
        <div style={{ background: '#FFF', padding: '2rem', border: '1px solid #E8E6E1' }}>
          <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: '1.4rem', marginBottom: '1.25rem' }}>Catalog Inventory Health</h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1rem' }}>
            {PRODUCTS.map(p => (
              <div key={p.id} style={{ display: 'flex', gap: '1rem', alignItems: 'center', padding: '0.75rem', border: '1px solid #F0F0F0' }}>
                <img src={p.images[0]} alt={p.name} style={{ width: '50px', height: '65px', objectFit: 'cover' }} />
                <div style={{ flex: 1 }}>
                  <h4 style={{ fontSize: '0.85rem', fontWeight: 600 }}>{p.name}</h4>
                  <p style={{ fontSize: '0.75rem', color: '#777' }}>Brand: {p.brand} • Dept: {p.department}</p>
                  <span style={{ fontSize: '0.85rem', fontWeight: 700, color: '#D4AF37' }}>₹{p.price.toLocaleString('en-IN')}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
