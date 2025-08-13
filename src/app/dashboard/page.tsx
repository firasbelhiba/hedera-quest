'use client'

import { useEffect, useState } from 'react'
import { DashboardLayout } from '@/components/layout/dashboard-layout'
import { StatsOverview } from '@/components/dashboard/stats-overview'
import { ActiveQuests } from '@/components/dashboard/active-quests'
import { RecentAchievements } from '@/components/dashboard/recent-achievements'
import { LeaderboardPreview } from '@/components/dashboard/leaderboard-preview'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { DashboardStats, QuestWithRelations, UserBadge, LeaderboardEntry } from '@/types'
import { Calendar, Clock, Star, Trophy } from 'lucide-react'

export default function DashboardPage() {
  const [stats, setStats] = useState<DashboardStats>({
    totalPoints: 0,
    completedQuests: 0,
    earnedBadges: 0,
    position: 0
  })
  const [activeQuests, setActiveQuests] = useState<QuestWithRelations[]>([])
  const [recentBadges, setRecentBadges] = useState<UserBadge[]>([])
  const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>([])
  const [upcomingEvents, setUpcomingEvents] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Fetch data from API
    const fetchData = async () => {
      try {
        // Fetch quests from database
        const questsResponse = await fetch('/api/quests')
        const questsData = await questsResponse.json()
        
        // Fetch events from database
        const eventsResponse = await fetch('/api/events?upcoming=true')
        const eventsData = await eventsResponse.json()
        
        // Mock stats for now - would come from user's actual data
        const mockStats: DashboardStats = {
          totalPoints: 2500,
          completedQuests: 8,
          earnedBadges: 5,
          position: 12
        }
        
        setStats(mockStats)
        setActiveQuests(questsData)
        setUpcomingEvents(eventsData.slice(0, 3)) // Show first 3 upcoming events
        setRecentBadges([]) // Will be populated from user's badges
        setLeaderboard([
          {
            id: '1',
            username: 'alice_dev',
            firstName: 'Alice',
            lastName: 'Johnson',
            totalPoints: 5200,
            badgeCount: 12,
            position: 1
          },
          {
            id: '2',
            username: 'bob_builder',
            firstName: 'Bob',
            lastName: 'Smith',
            totalPoints: 4800,
            badgeCount: 10,
            position: 2
          },
          {
            id: '3',
            username: 'charlie_web3',
            firstName: 'Charlie',
            lastName: 'Brown',
            totalPoints: 4200,
            badgeCount: 9,
            position: 3
          }
        ])
        setLoading(false)
      } catch (error) {
        console.error('Failed to fetch dashboard data:', error)
        // Fallback to mock data
        const mockQuests: QuestWithRelations[] = [
      {
        id: '1',
        title: 'Complete Your Profile',
        description: 'Fill out all profile information including social media handles and bio.',
        instructions: 'Navigate to your profile page and complete all fields.',
        category: 'REGISTRATION',
        pointValue: 100,
        difficulty: 1,
        requirements: null,
        submissionType: 'MANUAL_VALIDATION',
        validationCriteria: null,
        badgeName: 'Profile Complete',
        badgeDescription: 'Completed profile setup',
        badgeImageUrl: null,
        badgeImageFile: null,
        badgeRarity: 'COMMON',
        isActive: true,
        startDate: null,
        endDate: null,
        createdAt: new Date(),
        updatedAt: new Date(),
        submissions: [],
        badges: []
      },
      {
        id: '2',
        title: 'Join Community Discord',
        description: 'Join our Discord server and introduce yourself in the #introductions channel.',
        instructions: 'Click the Discord invite link and post a message introducing yourself.',
        category: 'COMMUNITY',
        pointValue: 250,
        difficulty: 1,
        requirements: null,
        submissionType: 'URL',
        validationCriteria: null,
        badgeName: 'Community Member',
        badgeDescription: 'Joined the community',
        badgeImageUrl: null,
        badgeImageFile: null,
        badgeRarity: 'UNCOMMON',
        isActive: true,
        startDate: null,
        endDate: null,
        createdAt: new Date(),
        updatedAt: new Date(),
        submissions: [],
        badges: []
      },
      {
        id: '3',
        title: 'Share on Social Media',
        description: 'Share your participation in the hackathon on Twitter or LinkedIn.',
        instructions: 'Create a post about joining the Web3 hackathon and tag us.',
        category: 'SOCIAL_MEDIA',
        pointValue: 500,
        difficulty: 2,
        requirements: null,
        submissionType: 'URL',
        validationCriteria: null,
        badgeName: 'Social Butterfly',
        badgeDescription: 'Shared on social media',
        badgeImageUrl: null,
        badgeImageFile: null,
        badgeRarity: 'RARE',
        isActive: true,
        startDate: null,
        endDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // 7 days from now
        createdAt: new Date(),
        updatedAt: new Date(),
        submissions: [],
        badges: []
      },
      {
        id: '4',
        title: 'Identity Verification with D-ID',
        description: 'Complete identity verification using D-ID to ensure secure participation.',
        instructions: 'Use the D-ID verification system to verify your identity.',
        category: 'IDENTITY_VERIFICATION',
        pointValue: 3000,
        difficulty: 3,
        requirements: null,
        submissionType: 'MANUAL_VALIDATION',
        validationCriteria: null,
        badgeName: 'Verified Identity',
        badgeDescription: 'Successfully completed identity verification',
        badgeImageUrl: null,
        badgeImageFile: null,
        badgeRarity: 'LEGENDARY',
        isActive: false, // Coming soon
        startDate: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000), // 14 days from now
        endDate: null,
        createdAt: new Date(),
        updatedAt: new Date(),
        submissions: [],
        badges: []
      },
      {
        id: '5',
        title: 'Download Hedera Wallet',
        description: 'Download and set up the official Hedera wallet for Web3 interactions.',
        instructions: 'Download the Hedera wallet app and complete the setup process.',
        category: 'REGISTRATION',
        pointValue: 200,
        difficulty: 1,
        requirements: null,
        submissionType: 'MANUAL_VALIDATION',
        validationCriteria: null,
        badgeName: 'Wallet Ready',
        badgeDescription: 'Set up Hedera wallet',
        badgeImageUrl: null,
        badgeImageFile: null,
        badgeRarity: 'UNCOMMON',
        isActive: false, // Coming soon
        startDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // 7 days from now
        endDate: null,
        createdAt: new Date(),
        updatedAt: new Date(),
        submissions: [],
        badges: []
      }
    ]

    const mockBadges: UserBadge[] = []

    const mockLeaderboard: LeaderboardEntry[] = [
      {
        id: '1',
        username: 'alice_dev',
        firstName: 'Alice',
        lastName: 'Johnson',
        totalPoints: 5200,
        badgeCount: 12,
        position: 1
      },
      {
        id: '2',
        username: 'bob_builder',
        firstName: 'Bob',
        lastName: 'Smith',
        totalPoints: 4800,
        badgeCount: 10,
        position: 2
      },
      {
        id: '3',
        username: 'charlie_web3',
        firstName: 'Charlie',
        lastName: 'Brown',
        totalPoints: 4200,
        badgeCount: 9,
        position: 3
      },
      {
        id: '4',
        username: 'diana_crypto',
        firstName: 'Diana',
        lastName: 'Wilson',
        totalPoints: 3800,
        badgeCount: 8,
        position: 4
      },
      {
        id: '5',
        username: 'eve_hacker',
        firstName: 'Eve',
        lastName: 'Davis',
        totalPoints: 3200,
        badgeCount: 7,
        position: 5
      }
        ]
        
        const mockStats: DashboardStats = {
          totalPoints: 2500,
          completedQuests: 8,
          earnedBadges: 5,
          position: 12
        }
        
        setStats(mockStats)
        setActiveQuests(mockQuests)
        setRecentBadges([])
        setLeaderboard([
          {
            id: '1',
            username: 'alice_dev',
            firstName: 'Alice',
            lastName: 'Johnson',
            totalPoints: 5200,
            badgeCount: 12,
            position: 1
          }
        ])
        setLoading(false)
      }
    }
    
    fetchData()
  }, [])

  if (loading) {
    return (
      <DashboardLayout>
        <div className="flex items-center justify-center h-64">
          <div className="text-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-foreground mx-auto"></div>
            <p className="mt-2 text-muted-foreground">Loading dashboard...</p>
          </div>
        </div>
      </DashboardLayout>
    )
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Welcome Section */}
        <div className="bg-card border rounded-lg p-6">
          <h1 className="text-4xl font-bold mb-2 text-foreground font-montserrat">Welcome to Hedera Africa Hackathon!</h1>
          <p className="text-muted-foreground text-lg">
            Complete quests, earn badges, and climb the leaderboard. Your Web3 journey starts here!
          </p>
        </div>

        {/* Stats Overview */}
        <StatsOverview stats={stats} />

        {/* Active Quests */}
        <ActiveQuests quests={activeQuests.filter(q => q.isActive)} />

        {/* Coming Soon Quests */}
        <Card>
          <CardHeader className="pb-4">
            <CardTitle className="text-2xl font-bold font-montserrat text-foreground">🔮 Coming Soon</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {activeQuests.filter(q => !q.isActive).length === 0 ? (
                <div className="text-center py-8 text-muted-foreground">
                  <Trophy className="mx-auto h-12 w-12 mb-4 opacity-50" />
                  <p>No upcoming quests</p>
                </div>
              ) : (
                activeQuests.filter(q => !q.isActive).map((quest) => (
                  <div key={quest.id} className="border rounded-lg p-4 opacity-75">
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex-1">
                        <h3 className="font-semibold text-lg mb-1">{quest.title}</h3>
                        <p className="text-muted-foreground text-sm mb-2 line-clamp-2">
                          {quest.description}
                        </p>
                        
                        <div className="flex items-center gap-2 mb-3">
                          <Badge variant="secondary">
                            {quest.category.replace('_', ' ')}
                          </Badge>
                          
                          <div className="flex items-center text-sm text-muted-foreground">
                            <Star className="h-3 w-3 mr-1" />
                            {quest.difficulty}/5
                          </div>
                          
                          {quest.startDate && (
                            <div className="flex items-center text-sm text-muted-foreground">
                              <Clock className="h-3 w-3 mr-1" />
                              Available: {new Date(quest.startDate).toLocaleDateString()}
                            </div>
                          )}
                        </div>
                      </div>
                      
                      <div className="text-right ml-4">
                        <div className="text-lg font-bold text-green-600">
                          {quest.pointValue} pts
                        </div>
                        <Badge variant="outline" className="mt-1">
                          Coming Soon
                        </Badge>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </CardContent>
        </Card>

        {/* Main Content Grid */}
        <div className="grid gap-6 md:grid-cols-2">
          {/* Recent Achievements */}
          <RecentAchievements badges={recentBadges} />

          {/* Leaderboard Preview */}
          <LeaderboardPreview entries={leaderboard} currentUserPosition={stats.position} />
        </div>

        {/* Upcoming Events */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <Calendar className="mr-2 h-5 w-5" />
              Upcoming Events
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {upcomingEvents.length === 0 ? (
                <div className="text-center py-8 text-muted-foreground">
                  <Calendar className="mx-auto h-12 w-12 mb-4 opacity-50" />
                  <p>No upcoming events</p>
                </div>
              ) : (
                upcomingEvents.map((event) => (
                  <a key={event.id} href={`/events/${event.id}`} className="block hover:shadow-md transition-shadow">
                    <div className="flex items-center justify-between p-4 border rounded-lg">
                      <div>
                        <h3 className="font-semibold">{event.title}</h3>
                        <p className="text-sm text-muted-foreground">{event.description}</p>
                      </div>
                      <div className="text-right">
                        <div className="flex items-center text-sm text-muted-foreground">
                          <Clock className="h-4 w-4 mr-1" />
                          {new Date(event.startTime).toLocaleDateString()}, {new Date(event.startTime).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                        </div>
                      </div>
                    </div>
                  </a>
                ))
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  )
}