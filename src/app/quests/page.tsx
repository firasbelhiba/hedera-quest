'use client'

import { useState, useEffect } from 'react'
import { DashboardLayout } from '@/components/layout/dashboard-layout'
import { QuestFilter } from '@/components/quest/quest-filter'
import { QuestCard } from '@/components/quest/quest-card'
import { Button } from '@/components/ui/button'
import { QuestFilter as QuestFilterType, QuestWithRelations } from '@/types'
import { Grid3x3, List } from 'lucide-react'

export default function QuestsPage() {
  const [quests, setQuests] = useState<QuestWithRelations[]>([])
  const [filteredQuests, setFilteredQuests] = useState<QuestWithRelations[]>([])
  const [filter, setFilter] = useState<QuestFilterType>({})
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Fetch quests from API
    const fetchQuests = async () => {
      try {
        const response = await fetch('/api/quests')
        if (response.ok) {
          const questsData = await response.json()
          setQuests(questsData)
          setFilteredQuests(questsData)
          setLoading(false)
          return
        }
      } catch (error) {
        console.error('Failed to fetch quests:', error)
      }
      
      // Fallback to mock data if API fails
      const mockQuests: QuestWithRelations[] = [
      {
        id: '1',
        title: 'Complete Your Profile',
        description: 'Fill out all profile information including social media handles and bio to help others in the community get to know you better.',
        instructions: 'Navigate to your profile page and complete all required and optional fields.',
        category: 'REGISTRATION',
        pointValue: 100,
        difficulty: 1,
        requirements: null,
        submissionType: 'MANUAL_VALIDATION',
        validationCriteria: null,
        badgeName: 'Profile Complete',
        badgeDescription: 'Successfully completed profile setup',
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
        description: 'Join our Discord server and introduce yourself in the #introductions channel. Connect with fellow hackers and mentors.',
        instructions: 'Click the Discord invite link, join the server, and post a message introducing yourself in the #introductions channel.',
        category: 'COMMUNITY',
        pointValue: 250,
        difficulty: 1,
        requirements: null,
        submissionType: 'URL',
        validationCriteria: null,
        badgeName: 'Community Member',
        badgeDescription: 'Joined the hackathon community',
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
        description: 'Share your participation in the hackathon on Twitter or LinkedIn. Help spread the word about Web3 development!',
        instructions: 'Create a post about joining the Web3 hackathon, mention what you\'re excited about, and tag us @web3hackathon.',
        category: 'SOCIAL_MEDIA',
        pointValue: 500,
        difficulty: 2,
        requirements: null,
        submissionType: 'URL',
        validationCriteria: null,
        badgeName: 'Social Butterfly',
        badgeDescription: 'Shared hackathon participation on social media',
        badgeImageUrl: null,
        badgeImageFile: null,
        badgeRarity: 'RARE',
        isActive: true,
        startDate: null,
        endDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
        createdAt: new Date(),
        updatedAt: new Date(),
        submissions: [],
        badges: []
      },
      {
        id: '4',
        title: 'Hedera Developer Certification',
        description: 'Complete the official Hedera developer certification course and pass the final exam to demonstrate your Web3 knowledge.',
        instructions: 'Enroll in the Hedera developer certification program, complete all modules, and pass the final exam with at least 80% score.',
        category: 'CERTIFICATION',
        pointValue: 1000,
        difficulty: 4,
        requirements: null,
        submissionType: 'FILE_UPLOAD',
        validationCriteria: null,
        badgeName: 'Certified Developer',
        badgeDescription: 'Completed Hedera developer certification',
        badgeImageUrl: null,
        badgeImageFile: null,
        badgeRarity: 'EPIC',
        isActive: true,
        startDate: null,
        endDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
        createdAt: new Date(),
        updatedAt: new Date(),
        submissions: [],
        badges: []
      },
      {
        id: '5',
        title: 'Identity Verification with D-ID',
        description: 'Complete identity verification using D-ID to ensure secure and trustworthy participation in the hackathon.',
        instructions: 'Use the D-ID verification system to verify your identity. This helps maintain the integrity of our community.',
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
        isActive: true,
        startDate: null,
        endDate: null,
        createdAt: new Date(),
        updatedAt: new Date(),
        submissions: [],
        badges: []
      },
      {
        id: '6',
        title: 'Submit Your Project',
        description: 'Submit your completed hackathon project including code repository, demo video, and project documentation.',
        instructions: 'Create a comprehensive project submission including your GitHub repository, a demo video, and detailed documentation.',
        category: 'BUILDER',
        pointValue: 5000,
        difficulty: 5,
        requirements: null,
        submissionType: 'FILE_UPLOAD',
        validationCriteria: null,
        badgeName: 'Master Builder',
        badgeDescription: 'Successfully submitted hackathon project',
        badgeImageUrl: null,
        badgeImageFile: null,
        badgeRarity: 'LEGENDARY',
        isActive: true,
        startDate: null,
        endDate: new Date(Date.now() + 60 * 24 * 60 * 60 * 1000),
        createdAt: new Date(),
        updatedAt: new Date(),
        submissions: [],
        badges: []
      }
    ]

      setQuests(mockQuests)
      setFilteredQuests(mockQuests)
      setLoading(false)
    }
    
    fetchQuests()
  }, [])

  useEffect(() => {
    let filtered = [...quests]

    // Apply search filter
    if (filter.search) {
      const searchLower = filter.search.toLowerCase()
      filtered = filtered.filter(quest => 
        quest.title.toLowerCase().includes(searchLower) ||
        quest.description.toLowerCase().includes(searchLower)
      )
    }

    // Apply category filter
    if (filter.category) {
      filtered = filtered.filter(quest => quest.category === filter.category)
    }

    // Apply difficulty filter
    if (filter.difficulty) {
      filtered = filtered.filter(quest => quest.difficulty === filter.difficulty)
    }

    // Apply point range filter
    if (filter.pointRange) {
      if (filter.pointRange.min) {
        filtered = filtered.filter(quest => quest.pointValue >= filter.pointRange!.min!)
      }
      if (filter.pointRange.max) {
        filtered = filtered.filter(quest => quest.pointValue <= filter.pointRange!.max!)
      }
    }

    setFilteredQuests(filtered)
  }, [quests, filter])

  if (loading) {
    return (
      <DashboardLayout>
        <div className="flex items-center justify-center h-64">
          <div className="text-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-foreground mx-auto"></div>
            <p className="mt-2 text-muted-foreground">Loading quests...</p>
          </div>
        </div>
      </DashboardLayout>
    )
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Quests</h1>
            <p className="text-muted-foreground">
              Complete quests to earn points and badges. {filteredQuests.length} quest{filteredQuests.length !== 1 ? 's' : ''} available.
            </p>
          </div>
          
          <div className="flex items-center gap-2">
            <Button
              variant={viewMode === 'grid' ? 'default' : 'outline'}
              size="sm"
              onClick={() => setViewMode('grid')}
            >
              <Grid3x3 className="h-4 w-4" />
            </Button>
            <Button
              variant={viewMode === 'list' ? 'default' : 'outline'}
              size="sm"
              onClick={() => setViewMode('list')}
            >
              <List className="h-4 w-4" />
            </Button>
          </div>
        </div>

        {/* Filter */}
        <QuestFilter filter={filter} onFilterChange={setFilter} />

        {/* Quest Grid */}
        <div className={`grid gap-6 ${viewMode === 'grid' ? 'md:grid-cols-2 lg:grid-cols-3' : 'grid-cols-1'}`}>
          {filteredQuests.length === 0 ? (
            <div className="col-span-full text-center py-12">
              <div className="text-muted-foreground">
                <h3 className="text-lg font-semibold mb-2">No quests found</h3>
                <p>Try adjusting your filters to see more quests.</p>
              </div>
            </div>
          ) : (
            filteredQuests.map((quest) => (
              <QuestCard
                key={quest.id}
                quest={quest}
                status="available" // This would come from user's quest submissions
                userProgress={0} // This would come from user's progress
              />
            ))
          )}
        </div>
      </div>
    </DashboardLayout>
  )
}