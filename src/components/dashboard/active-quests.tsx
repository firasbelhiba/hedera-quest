'use client'

import Link from 'next/link'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { QuestWithRelations } from '@/types'
import { Clock, Star, Target } from 'lucide-react'

interface ActiveQuestsProps {
  quests: QuestWithRelations[]
}

const rarityColors = {
  COMMON: 'bg-gray-500',
  UNCOMMON: 'bg-blue-500',
  RARE: 'bg-purple-500',
  EPIC: 'bg-yellow-500',
  LEGENDARY: 'bg-gradient-to-r from-red-500 to-yellow-500'
}

export function ActiveQuests({ quests }: ActiveQuestsProps) {
  const limitedQuests = quests // Show all active quests

  return (
    <Card>
      <CardHeader className="pb-4">
        <CardTitle className="text-2xl font-bold font-montserrat text-foreground">🎯 Active Quests</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {limitedQuests.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground">
              <Target className="mx-auto h-12 w-12 mb-4 opacity-50" />
              <p>No active quests available</p>
            </div>
          ) : (
            limitedQuests.map((quest) => (
              <Link key={quest.id} href={`/quests/${quest.id}`} className="block">
                <div className="border rounded-lg p-4 hover:shadow-md transition-shadow cursor-pointer">
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex-1">
                      <h3 className="font-semibold text-lg mb-1 hover:text-blue-600">{quest.title}</h3>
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
                      
                      {quest.endDate && (
                        <div className="flex items-center text-sm text-muted-foreground">
                          <Clock className="h-3 w-3 mr-1" />
                          {new Date(quest.endDate).toLocaleDateString()}
                        </div>
                      )}
                    </div>
                  </div>
                  
                  <div className="text-right ml-4">
                    <div className="text-lg font-bold text-green-600">
                      {quest.pointValue} pts
                    </div>
                  </div>
                </div>
                
                  <div className="flex items-center justify-between">
                    <Progress value={0} className="flex-1 mr-4" />
                    <Button size="sm" onClick={(e) => e.stopPropagation()}>
                      Start Quest
                    </Button>
                  </div>
                </div>
              </Link>
            ))
          )}
        </div>
      </CardContent>
    </Card>
  )
}