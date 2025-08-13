'use client'

import { useRouter } from 'next/navigation'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { QuestSubmissionWithRelations } from '@/types'
import { 
  CheckCircle, 
  XCircle, 
  Clock, 
  Calendar, 
  Link2, 
  FileText,
  MessageSquare,
  Eye
} from 'lucide-react'

interface SubmissionReviewProps {
  submissions: QuestSubmissionWithRelations[]
}

const statusColors = {
  PENDING: 'bg-yellow-100 text-yellow-800 border-yellow-200',
  APPROVED: 'bg-green-100 text-green-800 border-green-200',
  REJECTED: 'bg-red-100 text-red-800 border-red-200',
  SUBMITTED: 'bg-blue-100 text-blue-800 border-blue-200'
}

export function SubmissionReview({ submissions }: SubmissionReviewProps) {
  const router = useRouter()

  const handleViewSubmission = (submissionId: string) => {
    router.push(`/admin/submissions/${submissionId}`)
  }

  const pendingSubmissions = submissions.filter(s => s.status === 'PENDING')

  return (
    <div className="space-y-6">
      {/* Summary Stats */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <Clock className="h-4 w-4 text-yellow-600" />
              <div>
                <div className="text-2xl font-bold">{pendingSubmissions.length}</div>
                <div className="text-sm text-muted-foreground">Pending Review</div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <CheckCircle className="h-4 w-4 text-green-600" />
              <div>
                <div className="text-2xl font-bold">
                  {submissions.filter(s => s.status === 'APPROVED').length}
                </div>
                <div className="text-sm text-muted-foreground">Approved Today</div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <XCircle className="h-4 w-4 text-red-600" />
              <div>
                <div className="text-2xl font-bold">
                  {submissions.filter(s => s.status === 'REJECTED').length}
                </div>
                <div className="text-sm text-muted-foreground">Rejected Today</div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <FileText className="h-4 w-4 text-blue-600" />
              <div>
                <div className="text-2xl font-bold">{submissions.length}</div>
                <div className="text-sm text-muted-foreground">Total Submissions</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Submissions List */}
      <Card>
        <CardHeader>
          <CardTitle>Quest Submissions for Review</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {pendingSubmissions.length === 0 ? (
              <div className="text-center py-8">
                <CheckCircle className="mx-auto h-12 w-12 text-green-500 mb-4" />
                <h3 className="text-lg font-semibold mb-2">All caught up!</h3>
                <p className="text-muted-foreground">No pending submissions to review.</p>
              </div>
            ) : (
              pendingSubmissions.map((submission) => (
                <Card 
                  key={submission.id} 
                  className="hover:shadow-md transition-shadow"
                >
                  <CardContent className="p-4">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center space-x-3 mb-3">
                          <Avatar className="h-8 w-8">
                            <AvatarImage src={submission.user.avatar} />
                            <AvatarFallback>
                              {submission.user.firstName.charAt(0)}{submission.user.lastName.charAt(0)}
                            </AvatarFallback>
                          </Avatar>
                          
                          <div>
                            <div className="font-medium">
                              {submission.user.firstName} {submission.user.lastName}
                            </div>
                            <div className="text-sm text-muted-foreground">
                              @{submission.user.username}
                            </div>
                          </div>
                        </div>
                        
                        <h3 className="font-semibold text-lg mb-2">
                          {submission.quest.title}
                        </h3>
                        
                        <div className="flex items-center space-x-4 text-sm text-muted-foreground mb-3">
                          <div className="flex items-center">
                            <Calendar className="h-4 w-4 mr-1" />
                            {new Date(submission.submittedAt).toLocaleDateString()}
                          </div>
                          <Badge variant="outline" className="text-xs">
                            {submission.quest.category.replace('_', ' ')}
                          </Badge>
                          <div className="font-medium text-green-600">
                            {submission.quest.pointValue} points
                          </div>
                        </div>

                        {submission.submissionText && (
                          <div className="bg-muted p-3 rounded mb-3">
                            <div className="flex items-center mb-2">
                              <MessageSquare className="h-4 w-4 mr-1" />
                              <span className="text-sm font-medium">Submission Text:</span>
                            </div>
                            <p className="text-sm">{submission.submissionText}</p>
                          </div>
                        )}

                        {submission.submissionUrl && (
                          <div className="flex items-center space-x-2 mb-3">
                            <Link2 className="h-4 w-4 text-blue-600" />
                            <a 
                              href={submission.submissionUrl} 
                              target="_blank" 
                              rel="noopener noreferrer"
                              className="text-blue-600 hover:underline text-sm"
                            >
                              View Submission Link
                            </a>
                          </div>
                        )}
                      </div>
                      
                      <div className="flex items-center space-x-3">
                        <Badge className={statusColors[submission.status]}>
                          {submission.status}
                        </Badge>
                        <Button
                          size="sm"
                          onClick={() => handleViewSubmission(submission.id)}
                          className="shrink-0"
                        >
                          <Eye className="h-4 w-4 mr-1" />
                          Review
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))
            )}
          </div>
        </CardContent>
      </Card>

    </div>
  )
}