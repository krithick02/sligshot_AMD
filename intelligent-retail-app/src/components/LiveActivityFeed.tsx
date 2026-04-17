'use client';
import { useState, useEffect } from 'react';

const SOCIAL_EVENTS = [
  { icon: '🛒', msg: 'Priya in Mumbai just added Neural Interface Headset to cart' },
  { icon: '⚡', msg: 'James in NYC just purchased Plasma Arc Earbuds' },
  { icon: '👀', msg: '24 people are viewing Aether Desk Speaker right now' },
  { icon: '🔥', msg: 'UltraSlim Foldable Tablet is trending — 3x views in the last hour' },
  { icon: '⚠️', msg: 'Only 5 AeroGlide Hover Sneakers left in stock!' },
  { icon: '🛒', msg: 'Sofia in London just bought Quantum Core Smartwatch' },
  { icon: '🎉', msg: 'HoloLens Sunglasses just had 12 purchases in the last 10 minutes' },
  { icon: '👀', msg: '9 people are viewing Cybernetic Exo-Jacket right now' },
  { icon: '⚡', msg: 'Marcus in Toronto just purchased DeepSleep Neural Band' },
  { icon: '🔥', msg: 'Gravity-Defying Backpack is selling fast — grab yours!' },
  { icon: '🛒', msg: 'Aya in Paris added 2x Plasma Arc Earbuds to cart' },
  { icon: '⚠️', msg: 'Aether Desk Speaker: Only 25 units remaining!' },
];

export default function LiveActivityFeed() {
  const [visible, setVisible] = useState(false);
  const [current, setCurrent] = useState(SOCIAL_EVENTS[0]);

  useEffect(() => {
    let idx = 0;
    const show = () => {
      idx = (idx + 1) % SOCIAL_EVENTS.length;
      setCurrent(SOCIAL_EVENTS[idx]);
      setVisible(true);
      setTimeout(() => setVisible(false), 4000);
    };

    // First notification after 6s, then every 8s
    const initial = setTimeout(show, 6000);
    const interval = setInterval(show, 8000);
    return () => { clearTimeout(initial); clearInterval(interval); };
  }, []);

  return (
    <div style={{
      position: 'fixed', bottom: '2rem', left: '2rem', zIndex: 80,
      maxWidth: '300px',
      transform: visible ? 'translateY(0)' : 'translateY(120%)',
      opacity: visible ? 1 : 0,
      transition: 'transform 0.4s cubic-bezier(0.4,0,0.2,1), opacity 0.4s ease',
      pointerEvents: 'none'
    }}>
      <div className="glass-panel" style={{ padding: '0.85rem 1.1rem', display: 'flex', alignItems: 'flex-start', gap: '0.75rem' }}>
        <span style={{ fontSize: '1.3rem', flexShrink: 0 }}>{current.icon}</span>
        <div>
          <div style={{ fontSize: '0.72rem', color: 'var(--primary)', fontWeight: 700, marginBottom: '0.15rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Live Activity</div>
          <div style={{ fontSize: '0.82rem', lineHeight: 1.4 }}>{current.msg}</div>
        </div>
        <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'var(--success)', flexShrink: 0, marginTop: '2px', animation: 'pulse 2s infinite' }} />
      </div>
    </div>
  );
}
