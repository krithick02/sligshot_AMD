'use client';

import { Product } from '@/lib/types';
import { useEffect, useState } from 'react';
import { ShoppingCart, Zap } from 'lucide-react';
import { useCart } from '@/lib/CartContext';

export default function ProductDetailView({ product }: { product: Product }) {
  const { addToCart } = useCart();
  const [isPurchasing, setIsPurchasing] = useState(false);
  const [purchaseSuccess, setPurchaseSuccess] = useState(false);
  const [addedToCart, setAddedToCart] = useState(false);

  useEffect(() => {
    const history = JSON.parse(localStorage.getItem('view_history') || '[]');
    history.push({ id: product.id, category: product.category, timestamp: new Date().toISOString() });
    if (history.length > 50) history.shift();
    localStorage.setItem('view_history', JSON.stringify(history));

    fetch('/api/events', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ eventType: 'VIEW_PRODUCT', metadata: { productId: product.id } })
    }).catch(() => {});
  }, [product]);

  const handleAddToCart = () => {
    addToCart(product);
    setAddedToCart(true);
    setTimeout(() => setAddedToCart(false), 2000);
  };

  const handleBuyNow = async () => {
    setIsPurchasing(true);
    try {
      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userId: 'guest_user_123',
          items: [{ productId: product.id, quantity: 1 }],
          total: product.price
        })
      });
      if (res.ok) {
        setPurchaseSuccess(true);
        fetch('/api/events', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ eventType: 'PURCHASE', metadata: { productId: product.id, price: product.price } })
        }).catch(() => {});
        setTimeout(() => setPurchaseSuccess(false), 4000);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setIsPurchasing(false);
    }
  };

  return (
    <div className="animate-fade-in" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem', alignItems: 'flex-start', paddingTop: '2rem' }}>
      {/* Image */}
      <div className="glass-panel" style={{ borderRadius: '24px', overflow: 'hidden', position: 'sticky', top: '100px' }}>
        <img src={product.image} alt={product.name} style={{ width: '100%', height: 'auto', display: 'block' }} />
      </div>

      {/* Details */}
      <div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', marginBottom: '1rem' }}>
          {product.tags.map(tag => (
            <span key={tag} style={{ background: 'var(--glass-bg)', border: '1px solid var(--border)', padding: '0.2rem 0.6rem', borderRadius: '999px', fontSize: '0.75rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              {tag}
            </span>
          ))}
        </div>

        <div style={{ color: 'var(--primary)', fontSize: '0.85rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '0.5rem' }}>
          {product.category}
        </div>
        <h1 style={{ fontSize: '2.5rem', fontWeight: 800, marginBottom: '0.5rem', lineHeight: 1.2 }}>{product.name}</h1>
        <p style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--primary)', marginBottom: '1.5rem' }}>${product.price}</p>

        <p style={{ color: 'var(--border)', fontSize: '1.05rem', marginBottom: '2rem', lineHeight: 1.7 }}>
          {product.description}
        </p>

        {/* Attributes */}
        <div style={{ marginBottom: '2rem', borderTop: '1px solid var(--glass-border)', borderBottom: '1px solid var(--glass-border)', padding: '1rem 0', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          {Object.entries(product.attributes).map(([key, value]) => (
            <div key={key} style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ color: 'var(--border)', fontWeight: 500 }}>{key}</span>
              <span style={{ fontWeight: 700 }}>{value as string}</span>
            </div>
          ))}
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <span style={{ color: 'var(--border)', fontWeight: 500 }}>Availability</span>
            <span style={{ fontWeight: 700, color: product.stockCount < 10 ? 'var(--accent)' : 'var(--success)' }}>
              {product.stockCount > 0 ? `${product.stockCount} In Stock` : 'Out of Stock'}
            </span>
          </div>
        </div>

        {/* Action Buttons */}
        {purchaseSuccess ? (
          <div style={{ background: 'rgba(16,185,129,0.1)', border: '1px solid rgba(16,185,129,0.3)', padding: '1.25rem', borderRadius: '14px', textAlign: 'center', color: 'var(--success)', fontWeight: 700, fontSize: '1.1rem' }}>
            ✅ Order placed successfully!
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            <button
              className="btn btn-primary"
              style={{ width: '100%', fontSize: '1.1rem', padding: '1rem' }}
              onClick={handleAddToCart}
              disabled={product.stockCount <= 0}
            >
              <ShoppingCart size={20} />
              {addedToCart ? '✓ Added to Cart!' : 'Add to Cart'}
            </button>
            <button
              onClick={handleBuyNow}
              disabled={isPurchasing || product.stockCount <= 0}
              style={{
                width: '100%', fontSize: '1rem', padding: '0.875rem',
                border: '1px solid var(--glass-border)', borderRadius: '9999px',
                background: 'rgba(255,255,255,0.05)', color: 'var(--foreground)',
                fontFamily: 'inherit', fontWeight: 500, cursor: 'pointer',
                display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem',
                transition: 'background 0.2s'
              }}
            >
              <Zap size={18} />
              {isPurchasing ? 'Processing...' : 'Buy Now (Quick Checkout)'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
