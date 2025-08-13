'use client'

import { useState, useEffect } from 'react'
import { DashboardLayout } from '@/components/layout/dashboard-layout'
import { BadgeCollection } from '@/components/badge/badge-collection'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { UserBadge } from '@/types'
import { Trophy, Award } from 'lucide-react'

export default function BadgesPage() {
  const [badges, setBadges] = useState<UserBadge[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Mock data - replace with actual API call
    const mockBadges: UserBadge[] = [
      {
        id: '1',
        userId: 'user1',
        questId: 'quest1',
        badgeName: 'First Steps',
        badgeDescription: 'Completed your first quest in the hackathon',
        badgeImageUrl: null,
        badgeImageFile: null,
        badgeRarity: 'COMMON',
        earnedAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000), // 5 days ago
        isActive: true
      },
      {
        id: '2',
        userId: 'user1',
        questId: 'quest2',
        badgeName: 'Community Champion',
        badgeDescription: 'Actively participated in community discussions and helped fellow hackers',
        badgeImageUrl: null,
        badgeImageFile: null,
        badgeRarity: 'UNCOMMON',
        earnedAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000), // 3 days ago
        isActive: true
      },
      {
        id: '3',
        userId: 'user1',
        questId: 'quest3',
        badgeName: 'Social Butterfly',
        badgeDescription: 'Shared hackathon progress on multiple social media platforms',
        badgeImageUrl: null,
        badgeImageFile: null,
        badgeRarity: 'RARE',
        earnedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000), // 2 days ago
        isActive: true
      },
      {
        id: '4',
        userId: 'user1',
        questId: 'quest4',
        badgeName: 'Code Master',
        badgeDescription: 'Submitted a project with exceptional code quality and innovation',
        badgeImageUrl: null,
        badgeImageFile: null,
        badgeRarity: 'EPIC',
        earnedAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000), // 1 day ago
        isActive: true
      },
      {
        id: '5',
        userId: 'user1',
        questId: 'quest5',
        badgeName: 'Web3 Pioneer',
        badgeDescription: 'Achieved the highest level of participation and contribution to the hackathon',
        badgeImageUrl: null,
        badgeImageFile: null,
        badgeRarity: 'LEGENDARY',
        earnedAt: new Date(), // Today
        isActive: true
      }
    ]

    // Simulate API delay
    setTimeout(() => {
      setBadges(mockBadges)
      setLoading(false)
    }, 1000)
  }, [])

  if (loading) {
    return (
      <DashboardLayout>
        <div className="flex items-center justify-center h-64">
          <div className="text-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-foreground mx-auto"></div>
            <p className="mt-2 text-muted-foreground">Loading your badges...</p>
          </div>
        </div>
      </DashboardLayout>
    )
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold">Rewards</h1>
          <p className="text-muted-foreground">
            Track your achievements and points earned in the Web3 hackathon. 
            Soon you'll be able to redeem your points for HBAR rewards!
          </p>
        </div>

        {/* Points Overview */}
        <div className="grid gap-6 md:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Trophy className="mr-2 h-5 w-5 text-yellow-600" />
                Your Points
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-center">
                <div className="text-4xl font-bold text-green-600 mb-2">
                  {badges.length > 0 ? 2500 : 0}
                </div>
                <div className="text-muted-foreground">Total Points Earned</div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Award className="mr-2 h-5 w-5 text-purple-600" />
                HBAR Redemption
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-center">
                <div className="text-2xl font-semibold mb-2">Coming Soon!</div>
                <p className="text-sm text-muted-foreground">
                  Soon you'll be able to redeem your points for HBAR tokens. 
                  Keep completing quests to earn more points!
                </p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Badge Collection */}
        <BadgeCollection badges={badges} />
      </div>
    </DashboardLayout>
  )
}