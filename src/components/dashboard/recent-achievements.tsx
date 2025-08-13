'use client'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { UserBadge } from '@/types'
import { Award, Calendar } from 'lucide-react'

interface RecentAchievementsProps {
  badges: UserBadge[]
}

const rarityColors = {
  COMMON: 'border-gray-400',
  UNCOMMON: 'border-blue-400',
  RARE: 'border-purple-400',
  EPIC: 'border-yellow-400',
  LEGENDARY: 'border-red-400'
}

export function RecentAchievements({ badges }: RecentAchievementsProps) {
  const recentBadges = badges
    .sort((a, b) => new Date(b.earnedAt).getTime() - new Date(a.earnedAt).getTime())
    .slice(0, 5)

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center">
          <Award className="mr-2 h-5 w-5" />
          Recent Achievements
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {recentBadges.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground">
              <Award className="mx-auto h-12 w-12 mb-4 opacity-50" />
              <p>No badges earned yet</p>
              <p className="text-sm">Complete quests to earn your first badge!</p>
            </div>
          ) : (
            recentBadges.map((badge) => (
              <div key={badge.id} className="flex items-center space-x-4 p-3 border rounded-lg">
                <div className={`w-12 h-12 border-2 ${rarityColors[badge.badgeRarity]} flex items-center justify-center bg-gray-50`}>
                  <img 
                    src="/verified-badge.png" 
                    alt={badge.badgeName}
                    className="w-8 h-8"
                  />
                </div>
                
                <div className="flex-1">
                  <h3 className="font-semibold">{badge.badgeName}</h3>
                  <p className="text-sm text-muted-foreground mb-1">
                    {badge.badgeDescription}
                  </p>
                  <div className="flex items-center space-x-2">
                    <Badge 
                      variant="outline" 
                      className={`text-xs ${rarityColors[badge.badgeRarity]}`}
                    >
                      {badge.badgeRarity}
                    </Badge>
                    <div className="flex items-center text-xs text-muted-foreground">
                      <Calendar className="h-3 w-3 mr-1" />
                      {new Date(badge.earnedAt).toLocaleDateString()}
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </CardContent>
    </Card>
  )
}