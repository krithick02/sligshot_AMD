import { db } from '@/lib/data/mockDb';
import ProductDetailView from '@/components/ProductDetailView';

export async function generateStaticParams() {
  const products = await db.getProducts();
  return products.map((product) => ({ id: product.id }));
}

// Next.js 15+: params is a Promise
export default async function ProductPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const product = await db.getProduct(id);

  if (!product) {
    return (
      <div style={{ textAlign: 'center', marginTop: '8rem' }}>
        <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>🚀</div>
        <h2 style={{ fontSize: '1.5rem', fontWeight: 700 }}>Product not found.</h2>
        <p style={{ color: 'var(--border)', marginTop: '0.5rem' }}>It may have sold out or drifted into another dimension.</p>
      </div>
    );
  }

  return <ProductDetailView product={product} />;
}
