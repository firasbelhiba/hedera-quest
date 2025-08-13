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

export default function CreateQuestPage() {
  const router = useRouter()
  const [saving, setSaving] = useState(false)
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    instructions: '',
    category: 'REGISTRATION',
    pointValue: 100,
    difficulty: 1,
    submissionType: 'TEXT',
    badgeName: '',
    badgeDescription: '',
    badgeRarity: 'COMMON',
    startDate: '',
    endDate: ''
  })

  const handleSave = async () => {
    setSaving(true)
    try {
      const response = await fetch('/api/quests', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...formData,
          startDate: formData.startDate || null,
          endDate: formData.endDate || null
        })
      })
      
      if (response.ok) {
        alert('Quest created successfully!')
        router.push('/admin/quests')
      } else {
        alert('Failed to create quest')
      }
    } catch (error) {
      console.error('Error creating quest:', error)
      alert('Error creating quest')
    }
    setSaving(false)
  }

  return (
    <AdminLayout>
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Create Quest</h1>
            <p className="text-muted-foreground">
              Create a new quest for the platform
            </p>
          </div>
          <Button variant="ghost" onClick={() => router.push('/admin/quests')}>
            <X className="mr-2 h-4 w-4" />
            Cancel
          </Button>
        </div>

        {/* Create Form */}
        <Card>
          <CardHeader>
            <CardTitle>Quest Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div>
              <Label htmlFor="title">Quest Title</Label>
              <Input
                id="title"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                placeholder="Quest title"
                required
              />
            </div>

            <div>
              <Label htmlFor="description">Description</Label>
              <Textarea
                id="description"
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                placeholder="Quest description"
                rows={3}
                required
              />
            </div>

            <div>
              <Label htmlFor="instructions">Instructions</Label>
              <Textarea
                id="instructions"
                value={formData.instructions}
                onChange={(e) => setFormData({ ...formData, instructions: e.target.value })}
                placeholder="Step-by-step instructions"
                rows={3}
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="category">Category</Label>
                <select
                  id="category"
                  value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value as any })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="REGISTRATION">Registration</option>
                  <option value="CERTIFICATION">Certification</option>
                  <option value="IDENTITY_VERIFICATION">Identity Verification</option>
                  <option value="BUILDER">Builder</option>
                  <option value="SOCIAL_MEDIA">Social Media</option>
                  <option value="EVENT_PARTICIPATION">Event Participation</option>
                  <option value="COMMUNITY">Community</option>
                </select>
              </div>

              <div>
                <Label htmlFor="submissionType">Submission Type</Label>
                <select
                  id="submissionType"
                  value={formData.submissionType}
                  onChange={(e) => setFormData({ ...formData, submissionType: e.target.value as any })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="TEXT">Text</option>
                  <option value="URL">URL</option>
                  <option value="FILE_UPLOAD">File Upload</option>
                  <option value="MULTIPLE_CHOICE">Multiple Choice</option>
                  <option value="MANUAL_VALIDATION">Manual Validation</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="pointValue">Point Value</Label>
                <Input
                  id="pointValue"
                  type="number"
                  value={formData.pointValue}
                  onChange={(e) => setFormData({ ...formData, pointValue: parseInt(e.target.value) || 0 })}
                  placeholder="Point value"
                  required
                />
              </div>

              <div>
                <Label htmlFor="difficulty">Difficulty (1-5)</Label>
                <Input
                  id="difficulty"
                  type="number"
                  min="1"
                  max="5"
                  value={formData.difficulty}
                  onChange={(e) => setFormData({ ...formData, difficulty: parseInt(e.target.value) || 1 })}
                  placeholder="Difficulty level"
                  required
                />
              </div>
            </div>

            <div>
              <Label htmlFor="badgeName">Badge Name</Label>
              <Input
                id="badgeName"
                value={formData.badgeName}
                onChange={(e) => setFormData({ ...formData, badgeName: e.target.value })}
                placeholder="Badge name"
                required
              />
            </div>

            <div>
              <Label htmlFor="badgeDescription">Badge Description</Label>
              <Input
                id="badgeDescription"
                value={formData.badgeDescription}
                onChange={(e) => setFormData({ ...formData, badgeDescription: e.target.value })}
                placeholder="Badge description"
              />
            </div>

            <div>
              <Label htmlFor="badgeRarity">Badge Rarity</Label>
              <select
                id="badgeRarity"
                value={formData.badgeRarity}
                onChange={(e) => setFormData({ ...formData, badgeRarity: e.target.value as any })}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="COMMON">Common</option>
                <option value="UNCOMMON">Uncommon</option>
                <option value="RARE">Rare</option>
                <option value="EPIC">Epic</option>
                <option value="LEGENDARY">Legendary</option>
              </select>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="startDate">Start Date (Optional)</Label>
                <Input
                  id="startDate"
                  type="datetime-local"
                  value={formData.startDate}
                  onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
                />
              </div>

              <div>
                <Label htmlFor="endDate">End Date (Optional)</Label>
                <Input
                  id="endDate"
                  type="datetime-local"
                  value={formData.endDate}
                  onChange={(e) => setFormData({ ...formData, endDate: e.target.value })}
                />
              </div>
            </div>

            <div className="flex space-x-3 pt-4">
              <Button onClick={handleSave} disabled={saving} className="flex-1">
                <Save className="mr-2 h-4 w-4" />
                {saving ? 'Creating...' : 'Create Quest'}
              </Button>
              <Button variant="outline" onClick={() => router.push('/admin/quests')} className="flex-1">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back to Quests
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </AdminLayout>
  )
}