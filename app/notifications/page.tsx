'use client';

import { useState } from 'react';
import { mockNotifications } from '@/lib/mock-data';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import {
  AlertCircle,
  CheckCircle,
  Calendar,
  ExternalLink,
  Filter,
} from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

export default function NotificationsPage() {
  const [filter, setFilter] = useState('all');
  const [readStatus, setReadStatus] = useState<{ [key: string]: boolean }>({});

  const filteredNotifications = mockNotifications.filter((notif) => {
    if (filter === 'all') return true;
    if (filter === 'unread') return !readStatus[notif.id];
    if (filter === 'read') return readStatus[notif.id];
    return notif.severity === filter;
  });

  const toggleRead = (id: string) => {
    setReadStatus((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const markAllAsRead = () => {
    const allRead: { [key: string]: boolean } = {};
    mockNotifications.forEach((notif) => {
      allRead[notif.id] = true;
    });
    setReadStatus(allRead);
  };

  const unreadCount = mockNotifications.filter((n) => !readStatus[n.id]).length;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Notifications</h1>
          <p className="text-muted-foreground mt-2">
            Stay updated on competitor activities {unreadCount > 0 && `(${unreadCount} unread)`}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline">
                <Filter className="h-4 w-4 mr-2" />
                Filter
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-48">
              <DropdownMenuLabel>Filter by</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuRadioGroup value={filter} onValueChange={setFilter}>
                <DropdownMenuRadioItem value="all">All</DropdownMenuRadioItem>
                <DropdownMenuRadioItem value="unread">
                  Unread
                </DropdownMenuRadioItem>
                <DropdownMenuRadioItem value="read">Read</DropdownMenuRadioItem>
                <DropdownMenuSeparator />
                <DropdownMenuRadioItem value="high">
                  High Priority
                </DropdownMenuRadioItem>
                <DropdownMenuRadioItem value="medium">
                  Medium Priority
                </DropdownMenuRadioItem>
              </DropdownMenuRadioGroup>
            </DropdownMenuContent>
          </DropdownMenu>
          <Button onClick={markAllAsRead} disabled={unreadCount === 0}>
            Mark All as Read
          </Button>
        </div>
      </div>

      <div className="space-y-3">
        {filteredNotifications.length === 0 ? (
          <Card>
            <CardContent className="flex flex-col items-center justify-center py-12">
              <CheckCircle className="h-12 w-12 text-muted-foreground mb-4" />
              <h3 className="text-lg font-semibold mb-2">All caught up!</h3>
              <p className="text-sm text-muted-foreground text-center">
                No notifications match your current filter
              </p>
            </CardContent>
          </Card>
        ) : (
          filteredNotifications.map((notification) => {
            const isRead = readStatus[notification.id];
            return (
              <Card
                key={notification.id}
                className={`transition-all ${
                  isRead ? 'opacity-60' : 'border-l-4 border-l-primary'
                }`}
              >
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div
                      className={`flex-shrink-0 mt-1 ${
                        notification.severity === 'high'
                          ? 'text-red-500'
                          : 'text-yellow-500'
                      }`}
                    >
                      <AlertCircle className="h-5 w-5" />
                    </div>
                    <div className="flex-1 space-y-3">
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 flex-wrap mb-2">
                            <Badge
                              variant={
                                notification.severity === 'high'
                                  ? 'destructive'
                                  : 'default'
                              }
                            >
                              {notification.severity}
                            </Badge>
                            <Badge variant="outline">{notification.type}</Badge>
                          </div>
                          <h3 className="font-semibold text-lg">
                            {notification.title}
                          </h3>
                          <p className="text-sm text-muted-foreground mt-1">
                            {notification.competitorName}
                          </p>
                        </div>
                      </div>
                      <p className="text-sm">{notification.description}</p>
                      <Separator />
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-1 text-xs text-muted-foreground">
                          <Calendar className="h-3 w-3" />
                          {formatDistanceToNow(new Date(notification.date), {
                            addSuffix: true,
                          })}
                        </div>
                        <div className="flex items-center gap-2">
                          {notification.url && (
                            <a
                              href={notification.url}
                              target="_blank"
                              rel="noopener noreferrer"
                            >
                              <Button variant="ghost" size="sm">
                                <ExternalLink className="h-4 w-4 mr-2" />
                                View Source
                              </Button>
                            </a>
                          )}
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => toggleRead(notification.id)}
                          >
                            <CheckCircle className="h-4 w-4 mr-2" />
                            {isRead ? 'Mark Unread' : 'Mark Read'}
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })
        )}
      </div>
    </div>
  );
}
