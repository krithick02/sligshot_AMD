'use client';
import Link from 'next/link';
import SearchBar from './SearchBar';
import AdminModal from './AdminModal';
import CartDrawer from './CartDrawer';

export default function Navbar() {
  return (
    <nav className="glass-panel" style={{
      position: 'fixed', top: '10px', left: '0', right: '0', margin: '0 10px', zIndex: 50,
      display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '1rem 2rem'
    }}>
      <Link href="/">
        <h1 className="title-gradient" style={{ fontSize: '1.5rem', fontWeight: 800, margin: 0 }}>
          INTEL.RETAIL
        </h1>
      </Link>

      <div style={{ flex: 1, maxWidth: '500px', margin: '0 2rem' }}>
        <SearchBar />
      </div>

      <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
        <AdminModal />
        <CartDrawer />
      </div>
    </nav>
  );
}
