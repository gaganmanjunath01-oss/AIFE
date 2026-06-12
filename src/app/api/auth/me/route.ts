import { NextRequest, NextResponse } from 'next/server';
import { getUserFromRequest } from '@/lib/jwt';
import { getUserById } from '@/lib/resilientDb';

export async function GET(request: NextRequest) {
  try {
    const userPayload = getUserFromRequest(request);
    if (!userPayload) {
      return NextResponse.json({ user: null }, { status: 200 });
    }

    const user = await getUserById(userPayload.userId);
    if (!user) {
      return NextResponse.json({ user: null }, { status: 200 });
    }

    return NextResponse.json({
      user: {
        id: user.id || user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        favorites: user.favorites || [],
        wishlist: user.wishlist || []
      }
    }, { status: 200 });
  } catch (error: any) {
    return NextResponse.json({ error: 'Failed to fetch user session' }, { status: 500 });
  }
}

// Log out endpoint
export async function DELETE(request: NextRequest) {
  const response = NextResponse.json({ message: 'Logged out successfully' }, { status: 200 });
  response.cookies.delete('token');
  return response;
}
