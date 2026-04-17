'use client';
import { useState, useEffect } from 'react';
import { TrackerEvent, Order, Product } from '@/lib/types';
import { AlertCircle, TrendingUp, Package, Activity, Users, ShoppingBag, Target, RefreshCw } from 'lucide-react';

export default function AdminDashboard() {
  const [events, setEvents] = useState<TrackerEvent[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [lastRefreshed, setLastRefreshed] = useState(new Date());

  const fetchDashboardData = () => {
    Promise.all([
      fetch('/api/events').then(res => res.json()),
      fetch('/api/orders').then(res => res.json()),
      fetch('/api/products').then(res => res.json())
    ]).then(([evtData, ordData, prodData]) => {
      setEvents(evtData || []);
      setOrders(ordData || []);
      setProducts(prodData || []);
      setLastRefreshed(new Date());
    }).catch(console.error);
  };

  useEffect(() => {
    fetchDashboardData();
    const interval = setInterval(fetchDashboardData, 5000);
    return () => clearInterval(interval);
  }, []);

  const totalRevenue = orders.reduce((sum, o) => sum + o.total, 0);
  const anomalies = events.filter(e => e.eventType === 'STOCK_ANOMALY');
  const purchases = events.filter(e => e.eventType === 'PURCHASE');
  const views = events.filter(e => e.eventType === 'VIEW_PRODUCT');
  const cartAdds = events.filter(e => e.eventType === 'ADD_TO_CART');
  const conversionRate = views.length > 0 ? ((purchases.length / views.length) * 100).toFixed(1) : '0.0';

  // Top selling product
  const productSales: Record<string, number> = {};
  purchases.forEach(e => { const pid = e.metadata?.productId; if (pid) productSales[pid] = (productSales[pid] || 0) + 1; });
  const topProductId = Object.keys(productSales).sort((a, b) => productSales[b] - productSales[a])[0];
  const topProduct = products.find(p => p.id === topProductId);

  const MetricCard = ({ icon, label, value, color, sub }: { icon: React.ReactNode; label: string; value: string | number; color?: string; sub?: string }) => (
    <div className="glass-panel" style={{ padding: '1.5rem', borderColor: color ? `${color}44` : undefined }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.75rem', color: color || 'var(--border)' }}>
        {icon} <span style={{ fontWeight: 600, fontSize: '0.85rem' }}>{label}</span>
      </div>
      <div style={{ fontSize: '2.2rem', fontWeight: 800, color: color || 'inherit' }}>{value}</div>
      {sub && <div style={{ fontSize: '0.78rem', color: 'var(--border)', marginTop: '0.4rem' }}>{sub}</div>}
    </div>
  );

  return (
    <div>
      {/* Refresh indicator */}
      <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '1rem', alignItems: 'center', gap: '0.5rem' }}>
        <RefreshCw size={13} style={{ color: 'var(--border)', animation: 'spin 4s linear infinite' }} />
        <span style={{ color: 'var(--border)', fontSize: '0.78rem' }}>
          Auto-refreshes every 5s · Last: {lastRefreshed.toLocaleTimeString()}
        </span>
      </div>

      {/* Metrics Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(190px, 1fr))', gap: '1rem', marginBottom: '2rem' }}>
        <MetricCard icon={<TrendingUp size={18} />} label="Total Revenue" value={`$${totalRevenue.toFixed(2)}`} color="var(--success)" sub={`${orders.length} orders placed`} />
        <MetricCard icon={<ShoppingBag size={18} />} label="Orders" value={orders.length} sub={`${orders.filter(o => o.status === 'PENDING').length} pending`} />
        <MetricCard icon={<Users size={18} />} label="Product Views" value={views.length} sub={`${cartAdds.length} add-to-cart actions`} />
        <MetricCard icon={<Target size={18} />} label="Conversion Rate" value={`${conversionRate}%`} color="var(--primary)" sub="views → purchases" />
        <MetricCard icon={<AlertCircle size={18} />} label="Anomalies" value={anomalies.length} color={anomalies.length > 0 ? 'var(--accent)' : undefined} sub="active stock alerts" />
      </div>

      {/* Top Product Banner */}
      {topProduct && (
        <div className="glass-panel" style={{ padding: '1.25rem', marginBottom: '2rem', display: 'flex', alignItems: 'center', gap: '1.25rem', borderColor: 'rgba(139,92,246,0.3)' }}>
          <img src={topProduct.image} alt={topProduct.name} style={{ width: '56px', height: '56px', objectFit: 'cover', borderRadius: '10px', flexShrink: 0 }} />
          <div>
            <div style={{ fontSize: '0.75rem', color: 'var(--primary)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em' }}>🏆 Top Selling Product</div>
            <div style={{ fontWeight: 700, fontSize: '1rem' }}>{topProduct.name}</div>
            <div style={{ color: 'var(--border)', fontSize: '0.82rem' }}>{productSales[topProductId]} sale{productSales[topProductId] > 1 ? 's' : ''} · ${topProduct.price} each</div>
          </div>
        </div>
      )}

      {/* Best Sellers Leaderboard */}
      <div className="glass-panel" style={{ padding: '1.5rem', marginBottom: '1.5rem', borderColor: 'rgba(139,92,246,0.25)' }}>
        <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '1.1rem', fontWeight: 700, marginBottom: '1.25rem' }}>
          🔥 Best Sellers — Most Purchased Products
        </h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          {(() => {
            // Compute sales per product from orders
            const salesMap: Record<string, { units: number; revenue: number }> = {};
            orders.forEach(order => {
              order.items.forEach(item => {
                if (!salesMap[item.productId]) salesMap[item.productId] = { units: 0, revenue: 0 };
                salesMap[item.productId].units += item.quantity;
                const prod = products.find(p => p.id === item.productId);
                salesMap[item.productId].revenue += (prod?.price || 0) * item.quantity;
              });
            });
            const sorted = Object.entries(salesMap)
              .sort((a, b) => b[1].units - a[1].units)
              .slice(0, 5);
            const maxUnits = sorted[0]?.[1].units || 1;
            const medals = ['🥇', '🥈', '🥉', '4️⃣', '5️⃣'];
            return sorted.map(([pid, data], i) => {
              const prod = products.find(p => p.id === pid);
              if (!prod) return null;
              const pct = (data.units / maxUnits) * 100;
              return (
                <div key={pid} style={{ display: 'grid', gridTemplateColumns: '28px 1fr auto', gap: '0.75rem', alignItems: 'center' }}>
                  <span style={{ fontSize: '1.1rem' }}>{medals[i]}</span>
                  <div>
                    <div style={{ fontSize: '0.88rem', fontWeight: 600, marginBottom: '0.3rem' }}>{prod.name}</div>
                    <div style={{ height: '6px', background: 'var(--secondary)', borderRadius: '999px', overflow: 'hidden' }}>
                      <div style={{ height: '100%', width: `${pct}%`, background: `linear-gradient(to right, var(--primary), var(--accent))`, borderRadius: '999px', transition: 'width 0.6s ease' }} />
                    </div>
                  </div>
                  <div style={{ textAlign: 'right', flexShrink: 0 }}>
                    <div style={{ fontSize: '0.82rem', fontWeight: 800, color: 'var(--success)' }}>${data.revenue.toFixed(0)}</div>
                    <div style={{ fontSize: '0.72rem', color: 'var(--border)' }}>{data.units} sold</div>
                  </div>
                </div>
              );
            });
          })()}
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
        {/* Anomaly Feed */}
        <div className="glass-panel" style={{ padding: '1.5rem' }}>
          <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '1.1rem', fontWeight: 700, marginBottom: '1.25rem' }}>
            <Activity size={18} color="var(--accent)" /> Anomaly Feed
          </h3>
          {anomalies.length === 0 ? (
            <p style={{ color: 'var(--border)', fontSize: '0.9rem' }}>✅ System green. No active anomalies.</p>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', maxHeight: '220px', overflowY: 'auto' }}>
              {[...anomalies].reverse().map(anomaly => (
                <div key={anomaly.id} style={{
                  background: 'rgba(244,63,94,0.08)', border: '1px solid rgba(244,63,94,0.25)',
                  padding: '0.75rem 1rem', borderRadius: '10px'
                }}>
                  <div style={{ fontSize: '0.72rem', color: 'var(--accent)', fontWeight: 700, marginBottom: '0.2rem' }}>
                    {new Date(anomaly.timestamp).toLocaleTimeString()}
                  </div>
                  <div style={{ fontSize: '0.88rem' }}>{anomaly.metadata?.message}</div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Inventory Panel */}
        <div className="glass-panel" style={{ padding: '1.5rem' }}>
          <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '1.1rem', fontWeight: 700, marginBottom: '1.25rem' }}>
            <Package size={18} color="var(--primary)" /> Inventory Status
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem', maxHeight: '220px', overflowY: 'auto' }}>
            {products.sort((a, b) => a.stockCount - b.stockCount).map(p => (
              <div key={p.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0.6rem 0.75rem', background: 'rgba(255,255,255,0.02)', borderRadius: '8px' }}>
                <span style={{ fontSize: '0.88rem', fontWeight: 500 }} title={p.name}>
                  {p.name.length > 22 ? p.name.substring(0, 22) + '…' : p.name}
                </span>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <div style={{ width: '60px', height: '6px', background: 'var(--secondary)', borderRadius: '999px', overflow: 'hidden' }}>
                    <div style={{ height: '100%', width: `${Math.min(100, (p.stockCount / 500) * 100)}%`, background: p.stockCount < 10 ? 'var(--accent)' : 'var(--success)', borderRadius: '999px', transition: 'width 0.5s ease' }} />
                  </div>
                  <span style={{ fontWeight: 700, fontSize: '0.82rem', color: p.stockCount < 10 ? 'var(--accent)' : 'var(--success)', minWidth: '30px', textAlign: 'right' }}>
                    {p.stockCount}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent Orders */}
      <div className="glass-panel" style={{ padding: '1.5rem', marginTop: '1.5rem' }}>
        <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '1.1rem', fontWeight: 700, marginBottom: '1.25rem' }}>
          <ShoppingBag size={18} color="var(--primary)" /> Recent Orders
        </h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          {[...orders].reverse().slice(0, 5).map(order => (
            <div key={order.id} style={{ display: 'grid', gridTemplateColumns: '1fr auto auto', gap: '1rem', alignItems: 'center', padding: '0.75rem', background: 'rgba(255,255,255,0.02)', borderRadius: '8px' }}>
              <div>
                <div style={{ fontSize: '0.82rem', fontWeight: 600 }}>#{order.id.slice(-8).toUpperCase()}</div>
                <div style={{ fontSize: '0.72rem', color: 'var(--border)' }}>{new Date(order.timestamp).toLocaleTimeString()}</div>
              </div>
              <span style={{ fontSize: '0.8rem', fontWeight: 700, color: order.status === 'COMPLETED' ? 'var(--success)' : order.status === 'PENDING' ? 'var(--warning)' : 'var(--primary)', background: 'rgba(255,255,255,0.05)', padding: '0.2rem 0.65rem', borderRadius: '999px' }}>
                {order.status}
              </span>
              <span style={{ fontWeight: 800, color: 'var(--success)', fontSize: '0.95rem' }}>${order.total.toFixed(2)}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
