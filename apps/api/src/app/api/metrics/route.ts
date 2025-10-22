import { NextResponse } from 'next/server';

export async function GET() {
  // simple random metrics for demo; in prod you'd calculate real metrics
  const visitors = Math.floor(50 + Math.random() * 200);
  const active = Math.floor(Math.random() * 10);
  return NextResponse.json({ visitors, active });
}
