import { NextResponse } from 'next/server';
import { mockDeals } from '@/lib/data/mockData';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const stage = searchParams.get('stage');

  let filteredDeals = [...mockDeals];

  if (stage) {
    filteredDeals = filteredDeals.filter(d => d.stage === stage);
  }

  await new Promise((resolve) => setTimeout(resolve, 300));

  return NextResponse.json({
    data: filteredDeals,
    total: filteredDeals.length
  });
}
