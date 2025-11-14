import Link from 'next/link';
import { mockCompetitors, mockCompetitorTimeline } from '@/lib/mock-data';
import { Timeline } from '@/components/timeline';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { ArrowLeft, ExternalLink, Globe, Tag } from 'lucide-react';

export function generateStaticParams() {
  return mockCompetitors.map((competitor) => ({
    id: competitor.id,
  }));
}

export default function CompetitorDetailPage({ params }: { params: { id: string } }) {
  const competitor = mockCompetitors.find((c) => c.id === params.id);
  const timeline = mockCompetitorTimeline(params.id);

  if (!competitor) {
    return (
      <div className="flex items-center justify-center h-full">
        <div className="text-center">
          <h2 className="text-2xl font-bold">Competitor not found</h2>
          <p className="text-muted-foreground mt-2">
            The competitor you're looking for doesn't exist.
          </p>
          <Link href="/competitors">
            <Button className="mt-4">Back to Competitors</Button>
          </Link>
        </div>
      </div>
    );
  }

  const updates = {
    pricing: timeline.filter((u) => u.type === 'pricing'),
    campaigns: timeline.filter((u) => u.type === 'campaign'),
    releases: timeline.filter((u) => u.type === 'release'),
    announcements: timeline.filter((u) => u.type === 'announcement'),
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Link href="/competitors">
          <Button variant="ghost" size="icon">
            <ArrowLeft className="h-5 w-5" />
          </Button>
        </Link>
        <div className="flex-1">
          <div className="flex items-center gap-4">
            <Avatar className="h-16 w-16">
              <AvatarFallback className="bg-primary text-primary-foreground text-xl">
                {competitor.logo}
              </AvatarFallback>
            </Avatar>
            <div>
              <h1 className="text-3xl font-bold tracking-tight">
                {competitor.name}
              </h1>
              <div className="flex items-center gap-2 mt-2">
                <Badge
                  variant={
                    competitor.status === 'active' ? 'default' : 'secondary'
                  }
                >
                  {competitor.status}
                </Badge>
                <a
                  href={competitor.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1 text-sm text-muted-foreground hover:text-primary transition-colors"
                >
                  <Globe className="h-4 w-4" />
                  {competitor.website.replace('https://', '')}
                  <ExternalLink className="h-3 w-3" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Tag className="h-5 w-5" />
            Categories
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex gap-2 flex-wrap">
            {competitor.category.map((cat) => (
              <Badge key={cat} variant="outline">
                {cat}
              </Badge>
            ))}
          </div>
        </CardContent>
      </Card>

      <div className="grid gap-6 md:grid-cols-4">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Total Updates
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{timeline.length}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Pricing Changes
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{updates.pricing.length}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Campaigns
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{updates.campaigns.length}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Releases
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{updates.releases.length}</div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Activity Breakdown</CardTitle>
        </CardHeader>
        <CardContent>
          <Accordion type="single" collapsible className="w-full">
            <AccordionItem value="pricing">
              <AccordionTrigger>
                <div className="flex items-center gap-2">
                  Pricing Changes
                  <Badge variant="secondary">{updates.pricing.length}</Badge>
                </div>
              </AccordionTrigger>
              <AccordionContent>
                {updates.pricing.length > 0 ? (
                  <Timeline updates={updates.pricing} />
                ) : (
                  <p className="text-sm text-muted-foreground py-4">
                    No pricing changes detected
                  </p>
                )}
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="campaigns">
              <AccordionTrigger>
                <div className="flex items-center gap-2">
                  Marketing Campaigns
                  <Badge variant="secondary">{updates.campaigns.length}</Badge>
                </div>
              </AccordionTrigger>
              <AccordionContent>
                {updates.campaigns.length > 0 ? (
                  <Timeline updates={updates.campaigns} />
                ) : (
                  <p className="text-sm text-muted-foreground py-4">
                    No campaigns detected
                  </p>
                )}
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="releases">
              <AccordionTrigger>
                <div className="flex items-center gap-2">
                  Product Releases
                  <Badge variant="secondary">{updates.releases.length}</Badge>
                </div>
              </AccordionTrigger>
              <AccordionContent>
                {updates.releases.length > 0 ? (
                  <Timeline updates={updates.releases} />
                ) : (
                  <p className="text-sm text-muted-foreground py-4">
                    No releases detected
                  </p>
                )}
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="announcements">
              <AccordionTrigger>
                <div className="flex items-center gap-2">
                  Announcements
                  <Badge variant="secondary">{updates.announcements.length}</Badge>
                </div>
              </AccordionTrigger>
              <AccordionContent>
                {updates.announcements.length > 0 ? (
                  <Timeline updates={updates.announcements} />
                ) : (
                  <p className="text-sm text-muted-foreground py-4">
                    No announcements detected
                  </p>
                )}
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Complete Timeline</CardTitle>
        </CardHeader>
        <CardContent>
          {timeline.length > 0 ? (
            <Timeline updates={timeline} />
          ) : (
            <p className="text-muted-foreground">No activity recorded yet</p>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
