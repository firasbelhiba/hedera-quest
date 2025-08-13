'use client'

import { useState, useEffect } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { DashboardLayout } from '@/components/layout/dashboard-layout'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { Textarea } from '@/components/ui/textarea'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { QuestWithRelations } from '@/types'
import { 
  ArrowLeft, 
  Star, 
  Clock, 
  Trophy, 
  CheckCircle, 
  PlayCircle, 
  Upload,
  Link2,
  MessageSquare,
  Users
} from 'lucide-react'

export default function QuestDetailPage() {
  const params = useParams()
  const router = useRouter()
  const questId = params.id as string
  
  const [quest, setQuest] = useState<QuestWithRelations | null>(null)
  const [loading, setLoading] = useState(true)
  const [submissionText, setSubmissionText] = useState('')
  const [submissionUrl, setSubmissionUrl] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [userProgress] = useState(0) // This would come from user's submission status

  useEffect(() => {
    // Fetch quest data from API
    const fetchQuest = async () => {
      try {
        const response = await fetch(`/api/quests/${questId}`)
        if (response.ok) {
          const questData = await response.json()
          setQuest(questData)
          setLoading(false)
          return
        }
      } catch (error) {
        console.error('Failed to fetch quest:', error)
      }
      
      // Fallback to mock data if API fails
      const mockQuests: { [key: string]: QuestWithRelations } = {
      '1': {
        id: '1',
        title: 'Complete Your Profile',
        description: 'Fill out all profile information including social media handles and bio to help others in the community get to know you better. A complete profile helps mentors and other participants understand your background and interests.',
        instructions: `
## Steps to Complete

1. **Navigate to Your Profile**
   - Click on your avatar in the top-right corner
   - Select "Profile" from the dropdown menu

2. **Fill Required Information**
   - Add your full name (if not already filled)
   - Write a brief bio about yourself (at least 50 characters)
   - Add your location (optional but recommended)

3. **Add Social Media Handles**
   - Add your Twitter handle (without the @ symbol)
   - Add your LinkedIn profile URL
   - Add your GitHub username
   - Add any other relevant social profiles

4. **Upload Profile Picture**
   - Upload a professional profile picture
   - Make sure it's clear and represents you well

5. **Review and Save**
   - Review all information for accuracy
   - Click "Save Changes" to complete

## Tips for Success

- Use a professional tone in your bio
- Highlight your interests in Web3 and blockchain
- Make sure all links are working correctly
- Keep your information up to date throughout the hackathon

## Verification

Once you've completed all steps, our system will automatically verify your profile completion. You should receive your badge within a few minutes of completion.
        `,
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
      '2': {
        id: '2',
        title: 'Join Community Discord',
        description: 'Join our Discord server and introduce yourself in the #introductions channel. Connect with fellow hackers and mentors.',
        instructions: `
## Steps to Complete

1. **Click the Discord Invite Link**
   - Use the official Discord invite link provided
   - Create a Discord account if you don't have one

2. **Join the Hedera Africa Hacks Server**
   - Accept the server rules and guidelines
   - Verify your account if required

3. **Navigate to #introductions**
   - Find the #introductions channel in the server
   - Read a few existing introductions to get the format

4. **Post Your Introduction**
   - Share your name and background
   - Mention your experience with Web3/blockchain
   - Tell us what you're excited about in this hackathon
   - Include your preferred programming languages

## Example Introduction

"Hi everyone! I'm [Your Name], a [your role/background] from [location]. I have [experience level] with blockchain development and I'm excited to learn more about Hedera. Looking forward to building something amazing and connecting with the community! #HederaAfricaHacks"

## Verification

Share the link to your introduction message as proof of completion.
        `,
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
      '3': {
        id: '3',
        title: 'Share on Social Media',
        description: 'Share your participation in the hackathon on Twitter or LinkedIn. Help spread the word about Web3 development!',
        instructions: `
## Steps to Complete

1. **Choose Your Platform**
   - Twitter (recommended)
   - LinkedIn
   - Both for extra impact!

2. **Create Your Post**
   - Mention you're participating in Hedera Africa Hacks
   - Share what you're excited about
   - Tag @hedera and use #HederaAfricaHacks
   - Include the hackathon website link

3. **Example Posts**

**Twitter:**
"Excited to be part of #HederaAfricaHacks! 🚀 Ready to build the future of Web3 with @hedera. Can't wait to connect with fellow developers and create something amazing! #Web3 #Blockchain #HederaDLT"

**LinkedIn:**
"I'm thrilled to announce my participation in Hedera Africa Hacks! This hackathon is a fantastic opportunity to dive deeper into Web3 development and build innovative solutions using Hedera's distributed ledger technology. Looking forward to collaborating with talented developers across Africa! #HederaAfricaHacks #Web3Development"

4. **Submit Your Post**
   - Copy the direct link to your social media post
   - Paste it in the submission form below

## Requirements

- Post must be public
- Must mention Hedera Africa Hacks
- Must use #HederaAfricaHacks hashtag
- Must include positive sentiment about the hackathon
        `,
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
      'quest-1': {
        id: 'quest-1',
        title: 'Complete Your Profile',
        description: 'Fill out all profile information including social media handles and bio.',
        instructions: `
## Steps to Complete

1. **Navigate to Your Profile**
   - Click on your avatar in the top-right corner
   - Select "Profile" from the dropdown menu

2. **Fill Required Information**
   - Add your full name (if not already filled)
   - Write a brief bio about yourself (at least 50 characters)
   - Add your location (optional but recommended)

3. **Add Social Media Handles**
   - Add your Twitter handle (without the @ symbol)
   - Add your LinkedIn profile URL
   - Add your GitHub username
   - Add any other relevant social profiles

4. **Upload Profile Picture**
   - Upload a professional profile picture
   - Make sure it's clear and represents you well

5. **Review and Save**
   - Review all information for accuracy
   - Click "Save Changes" to complete

## Tips for Success

- Use a professional tone in your bio
- Highlight your interests in Web3 and blockchain
- Make sure all links are working correctly
- Keep your information up to date throughout the hackathon

## Verification

Once you've completed all steps, our system will automatically verify your profile completion. You should receive your badge within a few minutes of completion.
        `,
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
      'quest-2': {
        id: 'quest-2',
        title: 'Join Community Discord',
        description: 'Join our Discord server and introduce yourself in the #introductions channel.',
        instructions: `
## Steps to Complete

1. **Click the Discord Invite Link**
   - Use the official Discord invite link provided
   - Create a Discord account if you don't have one

2. **Join the Hedera Africa Hacks Server**
   - Accept the server rules and guidelines
   - Verify your account if required

3. **Navigate to #introductions**
   - Find the #introductions channel in the server
   - Read a few existing introductions to get the format

4. **Post Your Introduction**
   - Share your name and background
   - Mention your experience with Web3/blockchain
   - Tell us what you're excited about in this hackathon
   - Include your preferred programming languages

## Example Introduction

"Hi everyone! I'm [Your Name], a [your role/background] from [location]. I have [experience level] with blockchain development and I'm excited to learn more about Hedera. Looking forward to building something amazing and connecting with the community! #HederaAfricaHacks"

## Verification

Share the link to your introduction message as proof of completion.
        `,
        category: 'COMMUNITY',
        pointValue: 250,
        difficulty: 1,
        requirements: null,
        submissionType: 'URL',
        validationCriteria: null,
        badgeName: 'Community Member',
        badgeDescription: 'Joined the community and introduced yourself',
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
      }
    }

      const selectedQuest = mockQuests[questId] || mockQuests['quest-1'] // Fallback to quest-1
      setQuest(selectedQuest)
      setLoading(false)
    }
    
    fetchQuest()
  }, [questId])

  const handleSubmit = async () => {
    if (!quest) return

    setIsSubmitting(true)

    try {
      // This would be an actual API call
      const submissionData = {
        questId: quest.id,
        submissionText: submissionText || null,
        submissionUrl: submissionUrl || null,
        submissionFiles: null // Handle file uploads separately
      }

      console.log('Submitting:', submissionData)

      // Mock delay
      await new Promise(resolve => setTimeout(resolve, 1000))

      // Show success message and redirect
      alert('Quest submitted successfully! You will be notified when it\'s reviewed.')
      router.push('/dashboard')

    } catch (error) {
      console.error('Submission error:', error)
      alert('Failed to submit quest. Please try again.')
    } finally {
      setIsSubmitting(false)
    }
  }

  if (loading) {
    return (
      <DashboardLayout>
        <div className="flex items-center justify-center h-64">
          <div className="text-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-gray-900 mx-auto"></div>
            <p className="mt-2 text-muted-foreground">Loading quest...</p>
          </div>
        </div>
      </DashboardLayout>
    )
  }

  if (!quest) {
    return (
      <DashboardLayout>
        <div className="text-center py-12">
          <h1 className="text-2xl font-bold mb-4">Quest Not Found</h1>
          <p className="text-muted-foreground mb-4">The quest you're looking for doesn't exist.</p>
          <Button onClick={() => router.push('/dashboard')}>
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Home
          </Button>
        </div>
      </DashboardLayout>
    )
  }

  const rarityColors = {
    COMMON: 'border-gray-400 bg-gray-50',
    UNCOMMON: 'border-blue-400 bg-blue-50',
    RARE: 'border-purple-400 bg-purple-50',
    EPIC: 'border-yellow-400 bg-yellow-50',
    LEGENDARY: 'border-red-400 bg-red-50'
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

  return (
    <DashboardLayout>
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Back Button */}
        <Button variant="ghost" onClick={() => router.push('/dashboard')}>
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Home
        </Button>

        {/* Quest Header */}
        <Card className={`${rarityColors[quest.badgeRarity]}`}>
          <CardHeader>
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-2xl">{categoryEmojis[quest.category]}</span>
                  <Badge variant="outline">
                    {quest.category.replace('_', ' ')}
                  </Badge>
                  <div className="flex items-center text-sm text-muted-foreground">
                    <Star className="h-4 w-4 mr-1" />
                    {quest.difficulty}/5 Difficulty
                  </div>
                </div>
                
                <CardTitle className="text-2xl mb-2">{quest.title}</CardTitle>
                <p className="text-muted-foreground">{quest.description}</p>
                
                {quest.endDate && (
                  <div className="flex items-center text-sm text-muted-foreground mt-3">
                    <Clock className="h-4 w-4 mr-1" />
                    Deadline: {new Date(quest.endDate).toLocaleDateString()}
                  </div>
                )}
              </div>
              
              <div className="ml-6 text-right">
                <div className="text-3xl font-bold text-green-600 mb-2">
                  {quest.pointValue} pts
                </div>
                <Badge 
                  variant="outline" 
                  className={`mb-2 ${quest.badgeRarity === 'LEGENDARY' ? 'bg-gradient-to-r from-red-100 to-yellow-100' : ''}`}
                >
                  {quest.badgeRarity} BADGE
                </Badge>
                
                {userProgress > 0 && (
                  <div className="mt-4">
                    <div className="flex items-center justify-between text-sm mb-1">
                      <span>Progress</span>
                      <span>{userProgress}%</span>
                    </div>
                    <Progress value={userProgress} className="w-32" />
                  </div>
                )}
              </div>
            </div>
          </CardHeader>
        </Card>

        <div className="grid gap-6 lg:grid-cols-3">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Instructions */}
            <Card>
              <CardHeader>
                <CardTitle>Instructions</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="prose prose-sm max-w-none">
                  {quest.instructions.split('\n').map((line, index) => {
                    if (line.startsWith('## ')) {
                      return <h3 key={index} className="text-lg font-semibold mt-4 mb-2">{line.replace('## ', '')}</h3>
                    } else if (line.startsWith('**') && line.endsWith('**')) {
                      return <h4 key={index} className="font-medium mt-3 mb-1">{line.replace(/\*\*/g, '')}</h4>
                    } else if (line.startsWith('   - ')) {
                      return <li key={index} className="ml-4">{line.replace('   - ', '')}</li>
                    } else if (line.startsWith('- ')) {
                      return <li key={index} className="ml-2">{line.replace('- ', '')}</li>
                    } else if (line.trim()) {
                      return <p key={index} className="mb-2">{line}</p>
                    }
                    return <br key={index} />
                  })}
                </div>
              </CardContent>
            </Card>

            {/* Submission Form */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  Submit Your Completion
                  {quest.submissionType === 'URL' && <Link2 className="ml-2 h-5 w-5" />}
                  {quest.submissionType === 'FILE_UPLOAD' && <Upload className="ml-2 h-5 w-5" />}
                  {quest.submissionType === 'TEXT' && <MessageSquare className="ml-2 h-5 w-5" />}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {quest.submissionType === 'URL' && (
                  <div>
                    <Label htmlFor="submissionUrl">Submission URL</Label>
                    <Input
                      id="submissionUrl"
                      type="url"
                      placeholder="https://..."
                      value={submissionUrl}
                      onChange={(e) => setSubmissionUrl(e.target.value)}
                    />
                    <p className="text-sm text-muted-foreground mt-1">
                      Provide a link to your work (e.g., social media post, GitHub repo, etc.)
                    </p>
                  </div>
                )}

                {(quest.submissionType === 'TEXT' || quest.submissionType === 'MANUAL_VALIDATION') && (
                  <div>
                    <Label htmlFor="submissionText">Additional Comments (Optional)</Label>
                    <Textarea
                      id="submissionText"
                      placeholder="Describe what you've completed or add any additional context..."
                      value={submissionText}
                      onChange={(e) => setSubmissionText(e.target.value)}
                      rows={4}
                    />
                  </div>
                )}

                {quest.submissionType === 'FILE_UPLOAD' && (
                  <div>
                    <Label htmlFor="fileUpload">Upload Files</Label>
                    <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                      <Upload className="mx-auto h-12 w-12 text-gray-400 mb-4" />
                      <p className="text-sm">Drag and drop files here, or click to browse</p>
                      <Input id="fileUpload" type="file" multiple className="hidden" />
                    </div>
                  </div>
                )}

                <Button 
                  onClick={handleSubmit} 
                  disabled={isSubmitting}
                  className="w-full"
                >
                  {isSubmitting ? (
                    <>
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                      Submitting...
                    </>
                  ) : (
                    <>
                      <CheckCircle className="mr-2 h-4 w-4" />
                      Submit Quest
                    </>
                  )}
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Badge Preview */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Trophy className="mr-2 h-5 w-5" />
                  Badge Reward
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-center">
                  <div className={`w-20 h-20 border-4 ${rarityColors[quest.badgeRarity]} flex items-center justify-center mx-auto mb-3`}>
                    <img 
                      src="/verified-badge.png" 
                      alt={quest.badgeName}
                      className="w-16 h-16"
                    />
                  </div>
                  <h3 className="font-semibold">{quest.badgeName}</h3>
                  <p className="text-sm text-muted-foreground mb-2">{quest.badgeDescription}</p>
                  <Badge variant="outline" className={quest.badgeRarity === 'LEGENDARY' ? 'bg-gradient-to-r from-red-100 to-yellow-100' : ''}>
                    {quest.badgeRarity}
                  </Badge>
                </div>
              </CardContent>
            </Card>

            {/* Quest Stats */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Users className="mr-2 h-5 w-5" />
                  Quest Stats
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-sm">Completed by:</span>
                  <span className="font-medium">127 users</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm">Success rate:</span>
                  <span className="font-medium">89%</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm">Avg. time:</span>
                  <span className="font-medium">15 minutes</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm">Your progress:</span>
                  <span className="font-medium">{userProgress}%</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}