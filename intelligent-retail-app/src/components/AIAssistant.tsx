'use client';
import { useState, useRef, useEffect } from 'react';
import { MessageCircle, X, Send, Bot, Sparkles } from 'lucide-react';
import { Product } from '@/lib/types';
import { useCart } from '@/lib/CartContext';
import Link from 'next/link';

interface Message {
  role: 'user' | 'assistant';
  text: string;
  products?: Product[];
}

const GREETINGS = [
  "Hey there! 👋 I'm your AI shopping assistant. What are you looking for today?",
  "Hi! I can help you find the perfect product, compare items, or answer any questions. What do you need?"
];

function matchIntent(input: string, products: Product[]): Message {
  const q = input.toLowerCase();

  // Cart / checkout queries
  if (['cart', 'checkout', 'buy', 'purchase', 'order'].some(k => q.includes(k))) {
    return { role: 'assistant', text: "To buy a product, just click **Add to Cart** on any product card, then open your cart using the Cart button in the top right and click **Checkout Now**!" };
  }

  // Discount / offer queries
  if (['discount', 'promo', 'offer', 'coupon', 'deal', 'sale'].some(k => q.includes(k))) {
    return { role: 'assistant', text: "🎉 You're in luck! Use code **INTEL20** at checkout for 20% off orders over $200. Also, watch for the auto-discount popup that appears while you browse!" };
  }

  // Price / budget queries
  const budgetMatch = q.match(/under\s*\$?(\d+)|budget\s*\$?(\d+)|less than\s*\$?(\d+)/);
  if (budgetMatch) {
    const budget = parseInt(budgetMatch[1] || budgetMatch[2] || budgetMatch[3]);
    const matches = products.filter(p => p.price <= budget).slice(0, 3);
    if (matches.length > 0) {
      return { role: 'assistant', text: `Here are ${matches.length} products under $${budget} I'd recommend:`, products: matches };
    }
    return { role: 'assistant', text: `Hmm, everything is priced above $${budget}. Try increasing your budget — our most affordable option is the **ThermaCraft Smart Mug** at $59.99!` };
  }

  // Category queries
  const categoryMap: Record<string, string> = {
    electronics: 'Electronics', wearable: 'Wearables', wearables: 'Wearables',
    shoes: 'Footwear', footwear: 'Footwear', clothing: 'Apparel', apparel: 'Apparel',
    accessories: 'Accessories', beauty: 'Beauty'
  };
  for (const [keyword, category] of Object.entries(categoryMap)) {
    if (q.includes(keyword)) {
      const matches = products.filter(p => p.category === category).slice(0, 3);
      return { role: 'assistant', text: `Here are some great **${category}** products for you:`, products: matches };
    }
  }

  // Best / popular / trending
  if (['best', 'popular', 'trending', 'top', 'recommend'].some(k => q.includes(k))) {
    const matches = [products[0], products[1], products[4]]; // highlight featured items
    return { role: 'assistant', text: "🔥 Based on recent purchases, here are our top picks right now:", products: matches };
  }

  // Stock / availability
  if (['stock', 'available', 'in stock', 'left'].some(k => q.includes(k))) {
    const low = products.filter(p => p.stockCount < 20);
    return { role: 'assistant', text: `⚠️ The following items are running low on stock — grab them before they sell out!`, products: low.slice(0, 3) };
  }

  // Specific product keyword match via name/tag
  const nameMatch = products.filter(p =>
    p.name.toLowerCase().split(' ').some(word => q.includes(word)) ||
    p.tags.some(tag => q.includes(tag))
  );
  if (nameMatch.length > 0) {
    return { role: 'assistant', text: `I found ${nameMatch.length} product(s) matching your query:`, products: nameMatch.slice(0, 3) };
  }

  // Fallback
  return {
    role: 'assistant',
    text: "I'm not sure I understood that. Try asking me things like:\n- \"Show me electronics under $300\"\n- \"What's trending?\"\n- \"Do you have any discounts?\"\n- \"What's in stock?\""
  };
}

