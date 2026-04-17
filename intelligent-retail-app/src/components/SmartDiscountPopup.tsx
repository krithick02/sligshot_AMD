'use client';
import { useState, useEffect } from 'react';
import { X, Tag } from 'lucide-react';

export default function SmartDiscountPopup() {
  const [isVisible, setIsVisible] = useState(false);
  const [copied, setCopied] = useState(false);
  const CODE = 'INTEL20';

  useEffect(() => {
    // Only show if user hasn't dismissed it recently
    const dismissed = sessionStorage.getItem('discount_dismissed');
    if (dismissed) return;

    // Show after 40 seconds of browsing
    const timer = setTimeout(() => setIsVisible(true), 40000);
    return () => clearTimeout(timer);
  }, []);

  const handleDismiss = () => {
    setIsVisible(false);
    sessionStorage.setItem('discount_dismissed', '1');
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(CODE).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  if (!isVisible) return null;

  return (
    <div style={{
      position: 'fixed', inset: 0, zIndex: 200,
      background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(6px)',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      padding: '1rem',
      animation: 'fadeIn 0.3s ease'
    }} onClick={e => { if (e.target === e.currentTarget) handleDismiss(); }}>
      <div className="glass-panel" style={{ maxWidth: '460px', width: '100%', padding: '2.5rem', textAlign: 'center', position: 'relative', borderColor: 'rgba(139,92,246,0.4)' }}>
        {/* Close */}
        <button onClick={handleDismiss} style={{ position: 'absolute', top: '1rem', right: '1rem', color: 'var(--border)', padding: '4px' }}>
          <X size={18} />
        </button>

        {/* Emoji header */}
        <div style={{ fontSize: '3.5rem', marginBottom: '1rem' }}>🎁</div>

        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', background: 'rgba(139,92,246,0.15)', border: '1px solid rgba(139,92,246,0.3)', padding: '0.25rem 0.75rem', borderRadius: '999px', fontSize: '0.78rem', fontWeight: 700, color: 'var(--primary)', marginBottom: '1rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
          <Tag size={12} /> AI-Detected Smart Offer
        </div>

        <h2 style={{ fontSize: '2rem', fontWeight: 800, marginBottom: '0.5rem' }}>
          You've been browsing for a while…
        </h2>
        <p style={{ color: 'var(--border)', marginBottom: '1.75rem', lineHeight: 1.6 }}>
          Our AI noticed you haven't made a purchase yet. Here's <strong style={{ color: 'var(--foreground)' }}>20% OFF</strong> on your next order over $200 — just for you!
        </p>

        {/* Code Box */}
        <div style={{
          background: 'rgba(139,92,246,0.1)', border: '1px dashed rgba(139,92,246,0.4)',
          borderRadius: '12px', padding: '1rem 1.5rem', marginBottom: '1.5rem',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between'
        }}>
          <span style={{ fontFamily: 'monospace', fontSize: '1.5rem', fontWeight: 800, letterSpacing: '0.2em', color: 'var(--primary)' }}>{CODE}</span>
          <button
            onClick={handleCopy}
            style={{ background: copied ? 'var(--success)' : 'var(--primary)', color: 'white', padding: '0.5rem 1rem', borderRadius: '8px', fontWeight: 700, fontSize: '0.85rem', cursor: 'pointer', fontFamily: 'inherit', transition: 'background 0.3s' }}
          >
            {copied ? '✓ Copied!' : 'Copy Code'}
          </button>
        </div>

        <p style={{ fontSize: '0.75rem', color: 'var(--border)' }}>
          ⏳ Offer expires in 10 minutes. Valid on orders above $200.
        </p>
      </div>
    </div>
  );
}
