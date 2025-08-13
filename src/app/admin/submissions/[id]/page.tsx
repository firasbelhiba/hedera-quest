'use client'

import { useState, useEffect } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { AdminLayout } from '@/components/layout/admin-layout'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Textarea } from '@/components/ui/textarea'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { QuestSubmissionWithRelations } from '@/types'
import { 
  CheckCircle, 
  XCircle, 
  ArrowLeft,
  User, 
  Calendar, 
  Link2, 
  FileText,
  MessageSquare
} from 'lucide-react'

const statusColors = {
  PENDING: 'bg-yellow-100 text-yellow-800 border-yellow-200',
  APPROVED: 'bg-green-100 text-green-800 border-green-200',
  REJECTED: 'bg-red-100 text-red-800 border-red-200',
  SUBMITTED: 'bg-blue-100 text-blue-800 border-blue-200'
}

export default function SubmissionReviewPage() {
  const params = useParams()
  const router = useRouter()
  const submissionId = params.id as string

  const [submission, setSubmission] = useState<QuestSubmissionWithRelations | null>(null)
  const [reviewComments, setReviewComments] = useState('')
  const [rejectionReason, setRejectionReason] = useState('')
  const [showRejectForm, setShowRejectForm] = useState(false)
  const [isProcessing, setIsProcessing] = useState(false)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Mock data - replace with actual API call
    const mockSubmissions: QuestSubmissionWithRelations[] = [
      {
        id: 'sub1',
        questId: 'quest1',
        userId: 'user1',
        submissionText: 'I have completed my profile with all the required information including bio, social media handles, and uploaded a professional profile picture.',
        submissionUrl: null,
        submissionFiles: null,
        status: 'PENDING',
        submittedAt: new Date(Date.now() - 2 * 60 * 60 * 1000),
        reviewedAt: null,
        reviewedBy: null,
        reviewComments: null,
        pointsAwarded: 0,
        quest: {
          id: 'quest1',
          title: 'Complete Your Profile',
          description: 'Fill out all profile information including social media handles and bio',
          instructions: 'Navigate to your profile page and complete all fields.',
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
        user: {
          id: 'user1',
          email: 'alice@example.com',
          username: 'alice_dev',
          passwordHash: '',
          firstName: 'Alice',
          lastName: 'Johnson',
          bio: 'Passionate Web3 developer',
          avatar: null,
          emailVerified: true,
          emailVerificationToken: null,
          isActive: true,
          totalPoints: 1500,
          optionalHederaAccountId: null,
          createdAt: new Date(),
          lastActive: new Date(),
          twitterHandle: 'alice_dev',
          linkedinHandle: 'alice-johnson',
          githubHandle: 'alice-dev',
          questSubmissions: [],
          badges: [],
          pointTransactions: []
        }
      },
      {
        id: 'sub2',
        questId: 'quest2',
        userId: 'user2',
        submissionText: 'I have joined the Discord server and introduced myself in the #introductions channel. My message is visible and I&apos;ve started engaging with the community.',
        submissionUrl: 'https://discord.com/channels/123456789/987654321/111222333',
        submissionFiles: null,
        status: 'PENDING',
        submittedAt: new Date(Date.now() - 1 * 60 * 60 * 1000),
        reviewedAt: null,
        reviewedBy: null,
        reviewComments: null,
        pointsAwarded: 0,
        quest: {
          id: 'quest2',
          title: 'Join Community Discord',
          description: 'Join our Discord server and introduce yourself',
          instructions: 'Click the Discord invite link and post a message introducing yourself.',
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
        user: {
          id: 'user2',
          email: 'bob@example.com',
          username: 'bob_builder',
          passwordHash: '',
          firstName: 'Bob',
          lastName: 'Smith',
          bio: 'Building the future with blockchain',
          avatar: null,
          emailVerified: true,
          emailVerificationToken: null,
          isActive: true,
          totalPoints: 2200,
          optionalHederaAccountId: null,
          createdAt: new Date(),
          lastActive: new Date(),
          twitterHandle: 'bob_builder',
          linkedinHandle: 'bob-smith',
          githubHandle: 'bob-builder',
          questSubmissions: [],
          badges: [],
          pointTransactions: []
        }
      },
      {
        id: 'sub3',
        questId: 'quest3',
        userId: 'user3',
        submissionText: null,
        submissionUrl: 'https://twitter.com/charlie_web3/status/1234567890',
        submissionFiles: null,
        status: 'PENDING',
        submittedAt: new Date(Date.now() - 30 * 60 * 1000),
        reviewedAt: null,
        reviewedBy: null,
        reviewComments: null,
        pointsAwarded: 0,
        quest: {
          id: 'quest3',
          title: 'Share on Social Media',
          description: 'Share your participation in the hackathon on Twitter or LinkedIn',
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
          createdAt: new Date(),
          updatedAt: new Date(),
          submissions: [],
          badges: []
        },
        user: {
          id: 'user3',
          email: 'charlie@example.com',
          username: 'charlie_web3',
          passwordHash: '',
          firstName: 'Charlie',
          lastName: 'Brown',
          bio: 'Web3 enthusiast and developer',
          avatar: null,
          emailVerified: true,
          emailVerificationToken: null,
          isActive: true,
          totalPoints: 1800,
          optionalHederaAccountId: null,
          createdAt: new Date(),
          lastActive: new Date(),
          twitterHandle: 'charlie_web3',
          linkedinHandle: 'charlie-brown',
          githubHandle: 'charlie-web3',
          questSubmissions: [],
          badges: [],
          pointTransactions: []
        }
      }
    ]

    const foundSubmission = mockSubmissions.find(s => s.id === submissionId)
    setSubmission(foundSubmission || null)
    setLoading(false)
  }, [submissionId])

  const handleApprove = async () => {
    if (!submission) return

    setIsProcessing(true)
    try {
      // This would be an actual API call
      console.log('Approving submission:', { submissionId: submission.id, points: submission.quest.pointValue, comments: reviewComments })
      alert('Submission approved successfully!')
      router.push('/admin/submissions')
    } finally {
      setIsProcessing(false)
    }
  }

  const handleRejectClick = () => {
    setShowRejectForm(true)
  }

  const handleReject = async () => {
    if (!submission || !rejectionReason.trim()) {
      alert('Please provide a reason for rejection')
      return
    }

    setIsProcessing(true)
    try {
      // This would be an actual API call
      console.log('Rejecting submission:', { submissionId: submission.id, comments: rejectionReason })
      alert('Submission rejected.')
      router.push('/admin/submissions')
    } finally {
      setIsProcessing(false)
    }
  }

  const handleCancelReject = () => {
    setShowRejectForm(false)
    setRejectionReason('')
  }

  if (loading) {
    return (
      <AdminLayout>
        <div className="flex items-center justify-center h-64">
          <div className="text-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-gray-900 mx-auto"></div>
            <p className="mt-2 text-muted-foreground">Loading submission...</p>
          </div>
        </div>
      </AdminLayout>
    )
  }

  if (!submission) {
    return (
      <AdminLayout>
        <div className="text-center py-12">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Submission Not Found</h1>
          <p className="text-muted-foreground mb-8">The submission you&apos;re looking for could not be found.</p>
          <Button onClick={() => router.push('/admin/submissions')}>
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Submissions
          </Button>
        </div>
      </AdminLayout>
    )
  }

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <Button variant="ghost" onClick={() => router.push('/admin/submissions')}>
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Submissions
            </Button>
            <div>
              <h1 className="text-3xl font-bold">Review Submission</h1>
              <p className="text-muted-foreground">
                Review and validate the quest submission
              </p>
            </div>
          </div>
          <Badge className={`${statusColors[submission.status]} text-sm px-3 py-1`}>
            {submission.status}
          </Badge>
        </div>

        {/* User Info Card */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <User className="h-5 w-5" />
              <span>Submitted by</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center space-x-4">
              <Avatar className="h-16 w-16">
                <AvatarImage src={submission.user.avatar} />
                <AvatarFallback className="text-lg">
                  {submission.user.firstName.charAt(0)}{submission.user.lastName.charAt(0)}
                </AvatarFallback>
              </Avatar>
              <div className="flex-1">
                <h3 className="text-xl font-semibold">
                  {submission.user.firstName} {submission.user.lastName}
                </h3>
                <p className="text-muted-foreground">
                  @{submission.user.username} • {submission.user.email}
                </p>
                <p className="text-sm text-muted-foreground mt-1">
                  {submission.user.bio}
                </p>
                <div className="flex items-center space-x-4 mt-2 text-sm">
                  <span className="font-medium text-green-600">
                    Total Points: {submission.user.totalPoints}
                  </span>
                  {submission.user.twitterHandle && (
                    <span>Twitter: @{submission.user.twitterHandle}</span>
                  )}
                  {submission.user.githubHandle && (
                    <span>GitHub: @{submission.user.githubHandle}</span>
                  )}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Quest Info Card */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <FileText className="h-5 w-5" />
              <span>Quest Details</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <h3 className="text-xl font-semibold mb-2">{submission.quest.title}</h3>
              <p className="text-muted-foreground">{submission.quest.description}</p>
            </div>
            
            <div className="flex items-center space-x-6 text-sm">
              <Badge variant="outline" className="text-xs">
                {submission.quest.category.replace('_', ' ')}
              </Badge>
              <span className="font-medium text-green-600">
                {submission.quest.pointValue} points reward
              </span>
              <span className="text-muted-foreground">
                Difficulty: {submission.quest.difficulty}/5
              </span>
              <span className="text-muted-foreground">
                Type: {submission.quest.submissionType.replace('_', ' ')}
              </span>
            </div>

            {submission.quest.instructions && (
              <div className="bg-muted p-4 rounded-lg">
                <h4 className="font-medium mb-2">Instructions:</h4>
                <p className="text-sm">{submission.quest.instructions}</p>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Submission Details Card */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <MessageSquare className="h-5 w-5" />
                <span>Submission Details</span>
              </div>
              <div className="flex items-center text-sm text-muted-foreground">
                <Calendar className="h-4 w-4 mr-1" />
                {new Date(submission.submittedAt).toLocaleString()}
              </div>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {submission.submissionText && (
              <div>
                <label className="text-sm font-medium mb-2 block">Text Submission:</label>
                <div className="bg-muted p-4 rounded-lg border">
                  <p className="whitespace-pre-wrap">{submission.submissionText}</p>
                </div>
              </div>
            )}

            {submission.submissionUrl && (
              <div>
                <label className="text-sm font-medium mb-2 block">Submission URL:</label>
                <div className="flex items-center space-x-2 p-3 bg-muted rounded-lg">
                  <Link2 className="h-4 w-4 text-blue-600 flex-shrink-0" />
                  <a 
                    href={submission.submissionUrl} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-blue-600 hover:underline break-all"
                  >
                    {submission.submissionUrl}
                  </a>
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Review Section */}
        <Card>
          <CardHeader>
            <CardTitle>Review & Decision</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Review Comments */}
            {!showRejectForm && (
              <div>
                <label className="text-sm font-medium mb-2 block">
                  Review Comments (Optional)
                </label>
                <Textarea
                  value={reviewComments}
                  onChange={(e) => setReviewComments(e.target.value)}
                  placeholder="Add comments about this submission..."
                  rows={4}
                  disabled={submission.status !== 'PENDING'}
                />
              </div>
            )}

            {/* Rejection Form */}
            {showRejectForm && (
              <div className="border border-red-200 rounded-lg p-4 bg-red-50">
                <h4 className="font-medium text-red-800 mb-3">Reject Submission</h4>
                <div className="mb-4">
                  <label className="text-sm font-medium mb-2 block text-red-700">
                    Reason for rejection (Required)
                  </label>
                  <Textarea
                    value={rejectionReason}
                    onChange={(e) => setRejectionReason(e.target.value)}
                    placeholder="Please provide a clear reason why this submission is being rejected..."
                    rows={4}
                    className="border-red-300 focus:border-red-400 focus:ring-red-400"
                  />
                </div>
                <div className="flex space-x-3">
                  <Button 
                    variant="destructive"
                    onClick={handleReject}
                    disabled={isProcessing || !rejectionReason.trim()}
                    className="flex-1 text-white"
                  >
                    <XCircle className="mr-2 h-4 w-4" />
                    {isProcessing ? 'Rejecting...' : 'Confirm Rejection'}
                  </Button>
                  <Button 
                    variant="outline"
                    onClick={handleCancelReject}
                    disabled={isProcessing}
                    className="flex-1"
                  >
                    Cancel
                  </Button>
                </div>
              </div>
            )}

            {/* Action Buttons */}
            {submission.status === 'PENDING' && !showRejectForm && (
              <div className="flex space-x-3">
                <Button 
                  onClick={handleApprove}
                  disabled={isProcessing}
                  className="flex-1 bg-green-600 hover:bg-green-700 text-white"
                >
                  <CheckCircle className="mr-2 h-4 w-4" />
                  {isProcessing ? 'Approving...' : 'Approve & Award Points'}
                </Button>
                <Button 
                  variant="destructive"
                  onClick={handleRejectClick}
                  disabled={isProcessing}
                  className="flex-1 text-white"
                >
                  <XCircle className="mr-2 h-4 w-4" />
                  Reject Submission
                </Button>
              </div>
            )}

            {/* Previous Review Info */}
            {submission.status !== 'PENDING' && (
              <div className="p-4 bg-muted rounded-lg">
                <div className="text-sm font-medium mb-1">Status: {submission.status}</div>
                {submission.reviewComments && (
                  <div className="text-sm text-muted-foreground mb-1">
                    Review Comments: {submission.reviewComments}
                  </div>
                )}
                {submission.reviewedAt && (
                  <div className="text-sm text-muted-foreground">
                    Reviewed: {new Date(submission.reviewedAt).toLocaleString()}
                  </div>
                )}
                {submission.pointsAwarded > 0 && (
                  <div className="text-sm font-medium text-green-600 mt-1">
                    Points Awarded: {submission.pointsAwarded}
                  </div>
                )}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </AdminLayout>
  )
}