import { NextRequest, NextResponse } from 'next/server';
import { addCommentToReview } from '@/lib/resilientDb';
import { getUserFromRequest } from '@/lib/jwt';

export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const userPayload = getUserFromRequest(request);
    if (!userPayload) {
      return NextResponse.json({ error: 'Unauthorized. Please log in.' }, { status: 401 });
    }

    const { content, userName } = await request.json();
    if (!content) {
      return NextResponse.json({ error: 'Content is required.' }, { status: 400 });
    }

    const reviewId = (await params).id;
    const review = await addCommentToReview(reviewId, {
      userId: userPayload.userId,
      userName: userName || userPayload.email.split('@')[0],
      content
    });

    if (!review) {
      return NextResponse.json({ error: 'Review not found' }, { status: 404 });
    }

    return NextResponse.json({ message: 'Comment added successfully', review }, { status: 201 });
  } catch (error: any) {
    console.error('Add comment error:', error);
    return NextResponse.json({ error: 'Failed to add comment' }, { status: 500 });
  }
}
