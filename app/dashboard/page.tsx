'use client';

import { useState } from 'react';
import { UpdateCard } from '@/components/update-card';
import { TrendChart } from '@/components/trend-chart';
import { AlertCard } from '@/components/alert-card';
import {
  mockUpdates,
  mockTrendData,
  type CompetitorUpdate,
} from '@/lib/mock-data';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { TrendingUp, AlertCircle, Activity } from 'lucide-react';

export default function DashboardPage() {
  const [filter, setFilter] = useState<string>('all');

  const filteredUpdates = mockUpdates.filter((update) => {
    if (filter === 'all') return true;
    return update.type === filter;
  });

  const highImpactAlerts = mockUpdates.filter(
    (update) => update.severity === 'high'
  );

  const totalUpdates = mockUpdates.length;
  const highImpactCount = highImpactAlerts.length;
  const last24Hours = mockUpdates.filter(
    (update) =>
      new Date(update.date).getTime() > Date.now() - 24 * 60 * 60 * 1000
  ).length;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
        <p className="text-muted-foreground mt-2">
          Monitor competitor activities and market trends in real-time
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Updates</CardTitle>
            <Activity className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalUpdates}</div>
            <p className="text-xs text-muted-foreground">Last 7 days</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">High Impact</CardTitle>
            <AlertCircle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{highImpactCount}</div>
            <p className="text-xs text-muted-foreground">Require attention</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Recent Activity</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{last24Hours}</div>
            <p className="text-xs text-muted-foreground">Last 24 hours</p>
          </CardContent>
        </Card>
      </div>

      <TrendChart data={mockTrendData} />

      {highImpactAlerts.length > 0 && (
        <div>
          <h2 className="text-xl font-semibold mb-4">High Impact Alerts</h2>
          <div className="grid gap-4">
            {highImpactAlerts.slice(0, 3).map((alert) => (
              <AlertCard key={alert.id} update={alert} />
            ))}
          </div>
        </div>
      )}

      <div>
        <h2 className="text-xl font-semibold mb-4">Recent Updates</h2>
        <Tabs value={filter} onValueChange={setFilter}>
          <TabsList>
            <TabsTrigger value="all">All</TabsTrigger>
            <TabsTrigger value="pricing">Pricing</TabsTrigger>
            <TabsTrigger value="campaign">Campaign</TabsTrigger>
            <TabsTrigger value="release">Release</TabsTrigger>
            <TabsTrigger value="announcement">Announcement</TabsTrigger>
          </TabsList>
          <TabsContent value={filter} className="mt-6">
            <div className="grid gap-4 md:grid-cols-2">
              {filteredUpdates.map((update) => (
                <UpdateCard key={update.id} update={update} />
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
