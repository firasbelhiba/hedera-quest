'use client'

import { useState, useEffect } from 'react'
import { DashboardLayout } from '@/components/layout/dashboard-layout'
import { LeaderboardTable } from '@/components/leaderboard/leaderboard-table'
import { Card, CardContent } from '@/components/ui/card'
import { LeaderboardEntry } from '@/types'
import { Trophy, TrendingUp, Users, Award } from 'lucide-react'

export default function LeaderboardPage() {
  const [entries, setEntries] = useState<LeaderboardEntry[]>([])
  const [timeFilter, setTimeFilter] = useState<'daily' | 'weekly' | 'monthly' | 'all-time'>('all-time')
  const [loading, setLoading] = useState(true)
  const currentUserId = 'current-user' // This would come from authentication context

  useEffect(() => {
    // Mock data - replace with actual API call
    const mockEntries: LeaderboardEntry[] = [
      {
        id: '1',
        username: 'alice_dev',
        firstName: 'Alice',
        lastName: 'Johnson',
        totalPoints: 8500,
        badgeCount: 15,
        position: 1,
        avatar: undefined
      },
      {
        id: '2',
        username: 'bob_builder',
        firstName: 'Bob',
        lastName: 'Smith',
        totalPoints: 7200,
        badgeCount: 12,
        position: 2,
        avatar: undefined
      },
      {
        id: '3',
        username: 'charlie_web3',
        firstName: 'Charlie',
        lastName: 'Brown',
        totalPoints: 6800,
        badgeCount: 11,
        position: 3,
        avatar: undefined
      },
      {
        id: '4',
        username: 'diana_crypto',
        firstName: 'Diana',
        lastName: 'Wilson',
        totalPoints: 6200,
        badgeCount: 10,
        position: 4,
        avatar: undefined
      },
      {
        id: '5',
        username: 'eve_hacker',
        firstName: 'Eve',
        lastName: 'Davis',
        totalPoints: 5800,
        badgeCount: 9,
        position: 5,
        avatar: undefined
      },
      {
        id: '6',
        username: 'frank_dev',
        firstName: 'Frank',
        lastName: 'Miller',
        totalPoints: 5400,
        badgeCount: 8,
        position: 6,
        avatar: undefined
      },
      {
        id: '7',
        username: 'grace_code',
        firstName: 'Grace',
        lastName: 'Lee',
        totalPoints: 5000,
        badgeCount: 8,
        position: 7,
        avatar: undefined
      },
      {
        id: '8',
        username: 'henry_blockchain',
        firstName: 'Henry',
        lastName: 'Chen',
        totalPoints: 4600,
        badgeCount: 7,
        position: 8,
        avatar: undefined
      },
      {
        id: '9',
        username: 'iris_smart',
        firstName: 'Iris',
        lastName: 'Garcia',
        totalPoints: 4200,
        badgeCount: 7,
        position: 9,
        avatar: undefined
      },
      {
        id: '10',
        username: 'jack_defi',
        firstName: 'Jack',
        lastName: 'Martinez',
        totalPoints: 3800,
        badgeCount: 6,
        position: 10,
        avatar: undefined
      },
      {
        id: '11',
        username: 'kate_nft',
        firstName: 'Kate',
        lastName: 'Anderson',
        totalPoints: 3400,
        badgeCount: 6,
        position: 11,
        avatar: undefined
      },
      {
        id: '12',
        username: 'liam_dao',
        firstName: 'Liam',
        lastName: 'Thompson',
        totalPoints: 3000,
        badgeCount: 5,
        position: 12,
        avatar: undefined
      },
      {
        id: 'current-user',
        username: 'you_awesome',
        firstName: 'You',
        lastName: 'Awesome',
        totalPoints: 2500,
        badgeCount: 5,
        position: 15,
        avatar: undefined
      },
      {
        id: '14',
        username: 'noah_web3',
        firstName: 'Noah',
        lastName: 'White',
        totalPoints: 2200,
        badgeCount: 4,
        position: 16,
        avatar: undefined
      },
      {
        id: '15',
        username: 'olivia_chain',
        firstName: 'Olivia',
        lastName: 'Taylor',
        totalPoints: 1800,
        badgeCount: 3,
        position: 17,
        avatar: undefined
      },
      {
        id: '16',
        username: 'paul_dapp',
        firstName: 'Paul',
        lastName: 'Harris',
        totalPoints: 1400,
        badgeCount: 3,
        position: 18,
        avatar: undefined
      },
      {
        id: '17',
        username: 'quinn_meta',
        firstName: 'Quinn',
        lastName: 'Clark',
        totalPoints: 1000,
        badgeCount: 2,
        position: 19,
        avatar: undefined
      },
      {
        id: '18',
        username: 'ruby_protocol',
        firstName: 'Ruby',
        lastName: 'Lewis',
        totalPoints: 600,
        badgeCount: 1,
        position: 20,
        avatar: undefined
      }
    ]

    // Sort by position
    mockEntries.sort((a, b) => a.position - b.position)

    // Simulate API delay
    setTimeout(() => {
      setEntries(mockEntries)
      setLoading(false)
    }, 1000)
  }, [timeFilter]) // Reload when time filter changes

  const getLeaderboardStats = () => {
    const totalParticipants = entries.length
    const totalPoints = entries.reduce((sum, entry) => sum + entry.totalPoints, 0)
    const averagePoints = totalParticipants > 0 ? Math.round(totalPoints / totalParticipants) : 0
    const currentUserEntry = entries.find(e => e.id === currentUserId)
    
    return {
      totalParticipants,
      totalPoints,
      averagePoints,
      currentUserPosition: currentUserEntry?.position || 0,
      currentUserPoints: currentUserEntry?.totalPoints || 0
    }
  }

  const stats = getLeaderboardStats()

  if (loading) {
    return (
      <DashboardLayout>
        <div className="flex items-center justify-center h-64">
          <div className="text-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-foreground mx-auto"></div>
            <p className="mt-2 text-muted-foreground">Loading leaderboard...</p>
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
          <h1 className="text-3xl font-bold flex items-center">
            <Trophy className="mr-3 h-8 w-8 text-foreground" />
            Leaderboard
          </h1>
          <p className="text-muted-foreground">
            See how you rank against other participants in the Web3 hackathon.
            Compete, collaborate, and climb to the top!
          </p>
        </div>

        {/* Stats Overview */}
        <div className="grid gap-4 md:grid-cols-4">
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center space-x-2">
                <Users className="h-5 w-5 text-muted-foreground" />
                <div>
                  <div className="text-2xl font-bold">{stats.totalParticipants}</div>
                  <div className="text-sm text-muted-foreground">Total Participants</div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4">
              <div className="flex items-center space-x-2">
                <TrendingUp className="h-5 w-5 text-muted-foreground" />
                <div>
                  <div className="text-2xl font-bold">{stats.totalPoints.toLocaleString()}</div>
                  <div className="text-sm text-muted-foreground">Total Points Earned</div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4">
              <div className="flex items-center space-x-2">
                <Award className="h-5 w-5 text-muted-foreground" />
                <div>
                  <div className="text-2xl font-bold">{stats.averagePoints}</div>
                  <div className="text-sm text-muted-foreground">Average Points</div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-muted border">
            <CardContent className="p-4">
              <div className="flex items-center space-x-2">
                <Trophy className="h-5 w-5 text-foreground" />
                <div>
                  <div className="text-2xl font-bold">#{stats.currentUserPosition}</div>
                  <div className="text-sm text-foreground">Your Position</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Motivational Banner */}
        {stats.currentUserPosition > 10 && (
          <Card className="bg-muted border">
            <CardContent className="p-6">
              <div className="text-center">
                <TrendingUp className="mx-auto h-8 w-8 text-foreground mb-3" />
                <h3 className="text-lg font-semibold mb-2">Keep Pushing Higher! 🚀</h3>
                <p className="text-muted-foreground">
                  You're currently ranked #{stats.currentUserPosition} with {stats.currentUserPoints} points. 
                  Complete more quests to climb the leaderboard and earn exclusive rewards!
                </p>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Leaderboard Table */}
        <LeaderboardTable 
          entries={entries}
          currentUserId={currentUserId}
          timeFilter={timeFilter}
          onTimeFilterChange={setTimeFilter}
        />
      </div>
    </DashboardLayout>
  )
}