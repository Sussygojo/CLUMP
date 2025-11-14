import { CompetitorUpdate } from '@/lib/mock-data';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { Calendar, ExternalLink } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';

interface TimelineProps {
  updates: CompetitorUpdate[];
}

const typeColors = {
  pricing: 'bg-blue-500',
  campaign: 'bg-green-500',
  release: 'bg-orange-500',
  announcement: 'bg-purple-500',
};

export function Timeline({ updates }: TimelineProps) {
  return (
    <div className="relative">
      <div className="absolute left-4 top-0 bottom-0 w-px bg-border" />
      <div className="space-y-6">
        {updates.map((update, index) => (
          <div key={update.id} className="relative pl-10">
            <div
              className={`absolute left-2 w-4 h-4 rounded-full ${typeColors[update.type]} border-4 border-background`}
            />
            <Card>
              <CardContent className="p-4">
                <div className="space-y-3">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1 space-y-2">
                      <div className="flex items-center gap-2 flex-wrap">
                        <Badge variant="outline" className="text-xs">
                          {update.type}
                        </Badge>
                        {update.severity === 'high' && (
                          <Badge variant="destructive" className="text-xs">
                            High Impact
                          </Badge>
                        )}
                      </div>
                      <h3 className="font-semibold">{update.title}</h3>
                    </div>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    {update.description}
                  </p>
                  <div className="flex items-center justify-between text-xs text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <Calendar className="h-3 w-3" />
                      {formatDistanceToNow(new Date(update.date), {
                        addSuffix: true,
                      })}
                    </div>
                    {update.url && (
                      <a
                        href={update.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1 hover:text-primary transition-colors"
                      >
                        View source
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        ))}
      </div>
    </div>
  );
}
