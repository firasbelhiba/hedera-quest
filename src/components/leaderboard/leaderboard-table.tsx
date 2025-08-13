'use client'

import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { LeaderboardEntry } from '@/types'
import { Trophy, Medal, Award, Crown, Filter, Calendar, TrendingUp, Users } from 'lucide-react'

interface LeaderboardTableProps {
  entries: LeaderboardEntry[]
  currentUserId?: string
  timeFilter: 'daily' | 'weekly' | 'monthly' | 'all-time'
  onTimeFilterChange: (filter: 'daily' | 'weekly' | 'monthly' | 'all-time') => void
}

const timeFilterOptions = [
  { value: 'daily', label: 'Today' },
  { value: 'weekly', label: 'This Week' },
  { value: 'monthly', label: 'This Month' },
  { value: 'all-time', label: 'All Time' }
]

export function LeaderboardTable({ entries, currentUserId, timeFilter, onTimeFilterChange }: LeaderboardTableProps) {
  const [categoryFilter, setCategoryFilter] = useState<string>('all')

  const getPositionIcon = (position: number) => {
    switch (position) {
      case 1:
        return <Crown className="h-6 w-6 text-yellow-500" />
      case 2:
        return <Trophy className="h-6 w-6 text-gray-400" />
      case 3:
        return <Medal className="h-6 w-6 text-orange-600" />
      default:
        return <span className="text-lg font-bold text-muted-foreground">#{position}</span>
    }
  }

  const getPositionStyle = (position: number) => {
    switch (position) {
      case 1:
        return 'bg-gradient-to-r from-yellow-50 to-yellow-100 border-yellow-200'
      case 2:
        return 'bg-gradient-to-r from-gray-50 to-gray-100 border-gray-200'
      case 3:
        return 'bg-gradient-to-r from-orange-50 to-orange-100 border-orange-200'
      default:
        return ''
    }
  }

  const isCurrentUser = (entry: LeaderboardEntry) => entry.id === currentUserId

  return (
    <div className="space-y-6">
      {/* Filters */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            <div className="flex items-center">
              <Filter className="mr-2 h-5 w-5" />
              Leaderboard Filters
            </div>
            <Badge variant="secondary" className="flex items-center">
              <Users className="mr-1 h-3 w-3" />
              {entries.length} participants
            </Badge>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-4">
            {/* Time Filter */}
            <div>
              <label className="text-sm font-medium mb-2 block">Time Period</label>
              <div className="flex space-x-2">
                {timeFilterOptions.map((option) => (
                  <Button
                    key={option.value}
                    variant={timeFilter === option.value ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => onTimeFilterChange(option.value as any)}
                  >
                    <Calendar className="mr-1 h-3 w-3" />
                    {option.label}
                  </Button>
                ))}
              </div>
            </div>

            {/* Category Filter */}
            <div>
              <label className="text-sm font-medium mb-2 block">Category</label>
              <select
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="all">All Categories</option>
                <option value="technical">Technical</option>
                <option value="social">Social</option>
                <option value="community">Community</option>
              </select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Top 3 Podium */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <Trophy className="mr-2 h-5 w-5 text-yellow-500" />
            Top Performers
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-3">
            {entries.slice(0, 3).map((entry, index) => (
              <div
                key={entry.id}
                className={`relative p-6 rounded-lg border-2 text-center ${getPositionStyle(entry.position)}`}
              >
                <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                  <div className="bg-white rounded-full p-2 border-2 border-current">
                    {getPositionIcon(entry.position)}
                  </div>
                </div>
                
                <div className="mt-4">
                  <Avatar className="h-16 w-16 mx-auto mb-3 border-2 border-white shadow-lg">
                    <AvatarImage src={entry.avatar} alt={entry.username} />
                    <AvatarFallback className="text-lg">
                      {entry.firstName.charAt(0)}{entry.lastName.charAt(0)}
                    </AvatarFallback>
                  </Avatar>
                  
                  <h3 className="font-bold text-lg">{entry.firstName} {entry.lastName}</h3>
                  <p className="text-sm text-muted-foreground mb-2">@{entry.username}</p>
                  
                  <div className="space-y-2">
                    <div className="text-2xl font-bold text-green-600">
                      {entry.totalPoints.toLocaleString()} pts
                    </div>
                    <div className="text-sm text-muted-foreground">
                      {entry.badgeCount} badges earned
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Full Leaderboard */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <TrendingUp className="mr-2 h-5 w-5" />
            Full Rankings
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            {entries.map((entry, index) => (
              <div
                key={entry.id}
                className={`flex items-center justify-between p-4 rounded-lg border transition-colors hover:bg-gray-50 ${
                  isCurrentUser(entry) ? 'bg-blue-50 border-blue-200' : ''
                } ${getPositionStyle(entry.position)}`}
              >
                <div className="flex items-center space-x-4">
                  <div className="flex items-center justify-center w-12 h-12">
                    {getPositionIcon(entry.position)}
                  </div>
                  
                  <Avatar className="h-10 w-10">
                    <AvatarImage src={entry.avatar} alt={entry.username} />
                    <AvatarFallback>
                      {entry.firstName.charAt(0)}{entry.lastName.charAt(0)}
                    </AvatarFallback>
                  </Avatar>
                  
                  <div>
                    <div className="flex items-center space-x-2">
                      <span className="font-semibold">
                        {entry.firstName} {entry.lastName}
                      </span>
                      {isCurrentUser(entry) && (
                        <Badge variant="secondary">You</Badge>
                      )}
                      {entry.position <= 10 && entry.position > 3 && (
                        <Badge variant="outline">Top 10</Badge>
                      )}
                    </div>
                    <p className="text-sm text-muted-foreground">@{entry.username}</p>
                  </div>
                </div>
                
                <div className="text-right">
                  <div className="font-bold text-lg text-green-600">
                    {entry.totalPoints.toLocaleString()} pts
                  </div>
                  <div className="text-sm text-muted-foreground">
                    {entry.badgeCount} badges
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          {entries.length === 0 && (
            <div className="text-center py-12">
              <Trophy className="mx-auto h-16 w-16 text-gray-400 mb-4" />
              <h3 className="text-lg font-semibold mb-2">No data available</h3>
              <p className="text-muted-foreground">
                Complete quests to appear on the leaderboard!
              </p>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Current User Position (if not in top 20) */}
      {currentUserId && !entries.slice(0, 20).find(e => e.id === currentUserId) && (
        <Card>
          <CardHeader>
            <CardTitle>Your Position</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="p-4 border rounded-lg bg-blue-50">
              <div className="text-center">
                <div className="text-sm text-muted-foreground mb-1">You are currently ranked</div>
                <div className="text-3xl font-bold text-blue-600 mb-1">
                  #{entries.find(e => e.id === currentUserId)?.position || 'N/A'}
                </div>
                <div className="text-sm text-muted-foreground">
                  Keep completing quests to climb higher!
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}