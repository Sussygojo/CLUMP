import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Badge } from '@/components/ui/badge';
import { CompetitorUpdate } from '@/lib/mock-data';
import { AlertCircle, TrendingUp, DollarSign, Megaphone } from 'lucide-react';

interface AlertCardProps {
  update: CompetitorUpdate;
}

const icons = {
  pricing: DollarSign,
  campaign: Megaphone,
  release: TrendingUp,
  announcement: AlertCircle,
};

export function AlertCard({ update }: AlertCardProps) {
  const Icon = icons[update.type];

  return (
    <Alert className={update.severity === 'high' ? 'border-red-500/50' : ''}>
      <Icon className="h-4 w-4" />
      <AlertTitle className="flex items-center gap-2 flex-wrap">
        {update.title}
        <Badge variant={update.severity === 'high' ? 'destructive' : 'secondary'} className="text-xs">
          {update.severity}
        </Badge>
      </AlertTitle>
      <AlertDescription className="mt-2">
        <div className="space-y-1">
          <div className="text-sm font-medium">{update.competitorName}</div>
          <div className="text-sm">{update.description}</div>
        </div>
      </AlertDescription>
    </Alert>
  );
}
