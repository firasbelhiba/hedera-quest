import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { email, password } = body

    // Validate required fields
    if (!email || !password) {
      return NextResponse.json(
        { error: 'Email and password are required' },
        { status: 400 }
      )
    }

    // For development - simulate successful login
    const mockUser = {
      id: 'mock-user-id',
      email,
      username: 'demo_user',
      firstName: 'Demo',
      lastName: 'User',
      emailVerified: true,
      isActive: true,
      totalPoints: 2500,
    }

    // Mock JWT token
    const mockToken = 'mock-jwt-token-' + Date.now()

    console.log(`Mock: User ${email} logged in successfully`)

    // Create response with user data
    const response = NextResponse.json({
      message: 'Login successful',
      user: mockUser,
      token: mockToken
    })

    // Set httpOnly cookie (mock)
    response.cookies.set('auth-token', mockToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 7 * 24 * 60 * 60 // 7 days
    })

    return response

  } catch (error) {
    console.error('Login error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}