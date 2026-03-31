'use client';

import { useAuth } from '@/hooks/use-auth';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Copy, Users, MessageSquare, BarChart } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { Skeleton } from '@/components/ui/skeleton';

export default function DashboardPage() {
  const { user, loading } = useAuth();
  const { toast } = useToast();
  
  const whisperLink = user ? `${window.location.origin}/whisper/${user.username}` : '';

  const copyLink = () => {
    navigator.clipboard.writeText(whisperLink);
    toast({
      title: 'Copied to clipboard!',
      description: 'Your whisper link is ready to be shared.',
    });
  };

  const StatCard = ({ icon, title, value, isLoading }: { icon: React.ReactNode, title: string, value: string | number, isLoading: boolean }) => (
    <Card className="bg-card/50 backdrop-blur-sm border-border/20">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium">{title}</CardTitle>
        {icon}
      </CardHeader>
      <CardContent>
        {isLoading ? <Skeleton className="h-8 w-24" /> : <div className="text-2xl font-bold">{value}</div>}
      </CardContent>
    </Card>
  );

  return (
    <div className="p-4 md:p-8 space-y-8">
      <div>
        {loading ? (
          <Skeleton className="h-10 w-64" />
        ) : (
          <h1 className="text-3xl font-headline text-glow">
            Welcome back, {user?.displayName}!
          </h1>
        )}
        <p className="text-muted-foreground">Here&apos;s a summary of your whispers.</p>
      </div>

      <Card className="bg-card/50 backdrop-blur-sm border-border/20">
        <CardHeader>
          <CardTitle className="font-headline">Your Whisper Link</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col md:flex-row items-start md:items-center gap-4">
          {loading ? (
            <Skeleton className="h-10 flex-1" />
          ) : (
            <div className="flex-1 w-full p-2 bg-background rounded-md border text-sm md:text-base break-all">
              {whisperLink}
            </div>
          )}
          <Button onClick={copyLink} disabled={loading}>
            <Copy className="mr-2 h-4 w-4" /> Copy Link
          </Button>
        </CardContent>
      </Card>

      <div className="grid gap-4 md:grid-cols-3">
        <StatCard icon={<MessageSquare className="h-4 w-4 text-muted-foreground" />} title="Total Whispers" value={0} isLoading={loading} />
        <StatCard icon={<Users className="h-4 w-4 text-muted-foreground" />} title="Unread Whispers" value={0} isLoading={loading} />
        <StatCard icon={<BarChart className="h-4 w-4 text-muted-foreground" />} title="Most Active Day" value="-" isLoading={loading} />
      </div>

       <Card className="bg-card/50 backdrop-blur-sm border-border/20">
        <CardHeader>
          <CardTitle className="font-headline">Share on Social Media</CardTitle>
        </CardHeader>
        <CardContent>
            <p className="text-muted-foreground mb-4">Add your link to your Instagram story or bio!</p>
            <div className="space-y-2">
                <p className="font-semibold">Caption ideas:</p>
                <p className="p-3 bg-background rounded-md border text-sm">"ask me anything 👀"</p>
                <p className="p-3 bg-background rounded-md border text-sm">"send me anonymous confessions 🤫"</p>
                <p className="p-3 bg-background rounded-md border text-sm">"what's something you've always wanted to tell me?"</p>
            </div>
        </CardContent>
      </Card>
    </div>
  );
}
