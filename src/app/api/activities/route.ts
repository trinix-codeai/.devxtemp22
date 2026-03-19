import { NextResponse } from 'next/server';
import { mockActivities } from '@/lib/data/mockData';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const contactId = searchParams.get('contactId');
  const dealId = searchParams.get('dealId');

  let filteredActivities = [...mockActivities];

  if (contactId) {
    filteredActivities = filteredActivities.filter(a => a.contact_id === contactId);
  }
  if (dealId) {
    filteredActivities = filteredActivities.filter(a => a.deal_id === dealId);
  }

  return NextResponse.json({
    data: filteredActivities,
    total: filteredActivities.length
  });
}
