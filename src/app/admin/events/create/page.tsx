'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { AdminLayout } from '@/components/layout/admin-layout'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { ArrowLeft, Save, X } from 'lucide-react'

export default function CreateEventPage() {
  const router = useRouter()
  const [saving, setSaving] = useState(false)
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    longDescription: '',
    location: '',
    startTime: '',
    endTime: '',
    category: 'WORKSHOP',
    maxAttendees: '',
    requirements: '',
    agenda: ''
  })

  const handleSave = async () => {
    setSaving(true)
    try {
      const requirementsArray = formData.requirements
        .split('\n')
        .filter(req => req.trim() !== '')
        .map(req => req.trim())

      const agendaArray = formData.agenda
        .split('\n')
        .filter(line => line.trim() !== '')
        .map(line => {
          const [time, ...titleParts] = line.split(' - ')
          return { 
            time: time.trim(), 
            title: titleParts.join(' - ').trim() 
          }
        })
        .filter(item => item.time && item.title)

      const response = await fetch('/api/events', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          title: formData.title,
          description: formData.description,
          longDescription: formData.longDescription,
          location: formData.location,
          startTime: formData.startTime,
          endTime: formData.endTime,
          category: formData.category,
          maxAttendees: formData.maxAttendees ? parseInt(formData.maxAttendees) : null,
          requirements: requirementsArray,
          agenda: agendaArray
        })
      })
      
      if (response.ok) {
        alert('Event created successfully!')
        router.push('/admin/events')
      } else {
        alert('Failed to create event')
      }
    } catch (error) {
      console.error('Error creating event:', error)
      alert('Error creating event')
    }
    setSaving(false)
  }

  return (
    <AdminLayout>
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Create Event</h1>
            <p className="text-muted-foreground">
              Create a new event for the hackathon
            </p>
          </div>
          <Button variant="ghost" onClick={() => router.push('/admin/events')}>
            <X className="mr-2 h-4 w-4" />
            Cancel
          </Button>
        </div>

        {/* Create Form */}
        <Card>
          <CardHeader>
            <CardTitle>Event Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div>
              <Label htmlFor="title">Event Title</Label>
              <Input
                id="title"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                placeholder="Event title"
                required
              />
            </div>

            <div>
              <Label htmlFor="description">Short Description</Label>
              <Textarea
                id="description"
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                placeholder="Brief event description"
                rows={2}
                required
              />
            </div>

            <div>
              <Label htmlFor="longDescription">Long Description</Label>
              <Textarea
                id="longDescription"
                value={formData.longDescription}
                onChange={(e) => setFormData({ ...formData, longDescription: e.target.value })}
                placeholder="Detailed event description"
                rows={3}
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="location">Location</Label>
                <Input
                  id="location"
                  value={formData.location}
                  onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                  placeholder="Event location"
                  required
                />
              </div>

              <div>
                <Label htmlFor="category">Category</Label>
                <select
                  id="category"
                  value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value as any })}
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
                  value={formData.startTime}
                  onChange={(e) => setFormData({ ...formData, startTime: e.target.value })}
                  required
                />
              </div>

              <div>
                <Label htmlFor="endTime">End Time</Label>
                <Input
                  id="endTime"
                  type="datetime-local"
                  value={formData.endTime}
                  onChange={(e) => setFormData({ ...formData, endTime: e.target.value })}
                  required
                />
              </div>
            </div>

            <div>
              <Label htmlFor="maxAttendees">Max Attendees (Optional)</Label>
              <Input
                id="maxAttendees"
                type="number"
                value={formData.maxAttendees}
                onChange={(e) => setFormData({ ...formData, maxAttendees: e.target.value })}
                placeholder="Maximum number of attendees"
              />
            </div>

            <div>
              <Label htmlFor="requirements">Requirements (One per line)</Label>
              <Textarea
                id="requirements"
                value={formData.requirements}
                onChange={(e) => setFormData({ ...formData, requirements: e.target.value })}
                placeholder="List event requirements, one per line"
                rows={3}
              />
            </div>

            <div>
              <Label>Agenda (Format: HH:MM - Title, one per line)</Label>
              <Textarea
                value={formData.agenda}
                onChange={(e) => setFormData({ ...formData, agenda: e.target.value })}
                placeholder="14:00 - Welcome & Introductions&#10;14:30 - Main Session&#10;16:00 - Q&A"
                rows={4}
              />
            </div>

            <div className="flex space-x-3 pt-4">
              <Button onClick={handleSave} disabled={saving} className="flex-1">
                <Save className="mr-2 h-4 w-4" />
                {saving ? 'Creating...' : 'Create Event'}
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