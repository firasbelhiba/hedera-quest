import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const timeFilter = searchParams.get('timeFilter') || 'all-time'
    const limit = parseInt(searchParams.get('limit') || '50')

    // Calculate date range based on time filter
    let dateFilter: Date | undefined
    const now = new Date()

    switch (timeFilter) {
      case 'daily':
        dateFilter = new Date(now.getTime() - 24 * 60 * 60 * 1000)
        break
      case 'weekly':
        dateFilter = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000)
        break
      case 'monthly':
        dateFilter = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000)
        break
      default:
        dateFilter = undefined
    }

    const users = await prisma.user.findMany({
      select: {
        id: true,
        username: true,
        firstName: true,
        lastName: true,
        avatar: true,
        totalPoints: true,
        badges: {
          where: dateFilter ? {
            earnedAt: {
              gte: dateFilter
            }
          } : undefined,
          select: {
            id: true
          }
        },
        pointTransactions: {
          where: dateFilter ? {
            createdAt: {
              gte: dateFilter
            }
          } : undefined,
          select: {
            amount: true
          }
        }
      },
      where: {
        isActive: true,
        totalPoints: {
          gt: 0
        }
      },
      orderBy: {
        totalPoints: 'desc'
      },
      take: limit
    })

    const leaderboardEntries = users.map((user, index) => ({
      id: user.id,
      username: user.username,
      firstName: user.firstName,
      lastName: user.lastName,
      avatar: user.avatar,
      totalPoints: timeFilter === 'all-time' 
        ? user.totalPoints 
        : user.pointTransactions.reduce((sum, tx) => sum + tx.amount, 0),
      badgeCount: user.badges.length,
      position: index + 1
    }))

    // Re-sort if using time-filtered points
    if (timeFilter !== 'all-time') {
      leaderboardEntries.sort((a, b) => b.totalPoints - a.totalPoints)
      leaderboardEntries.forEach((entry, index) => {
        entry.position = index + 1
      })
    }

    return NextResponse.json(leaderboardEntries)

  } catch (error) {
    console.error('Leaderboard fetch error:', error)
    return NextResponse.json(
      { error: 'Failed to fetch leaderboard' },
      { status: 500 }
    )
  }
}