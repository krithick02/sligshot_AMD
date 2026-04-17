import { NextResponse } from 'next/server';
import { db } from '@/lib/data/mockDb';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    
    // Simulate serverless execution edge
    const orderId = await db.createOrder({
      userId: body.userId || 'guest',
      items: body.items,
      total: body.total
    });

    return NextResponse.json({ success: true, orderId });
  } catch (error) {
    return NextResponse.json({ success: false, error: 'Failed to process order' }, { status: 500 });
  }
}

export async function GET() {
  const orders = await db.getOrders();
  return NextResponse.json(orders);
}
