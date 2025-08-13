import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { email, password, username, firstName, lastName, bio, twitterHandle, linkedinHandle, githubHandle } = body

    // Validate required fields
    if (!email || !password || !username || !firstName || !lastName) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      )
    }

    // For development - simulate successful registration
    const mockUser = {
      id: 'mock-user-id',
      email,
      username,
      firstName,
      lastName,
      emailVerified: false,
      createdAt: new Date(),
    }

    // Simulate email sending
    console.log(`Mock: Sending verification email to ${email}`)

    return NextResponse.json({
      message: 'User created successfully. Please check your email to verify your account.',
      user: mockUser
    })

  } catch (error) {
    console.error('Registration error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}