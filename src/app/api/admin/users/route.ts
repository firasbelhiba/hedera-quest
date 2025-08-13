import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const search = searchParams.get('search')
    const isActive = searchParams.get('active')

    const where: any = {}

    if (isActive === 'true') {
      where.isActive = true
    } else if (isActive === 'false') {
      where.isActive = false
    }

    if (search) {
      where.OR = [
        { username: { contains: search, mode: 'insensitive' } },
        { firstName: { contains: search, mode: 'insensitive' } },
        { lastName: { contains: search, mode: 'insensitive' } },
        { email: { contains: search, mode: 'insensitive' } }
      ]
    }

    const users = await prisma.user.findMany({
      where,
      select: {
        id: true,
        username: true,
        firstName: true,
        lastName: true,
        email: true,
        isActive: true,
        totalPoints: true,
        createdAt: true,
        lastActive: true,
        bio: true,
        twitterHandle: true,
        linkedinHandle: true,
        githubHandle: true,
        badges: {
          select: {
            id: true
          }
        },
        questSubmissions: {
          where: { status: 'APPROVED' },
          select: {
            id: true
          }
        }
      },
      orderBy: {
        totalPoints: 'desc'
      }
    })

    // Add computed fields
    const usersWithStats = users.map(user => ({
      ...user,
      badgeCount: user.badges.length,
      completedQuests: user.questSubmissions.length,
      joinedAt: user.createdAt
    }))

    return NextResponse.json(usersWithStats)

  } catch (error) {
    console.error('Users fetch error:', error)
    return NextResponse.json(
      { error: 'Failed to fetch users' },
      { status: 500 }
    )
  }
}