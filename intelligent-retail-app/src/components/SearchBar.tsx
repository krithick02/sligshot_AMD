'use client';
import { useState, useEffect, useRef } from 'react';
import Fuse from 'fuse.js';
import { Product } from '@/lib/types';
import Link from 'next/link';
import { Search, X } from 'lucide-react';

export default function SearchBar() {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<Product[]>([]);
  const [allProducts, setAllProducts] = useState<Product[]>([]);
  const [isFocused, setIsFocused] = useState(false);
  const blurTimeout = useRef<NodeJS.Timeout | undefined>(undefined);

  useEffect(() => {
    // In a real app we'd fetch this from the database or an edge function cache
    // Mocking an API call from our simulated NoSQL
    fetch('/api/products')
      .then(res => res.json())
      .then(data => setAllProducts(data))
      .catch(() => {});
  }, []);

  useEffect(() => {
    if (!query) {
      setResults([]);
      return;
    }

    const fuse = new Fuse(allProducts, {
      keys: ['name', 'category', 'tags'],
      threshold: 0.3, // Fuzzy match tolerance
      includeScore: true
    });

    const searchResults = fuse.search(query).map(result => result.item);
    setResults(searchResults.slice(0, 5));
  }, [query, allProducts]);

  return (
    <div style={{ position: 'relative', width: '100%' }}>
      <div style={{ 
        position: 'relative',
        display: 'flex',
        alignItems: 'center',
        background: 'rgba(255, 255, 255, 0.05)',
        border: '1px solid var(--glass-border)',
        borderRadius: '9999px',
        padding: '0.5rem 1rem'
      }}>
        <Search size={18} style={{ color: 'var(--border)' }} />
        <input
          type="text"
          placeholder="Search products, categories, or keywords..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => setIsFocused(true)}
          onBlur={() => {
            blurTimeout.current = setTimeout(() => setIsFocused(false), 200);
          }}
          style={{
            background: 'transparent',
            border: 'none',
            color: 'var(--foreground)',
            outline: 'none',
            width: '100%',
            marginLeft: '0.5rem',
            fontFamily: 'inherit'
          }}
        />
        {query && (
          <button onClick={() => setQuery('')} style={{ color: 'var(--border)' }}>
            <X size={18} />
          </button>
        )}
      </div>

      {isFocused && query && (
        <div className="glass-panel" style={{
          position: 'absolute',
          top: '100%',
          marginTop: '0.5rem',
          left: 0,
          right: 0,
          padding: '1rem',
          display: 'flex',
          flexDirection: 'column',
          gap: '0.5rem'
        }}>
          {results.length > 0 ? (
            results.map(product => (
              <Link 
                key={product.id} 
                href={`/product/${product.id}`}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '1rem',
                  padding: '0.5rem',
                  borderRadius: '8px',
                  background: 'rgba(255,255,255,0.02)',
                  transition: 'background 0.2s'
                }}
                className="search-result-item"
              >
                <img src={product.image} alt={product.name} style={{ width: '40px', height: '40px', objectFit: 'cover', borderRadius: '4px' }} />
                <div>
                  <div style={{ fontWeight: 500 }}>{product.name}</div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--primary)' }}>${product.price}</div>
                </div>
              </Link>
            ))
          ) : (
            <div style={{ color: 'var(--border)', textAlign: 'center', padding: '1rem' }}>
              No results found for "{query}"
            </div>
          )}
        </div>
      )}
    </div>
  );
}
