'use client'

import { AdminLayout } from '@/components/layout/admin-layout'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { BarChart3, ArrowLeft } from 'lucide-react'
import { useRouter } from 'next/navigation'

export default function AdminAnalyticsPage() {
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
            <h1 className="text-3xl font-bold">Analytics</h1>
            <p className="text-muted-foreground">
              Platform analytics and insights dashboard.
            </p>
          </div>
        </div>

        <div className="flex flex-col items-center justify-center min-h-[400px] text-center space-y-6">
          <div className="rounded-full bg-muted p-6">
            <BarChart3 className="h-16 w-16 text-muted-foreground" />
          </div>
          
          <div className="space-y-2 max-w-md">
            <h2 className="text-2xl font-semibold">Analytics Dashboard Coming Soon</h2>
            <p className="text-muted-foreground">
              We're working on comprehensive analytics to help you understand user engagement, quest completion rates, and platform performance.
            </p>
          </div>
          
          <Card className="w-full max-w-2xl">
            <CardHeader>
              <CardTitle>Planned Features</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <h4 className="font-medium">User Analytics</h4>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li>• Registration trends</li>
                    <li>• User engagement metrics</li>
                    <li>• Activity heatmaps</li>
                    <li>• Retention rates</li>
                  </ul>
                </div>
                
                <div className="space-y-2">
                  <h4 className="font-medium">Quest Analytics</h4>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li>• Completion rates</li>
                    <li>• Popular quests</li>
                    <li>• Success rates by difficulty</li>
                    <li>• Time to completion</li>
                  </ul>
                </div>
                
                <div className="space-y-2">
                  <h4 className="font-medium">Platform Metrics</h4>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li>• Daily active users</li>
                    <li>• Points distribution</li>
                    <li>• Badge rarity statistics</li>
                    <li>• Submission volume</li>
                  </ul>
                </div>
                
                <div className="space-y-2">
                  <h4 className="font-medium">Reports</h4>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li>• Exportable data</li>
                    <li>• Custom date ranges</li>
                    <li>• Automated reports</li>
                    <li>• Performance insights</li>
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