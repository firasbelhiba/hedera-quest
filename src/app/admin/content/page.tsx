'use client'

import { AdminLayout } from '@/components/layout/admin-layout'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { FileText, ArrowLeft } from 'lucide-react'
import { useRouter } from 'next/navigation'

export default function AdminContentPage() {
  const router = useRouter()

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div className="flex items-center gap-4">
          <Button variant="ghost" onClick={() => router.back()}>
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back
          </Button>
          <div>
            <h1 className="text-3xl font-bold">Content Management</h1>
            <p className="text-muted-foreground">
              Manage badges, content, and platform resources.
            </p>
          </div>
        </div>

        <div className="flex flex-col items-center justify-center min-h-[400px] text-center space-y-6">
          <div className="rounded-full bg-muted p-6">
            <FileText className="h-16 w-16 text-muted-foreground" />
          </div>
          
          <div className="space-y-2 max-w-md">
            <h2 className="text-2xl font-semibold">Content Management Coming Soon</h2>
            <p className="text-muted-foreground">
              We're building comprehensive content management tools to help you manage badges, images, and platform content.
            </p>
          </div>
          
          <Card className="w-full max-w-2xl">
            <CardHeader>
              <CardTitle>Planned Features</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <h4 className="font-medium">Badge Management</h4>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li>• Upload badge images</li>
                    <li>• Edit badge properties</li>
                    <li>• Badge templates</li>
                    <li>• Rarity configuration</li>
                  </ul>
                </div>
                
                <div className="space-y-2">
                  <h4 className="font-medium">Media Library</h4>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li>• Image uploads</li>
                    <li>• File organization</li>
                    <li>• Asset optimization</li>
                    <li>• CDN integration</li>
                  </ul>
                </div>
                
                <div className="space-y-2">
                  <h4 className="font-medium">Content Templates</h4>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li>• Quest templates</li>
                    <li>• Email templates</li>
                    <li>• Notification templates</li>
                    <li>• Badge designs</li>
                  </ul>
                </div>
                
                <div className="space-y-2">
                  <h4 className="font-medium">Platform Content</h4>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li>• Static pages</li>
                    <li>• Help documentation</li>
                    <li>• Terms & privacy</li>
                    <li>• Announcements</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
          
          <div className="text-sm text-muted-foreground">
            This feature will be available in a future update.
          </div>
        </div>
      </div>
    </AdminLayout>
  )
}