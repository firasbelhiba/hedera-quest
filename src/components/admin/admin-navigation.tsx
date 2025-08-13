'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { 
  Users, 
  Trophy, 
  ClipboardCheck, 
  BarChart3, 
  Settings, 
  FileText,
  Shield,
  Home,
  Calendar
} from 'lucide-react'

const navigationItems = [
  {
    href: '/admin',
    label: 'Dashboard',
    icon: Home,
    description: 'Overview and statistics'
  },
  {
    href: '/admin/users',
    label: 'User Management',
    icon: Users,
    description: 'Manage user accounts'
  },
  {
    href: '/admin/quests',
    label: 'Quest Management',
    icon: Trophy,
    description: 'Create and manage quests'
  },
  {
    href: '/admin/submissions',
    label: 'Submission Review',
    icon: ClipboardCheck,
    description: 'Review quest submissions',
    badge: '12' // This would be dynamic
  },
  {
    href: '/admin/events',
    label: 'Event Management',
    icon: Calendar,
    description: 'Manage events and schedules'
  },
  {
    href: '/admin/analytics',
    label: 'Analytics',
    icon: BarChart3,
    description: 'Platform analytics'
  },
  {
    href: '/admin/content',
    label: 'Content Management',
    icon: FileText,
    description: 'Manage badges and content'
  },
  {
    href: '/admin/settings',
    label: 'Settings',
    icon: Settings,
    description: 'Platform settings'
  }
]

export function AdminNavigation() {
  const pathname = usePathname()

  return (
    <div className="space-y-2">
      <div className="flex items-center space-x-2 mb-6">
        <Shield className="h-6 w-6 text-blue-600" />
        <span className="font-bold text-lg">Admin Panel</span>
      </div>
      
      {navigationItems.map((item) => {
        const Icon = item.icon
        const isActive = pathname === item.href
        
        return (
          <Link key={item.href} href={item.href}>
            <Card className={`cursor-pointer transition-colors hover:bg-gray-50 ${
              isActive ? 'bg-blue-50 border-blue-200' : ''
            }`}>
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <Icon className={`h-5 w-5 ${isActive ? 'text-blue-600' : 'text-gray-600'}`} />
                    <div>
                      <div className={`font-medium ${isActive ? 'text-blue-900' : 'text-gray-900'}`}>
                        {item.label}
                      </div>
                      <div className="text-sm text-gray-500">
                        {item.description}
                      </div>
                    </div>
                  </div>
                  
                  {item.badge && (
                    <Badge variant="secondary">
                      {item.badge}
                    </Badge>
                  )}
                </div>
              </CardContent>
            </Card>
          </Link>
        )
      })}
    </div>
  )
}