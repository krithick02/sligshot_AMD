import type { Metadata } from 'next';
import './globals.css';
import Navbar from '@/components/Navbar';
import { CartProvider } from '@/lib/CartContext';

export const metadata: Metadata = {
  title: 'IntelRetail | Intelligent Commerce',
  description: 'AI-driven personalized retail experience',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <CartProvider>
          <div className="glow-blob" style={{ top: '-100px', left: '-100px' }}></div>
          <div className="glow-blob" style={{ bottom: '-100px', right: '-100px', background: 'var(--accent)' }}></div>
          <Navbar />
          <main className="container" style={{ paddingTop: '80px', paddingBottom: '40px' }}>
            {children}
          </main>
        </CartProvider>
      </body>
    </html>
  );
}
