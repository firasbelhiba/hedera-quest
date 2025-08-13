'use client'

import { useState, useEffect } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { AdminLayout } from '@/components/layout/admin-layout'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { ArrowLeft, Save, X } from 'lucide-react'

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

export default function EditEventPage() {
  const params = useParams()
  const router = useRouter()
  const eventId = params.id as string
  
  const [event, setEvent] = useState<Event | null>(null)
  const [editForm, setEditForm] = useState<Partial<Event>>({})
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    const fetchEvent = async () => {
      try {
        const response = await fetch(`/api/events/${eventId}`)
        if (response.ok) {
          const foundEvent = await response.json()
          setEvent(foundEvent)
          setEditForm({
            title: foundEvent.title,
            description: foundEvent.description,
            longDescription: foundEvent.longDescription || '',
            location: foundEvent.location,
            startTime: foundEvent.startTime,
            endTime: foundEvent.endTime,
            category: foundEvent.category,
            maxAttendees: foundEvent.maxAttendees,
            requirements: foundEvent.requirements || [],
            agenda: foundEvent.agenda || []
          })
        }
      } catch (error) {
        console.error('Failed to fetch event:', error)
      }
      setLoading(false)
    }

    fetchEvent()
  }, [eventId])

  const handleSave = async () => {
    if (!event) return
    
    setSaving(true)
    try {
      const response = await fetch(`/api/events/${event.id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(editForm)
      })
      
      if (response.ok) {
        alert('Event updated successfully!')
        router.push('/admin/events')
      } else {
        alert('Failed to update event')
      }
    } catch (error) {
      console.error('Error updating event:', error)
      alert('Error updating event')
    }
    setSaving(false)
  }

  if (loading) {
    return (
      <AdminLayout>
        <div className="flex items-center justify-center h-64">
          <div className="text-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-foreground mx-auto"></div>
            <p className="mt-2 text-muted-foreground">Loading event...</p>
          </div>
        </div>
      </AdminLayout>
    )
  }

  if (!event) {
    return (
      <AdminLayout>
        <div className="text-center py-12">
          <h1 className="text-2xl font-bold mb-4">Event Not Found</h1>
          <p className="text-muted-foreground mb-4">The event you're trying to edit doesn't exist.</p>
          <Button onClick={() => router.push('/admin/events')}>
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Events
          </Button>
        </div>
      </AdminLayout>
    )
  }

  return (
    <AdminLayout>
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Edit Event</h1>
            <p className="text-muted-foreground">
              Edit {event.title}
            </p>
          </div>
          <Button variant="ghost" onClick={() => router.push('/admin/events')}>
            <X className="mr-2 h-4 w-4" />
            Cancel
          </Button>
        </div>

        {/* Edit Form */}
        <Card>
          <CardHeader>
            <CardTitle>Event Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div>
              <Label htmlFor="title">Event Title</Label>
              <Input
                id="title"
                value={editForm.title || ''}
                onChange={(e) => setEditForm({ ...editForm, title: e.target.value })}
                placeholder="Event title"
              />
            </div>

            <div>
              <Label htmlFor="description">Short Description</Label>
              <Textarea
                id="description"
                value={editForm.description || ''}
                onChange={(e) => setEditForm({ ...editForm, description: e.target.value })}
                placeholder="Brief event description"
                rows={2}
              />
            </div>

            <div>
              <Label htmlFor="longDescription">Long Description</Label>
              <Textarea
                id="longDescription"
                value={editForm.longDescription || ''}
                onChange={(e) => setEditForm({ ...editForm, longDescription: e.target.value })}
                placeholder="Detailed event description"
                rows={3}
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="location">Location</Label>
                <Input
                  id="location"
                  value={editForm.location || ''}
                  onChange={(e) => setEditForm({ ...editForm, location: e.target.value })}
                  placeholder="Event location"
                />
              </div>

              <div>
                <Label htmlFor="category">Category</Label>
                <select
                  id="category"
                  value={editForm.category || ''}
                  onChange={(e) => setEditForm({ ...editForm, category: e.target.value as Event['category'] })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="WORKSHOP">Workshop</option>
                  <option value="MENTORING">Mentoring</option>
                  <option value="PRESENTATION">Presentation</option>
                  <option value="SOCIAL">Social</option>
                  <option value="DEADLINE">Deadline</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="startTime">Start Time</Label>
                <Input
                  id="startTime"
                  type="datetime-local"
                  value={editForm.startTime ? new Date(editForm.startTime).toISOString().slice(0, 16) : ''}
                  onChange={(e) => setEditForm({ ...editForm, startTime: new Date(e.target.value) })}
                />
              </div>

              <div>
                <Label htmlFor="endTime">End Time</Label>
                <Input
                  id="endTime"
                  type="datetime-local"
                  value={editForm.endTime ? new Date(editForm.endTime).toISOString().slice(0, 16) : ''}
                  onChange={(e) => setEditForm({ ...editForm, endTime: new Date(e.target.value) })}
                />
              </div>
            </div>

            <div>
              <Label htmlFor="maxAttendees">Max Attendees (Optional)</Label>
              <Input
                id="maxAttendees"
                type="number"
                value={editForm.maxAttendees || ''}
                onChange={(e) => setEditForm({ ...editForm, maxAttendees: e.target.value ? parseInt(e.target.value) : undefined })}
                placeholder="Maximum number of attendees"
              />
            </div>

            <div>
              <Label htmlFor="requirements">Requirements (One per line)</Label>
              <Textarea
                id="requirements"
                value={(editForm.requirements || []).join('\n')}
                onChange={(e) => setEditForm({ 
                  ...editForm, 
                  requirements: e.target.value.split('\n').filter(req => req.trim() !== '') 
                })}
                placeholder="List event requirements, one per line"
                rows={3}
              />
            </div>

            <div>
              <Label>Agenda (Format: HH:MM - Title, one per line)</Label>
              <Textarea
                value={(editForm.agenda || []).map(item => `${item.time} - ${item.title}`).join('\n')}
                onChange={(e) => {
                  const lines = e.target.value.split('\n').filter(line => line.trim() !== '')
                  const agenda = lines.map(line => {
                    const [time, ...titleParts] = line.split(' - ')
                    return { time: time.trim(), title: titleParts.join(' - ').trim() }
                  }).filter(item => item.time && item.title)
                  setEditForm({ ...editForm, agenda })
                }}
                placeholder="14:00 - Welcome & Introductions&#10;14:30 - Main Session&#10;16:00 - Q&A"
                rows={4}
              />
            </div>

            <div className="flex space-x-3 pt-4">
              <Button onClick={handleSave} disabled={saving} className="flex-1">
                <Save className="mr-2 h-4 w-4" />
                {saving ? 'Saving...' : 'Save Changes'}
              </Button>
              <Button variant="outline" onClick={() => router.push('/admin/events')} className="flex-1">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back to Events
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </AdminLayout>
  )
}