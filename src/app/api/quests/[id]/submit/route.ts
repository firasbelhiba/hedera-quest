import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { getUserFromToken } from '@/lib/auth'

export async function POST(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const token = request.cookies.get('auth-token')?.value
    
    if (!token) {
      return NextResponse.json(
        { error: 'Authentication required' },
        { status: 401 }
      )
    }

    const user = await getUserFromToken(token)
    
    if (!user) {
      return NextResponse.json(
        { error: 'Invalid authentication' },
        { status: 401 }
      )
    }

    const body = await request.json()
    const { submissionText, submissionUrl, submissionFiles } = body

    // Check if quest exists
    const quest = await prisma.quest.findUnique({
      where: { id: params.id }
    })

    if (!quest || !quest.isActive) {
      return NextResponse.json(
        { error: 'Quest not found or not active' },
        { status: 404 }
      )
    }

    // Check if user already has a submission for this quest
    const existingSubmission = await prisma.questSubmission.findUnique({
      where: {
        questId_userId: {
          questId: params.id,
          userId: user.id
        }
      }
    })

    if (existingSubmission) {
      return NextResponse.json(
        { error: 'You have already submitted this quest' },
        { status: 400 }
      )
    }

    // Create submission
    const submission = await prisma.questSubmission.create({
      data: {
        questId: params.id,
        userId: user.id,
        submissionText: submissionText || null,
        submissionUrl: submissionUrl || null,
        submissionFiles: submissionFiles || null,
        status: 'PENDING'
      },
      include: {
        quest: true,
        user: {
          select: {
            id: true,
            username: true,
            firstName: true,
            lastName: true,
            email: true
          }
        }
      }
    })

    return NextResponse.json({
      message: 'Quest submitted successfully',
      submission
    })

  } catch (error) {
    console.error('Quest submission error:', error)
    return NextResponse.json(
      { error: 'Failed to submit quest' },
      { status: 500 }
    )
  }
}