import React, { useState } from 'react';
import { Mic, Camera, X, Sparkles, Upload } from 'lucide-react';

export default function AISearchModal({ isOpen, onClose, onSearchSubmit }) {
  if (!isOpen) return null;

  const [mode, setMode] = useState('voice'); // 'voice' | 'image'
  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState('');

  const startVoiceSearch = () => {
    setIsListening(true);
    setTranscript('Listening for query...');
    
    setTimeout(() => {
      setTranscript('Smart Watch with AMOLED Display');
      setTimeout(() => {
        setIsListening(false);
        onSearchSubmit('Smart Watch');
        onClose();
      }, 1000);
    }, 1500);
  };

  const handleSampleImage = (keyword) => {
    onSearchSubmit(keyword);
    onClose();
  };

  return (
    <div className="drawer-overlay" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1rem', zIndex: 450 }}>
      <div style={{
        background: '#FFFFFF',
        width: '100%',
        maxWidth: '520px',
        padding: '2rem',
        borderRadius: '8px',
        position: 'relative',
        boxShadow: '0 20px 50px rgba(0,0,0,0.3)'
      }}>
        
        <button onClick={onClose} style={{ position: 'absolute', top: '1rem', right: '1rem', color: '#666' }}>
          <X size={20} />
        </button>

        <div style={{ display: 'flex', gap: '1rem', marginBottom: '1.5rem', borderBottom: '1px solid #E0E0E0', paddingBottom: '0.75rem' }}>
          <button 
            onClick={() => setMode('voice')}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.4rem',
              fontWeight: mode === 'voice' ? 700 : 400,
              color: mode === 'voice' ? '#0B0B0B' : '#888',
              fontSize: '0.9rem'
            }}
          >
            <Mic size={18} color={mode === 'voice' ? '#D4AF37' : '#888'} /> AI Voice Search
          </button>

          <button 
            onClick={() => setMode('image')}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.4rem',
              fontWeight: mode === 'image' ? 700 : 400,
              color: mode === 'image' ? '#0B0B0B' : '#888',
              fontSize: '0.9rem'
            }}
          >
            <Camera size={18} color={mode === 'image' ? '#D4AF37' : '#888'} /> Visual Image Search
          </button>
        </div>

        {mode === 'voice' ? (
          <div style={{ textAlign: 'center', padding: '2rem 1rem' }}>
            <div 
              onClick={startVoiceSearch}
              style={{
                width: '80px',
                height: '80px',
                borderRadius: '50%',
                backgroundColor: isListening ? '#D4AF37' : '#0B0B0B',
                color: '#FFF',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto 1.5rem',
                cursor: 'pointer',
                animation: isListening ? 'pulseGold 1.5s infinite' : 'none'
              }}
            >
              <Mic size={36} color="#FFF" />
            </div>

            <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: '1.25rem', marginBottom: '0.5rem' }}>
              {isListening ? 'Speak Now...' : 'Tap Microphone to Speak'}
            </h3>

            <p style={{ fontSize: '0.9rem', color: '#666', marginBottom: '1rem' }}>
              {transcript || 'Say "Show me boAt earbuds" or "Titan watches"'}
            </p>
          </div>
        ) : (
          <div style={{ textAlign: 'center' }}>
            <div style={{
              border: '2px dashed #CCC',
              padding: '2.5rem 1rem',
              borderRadius: '6px',
              backgroundColor: '#F9F8F6',
              marginBottom: '1.5rem',
              cursor: 'pointer'
            }}>
              <Upload size={36} color="#D4AF37" style={{ marginBottom: '0.75rem' }} />
              <h4 style={{ fontSize: '0.95rem', fontWeight: 600 }}>Drag & Drop Image or Take Photo</h4>
              <p style={{ fontSize: '0.75rem', color: '#888' }}>Upload a photo of a handbag, watch, or electronic gadget</p>
            </div>

            <span style={{ fontSize: '0.75rem', color: '#888', display: 'block', marginBottom: '0.75rem' }}>Or try sample visual queries:</span>
            <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'center' }}>
              <button onClick={() => handleSampleImage('Earbuds')} className="badge-gold">Wireless Earbuds</button>
              <button onClick={() => handleSampleImage('Watches')} className="badge-gold">Chronograph Watch</button>
              <button onClick={() => handleSampleImage('Air Fryer')} className="badge-gold">Air Fryer</button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
