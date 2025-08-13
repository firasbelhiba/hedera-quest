'use client'

import { AdminLayout } from '@/components/layout/admin-layout'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Settings, ArrowLeft } from 'lucide-react'
import { useRouter } from 'next/navigation'

export default function AdminSettingsPage() {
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
            <h1 className="text-3xl font-bold">Platform Settings</h1>
            <p className="text-muted-foreground">
              Configure platform settings and preferences.
            </p>
          </div>
        </div>

        <div className="flex flex-col items-center justify-center min-h-[400px] text-center space-y-6">
          <div className="rounded-full bg-muted p-6">
            <Settings className="h-16 w-16 text-muted-foreground" />
          </div>
          
          <div className="space-y-2 max-w-md">
            <h2 className="text-2xl font-semibold">Platform Settings Coming Soon</h2>
            <p className="text-muted-foreground">
              We're building comprehensive settings management to help you configure the platform according to your needs.
            </p>
          </div>
          
          <Card className="w-full max-w-2xl">
            <CardHeader>
              <CardTitle>Planned Features</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <h4 className="font-medium">General Settings</h4>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li>• Platform name & branding</li>
                    <li>• Logo and theme colors</li>
                    <li>• Contact information</li>
                    <li>• Timezone settings</li>
                  </ul>
                </div>
                
                <div className="space-y-2">
                  <h4 className="font-medium">Quest Settings</h4>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li>• Point value ranges</li>
                    <li>• Difficulty scales</li>
                    <li>• Auto-approval rules</li>
                    <li>• Submission deadlines</li>
                  </ul>
                </div>
                
                <div className="space-y-2">
                  <h4 className="font-medium">User Management</h4>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li>• Registration settings</li>
                    <li>• Email verification</li>
                    <li>• Profile requirements</li>
                    <li>• User permissions</li>
                  </ul>
                </div>
                
                <div className="space-y-2">
                  <h4 className="font-medium">Notifications</h4>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li>• Email notifications</li>
                    <li>• In-app notifications</li>
                    <li>• Webhook settings</li>
                    <li>• Alert preferences</li>
                  </ul>
                </div>
                
                <div className="space-y-2">
                  <h4 className="font-medium">Security</h4>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li>• Password policies</li>
                    <li>• Session management</li>
                    <li>• API key management</li>
                    <li>• Rate limiting</li>
                  </ul>
                </div>
                
                <div className="space-y-2">
                  <h4 className="font-medium">Integrations</h4>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li>• Supabase configuration</li>
                    <li>• External APIs</li>
                    <li>• Social media links</li>
                    <li>• Discord integration</li>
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