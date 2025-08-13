'use client'

import Link from 'next/link'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import { LeaderboardEntry } from '@/types'
import { Trophy, ArrowRight, Medal, Award } from 'lucide-react'

interface LeaderboardPreviewProps {
  entries: LeaderboardEntry[]
  currentUserPosition?: number
}

export function LeaderboardPreview({ entries, currentUserPosition }: LeaderboardPreviewProps) {
  const topEntries = entries.slice(0, 5)

  const getPositionIcon = (position: number) => {
    switch (position) {
      case 1:
        return <Trophy className="h-4 w-4 text-yellow-500" />
      case 2:
        return <Medal className="h-4 w-4 text-gray-400" />
      case 3:
        return <Award className="h-4 w-4 text-orange-600" />
      default:
        return <span className="text-sm font-semibold">#{position}</span>
    }
  }

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle className="flex items-center">
          <Trophy className="mr-2 h-5 w-5" />
          Leaderboard
        </CardTitle>
        <Link href="/leaderboard">
          <Button variant="outline" size="sm">
            View All
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </Link>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {topEntries.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground">
              <Trophy className="mx-auto h-12 w-12 mb-4 opacity-50" />
              <p>No leaderboard data available</p>
            </div>
          ) : (
            <>
              {topEntries.map((entry) => (
                <div key={entry.id} className="flex items-center justify-between p-3 border rounded-lg">
                  <div className="flex items-center space-x-3">
                    <div className="flex items-center justify-center w-8 h-8">
                      {getPositionIcon(entry.position)}
                    </div>
                    
                    <Avatar className="h-8 w-8">
                      <AvatarImage src={entry.avatar} alt={entry.username} />
                      <AvatarFallback>
                        {entry.firstName.charAt(0)}{entry.lastName.charAt(0)}
                      </AvatarFallback>
                    </Avatar>
                    
                    <div>
                      <p className="font-medium">{entry.firstName} {entry.lastName}</p>
                      <p className="text-sm text-muted-foreground">@{entry.username}</p>
                    </div>
                  </div>
                  
                  <div className="text-right">
                    <div className="font-semibold">{entry.totalPoints.toLocaleString()} pts</div>
                    <div className="text-sm text-muted-foreground">
                      {entry.badgeCount} badges
                    </div>
                  </div>
                </div>
              ))}
              
              {currentUserPosition && currentUserPosition > 5 && (
                <>
                  <div className="border-t pt-4">
                    <div className="text-center text-sm text-muted-foreground mb-2">
                      Your Position
                    </div>
                    <div className="flex items-center justify-between p-3 border rounded-lg bg-blue-50">
                      <div className="flex items-center space-x-3">
                        <div className="flex items-center justify-center w-8 h-8">
                          <span className="text-sm font-semibold">#{currentUserPosition}</span>
                        </div>
                        <Badge variant="secondary">You</Badge>
                      </div>
                    </div>
                  </div>
                </>
              )}
            </>
          )}
        </div>
      </CardContent>
    </Card>
  )
}