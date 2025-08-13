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

interface User {
  id: string
  username: string
  firstName: string
  lastName: string
  email: string
  isActive: boolean
  totalPoints: number
  bio?: string
  twitterHandle?: string
  linkedinHandle?: string
  githubHandle?: string
}

export default function EditUserPage() {
  const params = useParams()
  const router = useRouter()
  const userId = params.id as string
  
  const [user, setUser] = useState<User | null>(null)
  const [editForm, setEditForm] = useState<Partial<User>>({})
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const response = await fetch('/api/admin/users')
        if (response.ok) {
          const users = await response.json()
          const foundUser = users.find((u: User) => u.id === userId)
          if (foundUser) {
            setUser(foundUser)
            setEditForm({
              firstName: foundUser.firstName,
              lastName: foundUser.lastName,
              email: foundUser.email,
              username: foundUser.username,
              bio: foundUser.bio || '',
              twitterHandle: foundUser.twitterHandle || '',
              linkedinHandle: foundUser.linkedinHandle || '',
              githubHandle: foundUser.githubHandle || ''
            })
          }
        }
      } catch (error) {
        console.error('Failed to fetch user:', error)
      }
      setLoading(false)
    }

    fetchUser()
  }, [userId])

  const handleSave = async () => {
    if (!user) return
    
    setSaving(true)
    try {
      const response = await fetch(`/api/admin/users/${user.id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(editForm)
      })
      
      if (response.ok) {
        alert('User updated successfully!')
        router.push('/admin/users')
      } else {
        alert('Failed to update user')
      }
    } catch (error) {
      console.error('Error updating user:', error)
      alert('Error updating user')
    }
    setSaving(false)
  }

  if (loading) {
    return (
      <AdminLayout>
        <div className="flex items-center justify-center h-64">
          <div className="text-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-foreground mx-auto"></div>
            <p className="mt-2 text-muted-foreground">Loading user...</p>
          </div>
        </div>
      </AdminLayout>
    )
  }

  if (!user) {
    return (
      <AdminLayout>
        <div className="text-center py-12">
          <h1 className="text-2xl font-bold mb-4">User Not Found</h1>
          <p className="text-muted-foreground mb-4">The user you're trying to edit doesn't exist.</p>
          <Button onClick={() => router.push('/admin/users')}>
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Users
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
            <h1 className="text-3xl font-bold">Edit User</h1>
            <p className="text-muted-foreground">
              Edit {user.firstName} {user.lastName}'s profile information
            </p>
          </div>
          <Button variant="ghost" onClick={() => router.push('/admin/users')}>
            <X className="mr-2 h-4 w-4" />
            Cancel
          </Button>
        </div>

        {/* Edit Form */}
        <Card>
          <CardHeader>
            <CardTitle>User Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="firstName">First Name</Label>
                <Input
                  id="firstName"
                  value={editForm.firstName || ''}
                  onChange={(e) => setEditForm({ ...editForm, firstName: e.target.value })}
                  placeholder="First name"
                />
              </div>
              <div>
                <Label htmlFor="lastName">Last Name</Label>
                <Input
                  id="lastName"
                  value={editForm.lastName || ''}
                  onChange={(e) => setEditForm({ ...editForm, lastName: e.target.value })}
                  placeholder="Last name"
                />
              </div>
            </div>

            <div>
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                value={editForm.email || ''}
                onChange={(e) => setEditForm({ ...editForm, email: e.target.value })}
                placeholder="Email address"
              />
            </div>

            <div>
              <Label htmlFor="username">Username</Label>
              <Input
                id="username"
                value={editForm.username || ''}
                onChange={(e) => setEditForm({ ...editForm, username: e.target.value })}
                placeholder="Username"
              />
            </div>

            <div>
              <Label htmlFor="bio">Bio</Label>
              <Textarea
                id="bio"
                value={editForm.bio || ''}
                onChange={(e) => setEditForm({ ...editForm, bio: e.target.value })}
                placeholder="User bio"
                rows={3}
              />
            </div>

            <div className="grid grid-cols-3 gap-4">
              <div>
                <Label htmlFor="twitter">Twitter Handle</Label>
                <Input
                  id="twitter"
                  value={editForm.twitterHandle || ''}
                  onChange={(e) => setEditForm({ ...editForm, twitterHandle: e.target.value })}
                  placeholder="@username"
                />
              </div>
              <div>
                <Label htmlFor="linkedin">LinkedIn Handle</Label>
                <Input
                  id="linkedin"
                  value={editForm.linkedinHandle || ''}
                  onChange={(e) => setEditForm({ ...editForm, linkedinHandle: e.target.value })}
                  placeholder="linkedin-username"
                />
              </div>
              <div>
                <Label htmlFor="github">GitHub Handle</Label>
                <Input
                  id="github"
                  value={editForm.githubHandle || ''}
                  onChange={(e) => setEditForm({ ...editForm, githubHandle: e.target.value })}
                  placeholder="github-username"
                />
              </div>
            </div>

            <div className="flex space-x-3 pt-4">
              <Button onClick={handleSave} disabled={saving} className="flex-1">
                <Save className="mr-2 h-4 w-4" />
                {saving ? 'Saving...' : 'Save Changes'}
              </Button>
              <Button variant="outline" onClick={() => router.push('/admin/users')} className="flex-1">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back to Users
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </AdminLayout>
  )
}