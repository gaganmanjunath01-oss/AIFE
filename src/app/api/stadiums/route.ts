import { NextRequest, NextResponse } from 'next/server';
import { getStadiums, saveStadium } from '@/lib/resilientDb';
import { getUserFromRequest } from '@/lib/jwt';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const search = searchParams.get('search') || undefined;

    const stadiums = await getStadiums(search);
    return NextResponse.json({ stadiums }, { status: 200 });
  } catch (error: any) {
    console.error('Stadium list GET error:', error);
    return NextResponse.json({ error: 'Failed to fetch stadiums' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const userPayload = getUserFromRequest(request);
    if (!userPayload || userPayload.role !== 'admin') {
      return NextResponse.json({ error: 'Unauthorized. Admins only.' }, { status: 403 });
    }

    const stadiumData = await request.json();
    if (!stadiumData.name || !stadiumData.slug) {
      return NextResponse.json({ error: 'Name and Slug are required.' }, { status: 400 });
    }

    const saved = await saveStadium(stadiumData);
    return NextResponse.json({ message: 'Stadium created successfully', stadium: saved }, { status: 201 });
  } catch (error: any) {
    console.error('Stadium POST error:', error);
    return NextResponse.json({ error: 'Failed to save stadium' }, { status: 500 });
  }
}
