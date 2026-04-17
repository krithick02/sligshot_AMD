'use client';
import { useState } from 'react';
import { useCart } from '@/lib/CartContext';
import { X, Minus, Plus, ShoppingBag, Trash2 } from 'lucide-react';

export default function CartDrawer() {
  const [isOpen, setIsOpen] = useState(false);
  const { items, removeFromCart, updateQuantity, clearCart, totalItems, totalPrice } = useCart();
  const [checkoutDone, setCheckoutDone] = useState(false);

  const handleCheckout = async () => {
    if (items.length === 0) return;
    await fetch('/api/orders', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        userId: 'guest_user',
        items: items.map(i => ({ productId: i.product.id, quantity: i.quantity })),
        total: totalPrice
      })
    });
    clearCart();
    setCheckoutDone(true);
    setTimeout(() => { setCheckoutDone(false); setIsOpen(false); }, 3000);
  };

  return (
    <>
      {/* Cart Trigger Button */}
      <button className="btn btn-primary" id="cart-btn" onClick={() => setIsOpen(true)}
        style={{ position: 'relative' }}>
        <ShoppingBag size={18} /> Cart
        {totalItems > 0 && (
          <span style={{
            position: 'absolute', top: '-8px', right: '-8px',
            background: 'var(--accent)', color: 'white', fontSize: '0.7rem', fontWeight: 700,
            width: '20px', height: '20px', borderRadius: '50%',
            display: 'flex', alignItems: 'center', justifyContent: 'center'
          }}>
            {totalItems}
          </span>
        )}
      </button>

      {/* Backdrop */}
      {isOpen && (
        <div onClick={() => setIsOpen(false)} style={{
          position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)',
          backdropFilter: 'blur(4px)', zIndex: 90
        }} />
      )}

      {/* Sliding Drawer */}
      <div style={{
        position: 'fixed', top: 0, right: 0, bottom: 0,
        width: '400px', maxWidth: '95vw',
        background: 'var(--background)', borderLeft: '1px solid var(--glass-border)',
        zIndex: 100, padding: '2rem',
        display: 'flex', flexDirection: 'column',
        transform: isOpen ? 'translateX(0)' : 'translateX(100%)',
        transition: 'transform 0.35s cubic-bezier(0.4, 0, 0.2, 1)'
      }}>
        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
          <h2 style={{ fontSize: '1.5rem', fontWeight: 800 }}>
            Your Cart <span style={{ color: 'var(--primary)' }}>({totalItems})</span>
          </h2>
          <button onClick={() => setIsOpen(false)} style={{ color: 'var(--border)', padding: '0.25rem' }}>
            <X size={22} />
          </button>
        </div>

        {/* Items */}
        <div style={{ flex: 1, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {checkoutDone ? (
            <div style={{ textAlign: 'center', marginTop: '4rem' }}>
              <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>✅</div>
              <h3 style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--success)' }}>Order Placed!</h3>
              <p style={{ color: 'var(--border)' }}>Your cart has been submitted successfully.</p>
            </div>
          ) : items.length === 0 ? (
            <div style={{ textAlign: 'center', marginTop: '4rem', color: 'var(--border)' }}>
              <ShoppingBag size={48} style={{ opacity: 0.3, marginBottom: '1rem' }} />
              <p>Your cart is empty.<br />Browse the catalog and add some products!</p>
            </div>
          ) : (
            items.map(item => (
              <div key={item.product.id} className="glass-panel" style={{ padding: '1rem', display: 'flex', gap: '1rem', alignItems: 'center' }}>
                <img src={item.product.image} alt={item.product.name}
                  style={{ width: '60px', height: '60px', objectFit: 'cover', borderRadius: '8px', flexShrink: 0 }} />
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontWeight: 600, fontSize: '0.95rem', marginBottom: '0.25rem', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                    {item.product.name}
                  </div>
                  <div style={{ color: 'var(--primary)', fontWeight: 700, fontSize: '0.9rem' }}>
                    ${(item.product.price * item.quantity).toFixed(2)}
                  </div>
                  {/* Quantity controls */}
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginTop: '0.5rem' }}>
                    <button onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                      style={{ background: 'var(--secondary)', borderRadius: '6px', padding: '2px 6px', color: 'white' }}>
                      <Minus size={12} />
                    </button>
                    <span style={{ fontWeight: 600, minWidth: '20px', textAlign: 'center' }}>{item.quantity}</span>
                    <button onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                      style={{ background: 'var(--secondary)', borderRadius: '6px', padding: '2px 6px', color: 'white' }}>
                      <Plus size={12} />
                    </button>
                  </div>
                </div>
                <button onClick={() => removeFromCart(item.product.id)} style={{ color: 'var(--accent)', flexShrink: 0 }}>
                  <Trash2 size={18} />
                </button>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        {!checkoutDone && items.length > 0 && (
          <div style={{ borderTop: '1px solid var(--glass-border)', paddingTop: '1.5rem', marginTop: '1rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem', fontSize: '1.1rem', fontWeight: 700 }}>
              <span>Total</span>
              <span style={{ color: 'var(--primary)' }}>${totalPrice.toFixed(2)}</span>
            </div>
            <button className="btn btn-primary" id="checkout-btn" onClick={handleCheckout}
              style={{ width: '100%', fontSize: '1rem', padding: '0.875rem' }}>
              Checkout Now
            </button>
            <button onClick={clearCart}
              style={{ width: '100%', marginTop: '0.5rem', color: 'var(--border)', fontSize: '0.85rem', padding: '0.5rem' }}>
              Clear Cart
            </button>
          </div>
        )}
      </div>
    </>
  );
}
