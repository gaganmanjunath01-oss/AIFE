import { NextRequest, NextResponse } from 'next/server';
import { getReviews, getAllReviews, saveReview } from '@/lib/resilientDb';
import { getUserFromRequest } from '@/lib/jwt';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const stadiumId = searchParams.get('stadiumId');

    const reviews = stadiumId ? await getReviews(stadiumId) : await getAllReviews();
    return NextResponse.json({ reviews }, { status: 200 });
  } catch (error: any) {
    console.error('Review GET error:', error);
    return NextResponse.json({ error: 'Failed to fetch reviews' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const userPayload = getUserFromRequest(request);
    if (!userPayload) {
      return NextResponse.json({ error: 'Unauthorized. Please log in.' }, { status: 401 });
    }

    const body = await request.json();
    const { stadiumId, title, content, ratings } = body;

    if (!stadiumId || !title || !content || !ratings) {
      return NextResponse.json({ error: 'Missing required review fields.' }, { status: 400 });
    }

    // Verify rating numbers
    const { atmosphere, seatQuality, foodQuality, foodValue, cleanliness, security, accessibility, vipExperience } = ratings;
    
    // Auto-calculate overall rating
    const metricsCount = 8;
    const overall = Number(
      ((atmosphere + seatQuality + foodQuality + foodValue + cleanliness + security + accessibility + vipExperience) / metricsCount).toFixed(1)
    );

    const review = await saveReview({
      stadiumId,
      userId: userPayload.userId,
      userName: body.userName || userPayload.email.split('@')[0],
      title,
      content,
      ratings: {
        atmosphere,
        seatQuality,
        foodQuality,
        foodValue,
        cleanliness,
        security,
        accessibility,
        vipExperience,
        overall
      }
    });

    return NextResponse.json({ message: 'Review submitted successfully', review }, { status: 201 });
  } catch (error: any) {
    console.error('Review POST error:', error);
    return NextResponse.json({ error: 'Failed to submit review' }, { status: 500 });
  }
}
