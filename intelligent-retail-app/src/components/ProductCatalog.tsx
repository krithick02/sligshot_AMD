'use client';
import { useEffect, useState } from 'react';
import { Product } from '@/lib/types';
import Link from 'next/link';
import { ShoppingCart, Star } from 'lucide-react';
import { useCart } from '@/lib/CartContext';

export default function ProductCatalog({ initialProducts }: { initialProducts: Product[] }) {
  const { addToCart } = useCart();
  const [recommended, setRecommended] = useState<Product[]>([]);
  const [catalog, setCatalog] = useState<Product[]>(initialProducts);
  const [addedIds, setAddedIds] = useState<Set<string>>(new Set());

  useEffect(() => {
    const history = JSON.parse(localStorage.getItem('view_history') || '[]');
    if (history.length > 0) {
      const categories = history.reduce((acc: any, item: any) => {
        acc[item.category] = (acc[item.category] || 0) + 1;
        return acc;
      }, {});
      const topCategory = Object.keys(categories).sort((a, b) => categories[b] - categories[a])[0];
      const recs = initialProducts.filter(p => p.category === topCategory).slice(0, 3);
      setRecommended(recs);
      setCatalog(initialProducts.filter(p => !recs.find(r => r.id === p.id)));
    } else {
      setRecommended(initialProducts.slice(0, 3));
      setCatalog(initialProducts.slice(3));
    }
  }, [initialProducts]);

  const handleAddToCart = (e: React.MouseEvent, product: Product) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product);
    setAddedIds(prev => new Set(prev).add(product.id));
    setTimeout(() => setAddedIds(prev => { const n = new Set(prev); n.delete(product.id); return n; }), 1500);
  };

  const ProductCard = ({ product, isFeatured = false }: { product: Product; isFeatured?: boolean }) => {
    const added = addedIds.has(product.id);
    return (
      <div style={{ position: 'relative' }}>
        <div onClick={() => window.location.href = `/product/${product.id}`} className="glass-panel" style={{
          display: 'block', padding: '1.25rem', borderRadius: '16px',
          transition: 'transform 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275), box-shadow 0.3s ease',
          position: 'relative', overflow: 'hidden', cursor: 'pointer'
        }}
        onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-8px)'; e.currentTarget.style.boxShadow = '0 20px 40px rgba(139,92,246,0.15)'; }}
        onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = ''; }}>
          {isFeatured && (
            <div style={{
              position: 'absolute', top: '1rem', left: '1rem', zIndex: 2,
              background: 'linear-gradient(to right, var(--primary), var(--accent))',
              color: 'white', padding: '0.2rem 0.75rem', borderRadius: '999px',
              fontSize: '0.7rem', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '0.3rem'
            }}>
              <Star size={10} fill="white" /> For You
            </div>
          )}
          {product.stockCount < 10 && (
            <div style={{
              position: 'absolute', top: '1rem', right: '1rem', zIndex: 2,
              background: 'rgba(244,63,94,0.85)', color: 'white',
              padding: '0.2rem 0.6rem', borderRadius: '999px', fontSize: '0.7rem', fontWeight: 700
            }}>
              Low Stock
            </div>
          )}

          {/* Product Image */}
          <div style={{ width: '100%', height: '200px', borderRadius: '10px', overflow: 'hidden', marginBottom: '1rem' }}>
            <img src={product.image} alt={product.name} style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.4s ease' }}
            onMouseEnter={e => { (e.currentTarget as HTMLImageElement).style.transform = 'scale(1.05)'; }}
            onMouseLeave={e => { (e.currentTarget as HTMLImageElement).style.transform = 'scale(1)'; }} />
          </div>

          <div style={{ color: 'var(--primary)', fontSize: '0.75rem', fontWeight: 700, letterSpacing: '0.05em', textTransform: 'uppercase', marginBottom: '0.25rem' }}>
            {product.category}
          </div>
          <h3 style={{ fontSize: '1.05rem', fontWeight: 700, marginBottom: '0.5rem', lineHeight: 1.3 }}>{product.name}</h3>
          <p style={{ color: 'var(--border)', fontSize: '0.82rem', marginBottom: '1rem', lineHeight: 1.5 }}>
            {product.description.substring(0, 65)}...
          </p>

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: '1.3rem', fontWeight: 800 }}>${product.price}</span>
            <button
              id={`add-to-cart-${product.id}`}
              onClick={e => handleAddToCart(e, product)}
              disabled={product.stockCount <= 0}
              style={{
                display: 'flex', alignItems: 'center', gap: '0.4rem',
                background: added ? 'var(--success)' : 'var(--primary)',
                color: 'white', padding: '0.5rem 1rem', borderRadius: '999px',
                fontWeight: 600, fontSize: '0.85rem', cursor: 'pointer',
                transition: 'background 0.3s, transform 0.2s', border: 'none', fontFamily: 'inherit',
                transform: added ? 'scale(0.95)' : 'scale(1)'
              }}
            >
              <ShoppingCart size={14} />
              {added ? 'Added!' : (product.stockCount > 0 ? 'Add to Cart' : 'Out of Stock')}
            </button>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div>
      <h2 style={{ fontSize: '1.75rem', fontWeight: 700, marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
        <span className="title-gradient">Curated For You</span>
        <span style={{ background: 'var(--glass-bg)', border: '1px solid var(--glass-border)', padding: '0.15rem 0.6rem', borderRadius: '999px', fontSize: '0.75rem', fontWeight: 600, color: 'var(--primary)' }}>
          AI Picks
        </span>
      </h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '1.5rem', marginBottom: '3.5rem' }}>
        {recommended.map(product => <ProductCard key={product.id} product={product} isFeatured={true} />)}
      </div>

      <h2 style={{ fontSize: '1.75rem', fontWeight: 700, marginBottom: '1.5rem' }}>
        Full Catalog
      </h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '1.5rem' }}>
        {catalog.map(product => <ProductCard key={product.id} product={product} />)}
      </div>
    </div>
  );
}
