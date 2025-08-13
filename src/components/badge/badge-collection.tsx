'use client'

import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { UserBadge } from '@/types'
import { Award, Search, Download, Share2, Calendar, Trophy, Grid3x3, List } from 'lucide-react'

interface BadgeCollectionProps {
  badges: UserBadge[]
}

const rarityColors = {
  COMMON: 'border-gray-400 bg-gray-50 text-gray-700',
  UNCOMMON: 'border-blue-400 bg-blue-50 text-blue-700',
  RARE: 'border-purple-400 bg-purple-50 text-purple-700',
  EPIC: 'border-yellow-400 bg-yellow-50 text-yellow-700',
  LEGENDARY: 'border-red-400 bg-red-50 text-red-700'
}

const rarityGradients = {
  COMMON: 'from-gray-500 to-gray-600',
  UNCOMMON: 'from-blue-500 to-blue-600',
  RARE: 'from-purple-500 to-purple-600',
  EPIC: 'from-yellow-500 to-orange-500',
  LEGENDARY: 'from-red-500 via-yellow-500 to-red-600'
}

export function BadgeCollection({ badges }: BadgeCollectionProps) {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedRarity, setSelectedRarity] = useState<string>('all')
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid')
  const [selectedBadge, setSelectedBadge] = useState<UserBadge | null>(null)

  const filteredBadges = badges // Show all badges without filtering

  const getBadgeStats = () => {
    const stats = {
      total: badges.length,
      common: badges.filter(b => b.badgeRarity === 'COMMON').length,
      uncommon: badges.filter(b => b.badgeRarity === 'UNCOMMON').length,
      rare: badges.filter(b => b.badgeRarity === 'RARE').length,
      epic: badges.filter(b => b.badgeRarity === 'EPIC').length,
      legendary: badges.filter(b => b.badgeRarity === 'LEGENDARY').length,
    }
    return stats
  }

  const stats = getBadgeStats()

  const handleDownload = (badge: UserBadge) => {
    // Implement badge download functionality
    console.log('Downloading badge:', badge.badgeName)
    // Create a download link for the badge image
    const link = document.createElement('a')
    link.href = badge.badgeImageFile || '/placeholder-badge.png'
    link.download = `${badge.badgeName.replace(/\s+/g, '_')}_badge.png`
    link.click()
  }

  const handleShare = (badge: UserBadge) => {
    // Implement social sharing functionality
    const shareText = `Just earned the "${badge.badgeName}" badge in the Web3 Hackathon! 🏆 #Web3Hackathon #Achievement`
    const shareUrl = `${window.location.origin}/badges/${badge.id}`
    
    if (navigator.share) {
      navigator.share({
        title: badge.badgeName,
        text: shareText,
        url: shareUrl,
      })
    } else {
      navigator.clipboard.writeText(`${shareText} ${shareUrl}`)
      alert('Share link copied to clipboard!')
    }
  }

  return (
    <div className="space-y-6">
      {/* Stats Overview */}
      <div className="flex justify-center mb-8">
        <Card className="w-48">
          <CardContent className="p-6 text-center">
            <Trophy className="h-8 w-8 mx-auto mb-3 text-yellow-600" />
            <div className="text-3xl font-bold">{stats.total}</div>
            <div className="text-sm text-muted-foreground">Total Badges</div>
          </CardContent>
        </Card>
      </div>

      {/* Badge Collection */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <Award className="mr-2 h-5 w-5" />
            My Badge Collection
          </CardTitle>
        </CardHeader>
        <CardContent>

          {filteredBadges.length === 0 ? (
            <div className="text-center py-12">
              <Award className="mx-auto h-16 w-16 text-gray-400 mb-4" />
              <h3 className="text-lg font-semibold mb-2">
                {badges.length === 0 ? 'No badges earned yet' : 'No badges match your search'}
              </h3>
              <p className="text-muted-foreground">
                {badges.length === 0 
                  ? 'Complete quests to start earning badges!' 
                  : 'Try adjusting your search or filter criteria.'
                }
              </p>
            </div>
          ) : (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {filteredBadges.map((badge) => (
                <Card 
                  key={badge.id} 
                  className="cursor-pointer hover:shadow-lg transition-all border-2"
                  onClick={() => setSelectedBadge(badge)}
                >
                  <CardContent className="p-6">
                    <div className="text-center">
                      <div className="w-24 h-24 mx-auto mb-4 flex items-center justify-center bg-muted rounded">
                        <img 
                          src="/verified-badge.png" 
                          alt={badge.badgeName}
                          className="w-20 h-20"
                        />
                      </div>
                      
                      <h3 className="font-semibold mb-2">{badge.badgeName}</h3>
                      <p className="text-sm text-muted-foreground mb-3 line-clamp-2">{badge.badgeDescription}</p>
                      
                      <div className="flex items-center justify-center text-xs text-muted-foreground">
                        <Calendar className="h-3 w-3 mr-1" />
                        {new Date(badge.earnedAt).toLocaleDateString()}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Badge Detail Modal */}
      {selectedBadge && (
        <div className="fixed inset-0 bg-background/80 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <Card className="w-full max-w-md bg-background border shadow-lg">
            <CardHeader className="bg-background">
              <CardTitle className="flex items-center justify-between">
                Badge Details
                <Button variant="ghost" size="sm" onClick={() => setSelectedBadge(null)}>
                  ✕
                </Button>
              </CardTitle>
            </CardHeader>
            <CardContent className="bg-background">
              <div className="text-center mb-6">
                <div className="w-24 h-24 flex items-center justify-center mx-auto mb-4 bg-muted rounded">
                  <img 
                    src="/verified-badge.png" 
                    alt={selectedBadge.badgeName}
                    className="w-20 h-20"
                  />
                </div>
                
                <h3 className="text-xl font-bold mb-2">{selectedBadge.badgeName}</h3>
                <p className="text-muted-foreground mb-4">{selectedBadge.badgeDescription}</p>
                
                <div className="flex justify-center space-x-4 mb-6">
                  <div className="flex items-center text-sm text-muted-foreground">
                    <Calendar className="h-4 w-4 mr-1" />
                    Earned on {new Date(selectedBadge.earnedAt).toLocaleDateString()}
                  </div>
                </div>
                
                <div className="flex space-x-2">
                  <Button 
                    onClick={() => handleDownload(selectedBadge)}
                    className="flex-1"
                  >
                    <Download className="h-4 w-4 mr-2" />
                    Download
                  </Button>
                  <Button 
                    variant="outline"
                    onClick={() => handleShare(selectedBadge)}
                    className="flex-1"
                  >
                    <Share2 className="h-4 w-4 mr-2" />
                    Share
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  )
}