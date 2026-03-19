import { NextResponse } from 'next/server';
import { mockContacts } from '@/lib/data/mockData';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const status = searchParams.get('status');
  const limit = parseInt(searchParams.get('limit') || '50');

  let filteredContacts = [...mockContacts];

  if (status) {
    filteredContacts = filteredContacts.filter(c => c.status === status);
  }

  // Artificial delay to simulate network request
  await new Promise((resolve) => setTimeout(resolve, 500));

  return NextResponse.json({
    data: filteredContacts.slice(0, limit),
    total: filteredContacts.length
  });
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    
    // Validate minimally and create
    const newContact = {
      id: `contact-${Date.now()}`,
      ...body,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    };

    mockContacts.push(newContact);

    return NextResponse.json({ data: newContact }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to create contact' }, { status: 400 });
  }
}
