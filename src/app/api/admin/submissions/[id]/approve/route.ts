import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { verifyAdminAuth } from '@/lib/admin-auth'

export async function POST(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const admin = await verifyAdminAuth(request)
    
    if (!admin) {
      return NextResponse.json(
        { error: 'Admin authentication required' },
        { status: 401 }
      )
    }

    const body = await request.json()
    const { points, comments } = body

    // Get the submission with quest and user data
    const submission = await prisma.questSubmission.findUnique({
      where: { id: params.id },
      include: {
        quest: true,
        user: true
      }
    })

    if (!submission) {
      return NextResponse.json(
        { error: 'Submission not found' },
        { status: 404 }
      )
    }

    if (submission.status !== 'PENDING') {
      return NextResponse.json(
        { error: 'Submission already reviewed' },
        { status: 400 }
      )
    }

    // Start transaction
    const result = await prisma.$transaction(async (tx) => {
      // Update submission status
      const updatedSubmission = await tx.questSubmission.update({
        where: { id: params.id },
        data: {
          status: 'APPROVED',
          reviewedAt: new Date(),
          reviewedBy: admin.id,
          reviewComments: comments || null,
          pointsAwarded: points
        }
      })

      // Award points to user
      await tx.user.update({
        where: { id: submission.userId },
        data: {
          totalPoints: {
            increment: points
          }
        }
      })

      // Create point transaction record
      await tx.pointTransaction.create({
        data: {
          userId: submission.userId,
          amount: points,
          reason: `Quest completed: ${submission.quest.title}`,
          questId: submission.questId
        }
      })

      // Award badge
      await tx.userBadge.create({
        data: {
          userId: submission.userId,
          questId: submission.questId,
          badgeName: submission.quest.badgeName,
          badgeDescription: submission.quest.badgeDescription,
          badgeImageUrl: submission.quest.badgeImageUrl,
          badgeImageFile: submission.quest.badgeImageFile,
          badgeRarity: submission.quest.badgeRarity
        }
      })

      return updatedSubmission
    })

    return NextResponse.json({
      message: 'Submission approved successfully',
      submission: result
    })

  } catch (error) {
    console.error('Submission approval error:', error)
    return NextResponse.json(
      { error: 'Failed to approve submission' },
      { status: 500 }
    )
  }
}