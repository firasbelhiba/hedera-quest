'use client'

import { useState, useEffect } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { DashboardLayout } from '@/components/layout/dashboard-layout'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { 
  ArrowLeft, 
  Calendar, 
  Clock, 
  MapPin, 
  Users,
  UserPlus,
  UserCheck
} from 'lucide-react'

interface Event {
  id: string
  title: string
  description: string
  location: string
  startTime: Date
  endTime: Date
  isActive: boolean
  category: 'WORKSHOP' | 'MENTORING' | 'PRESENTATION' | 'SOCIAL' | 'DEADLINE'
  maxAttendees?: number
  currentAttendees: number
  longDescription?: string
  requirements?: string[]
  agenda?: string[]
}

export default function EventDetailPage() {
  const params = useParams()
  const router = useRouter()
  const eventId = params.id as string
  
  const [event, setEvent] = useState<Event | null>(null)
  const [loading, setLoading] = useState(true)
  const [isRegistered, setIsRegistered] = useState(false)

  useEffect(() => {
    // Mock data - replace with actual API call
    const mockEvent: Event = {
      id: eventId,
      title: 'Hackathon Kickoff Workshop',
      description: 'Introduction to Hedera development and hackathon guidelines',
      longDescription: 'Join us for an comprehensive introduction to the Web3 Hackathon! This workshop will cover everything you need to know to get started, including Hedera development basics, hackathon rules, judging criteria, and available resources. Perfect for both beginners and experienced developers looking to understand the platform better.',
      location: 'Main Conference Room',
      startTime: new Date('2025-01-15T14:00:00'),
      endTime: new Date('2025-01-15T16:00:00'),
      isActive: true,
      category: 'WORKSHOP',
      maxAttendees: 50,
      currentAttendees: 23,
      requirements: [
        'Laptop with development environment',
        'Basic knowledge of JavaScript or TypeScript',
        'GitHub account for project submission'
      ],
      agenda: [
        '14:00 - Welcome and introductions',
        '14:15 - Hedera platform overview',
        '14:45 - Development tools and SDK walkthrough',
        '15:15 - Break',
        '15:30 - Sample project demonstration',
        '15:45 - Q&A and networking',
        '16:00 - Workshop conclusion'
      ]
    }

    setTimeout(() => {
      setEvent(mockEvent)
      setLoading(false)
    }, 1000)
  }, [eventId])

  const handleRegistration = () => {
    if (!event) return
    
    // Mock registration logic
    if (!isRegistered) {
      setEvent({
        ...event,
        currentAttendees: event.currentAttendees + 1
      })
      setIsRegistered(true)
      alert('Successfully registered for the event!')
    } else {
      setEvent({
        ...event,
        currentAttendees: event.currentAttendees - 1
      })
      setIsRegistered(false)
      alert('Registration cancelled.')
    }
  }

  if (loading) {
    return (
      <DashboardLayout>
        <div className="flex items-center justify-center h-64">
          <div className="text-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-foreground mx-auto"></div>
            <p className="mt-2 text-muted-foreground">Loading event...</p>
          </div>
        </div>
      </DashboardLayout>
    )
  }

  if (!event) {
    return (
      <DashboardLayout>
        <div className="text-center py-12">
          <h1 className="text-2xl font-bold mb-4">Event Not Found</h1>
          <p className="text-muted-foreground mb-4">The event you're looking for doesn't exist.</p>
          <Button onClick={() => router.push('/dashboard')}>
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Home
          </Button>
        </div>
      </DashboardLayout>
    )
  }

  const categoryColors = {
    WORKSHOP: 'bg-blue-100 text-blue-800',
    MENTORING: 'bg-green-100 text-green-800',
    PRESENTATION: 'bg-purple-100 text-purple-800',
    SOCIAL: 'bg-pink-100 text-pink-800',
    DEADLINE: 'bg-red-100 text-red-800'
  }

  const isUpcoming = event.startTime > new Date()
  const isPast = event.endTime < new Date()
  const isHappening = new Date() >= event.startTime && new Date() <= event.endTime

  return (
    <DashboardLayout>
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Back Button */}
        <Button variant="ghost" onClick={() => router.push('/dashboard')}>
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Home
        </Button>

        {/* Event Header */}
        <Card>
          <CardHeader>
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-3">
                  <div className="text-3xl">
                    {event.category === 'WORKSHOP' && '🎓'}
                    {event.category === 'MENTORING' && '🤝'}
                    {event.category === 'PRESENTATION' && '📊'}
                    {event.category === 'SOCIAL' && '🎉'}
                    {event.category === 'DEADLINE' && '⏰'}
                  </div>
                  <Badge className={categoryColors[event.category]}>
                    {event.category}
                  </Badge>
                  {isHappening && <Badge variant="default">Live Now</Badge>}
                  {isPast && <Badge variant="secondary">Past Event</Badge>}
                </div>
                
                <CardTitle className="text-3xl mb-3">{event.title}</CardTitle>
                <p className="text-muted-foreground text-lg">{event.description}</p>
              </div>
            </div>
          </CardHeader>
        </Card>

        {/* Event Details */}
        <div className="grid gap-6 lg:grid-cols-3">
          <div className="lg:col-span-2 space-y-6">
            {/* Description */}
            <Card>
              <CardHeader>
                <CardTitle>About This Event</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed">
                  {event.longDescription}
                </p>
              </CardContent>
            </Card>

            {/* Agenda */}
            {event.agenda && (
              <Card>
                <CardHeader>
                  <CardTitle>Agenda</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {event.agenda.map((item, index) => (
                      <div key={index} className="flex items-center space-x-3">
                        <div className="w-2 h-2 bg-primary rounded-full"></div>
                        <span className="text-sm">{item}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Requirements */}
            {event.requirements && (
              <Card>
                <CardHeader>
                  <CardTitle>Requirements</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {event.requirements.map((req, index) => (
                      <li key={index} className="flex items-center space-x-3">
                        <div className="w-2 h-2 bg-green-600 rounded-full"></div>
                        <span className="text-sm">{req}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Event Info */}
            <Card>
              <CardHeader>
                <CardTitle>Event Details</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center space-x-3">
                  <Calendar className="h-5 w-5 text-muted-foreground" />
                  <div>
                    <div className="font-medium">
                      {new Date(event.startTime).toLocaleDateString('en-US', {
                        weekday: 'long',
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric'
                      })}
                    </div>
                    <div className="text-sm text-muted-foreground">
                      {new Date(event.startTime).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})} - {new Date(event.endTime).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                    </div>
                  </div>
                </div>

                <div className="flex items-center space-x-3">
                  <MapPin className="h-5 w-5 text-muted-foreground" />
                  <div>
                    <div className="font-medium">{event.location}</div>
                  </div>
                </div>

                {event.maxAttendees && (
                  <div className="flex items-center space-x-3">
                    <Users className="h-5 w-5 text-muted-foreground" />
                    <div>
                      <div className="font-medium">
                        {event.currentAttendees} / {event.maxAttendees} registered
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2 mt-1">
                        <div 
                          className="bg-blue-600 h-2 rounded-full" 
                          style={{ width: `${(event.currentAttendees / event.maxAttendees) * 100}%` }}
                        ></div>
                      </div>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Registration */}
            {isUpcoming && event.category !== 'DEADLINE' && (
              <Card>
                <CardHeader>
                  <CardTitle>Registration</CardTitle>
                </CardHeader>
                <CardContent>
                  <Button 
                    onClick={handleRegistration}
                    className="w-full"
                    disabled={!isRegistered && event.maxAttendees && event.currentAttendees >= event.maxAttendees}
                    variant={isRegistered ? "outline" : "default"}
                  >
                    {isRegistered ? (
                      <>
                        <UserCheck className="mr-2 h-4 w-4" />
                        Registered - Cancel
                      </>
                    ) : (
                      <>
                        <UserPlus className="mr-2 h-4 w-4" />
                        Register for Event
                      </>
                    )}
                  </Button>
                  {!isRegistered && event.maxAttendees && event.currentAttendees >= event.maxAttendees && (
                    <p className="text-sm text-red-600 mt-2 text-center">
                      Event is fully booked
                    </p>
                  )}
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}