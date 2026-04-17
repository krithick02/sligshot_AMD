import { db } from '@/lib/data/mockDb';
import ProductCatalog from '@/components/ProductCatalog';
import AIAssistant from '@/components/AIAssistant';
import LiveActivityFeed from '@/components/LiveActivityFeed';
import SmartDiscountPopup from '@/components/SmartDiscountPopup';

export default async function Home() {
  const products = await db.getProducts();

  return (
    <div className="animate-fade-in">
      {/* Hero */}
      <div style={{ textAlign: 'center', marginBottom: '4rem', paddingTop: '2rem' }}>
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', background: 'rgba(139,92,246,0.1)', border: '1px solid rgba(139,92,246,0.25)', padding: '0.35rem 1rem', borderRadius: '999px', fontSize: '0.8rem', fontWeight: 700, color: 'var(--primary)', marginBottom: '1.25rem', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
          ✨ AI-Powered Personalization Active
        </div>
        <h1 className="title-gradient" style={{ fontSize: 'clamp(2.5rem, 6vw, 4rem)', fontWeight: 800, marginBottom: '1rem', lineHeight: 1.1 }}>
          Discover the Future of Shopping
        </h1>
        <p style={{ color: 'var(--border)', fontSize: '1.15rem', maxWidth: '560px', margin: '0 auto 2rem' }}>
          Intelligence meets commerce. Curated picks, live insights, and automation that works for you.
        </p>
        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.88rem', color: 'var(--border)' }}>
            <span style={{ width: '8px', height: '8px', background: 'var(--success)', borderRadius: '50%', display: 'inline-block', animation: 'pulse 2s infinite' }} />
            Live AI Recommendations
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.88rem', color: 'var(--border)' }}>
            <span style={{ fontSize: '0.9rem' }}>⚡</span> Fuzzy Smart Search
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.88rem', color: 'var(--border)' }}>
            <span style={{ fontSize: '0.9rem' }}>🤖</span> AI Shopping Assistant
          </div>
        </div>
      </div>

      <ProductCatalog initialProducts={products} />

      {/* Floating AI Features */}
      <AIAssistant products={products} />
      <LiveActivityFeed />
      <SmartDiscountPopup />
    </div>
  );
}
