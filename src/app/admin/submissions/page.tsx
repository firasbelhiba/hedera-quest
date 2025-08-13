'use client'

import { useState, useEffect } from 'react'
import { AdminLayout } from '@/components/layout/admin-layout'
import { SubmissionReview } from '@/components/admin/submission-review'
import { QuestSubmissionWithRelations } from '@/types'

export default function AdminSubmissionsPage() {
  const [submissions, setSubmissions] = useState<QuestSubmissionWithRelations[]>([])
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
        submittedAt: new Date(Date.now() - 2 * 60 * 60 * 1000), // 2 hours ago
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
        submittedAt: new Date(Date.now() - 1 * 60 * 60 * 1000), // 1 hour ago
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
        submittedAt: new Date(Date.now() - 30 * 60 * 1000), // 30 minutes ago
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

    setTimeout(() => {
      setSubmissions(mockSubmissions)
      setLoading(false)
    }, 1000)
  }, [])

  const handleApprove = async (submissionId: string, points: number, comments?: string) => {
    // This would be an actual API call
    console.log('Approving submission:', { submissionId, points, comments })
    
    // Update local state
    setSubmissions(prev => prev.map(sub => 
      sub.id === submissionId 
        ? { ...sub, status: 'APPROVED' as const, pointsAwarded: points, reviewComments: comments || '', reviewedAt: new Date() }
        : sub
    ))
    
    alert('Submission approved successfully!')
  }

  const handleReject = async (submissionId: string, comments: string) => {
    // This would be an actual API call
    console.log('Rejecting submission:', { submissionId, comments })
    
    // Update local state
    setSubmissions(prev => prev.map(sub => 
      sub.id === submissionId 
        ? { ...sub, status: 'REJECTED' as const, reviewComments: comments, reviewedAt: new Date() }
        : sub
    ))
    
    alert('Submission rejected.')
  }

  if (loading) {
    return (
      <AdminLayout>
        <div className="flex items-center justify-center h-64">
          <div className="text-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-gray-900 mx-auto"></div>
            <p className="mt-2 text-muted-foreground">Loading submissions...</p>
          </div>
        </div>
      </AdminLayout>
    )
  }

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold">Submission Review</h1>
          <p className="text-muted-foreground">
            Review and validate quest submissions from participants. 
            Approve valid submissions to award points and badges.
          </p>
        </div>

        {/* Submission Review Component */}
        <SubmissionReview 
          submissions={submissions}
        />
      </div>
    </AdminLayout>
  )
}