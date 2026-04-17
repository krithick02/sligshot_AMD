import { NextResponse } from 'next/server';
import { db } from '@/lib/data/mockDb';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    
    // Serverless backend tracking logic
    const eventId = await db.addEvent({
      userId: body.userId || 'guest',
      eventType: body.eventType,
      metadata: body.metadata || {}
    });

    return NextResponse.json({ success: true, eventId });
  } catch (error) {
    return NextResponse.json({ success: false, error: 'Failed to record event' }, { status: 500 });
  }
}

export async function GET() {
  const events = await db.getEvents();
  return NextResponse.json(events);
}
