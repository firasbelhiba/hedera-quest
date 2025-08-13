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
  MoreVertical, 
  Users, 
  UserCheck, 
  UserX, 
  Calendar,
  Trophy,
  Award,
  Edit,
  X
} from 'lucide-react'

interface User {
  id: string
  username: string
  firstName: string
  lastName: string
  email: string
  isActive: boolean
  totalPoints: number
  badgeCount: number
  completedQuests: number
  joinedAt: Date
  lastActive: Date
  bio?: string
  twitterHandle?: string
  linkedinHandle?: string
  githubHandle?: string
}

export default function AdminUsersPage() {
  const [users, setUsers] = useState<User[]>([])
  const [searchTerm, setSearchTerm] = useState('')
  const [loading, setLoading] = useState(true)
  const [selectedFilter, setSelectedFilter] = useState<'all' | 'active' | 'inactive'>('all')

  useEffect(() => {
    // Fetch users from API
    const fetchUsers = async () => {
      try {
        const response = await fetch('/api/admin/users')
        if (response.ok) {
          const usersData = await response.json()
          setUsers(usersData)
          setLoading(false)
          return
        }
      } catch (error) {
        console.error('Failed to fetch users:', error)
      }
      
      // Fallback to mock data if API fails
      const mockUsers: User[] = [
      {
        id: '1',
        username: 'alice_dev',
        firstName: 'Alice',
        lastName: 'Johnson',
        email: 'alice@example.com',
        isActive: true,
        totalPoints: 5200,
        badgeCount: 12,
        completedQuests: 15,
        joinedAt: new Date('2024-01-15'),
        lastActive: new Date(),
        bio: 'Full-stack developer passionate about Web3 and blockchain technology.',
        twitterHandle: '@alice_dev',
        githubHandle: 'alice-dev'
      },
      {
        id: '2',
        username: 'bob_builder',
        firstName: 'Bob',
        lastName: 'Smith',
        email: 'bob@example.com',
        isActive: true,
        totalPoints: 4800,
        badgeCount: 10,
        completedQuests: 13,
        joinedAt: new Date('2024-01-20'),
        lastActive: new Date(Date.now() - 2 * 60 * 60 * 1000),
        bio: 'Smart contract developer and DeFi enthusiast.',
        githubHandle: 'bob-smith',
        linkedinHandle: 'bobsmith-dev'
      },
      {
        id: '3',
        username: 'charlie_web3',
        firstName: 'Charlie',
        lastName: 'Brown',
        email: 'charlie@example.com',
        isActive: true,
        totalPoints: 4200,
        badgeCount: 9,
        completedQuests: 11,
        joinedAt: new Date('2024-01-25'),
        lastActive: new Date(Date.now() - 5 * 60 * 60 * 1000),
        bio: 'UI/UX designer exploring the intersection of design and blockchain.',
        twitterHandle: '@charlie_web3'
      },
      {
        id: '4',
        username: 'diana_crypto',
        firstName: 'Diana',
        lastName: 'Wilson',
        email: 'diana@example.com',
        isActive: false,
        totalPoints: 3800,
        badgeCount: 8,
        completedQuests: 10,
        joinedAt: new Date('2024-02-01'),
        lastActive: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000)
      },
      {
        id: '5',
        username: 'eve_hacker',
        firstName: 'Eve',
        lastName: 'Davis',
        email: 'eve@example.com',
        isActive: true,
        totalPoints: 3200,
        badgeCount: 7,
        completedQuests: 9,
        joinedAt: new Date('2024-02-05'),
        lastActive: new Date(Date.now() - 30 * 60 * 1000)
      }
    ]

      setUsers(mockUsers)
      setLoading(false)
    }
    
    fetchUsers()
  }, [])

  const filteredUsers = users.filter(user => {
    const matchesSearch = user.username.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         user.firstName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         user.lastName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         user.email.toLowerCase().includes(searchTerm.toLowerCase())
    
    const matchesFilter = selectedFilter === 'all' || 
                         (selectedFilter === 'active' && user.isActive) ||
                         (selectedFilter === 'inactive' && !user.isActive)
    
    return matchesSearch && matchesFilter
  })

  const toggleUserStatus = async (userId: string) => {
    const user = users.find(u => u.id === userId)
    if (!user) return
    
    try {
      const response = await fetch(`/api/admin/users/${userId}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ ...user, isActive: !user.isActive })
      })
      
      if (response.ok) {
        setUsers(users.map(u => 
          u.id === userId ? { ...u, isActive: !u.isActive } : u
        ))
      } else {
        alert('Failed to update user status')
      }
    } catch (error) {
      console.error('Error updating user status:', error)
      alert('Error updating user status')
    }
  }

  const handleEditUser = (user: User) => {
    window.location.href = `/admin/users/${user.id}/edit`
  }


  const formatTimeAgo = (timestamp: Date) => {
    const now = new Date()
    const diffInMinutes = Math.floor((now.getTime() - timestamp.getTime()) / (1000 * 60))
    
    if (diffInMinutes < 1) return 'Just now'
    if (diffInMinutes < 60) return `${diffInMinutes}m ago`
    if (diffInMinutes < 1440) return `${Math.floor(diffInMinutes / 60)}h ago`
    return `${Math.floor(diffInMinutes / 1440)}d ago`
  }

  const userStats = {
    total: users.length,
    active: users.filter(u => u.isActive).length,
    inactive: users.filter(u => !u.isActive).length
  }

  if (loading) {
    return (
      <AdminLayout>
        <div className="flex items-center justify-center h-64">
          <div className="text-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-foreground mx-auto"></div>
            <p className="mt-2 text-muted-foreground">Loading users...</p>
          </div>
        </div>
      </AdminLayout>
    )
  }

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold">User Management</h1>
          <p className="text-muted-foreground">
            Manage user accounts, permissions, and activity.
          </p>
        </div>

        {/* User Stats */}
        <div className="grid gap-4 md:grid-cols-3">
          <Card>
            <CardContent className="p-4 text-center">
              <Users className="h-6 w-6 mx-auto mb-2 text-muted-foreground" />
              <div className="text-2xl font-bold">{userStats.total}</div>
              <div className="text-sm text-muted-foreground">Total Users</div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-4 text-center">
              <UserCheck className="h-6 w-6 mx-auto mb-2 text-green-600" />
              <div className="text-2xl font-bold">{userStats.active}</div>
              <div className="text-sm text-muted-foreground">Active Users</div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-4 text-center">
              <UserX className="h-6 w-6 mx-auto mb-2 text-red-600" />
              <div className="text-2xl font-bold">{userStats.inactive}</div>
              <div className="text-sm text-muted-foreground">Inactive Users</div>
            </CardContent>
          </Card>
        </div>

        {/* Users Table */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              <span>All Users ({filteredUsers.length})</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            {/* Filters and Search */}
            <div className="flex flex-col sm:flex-row gap-4 mb-6">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search users..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
              
              <div className="flex gap-2">
                <Button
                  variant={selectedFilter === 'all' ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setSelectedFilter('all')}
                >
                  All
                </Button>
                <Button
                  variant={selectedFilter === 'active' ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setSelectedFilter('active')}
                >
                  Active
                </Button>
                <Button
                  variant={selectedFilter === 'inactive' ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setSelectedFilter('inactive')}
                >
                  Inactive
                </Button>
              </div>
            </div>

            {/* Users List */}
            <div className="space-y-4">
              {filteredUsers.length === 0 ? (
                <div className="text-center py-8">
                  <Users className="mx-auto h-12 w-12 text-gray-400 mb-4" />
                  <h3 className="text-lg font-semibold mb-2">No users found</h3>
                  <p className="text-muted-foreground">
                    {searchTerm ? 'Try adjusting your search criteria.' : 'No users match the selected filter.'}
                  </p>
                </div>
              ) : (
                filteredUsers.map((user) => (
                  <div key={user.id} className="border rounded-lg p-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-4">
                        <div className="w-10 h-10 rounded-full bg-muted flex items-center justify-center">
                          <Users className="h-5 w-5 text-muted-foreground" />
                        </div>
                        
                        <div>
                          <h3 className="font-semibold">
                            {user.firstName} {user.lastName}
                          </h3>
                          <p className="text-sm text-muted-foreground">@{user.username}</p>
                          <p className="text-sm text-muted-foreground">{user.email}</p>
                        </div>
                      </div>
                      
                      <div className="flex items-center space-x-4">
                        <div className="text-right">
                          <div className="flex items-center space-x-2 mb-1">
                            <Trophy className="h-4 w-4 text-yellow-600" />
                            <span className="text-sm font-medium">{user.totalPoints} pts</span>
                          </div>
                          <div className="flex items-center space-x-2 mb-1">
                            <Award className="h-4 w-4 text-purple-600" />
                            <span className="text-sm">{user.badgeCount} badges</span>
                          </div>
                          <div className="text-xs text-muted-foreground">
                            {user.completedQuests} quests completed
                          </div>
                        </div>
                        
                        <div className="text-right">
                          <Badge variant={user.isActive ? "default" : "secondary"}>
                            {user.isActive ? 'Active' : 'Inactive'}
                          </Badge>
                          <div className="text-xs text-muted-foreground mt-1">
                            Last seen: {formatTimeAgo(user.lastActive)}
                          </div>
                          <div className="text-xs text-muted-foreground">
                            Joined: {user.joinedAt.toLocaleDateString()}
                          </div>
                        </div>
                        
                        <div className="flex space-x-2">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleEditUser(user)}
                          >
                            <Edit className="h-4 w-4 mr-1" />
                            Edit
                          </Button>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => toggleUserStatus(user.id)}
                          >
                            {user.isActive ? 'Deactivate' : 'Activate'}
                          </Button>
                        </div>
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