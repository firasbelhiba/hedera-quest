'use client'

import Link from 'next/link'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { QuestWithRelations } from '@/types'
import { Star, Clock, Trophy, CheckCircle, PlayCircle, Lock } from 'lucide-react'

interface QuestCardProps {
  quest: QuestWithRelations
  userProgress?: number
  status?: 'available' | 'in_progress' | 'completed' | 'locked'
}

const rarityColors = {
  COMMON: 'border-border bg-card',
  UNCOMMON: 'border-border bg-muted/50',
  RARE: 'border-border bg-muted',
  EPIC: 'border-foreground bg-muted',
  LEGENDARY: 'border-foreground/50 bg-accent'
}

const categoryEmojis = {
  REGISTRATION: '🧢',
  CERTIFICATION: '📜',
  IDENTITY_VERIFICATION: '🛡',
  BUILDER: '🛠',
  SOCIAL_MEDIA: '🎤',
  EVENT_PARTICIPATION: '🎫',
  COMMUNITY: '🌟'
}

export function QuestCard({ quest, userProgress = 0, status = 'available' }: QuestCardProps) {
  const getStatusIcon = () => {
    switch (status) {
      case 'completed':
        return <CheckCircle className="h-5 w-5 text-foreground" />
      case 'in_progress':
        return <PlayCircle className="h-5 w-5 text-foreground" />
      case 'locked':
        return <Lock className="h-5 w-5 text-muted-foreground" />
      default:
        return <Trophy className="h-5 w-5 text-muted-foreground" />
    }
  }

  const getStatusText = () => {
    switch (status) {
      case 'completed':
        return 'Completed'
      case 'in_progress':
        return 'In Progress'
      case 'locked':
        return 'Locked'
      default:
        return 'Available'
    }
  }

  const getButtonText = () => {
    switch (status) {
      case 'completed':
        return 'View Details'
      case 'in_progress':
        return 'Continue'
      case 'locked':
        return 'Locked'
      default:
        return 'Start Quest'
    }
  }

  const isDisabled = status === 'locked'

  return (
    <Link href={`/quests/${quest.id}`} className={isDisabled ? 'pointer-events-none' : ''}>
      <Card className={`hover:shadow-lg transition-shadow cursor-pointer ${rarityColors[quest.badgeRarity]} ${isDisabled ? 'opacity-60' : ''}`}>
        <CardContent className="p-6">
          <div className="flex items-start justify-between mb-4">
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-2">
                <span className="text-lg">{categoryEmojis[quest.category]}</span>
                <Badge variant="outline" className="text-xs">
                  {quest.category.replace('_', ' ')}
                </Badge>
                <div className="flex items-center text-sm text-muted-foreground">
                  <Star className="h-3 w-3 mr-1" />
                  {quest.difficulty}/5
                </div>
              </div>
              
              <h3 className="text-lg font-semibold mb-2 line-clamp-2 hover:text-blue-600">
                {quest.title}
              </h3>
            
            <p className="text-muted-foreground text-sm mb-4 line-clamp-3">
              {quest.description}
            </p>
          </div>
          
          <div className="ml-4 text-right">
            <div className="text-xl font-bold text-foreground mb-1">
              {quest.pointValue} pts
            </div>
            <Badge 
              variant="outline" 
              className="text-xs"
            >
              {quest.badgeRarity}
            </Badge>
          </div>
        </div>

        {quest.endDate && (
          <div className="flex items-center text-sm text-muted-foreground mb-4">
            <Clock className="h-4 w-4 mr-1" />
            Ends: {new Date(quest.endDate).toLocaleDateString()}
          </div>
        )}

        {status === 'in_progress' && (
          <div className="mb-4">
            <div className="flex items-center justify-between text-sm mb-1">
              <span>Progress</span>
              <span>{userProgress}%</span>
            </div>
            <Progress value={userProgress} className="h-2" />
          </div>
        )}

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            {getStatusIcon()}
            <span className="text-sm font-medium">{getStatusText()}</span>
          </div>
          
          <Button 
            size="sm" 
            disabled={isDisabled}
            variant={status === 'completed' ? 'outline' : 'default'}
            onClick={(e) => e.stopPropagation()}
          >
            {getButtonText()}
          </Button>
        </div>
        
        <div className="mt-4 pt-4 border-t">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 border-2 border-border flex items-center justify-center bg-background">
              <img 
                src="/verified-badge.png" 
                alt={quest.badgeName}
                className="w-6 h-6"
              />
            </div>
            <div>
              <div className="text-sm font-medium">{quest.badgeName}</div>
              <div className="text-xs text-muted-foreground">{quest.badgeDescription}</div>
            </div>
          </div>
        </div>
        </CardContent>
      </Card>
    </Link>
  )
}