import { NextRequest, NextResponse } from 'next/server';
import { deleteReview } from '@/lib/resilientDb';
import { getUserFromRequest } from '@/lib/jwt';

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const userPayload = getUserFromRequest(request);
    if (!userPayload || userPayload.role !== 'admin') {
      return NextResponse.json({ error: 'Unauthorized. Admins only.' }, { status: 403 });
    }

    const id = (await params).id;
    const deleted = await deleteReview(id);

    if (!deleted) {
      return NextResponse.json({ error: 'Review not found or already deleted' }, { status: 404 });
    }

    return NextResponse.json({ message: 'Review moderated and deleted successfully' }, { status: 200 });
  } catch (error: any) {
    console.error('Review DELETE error:', error);
    return NextResponse.json({ error: 'Failed to delete review' }, { status: 500 });
  }
}
