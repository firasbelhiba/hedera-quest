'use client'

import { useState, useEffect } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { AdminLayout } from '@/components/layout/admin-layout'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { QuestWithRelations } from '@/types'
import { ArrowLeft, Save, X } from 'lucide-react'

export default function EditQuestPage() {
  const params = useParams()
  const router = useRouter()
  const questId = params.id as string
  
  const [quest, setQuest] = useState<QuestWithRelations | null>(null)
  const [editForm, setEditForm] = useState<Partial<QuestWithRelations>>({})
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    const fetchQuest = async () => {
      try {
        const response = await fetch(`/api/quests/${questId}`)
        if (response.ok) {
          const foundQuest = await response.json()
          setQuest(foundQuest)
          setEditForm({
            title: foundQuest.title,
            description: foundQuest.description,
            instructions: foundQuest.instructions,
            category: foundQuest.category,
            pointValue: foundQuest.pointValue,
            difficulty: foundQuest.difficulty,
            submissionType: foundQuest.submissionType,
            badgeName: foundQuest.badgeName,
            badgeDescription: foundQuest.badgeDescription,
            badgeRarity: foundQuest.badgeRarity,
            startDate: foundQuest.startDate,
            endDate: foundQuest.endDate
          })
        }
      } catch (error) {
        console.error('Failed to fetch quest:', error)
      }
      setLoading(false)
    }

    fetchQuest()
  }, [questId])

  const handleSave = async () => {
    if (!quest) return
    
    setSaving(true)
    try {
      const response = await fetch(`/api/quests/${quest.id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(editForm)
      })
      
      if (response.ok) {
        alert('Quest updated successfully!')
        router.push('/admin/quests')
      } else {
        alert('Failed to update quest')
      }
    } catch (error) {
      console.error('Error updating quest:', error)
      alert('Error updating quest')
    }
    setSaving(false)
  }

  if (loading) {
    return (
      <AdminLayout>
        <div className="flex items-center justify-center h-64">
          <div className="text-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-foreground mx-auto"></div>
            <p className="mt-2 text-muted-foreground">Loading quest...</p>
          </div>
        </div>
      </AdminLayout>
    )
  }

  if (!quest) {
    return (
      <AdminLayout>
        <div className="text-center py-12">
          <h1 className="text-2xl font-bold mb-4">Quest Not Found</h1>
          <p className="text-muted-foreground mb-4">The quest you're trying to edit doesn't exist.</p>
          <Button onClick={() => router.push('/admin/quests')}>
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Quests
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
            <h1 className="text-3xl font-bold">Edit Quest</h1>
            <p className="text-muted-foreground">
              Edit {quest.title}
            </p>
          </div>
          <Button variant="ghost" onClick={() => router.push('/admin/quests')}>
            <X className="mr-2 h-4 w-4" />
            Cancel
          </Button>
        </div>

        {/* Edit Form */}
        <Card>
          <CardHeader>
            <CardTitle>Quest Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div>
              <Label htmlFor="title">Quest Title</Label>
              <Input
                id="title"
                value={editForm.title || ''}
                onChange={(e) => setEditForm({ ...editForm, title: e.target.value })}
                placeholder="Quest title"
              />
            </div>

            <div>
              <Label htmlFor="description">Description</Label>
              <Textarea
                id="description"
                value={editForm.description || ''}
                onChange={(e) => setEditForm({ ...editForm, description: e.target.value })}
                placeholder="Quest description"
                rows={3}
              />
            </div>

            <div>
              <Label htmlFor="instructions">Instructions</Label>
              <Textarea
                id="instructions"
                value={editForm.instructions || ''}
                onChange={(e) => setEditForm({ ...editForm, instructions: e.target.value })}
                placeholder="Step-by-step instructions"
                rows={3}
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="category">Category</Label>
                <select
                  id="category"
                  value={editForm.category || ''}
                  onChange={(e) => setEditForm({ ...editForm, category: e.target.value as any })}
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
                  value={editForm.submissionType || ''}
                  onChange={(e) => setEditForm({ ...editForm, submissionType: e.target.value as any })}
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
                  value={editForm.pointValue || ''}
                  onChange={(e) => setEditForm({ ...editForm, pointValue: parseInt(e.target.value) })}
                  placeholder="Point value"
                />
              </div>

              <div>
                <Label htmlFor="difficulty">Difficulty (1-5)</Label>
                <Input
                  id="difficulty"
                  type="number"
                  min="1"
                  max="5"
                  value={editForm.difficulty || ''}
                  onChange={(e) => setEditForm({ ...editForm, difficulty: parseInt(e.target.value) })}
                  placeholder="Difficulty level"
                />
              </div>
            </div>

            <div>
              <Label htmlFor="badgeName">Badge Name</Label>
              <Input
                id="badgeName"
                value={editForm.badgeName || ''}
                onChange={(e) => setEditForm({ ...editForm, badgeName: e.target.value })}
                placeholder="Badge name"
              />
            </div>

            <div>
              <Label htmlFor="badgeDescription">Badge Description</Label>
              <Input
                id="badgeDescription"
                value={editForm.badgeDescription || ''}
                onChange={(e) => setEditForm({ ...editForm, badgeDescription: e.target.value })}
                placeholder="Badge description"
              />
            </div>

            <div>
              <Label htmlFor="badgeRarity">Badge Rarity</Label>
              <select
                id="badgeRarity"
                value={editForm.badgeRarity || ''}
                onChange={(e) => setEditForm({ ...editForm, badgeRarity: e.target.value as any })}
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
                  value={editForm.startDate ? new Date(editForm.startDate).toISOString().slice(0, 16) : ''}
                  onChange={(e) => setEditForm({ ...editForm, startDate: e.target.value ? new Date(e.target.value) : null })}
                />
              </div>

              <div>
                <Label htmlFor="endDate">End Date (Optional)</Label>
                <Input
                  id="endDate"
                  type="datetime-local"
                  value={editForm.endDate ? new Date(editForm.endDate).toISOString().slice(0, 16) : ''}
                  onChange={(e) => setEditForm({ ...editForm, endDate: e.target.value ? new Date(e.target.value) : null })}
                />
              </div>
            </div>

            <div className="flex space-x-3 pt-4">
              <Button onClick={handleSave} disabled={saving} className="flex-1">
                <Save className="mr-2 h-4 w-4" />
                {saving ? 'Saving...' : 'Save Changes'}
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