'use client'

import { useState, useEffect } from 'react'
import { AdminLayout } from '@/components/layout/admin-layout'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { 
  Users, 
  Trophy, 
  ClipboardCheck, 
  TrendingUp, 
  Calendar,
  Award,
  Eye,
  AlertCircle
} from 'lucide-react'

interface AdminStats {
  totalUsers: number
  activeUsers: number
  totalQuests: number
  activeQuests: number
  pendingSubmissions: number
  totalSubmissions: number
  totalPoints: number
  totalBadges: number
}

interface RecentActivity {
  id: string
  type: 'user_joined' | 'quest_submitted' | 'badge_earned' | 'quest_approved'
  user: string
  description: string
  timestamp: Date
}

export default function AdminDashboard() {
  const [stats, setStats] = useState<AdminStats>({
    totalUsers: 0,
    activeUsers: 0,
    totalQuests: 0,
    activeQuests: 0,
    pendingSubmissions: 0,
    totalSubmissions: 0,
    totalPoints: 0,
    totalBadges: 0
  })
  const [recentActivity, setRecentActivity] = useState<RecentActivity[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Mock data - replace with actual API calls
    const mockStats: AdminStats = {
      totalUsers: 1247,
      activeUsers: 892,
      totalQuests: 24,
      activeQuests: 18,
      pendingSubmissions: 47,
      totalSubmissions: 3421,
      totalPoints: 89567,
      totalBadges: 2103
    }

    const mockActivity: RecentActivity[] = [
      {
        id: '1',
        type: 'user_joined',
        user: 'alice_dev',
        description: 'New user Alice Johnson joined the platform',
        timestamp: new Date(Date.now() - 5 * 60 * 1000)
      },
      {
        id: '2',
        type: 'quest_submitted',
        user: 'bob_builder',
        description: 'Bob Smith submitted "Complete Profile" quest',
        timestamp: new Date(Date.now() - 15 * 60 * 1000)
      },
      {
        id: '3',
        type: 'badge_earned',
        user: 'charlie_web3',
        description: 'Charlie Brown earned "Social Butterfly" badge',
        timestamp: new Date(Date.now() - 25 * 60 * 1000)
      },
      {
        id: '4',
        type: 'quest_approved',
        user: 'diana_crypto',
        description: 'Diana Wilson\'s "Identity Verification" quest was approved',
        timestamp: new Date(Date.now() - 35 * 60 * 1000)
      },
      {
        id: '5',
        type: 'user_joined',
        user: 'eve_hacker',
        description: 'New user Eve Davis joined the platform',
        timestamp: new Date(Date.now() - 45 * 60 * 1000)
      }
    ]

    setTimeout(() => {
      setStats(mockStats)
      setRecentActivity(mockActivity)
      setLoading(false)
    }, 1000)
  }, [])

  const getActivityIcon = (type: RecentActivity['type']) => {
    switch (type) {
      case 'user_joined':
        return <Users className="h-4 w-4 text-muted-foreground" />
      case 'quest_submitted':
        return <ClipboardCheck className="h-4 w-4 text-muted-foreground" />
      case 'badge_earned':
        return <Award className="h-4 w-4 text-muted-foreground" />
      case 'quest_approved':
        return <Trophy className="h-4 w-4 text-muted-foreground" />
      default:
        return <Eye className="h-4 w-4 text-muted-foreground" />
    }
  }

  const formatTimeAgo = (timestamp: Date) => {
    const now = new Date()
    const diffInMinutes = Math.floor((now.getTime() - timestamp.getTime()) / (1000 * 60))
    
    if (diffInMinutes < 1) return 'Just now'
    if (diffInMinutes < 60) return `${diffInMinutes}m ago`
    if (diffInMinutes < 1440) return `${Math.floor(diffInMinutes / 60)}h ago`
    return `${Math.floor(diffInMinutes / 1440)}d ago`
  }

  if (loading) {
    return (
      <AdminLayout>
        <div className="flex items-center justify-center h-64">
          <div className="text-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-foreground mx-auto"></div>
            <p className="mt-2 text-muted-foreground">Loading admin dashboard...</p>
          </div>
        </div>
      </AdminLayout>
    )
  }

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold">Admin Dashboard</h1>
          <p className="text-muted-foreground">
            Welcome to the Web3 Hackathon Platform administration panel. 
            Monitor activity, manage users, and oversee quest submissions.
          </p>
        </div>

        {/* Alert for Pending Reviews */}
        {stats.pendingSubmissions > 0 && (
          <Card className="border bg-muted">
            <CardContent className="p-4">
              <div className="flex items-center space-x-3">
                <AlertCircle className="h-5 w-5 text-foreground" />
                <div>
                  <div className="font-medium text-foreground">
                    {stats.pendingSubmissions} submissions need review
                  </div>
                  <div className="text-sm text-muted-foreground">
                    Quest submissions are waiting for manual validation.
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Key Stats */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Users</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.totalUsers.toLocaleString()}</div>
              <p className="text-xs text-muted-foreground">
                {stats.activeUsers} active this week
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Active Quests</CardTitle>
              <Trophy className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.activeQuests}</div>
              <p className="text-xs text-muted-foreground">
                of {stats.totalQuests} total quests
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Pending Reviews</CardTitle>
              <ClipboardCheck className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-foreground">{stats.pendingSubmissions}</div>
              <p className="text-xs text-muted-foreground">
                {stats.totalSubmissions} total submissions
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Points Awarded</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.totalPoints.toLocaleString()}</div>
              <p className="text-xs text-muted-foreground">
                across {stats.totalBadges} badges
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Main Content Grid */}
        <div className="grid gap-6 lg:grid-cols-2">
          {/* Recent Activity */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Calendar className="mr-2 h-5 w-5" />
                Recent Activity
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentActivity.map((activity) => (
                  <div key={activity.id} className="flex items-start space-x-3">
                    <div className="flex items-center justify-center w-8 h-8 bg-muted rounded-full">
                      {getActivityIcon(activity.type)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm">{activity.description}</p>
                      <p className="text-xs text-muted-foreground">
                        {formatTimeAgo(activity.timestamp)}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Quick Actions */}
          <Card>
            <CardHeader>
              <CardTitle>Quick Actions</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid gap-3">
                <a 
                  href="/admin/submissions"
                  className="flex items-center justify-between p-3 border rounded-lg hover:bg-muted transition-colors"
                >
                  <div className="flex items-center space-x-3">
                    <ClipboardCheck className="h-5 w-5 text-muted-foreground" />
                    <span>Review Submissions</span>
                  </div>
                  <span className="text-sm text-muted-foreground">
                    {stats.pendingSubmissions} pending
                  </span>
                </a>

                <a 
                  href="/admin/quests"
                  className="flex items-center justify-between p-3 border rounded-lg hover:bg-muted transition-colors"
                >
                  <div className="flex items-center space-x-3">
                    <Trophy className="h-5 w-5 text-muted-foreground" />
                    <span>Manage Quests</span>
                  </div>
                  <span className="text-sm text-muted-foreground">
                    {stats.totalQuests} total
                  </span>
                </a>

                <a 
                  href="/admin/users"
                  className="flex items-center justify-between p-3 border rounded-lg hover:bg-muted transition-colors"
                >
                  <div className="flex items-center space-x-3">
                    <Users className="h-5 w-5 text-muted-foreground" />
                    <span>Manage Users</span>
                  </div>
                  <span className="text-sm text-muted-foreground">
                    {stats.totalUsers} users
                  </span>
                </a>

                <a 
                  href="/admin/analytics"
                  className="flex items-center justify-between p-3 border rounded-lg hover:bg-muted transition-colors"
                >
                  <div className="flex items-center space-x-3">
                    <TrendingUp className="h-5 w-5 text-muted-foreground" />
                    <span>View Analytics</span>
                  </div>
                  <span className="text-sm text-muted-foreground">
                    Reports & insights
                  </span>
                </a>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Platform Health */}
        <Card>
          <CardHeader>
            <CardTitle>Platform Health</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 md:grid-cols-3">
              <div className="text-center p-4 border rounded-lg">
                <div className="text-2xl font-bold text-foreground mb-1">98.5%</div>
                <div className="text-sm text-muted-foreground">Uptime</div>
              </div>
              
              <div className="text-center p-4 border rounded-lg">
                <div className="text-2xl font-bold text-foreground mb-1">1.2s</div>
                <div className="text-sm text-muted-foreground">Avg Response Time</div>
              </div>
              
              <div className="text-center p-4 border rounded-lg">
                <div className="text-2xl font-bold text-foreground mb-1">94%</div>
                <div className="text-sm text-muted-foreground">User Satisfaction</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </AdminLayout>
  )
}