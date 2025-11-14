import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { CompetitorUpdate } from '@/lib/mock-data';
import { Calendar, ExternalLink } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';

interface UpdateCardProps {
  update: CompetitorUpdate;
}

const typeColors = {
  pricing: 'bg-blue-500/10 text-blue-700 dark:text-blue-400',
  campaign: 'bg-green-500/10 text-green-700 dark:text-green-400',
  release: 'bg-orange-500/10 text-orange-700 dark:text-orange-400',
  announcement: 'bg-purple-500/10 text-purple-700 dark:text-purple-400',
};

const severityColors = {
  high: 'bg-red-500/10 text-red-700 dark:text-red-400 border-red-200 dark:border-red-900',
  medium: 'bg-yellow-500/10 text-yellow-700 dark:text-yellow-400 border-yellow-200 dark:border-yellow-900',
  low: 'bg-gray-500/10 text-gray-700 dark:text-gray-400 border-gray-200 dark:border-gray-700',
};

export function UpdateCard({ update }: UpdateCardProps) {
  return (
    <Card className="transition-shadow hover:shadow-md">
      <CardHeader>
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1 space-y-2">
            <div className="flex items-center gap-2 flex-wrap">
              <Badge variant="outline" className={typeColors[update.type]}>
                {update.type}
              </Badge>
              <Badge variant="outline" className={severityColors[update.severity]}>
                {update.severity}
              </Badge>
            </div>
            <CardTitle className="text-base">{update.title}</CardTitle>
            <div className="text-sm text-muted-foreground font-medium">
              {update.competitorName}
            </div>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-3">
        <p className="text-sm text-muted-foreground">{update.description}</p>
        <div className="flex items-center justify-between text-xs text-muted-foreground">
          <div className="flex items-center gap-1">
            <Calendar className="h-3 w-3" />
            {formatDistanceToNow(new Date(update.date), { addSuffix: true })}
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
      </CardContent>
    </Card>
  );
}
