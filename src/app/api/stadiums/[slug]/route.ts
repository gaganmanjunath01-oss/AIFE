import { NextRequest, NextResponse } from 'next/server';
import { getStadiumBySlug, saveStadium, deleteStadium } from '@/lib/resilientDb';
import { getUserFromRequest } from '@/lib/jwt';

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  try {
    const slug = (await params).slug;
    const stadium = await getStadiumBySlug(slug);

    if (!stadium) {
      return NextResponse.json({ error: 'Stadium not found' }, { status: 404 });
    }

    return NextResponse.json({ stadium }, { status: 200 });
  } catch (error: any) {
    console.error('Stadium GET details error:', error);
    return NextResponse.json({ error: 'Failed to fetch stadium details' }, { status: 500 });
  }
}

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  try {
    const userPayload = getUserFromRequest(request);
    if (!userPayload || userPayload.role !== 'admin') {
      return NextResponse.json({ error: 'Unauthorized. Admins only.' }, { status: 403 });
    }

    const slug = (await params).slug;
    const existing = await getStadiumBySlug(slug);
    if (!existing) {
      return NextResponse.json({ error: 'Stadium not found' }, { status: 404 });
    }

    const updateData = await request.json();
    const merged = { ...existing, ...updateData };

    const saved = await saveStadium(merged);
    return NextResponse.json({ message: 'Stadium updated successfully', stadium: saved }, { status: 200 });
  } catch (error: any) {
    console.error('Stadium PUT error:', error);
    return NextResponse.json({ error: 'Failed to update stadium' }, { status: 500 });
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  try {
    const userPayload = getUserFromRequest(request);
    if (!userPayload || userPayload.role !== 'admin') {
      return NextResponse.json({ error: 'Unauthorized. Admins only.' }, { status: 403 });
    }

    const slug = (await params).slug;
    const deleted = await deleteStadium(slug);
    
    if (!deleted) {
      return NextResponse.json({ error: 'Stadium not found or already deleted' }, { status: 404 });
    }

    return NextResponse.json({ message: 'Stadium deleted successfully' }, { status: 200 });
  } catch (error: any) {
    console.error('Stadium DELETE error:', error);
    return NextResponse.json({ error: 'Failed to delete stadium' }, { status: 500 });
  }
}
