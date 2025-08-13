import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { verifyAdminAuth } from '@/lib/admin-auth'

export async function GET(request: NextRequest) {
  try {
    const admin = await verifyAdminAuth(request)
    
    if (!admin) {
      return NextResponse.json(
        { error: 'Admin authentication required' },
        { status: 401 }
      )
    }

    const { searchParams } = new URL(request.url)
    const status = searchParams.get('status')
    const limit = parseInt(searchParams.get('limit') || '50')

    const where: any = {}
    
    if (status) {
      where.status = status
    }

    const submissions = await prisma.questSubmission.findMany({
      where,
      include: {
        quest: {
          select: {
            id: true,
            title: true,
            description: true,
            category: true,
            pointValue: true,
            difficulty: true,
            badgeName: true,
            badgeDescription: true,
            badgeRarity: true
          }
        },
        user: {
          select: {
            id: true,
            username: true,
            firstName: true,
            lastName: true,
            email: true,
            avatar: true,
            totalPoints: true
          }
        }
      },
      orderBy: {
        submittedAt: 'desc'
      },
      take: limit
    })

    return NextResponse.json(submissions)

  } catch (error) {
    console.error('Admin submissions fetch error:', error)
    return NextResponse.json(
      { error: 'Failed to fetch submissions' },
      { status: 500 }
    )
  }
}