import { NextRequest, NextResponse } from 'next/server';
import { createUser, getUserByEmail } from '@/lib/resilientDb';
import { hashPassword, signToken } from '@/lib/jwt';

export async function POST(request: NextRequest) {
  try {
    const { name, email, password } = await request.json();

    if (!name || !email || !password) {
      return NextResponse.json({ error: 'All fields are required.' }, { status: 400 });
    }

    const existingUser = await getUserByEmail(email);
    if (existingUser) {
      return NextResponse.json({ error: 'Email already registered.' }, { status: 400 });
    }

    const passwordHash = await hashPassword(password);
    const role = email.endsWith('@footyvenue.com') ? 'admin' : 'user';

    const user = await createUser({
      name,
      email,
      passwordHash,
      role
    });

    const token = signToken({ userId: user.id || user._id, email: user.email, role: user.role });

    const response = NextResponse.json({
      message: 'Registration successful',
      user: { id: user.id || user._id, name: user.name, email: user.email, role: user.role }
    }, { status: 201 });

    // Set secure cookie
    response.cookies.set('token', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      maxAge: 7 * 24 * 60 * 60, // 7 days
      path: '/'
    });

    return response;
  } catch (error: any) {
    console.error('Registration API error:', error);
    return NextResponse.json({ error: 'Registration failed.' }, { status: 500 });
  }
}
