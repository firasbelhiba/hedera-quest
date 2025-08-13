'use client'

import { useState, useEffect } from 'react'
import { AdminLayout } from '@/components/layout/admin-layout'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { 
  Search, 
  Plus, 
  Calendar, 
  Clock, 
  MapPin,
  Eye,
  EyeOff,
  Edit,
  Trash2,
  X
} from 'lucide-react'

interface Event {
  id: string
  title: string
  description: string
  longDescription?: string
  location: string
  startTime: Date
  endTime: Date
  isActive: boolean
  category: 'WORKSHOP' | 'MENTORING' | 'PRESENTATION' | 'SOCIAL' | 'DEADLINE'
  maxAttendees?: number
  currentAttendees: number
  requirements?: string[]
  agenda?: Array<{time: string, title: string}>
  createdAt: Date
}

export default function AdminEventsPage() {
  const [events, setEvents] = useState<Event[]>([])
  const [searchTerm, setSearchTerm] = useState('')
  const [loading, setLoading] = useState(true)
  const [selectedCategory, setSelectedCategory] = useState<string>('all')

  useEffect(() => {
    // Fetch events from API
    const fetchEvents = async () => {
      try {
        const response = await fetch('/api/events')
        if (response.ok) {
          const eventsData = await response.json()
          setEvents(eventsData)
          setLoading(false)
          return
        }
      } catch (error) {
        console.error('Failed to fetch events:', error)
      }
      
      // Fallback to mock data if API fails
      const mockEvents: Event[] = [
      {
        id: '1',
        title: 'Hackathon Kickoff Workshop',
        description: 'Introduction to Hedera development and hackathon guidelines',
        longDescription: 'Join us for the official kickoff of Hedera Africa Hacks! Learn about the Hedera network, available tools, and get your questions answered.',
        location: 'Main Conference Room',
        startTime: new Date('2025-01-15T14:00:00'),
        endTime: new Date('2025-01-15T16:00:00'),
        isActive: true,
        category: 'WORKSHOP',
        maxAttendees: 50,
        currentAttendees: 23,
        requirements: ['Laptop or computer', 'Stable internet connection'],
        agenda: [
          { time: '14:00', title: 'Welcome & Introductions' },
          { time: '14:30', title: 'Hedera Network Overview' },
          { time: '15:30', title: 'Development Tools & Resources' },
          { time: '16:30', title: 'Q&A Session' }
        ],
        createdAt: new Date('2025-01-01')
      },
      {
        id: '2',
        title: 'Mentor Office Hours',
        description: 'Get help with your project from experienced mentors',
        location: 'Online - Zoom Room 1',
        startTime: new Date('2025-01-16T10:00:00'),
        endTime: new Date('2025-01-16T12:00:00'),
        isActive: true,
        category: 'MENTORING',
        maxAttendees: 20,
        currentAttendees: 8,
        createdAt: new Date('2025-01-01')
      },
      {
        id: '3',
        title: 'Project Submission Deadline',
        description: 'Final deadline for project submissions',
        location: 'Online Platform',
        startTime: new Date('2025-01-30T23:59:00'),
        endTime: new Date('2025-01-30T23:59:00'),
        isActive: true,
        category: 'DEADLINE',
        currentAttendees: 0,
        createdAt: new Date('2025-01-01')
      },
      {
        id: '4',
        title: 'Final Presentations',
        description: 'Teams present their projects to judges',
        location: 'Main Auditorium',
        startTime: new Date('2025-02-01T09:00:00'),
        endTime: new Date('2025-02-01T17:00:00'),
        isActive: false,
        category: 'PRESENTATION',
        maxAttendees: 100,
        currentAttendees: 0,
        createdAt: new Date('2025-01-01')
      }
    ]

      setEvents(mockEvents)
      setLoading(false)
    }
    
    fetchEvents()
  }, [])

  const filteredEvents = events.filter(event => {
    const matchesSearch = event.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         event.description.toLowerCase().includes(searchTerm.toLowerCase())
    
    const matchesCategory = selectedCategory === 'all' || event.category === selectedCategory
    
    return matchesSearch && matchesCategory
  })

  const toggleEventStatus = async (eventId: string) => {
    const event = events.find(e => e.id === eventId)
    if (!event) return
    
    try {
      const response = await fetch(`/api/events/${eventId}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ ...event, isActive: !event.isActive })
      })
      
      if (response.ok) {
        setEvents(events.map(e => 
          e.id === eventId ? { ...e, isActive: !e.isActive } : e
        ))
      } else {
        alert('Failed to update event status')
      }
    } catch (error) {
      console.error('Error updating event status:', error)
      alert('Error updating event status')
    }
  }

  const handleEditEvent = (event: Event) => {
    window.location.href = `/admin/events/${event.id}/edit`
  }

  const categories = ['all', ...Array.from(new Set(events.map(e => e.category)))]

  const categoryColors = {
    WORKSHOP: 'bg-blue-100 text-blue-800',
    MENTORING: 'bg-green-100 text-green-800',
    PRESENTATION: 'bg-purple-100 text-purple-800',
    SOCIAL: 'bg-pink-100 text-pink-800',
    DEADLINE: 'bg-red-100 text-red-800'
  }

  const eventStats = {
    total: events.length,
    active: events.filter(e => e.isActive).length,
    upcoming: events.filter(e => e.startTime > new Date()).length,
    past: events.filter(e => e.endTime < new Date()).length
  }

  if (loading) {
    return (
      <AdminLayout>
        <div className="flex items-center justify-center h-64">
          <div className="text-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-foreground mx-auto"></div>
            <p className="mt-2 text-muted-foreground">Loading events...</p>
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
            <h1 className="text-3xl font-bold">Event Management</h1>
            <p className="text-muted-foreground">
              Create and manage hackathon events, workshops, and deadlines.
            </p>
          </div>
          <Button onClick={() => window.location.href = '/admin/events/create'}>
            <Plus className="mr-2 h-4 w-4" />
            Create Event
          </Button>
        </div>

        {/* Event Stats */}
        <div className="grid gap-4 md:grid-cols-4">
          <Card>
            <CardContent className="p-4 text-center">
              <Calendar className="h-6 w-6 mx-auto mb-2 text-muted-foreground" />
              <div className="text-2xl font-bold">{eventStats.total}</div>
              <div className="text-sm text-muted-foreground">Total Events</div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-4 text-center">
              <Eye className="h-6 w-6 mx-auto mb-2 text-green-600" />
              <div className="text-2xl font-bold">{eventStats.active}</div>
              <div className="text-sm text-muted-foreground">Active</div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-4 text-center">
              <Clock className="h-6 w-6 mx-auto mb-2 text-blue-600" />
              <div className="text-2xl font-bold">{eventStats.upcoming}</div>
              <div className="text-sm text-muted-foreground">Upcoming</div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-4 text-center">
              <Calendar className="h-6 w-6 mx-auto mb-2 text-gray-600" />
              <div className="text-2xl font-bold">{eventStats.past}</div>
              <div className="text-sm text-muted-foreground">Past</div>
            </CardContent>
          </Card>
        </div>

        {/* Event Management */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              <span>All Events ({filteredEvents.length})</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            {/* Filters and Search */}
            <div className="flex flex-col sm:flex-row gap-4 mb-6">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search events..."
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

            {/* Event List */}
            <div className="space-y-4">
              {filteredEvents.length === 0 ? (
                <div className="text-center py-8">
                  <Calendar className="mx-auto h-12 w-12 text-gray-400 mb-4" />
                  <h3 className="text-lg font-semibold mb-2">No events found</h3>
                  <p className="text-muted-foreground">
                    {searchTerm ? 'Try adjusting your search criteria.' : 'No events match the selected category.'}
                  </p>
                </div>
              ) : (
                filteredEvents.map((event) => (
                  <div key={event.id} className="border rounded-lg p-4">
                    <div className="flex items-start justify-between">
                      <div className="flex items-start space-x-4 flex-1">
                        <div className="text-2xl">
                          {event.category === 'WORKSHOP' && '🎓'}
                          {event.category === 'MENTORING' && '🤝'}
                          {event.category === 'PRESENTATION' && '📊'}
                          {event.category === 'SOCIAL' && '🎉'}
                          {event.category === 'DEADLINE' && '⏰'}
                        </div>
                        
                        <div className="flex-1">
                          <div className="flex items-center space-x-2 mb-2">
                            <h3 className="font-semibold text-lg">{event.title}</h3>
                            <Badge variant={event.isActive ? "default" : "secondary"}>
                              {event.isActive ? 'Active' : 'Inactive'}
                            </Badge>
                          </div>
                          
                          <p className="text-muted-foreground text-sm mb-3">
                            {event.description}
                          </p>
                          
                          <div className="flex items-center space-x-4 text-sm">
                            <div className="flex items-center space-x-1">
                              <Calendar className="h-4 w-4 text-blue-600" />
                              <span>{new Date(event.startTime).toLocaleDateString()}</span>
                            </div>
                            
                            <div className="flex items-center space-x-1">
                              <Clock className="h-4 w-4 text-green-600" />
                              <span>{new Date(event.startTime).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</span>
                            </div>
                            
                            <div className="flex items-center space-x-1">
                              <MapPin className="h-4 w-4 text-purple-600" />
                              <span>{event.location}</span>
                            </div>
                            
                            <Badge 
                              variant="outline" 
                              className={categoryColors[event.category]}
                            >
                              {event.category}
                            </Badge>
                            
                            {event.maxAttendees && (
                              <div className="text-muted-foreground">
                                {event.currentAttendees}/{event.maxAttendees} attendees
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                      
                      <div className="flex items-center space-x-2 ml-4">
                        <Button 
                          variant="outline" 
                          size="sm"
                          onClick={() => handleEditEvent(event)}
                        >
                          <Edit className="h-4 w-4" />
                          Edit
                        </Button>
                        
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => toggleEventStatus(event.id)}
                        >
                          {event.isActive ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                          {event.isActive ? 'Deactivate' : 'Activate'}
                        </Button>
                        
                        <Button variant="outline" size="sm">
                          <Trash2 className="h-4 w-4 text-red-600" />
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