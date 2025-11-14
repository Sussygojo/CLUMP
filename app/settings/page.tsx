'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { Separator } from '@/components/ui/separator';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { ThemeToggle } from '@/components/theme-toggle';
import { Plus, Trash2, Globe } from 'lucide-react';
import { toast } from 'sonner';

export default function SettingsPage() {
  const [competitors, setCompetitors] = useState([
    { name: 'TechCorp Analytics', url: 'https://techcorp.example.com' },
  ]);
  const [newCompetitor, setNewCompetitor] = useState({ name: '', url: '' });

  const addCompetitor = () => {
    if (newCompetitor.name && newCompetitor.url) {
      setCompetitors([...competitors, newCompetitor]);
      setNewCompetitor({ name: '', url: '' });
      toast.success('Competitor added successfully');
    }
  };

  const removeCompetitor = (index: number) => {
    setCompetitors(competitors.filter((_, i) => i !== index));
    toast.success('Competitor removed');
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Settings</h1>
        <p className="text-muted-foreground mt-2">
          Manage your monitoring preferences and competitor configurations
        </p>
      </div>

      <Tabs defaultValue="competitors" className="space-y-6">
        <TabsList>
          <TabsTrigger value="competitors">Competitors</TabsTrigger>
          <TabsTrigger value="notifications">Notifications</TabsTrigger>
          <TabsTrigger value="appearance">Appearance</TabsTrigger>
        </TabsList>

        <TabsContent value="competitors" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Add New Competitor</CardTitle>
              <CardDescription>
                Monitor a new competitor's activities and updates
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="competitor-name">Company Name</Label>
                  <Input
                    id="competitor-name"
                    placeholder="e.g., Acme Corp"
                    value={newCompetitor.name}
                    onChange={(e) =>
                      setNewCompetitor({ ...newCompetitor, name: e.target.value })
                    }
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="competitor-url">Website URL</Label>
                  <Input
                    id="competitor-url"
                    placeholder="https://example.com"
                    value={newCompetitor.url}
                    onChange={(e) =>
                      setNewCompetitor({ ...newCompetitor, url: e.target.value })
                    }
                  />
                </div>
              </div>
              <Button onClick={addCompetitor}>
                <Plus className="h-4 w-4 mr-2" />
                Add Competitor
              </Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Monitored Competitors</CardTitle>
              <CardDescription>
                Currently tracking {competitors.length} competitor(s)
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {competitors.map((competitor, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between p-4 border rounded-lg"
                  >
                    <div className="flex-1">
                      <h4 className="font-medium">{competitor.name}</h4>
                      <div className="flex items-center gap-1 text-sm text-muted-foreground mt-1">
                        <Globe className="h-3 w-3" />
                        {competitor.url}
                      </div>
                    </div>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => removeCompetitor(index)}
                    >
                      <Trash2 className="h-4 w-4 text-destructive" />
                    </Button>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Monitoring Sources</CardTitle>
              <CardDescription>
                Configure which sources to monitor for competitor updates
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-4">
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label htmlFor="pricing-pages">Pricing Pages</Label>
                    <p className="text-sm text-muted-foreground">
                      Monitor pricing changes and new plans
                    </p>
                  </div>
                  <Switch id="pricing-pages" defaultChecked />
                </div>
                <Separator />
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label htmlFor="blog-posts">Blog & News</Label>
                    <p className="text-sm text-muted-foreground">
                      Track announcements and content updates
                    </p>
                  </div>
                  <Switch id="blog-posts" defaultChecked />
                </div>
                <Separator />
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label htmlFor="social-media">Social Media</Label>
                    <p className="text-sm text-muted-foreground">
                      Monitor campaigns and engagement
                    </p>
                  </div>
                  <Switch id="social-media" defaultChecked />
                </div>
                <Separator />
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label htmlFor="product-pages">Product Pages</Label>
                    <p className="text-sm text-muted-foreground">
                      Track feature releases and updates
                    </p>
                  </div>
                  <Switch id="product-pages" defaultChecked />
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="notifications" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Notification Preferences</CardTitle>
              <CardDescription>
                Choose how and when you want to be notified
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label htmlFor="email-notifications">Email Notifications</Label>
                  <p className="text-sm text-muted-foreground">
                    Receive updates via email
                  </p>
                </div>
                <Switch id="email-notifications" defaultChecked />
              </div>
              <Separator />
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label htmlFor="high-priority">High Priority Only</Label>
                  <p className="text-sm text-muted-foreground">
                    Only notify for high-impact updates
                  </p>
                </div>
                <Switch id="high-priority" />
              </div>
              <Separator />
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label htmlFor="daily-digest">Daily Digest</Label>
                  <p className="text-sm text-muted-foreground">
                    Receive a daily summary of all updates
                  </p>
                </div>
                <Switch id="daily-digest" defaultChecked />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Alert Thresholds</CardTitle>
              <CardDescription>
                Configure when to trigger high-priority alerts
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="pricing-threshold">Pricing Change Threshold</Label>
                <Select defaultValue="10">
                  <SelectTrigger id="pricing-threshold">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="5">5% change</SelectItem>
                    <SelectItem value="10">10% change</SelectItem>
                    <SelectItem value="20">20% change</SelectItem>
                    <SelectItem value="any">Any change</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="frequency-threshold">Update Frequency Alert</Label>
                <Select defaultValue="5">
                  <SelectTrigger id="frequency-threshold">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="3">3+ updates/day</SelectItem>
                    <SelectItem value="5">5+ updates/day</SelectItem>
                    <SelectItem value="10">10+ updates/day</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="appearance" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Theme</CardTitle>
              <CardDescription>
                Customize how the application looks
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label>Color Theme</Label>
                  <p className="text-sm text-muted-foreground">
                    Choose your preferred theme
                  </p>
                </div>
                <ThemeToggle />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Display Preferences</CardTitle>
              <CardDescription>
                Adjust how information is displayed
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label htmlFor="compact-view">Compact View</Label>
                  <p className="text-sm text-muted-foreground">
                    Show more items on screen
                  </p>
                </div>
                <Switch id="compact-view" />
              </div>
              <Separator />
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label htmlFor="show-logos">Show Company Logos</Label>
                  <p className="text-sm text-muted-foreground">
                    Display competitor logos where available
                  </p>
                </div>
                <Switch id="show-logos" defaultChecked />
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