export default function AIAssistant({ products }: { products: Product[] }) {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { role: 'assistant', text: GREETINGS[0] }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const { addToCart } = useCart();
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const sendMessage = async () => {
    const trimmed = input.trim();
    if (!trimmed) return;
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: trimmed }]);
    setIsTyping(true);

    // Simulate AI "thinking" delay
    await new Promise(res => setTimeout(res, 800));
    const response = matchIntent(trimmed, products);
    setIsTyping(false);
    setMessages(prev => [...prev, response]);
  };

  const handleKey = (e: React.KeyboardEvent) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); sendMessage(); } };

  const MiniProductCard = ({ product }: { product: Product }) => (
    <div style={{ display: 'flex', gap: '0.6rem', alignItems: 'center', background: 'rgba(255,255,255,0.04)', borderRadius: '10px', padding: '0.6rem', marginTop: '0.4rem' }}>
      <img src={product.image} alt={product.name} style={{ width: '44px', height: '44px', objectFit: 'cover', borderRadius: '6px', flexShrink: 0 }} />
      <div style={{ flex: 1, minWidth: 0 }}>
        <Link href={`/product/${product.id}`} onClick={() => setIsOpen(false)}>
          <div style={{ fontWeight: 600, fontSize: '0.82rem', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', color: 'var(--foreground)' }}>{product.name}</div>
        </Link>
        <div style={{ color: 'var(--primary)', fontSize: '0.78rem', fontWeight: 700 }}>${product.price}</div>
      </div>
      <button onClick={() => addToCart(product)} style={{ background: 'var(--primary)', color: 'white', padding: '0.3rem 0.65rem', borderRadius: '6px', fontSize: '0.72rem', fontWeight: 600, cursor: 'pointer', whiteSpace: 'nowrap', flexShrink: 0 }}>
        + Cart
      </button>
    </div>
  );

  const quickPrompts = ['Best picks 🔥', 'Under $200', 'Low stock ⚠️', 'Discounts?'];

  return (
    <>
      {/* Floating Bubble */}
      <button
        onClick={() => setIsOpen(o => !o)}
        id="ai-chat-btn"
        style={{
          position: 'fixed', bottom: '2rem', right: '2rem', zIndex: 80,
          width: '60px', height: '60px', borderRadius: '50%',
          background: 'linear-gradient(135deg, var(--primary), var(--accent))',
          boxShadow: '0 8px 30px rgba(139,92,246,0.5)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          cursor: 'pointer', transition: 'transform 0.2s, box-shadow 0.2s',
          border: 'none'
        }}
        onMouseEnter={e => { (e.currentTarget as HTMLButtonElement).style.transform = 'scale(1.1)'; }}
        onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.transform = 'scale(1)'; }}
      >
        {isOpen ? <X size={24} color="white" /> : <MessageCircle size={24} color="white" />}
        {!isOpen && <span style={{ position: 'absolute', top: '4px', right: '4px', width: '12px', height: '12px', background: 'var(--success)', borderRadius: '50%', border: '2px solid var(--background)' }} />}
      </button>

      {/* Chat Panel */}
      <div style={{
        position: 'fixed', bottom: '6.5rem', right: '2rem', zIndex: 80,
        width: '360px', maxWidth: 'calc(100vw - 2rem)',
        maxHeight: '520px', display: 'flex', flexDirection: 'column',
        transform: isOpen ? 'scale(1) translateY(0)' : 'scale(0.9) translateY(20px)',
        opacity: isOpen ? 1 : 0, pointerEvents: isOpen ? 'auto' : 'none',
        transition: 'all 0.25s cubic-bezier(0.4,0,0.2,1)',
        transformOrigin: 'bottom right'
      }}>
        <div className="glass-panel" style={{ display: 'flex', flexDirection: 'column', height: '100%', overflow: 'hidden', borderRadius: '20px' }}>
          {/* Header */}
          <div style={{ padding: '1rem 1.25rem', borderBottom: '1px solid var(--glass-border)', display: 'flex', alignItems: 'center', gap: '0.75rem', background: 'rgba(139,92,246,0.08)' }}>
            <div style={{ width: '36px', height: '36px', borderRadius: '50%', background: 'linear-gradient(135deg, var(--primary), var(--accent))', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Bot size={18} color="white" />
            </div>
            <div>
              <div style={{ fontWeight: 700, fontSize: '0.95rem' }}>IntelRetail AI</div>
              <div style={{ fontSize: '0.72rem', color: 'var(--success)', display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                <span style={{ width: '6px', height: '6px', background: 'var(--success)', borderRadius: '50%', display: 'inline-block' }} /> Online · Powered by Smart Matching
              </div>
            </div>
            <Sparkles size={16} style={{ marginLeft: 'auto', color: 'var(--primary)', opacity: 0.7 }} />
          </div>

          {/* Messages */}
          <div style={{ flex: 1, overflowY: 'auto', padding: '1rem', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            {messages.map((msg, i) => (
              <div key={i}>
                <div style={{
                  maxWidth: '85%', padding: '0.65rem 0.9rem', borderRadius: msg.role === 'user' ? '14px 14px 4px 14px' : '14px 14px 14px 4px',
                  background: msg.role === 'user' ? 'var(--primary)' : 'rgba(255,255,255,0.06)',
                  fontSize: '0.87rem', lineHeight: 1.5,
                  marginLeft: msg.role === 'user' ? 'auto' : '0'
                }}>
                  {msg.text}
                </div>
                {msg.products && msg.products.map(p => <MiniProductCard key={p.id} product={p} />)}
              </div>
            ))}
            {isTyping && (
              <div style={{ display: 'flex', gap: '0.3rem', padding: '0.65rem 0.9rem', background: 'rgba(255,255,255,0.06)', borderRadius: '14px', width: 'fit-content' }}>
                {[0,1,2].map(i => (
                  <span key={i} style={{ width: '6px', height: '6px', background: 'var(--border)', borderRadius: '50%', display: 'inline-block', animation: `bounce 1.2s ease ${i*0.15}s infinite` }} />
                ))}
              </div>
            )}
            <div ref={bottomRef} />
          </div>

          {/* Quick Prompts */}
          <div style={{ padding: '0 1rem 0.75rem', display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }}>
            {quickPrompts.map(p => (
              <button key={p} onClick={() => { setInput(p); }}
                style={{ background: 'rgba(139,92,246,0.12)', border: '1px solid rgba(139,92,246,0.25)', color: 'var(--primary)', padding: '0.25rem 0.65rem', borderRadius: '999px', fontSize: '0.75rem', fontWeight: 600, cursor: 'pointer', fontFamily: 'inherit' }}>
                {p}
              </button>
            ))}
          </div>

          {/* Input */}
          <div style={{ padding: '0.75rem 1rem', borderTop: '1px solid var(--glass-border)', display: 'flex', gap: '0.5rem' }}>
            <input
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={handleKey}
              placeholder="Ask me anything…"
              style={{ flex: 1, background: 'rgba(255,255,255,0.05)', border: '1px solid var(--glass-border)', borderRadius: '10px', padding: '0.6rem 0.9rem', color: 'var(--foreground)', fontFamily: 'inherit', fontSize: '0.88rem', outline: 'none' }}
            />
            <button onClick={sendMessage} style={{ background: 'var(--primary)', color: 'white', padding: '0.6rem 0.8rem', borderRadius: '10px', cursor: 'pointer', display: 'flex', alignItems: 'center' }}>
              <Send size={16} />
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
