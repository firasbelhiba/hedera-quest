'use client'

import { useState, useEffect } from 'react'
import { AdminLayout } from '@/components/layout/admin-layout'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { QuestWithRelations } from '@/types'
import { 
  Search, 
  Plus, 
  Trophy, 
  Star, 
  Eye, 
  EyeOff,
  Clock,
  Target,
  Award,
  Users,
  Edit,
  X
} from 'lucide-react'

export default function AdminQuestsPage() {
  const [quests, setQuests] = useState<QuestWithRelations[]>([])
  const [searchTerm, setSearchTerm] = useState('')
  const [loading, setLoading] = useState(true)
  const [selectedCategory, setSelectedCategory] = useState<string>('all')

  useEffect(() => {
    // Fetch quests from API
    const fetchQuests = async () => {
      try {
        const response = await fetch('/api/quests')
        if (response.ok) {
          const questsData = await response.json()
          setQuests(questsData)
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
        createdAt: new Date('2024-01-01'),
        updatedAt: new Date(),
        submissions: [],
        badges: []
      },
      {
        id: '2',
        title: 'Join Community Discord',
        description: 'Join our Discord server and introduce yourself in the #introductions channel.',
        instructions: 'Click the Discord invite link, join the server, and post a message.',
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
        createdAt: new Date('2024-01-02'),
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
        badgeDescription: 'Shared hackathon participation on social media',
        badgeImageUrl: null,
        badgeImageFile: null,
        badgeRarity: 'RARE',
        isActive: true,
        startDate: null,
        endDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
        createdAt: new Date('2024-01-03'),
        updatedAt: new Date(),
        submissions: [],
        badges: []
      },
      {
        id: '4',
        title: 'Hedera Developer Certification',
        description: 'Complete the official Hedera developer certification course.',
        instructions: 'Enroll in the certification program and pass the final exam.',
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
        isActive: false,
        startDate: null,
        endDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
        createdAt: new Date('2024-01-04'),
        updatedAt: new Date(),
        submissions: [],
        badges: []
      },
      {
        id: '5',
        title: 'Submit Your Project',
        description: 'Submit your completed hackathon project.',
        instructions: 'Create a comprehensive project submission including code, demo, and docs.',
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
        createdAt: new Date('2024-01-05'),
        updatedAt: new Date(),
        submissions: [],
        badges: []
      }
    ]

      setQuests(mockQuests)
      setLoading(false)
    }
    
    fetchQuests()
  }, [])

  const filteredQuests = quests.filter(quest => {
    const matchesSearch = quest.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         quest.description.toLowerCase().includes(searchTerm.toLowerCase())
    
    const matchesCategory = selectedCategory === 'all' || quest.category === selectedCategory
    
    return matchesSearch && matchesCategory
  })

  const toggleQuestStatus = async (questId: string) => {
    const quest = quests.find(q => q.id === questId)
    if (!quest) return
    
    try {
      const response = await fetch(`/api/quests/${questId}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ ...quest, isActive: !quest.isActive })
      })
      
      if (response.ok) {
        setQuests(quests.map(q => 
          q.id === questId ? { ...q, isActive: !q.isActive } : q
        ))
      } else {
        alert('Failed to update quest status')
      }
    } catch (error) {
      console.error('Error updating quest status:', error)
      alert('Error updating quest status')
    }
  }

  const handleEditQuest = (quest: QuestWithRelations) => {
    window.location.href = `/admin/quests/${quest.id}/edit`
  }

  const categories = ['all', ...Array.from(new Set(quests.map(q => q.category)))]

  const rarityColors = {
    COMMON: 'bg-gray-100 text-gray-800',
    UNCOMMON: 'bg-blue-100 text-blue-800',
    RARE: 'bg-purple-100 text-purple-800',
    EPIC: 'bg-yellow-100 text-yellow-800',
    LEGENDARY: 'bg-red-100 text-red-800'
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

  const questStats = {
    total: quests.length,
    active: quests.filter(q => q.isActive).length,
    inactive: quests.filter(q => !q.isActive).length,
    totalPoints: quests.reduce((sum, q) => sum + q.pointValue, 0)
  }

  if (loading) {
    return (
      <AdminLayout>
        <div className="flex items-center justify-center h-64">
          <div className="text-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-foreground mx-auto"></div>
            <p className="mt-2 text-muted-foreground">Loading quests...</p>
          </div>
        </div>
      </AdminLayout>
    )
  }

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Quest Management</h1>
            <p className="text-muted-foreground">
              Create, edit, and manage quests for the platform.
            </p>
          </div>
          <Button onClick={() => window.location.href = '/admin/quests/create'}>
            <Plus className="mr-2 h-4 w-4" />
            Create Quest
          </Button>
        </div>

        {/* Quest Stats */}
        <div className="grid gap-4 md:grid-cols-4">
          <Card>
            <CardContent className="p-4 text-center">
              <Trophy className="h-6 w-6 mx-auto mb-2 text-muted-foreground" />
              <div className="text-2xl font-bold">{questStats.total}</div>
              <div className="text-sm text-muted-foreground">Total Quests</div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-4 text-center">
              <Eye className="h-6 w-6 mx-auto mb-2 text-green-600" />
              <div className="text-2xl font-bold">{questStats.active}</div>
              <div className="text-sm text-muted-foreground">Active</div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-4 text-center">
              <EyeOff className="h-6 w-6 mx-auto mb-2 text-red-600" />
              <div className="text-2xl font-bold">{questStats.inactive}</div>
              <div className="text-sm text-muted-foreground">Inactive</div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-4 text-center">
              <Target className="h-6 w-6 mx-auto mb-2 text-yellow-600" />
              <div className="text-2xl font-bold">{questStats.totalPoints.toLocaleString()}</div>
              <div className="text-sm text-muted-foreground">Total Points</div>
            </CardContent>
          </Card>
        </div>

        {/* Quest Management */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              <span>All Quests ({filteredQuests.length})</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            {/* Filters and Search */}
            <div className="flex flex-col sm:flex-row gap-4 mb-6">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search quests..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
              
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                {categories.map(category => (
                  <option key={category} value={category}>
                    {category === 'all' ? 'All Categories' : category.replace('_', ' ')}
                  </option>
                ))}
              </select>
            </div>

            {/* Quest List */}
            <div className="space-y-4">
              {filteredQuests.length === 0 ? (
                <div className="text-center py-8">
                  <Trophy className="mx-auto h-12 w-12 text-gray-400 mb-4" />
                  <h3 className="text-lg font-semibold mb-2">No quests found</h3>
                  <p className="text-muted-foreground">
                    {searchTerm ? 'Try adjusting your search criteria.' : 'No quests match the selected category.'}
                  </p>
                </div>
              ) : (
                filteredQuests.map((quest) => (
                  <div key={quest.id} className="border rounded-lg p-4">
                    <div className="flex items-start justify-between">
                      <div className="flex items-start space-x-4 flex-1">
                        <div className="text-2xl">
                          {categoryEmojis[quest.category] || '📋'}
                        </div>
                        
                        <div className="flex-1">
                          <div className="flex items-center space-x-2 mb-2">
                            <h3 className="font-semibold text-lg">{quest.title}</h3>
                            <Badge variant={quest.isActive ? "default" : "secondary"}>
                              {quest.isActive ? 'Active' : 'Inactive'}
                            </Badge>
                          </div>
                          
                          <p className="text-muted-foreground text-sm mb-3 line-clamp-2">
                            {quest.description}
                          </p>
                          
                          <div className="flex items-center space-x-4 text-sm">
                            <div className="flex items-center space-x-1">
                              <Trophy className="h-4 w-4 text-yellow-600" />
                              <span>{quest.pointValue} pts</span>
                            </div>
                            
                            <div className="flex items-center space-x-1">
                              <Star className="h-4 w-4 text-blue-600" />
                              <span>{quest.difficulty}/5</span>
                            </div>
                            
                            <Badge 
                              variant="outline" 
                              className={rarityColors[quest.badgeRarity]}
                            >
                              {quest.badgeRarity}
                            </Badge>
                            
                            <Badge variant="outline">
                              {quest.category.replace('_', ' ')}
                            </Badge>
                            
                            {quest.endDate && (
                              <div className="flex items-center text-muted-foreground">
                                <Clock className="h-4 w-4 mr-1" />
                                Ends: {new Date(quest.endDate).toLocaleDateString()}
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                      
                      <div className="flex items-center space-x-2 ml-4">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => toggleQuestStatus(quest.id)}
                        >
                          {quest.isActive ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                          {quest.isActive ? 'Deactivate' : 'Activate'}
                        </Button>
                        
                        <Button 
                          variant="outline" 
                          size="sm"
                          onClick={() => handleEditQuest(quest)}
                        >
                          <Edit className="h-4 w-4 mr-1" />
                          Edit
                        </Button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </CardContent>
        </Card>
      </div>

    </AdminLayout>
  )
}