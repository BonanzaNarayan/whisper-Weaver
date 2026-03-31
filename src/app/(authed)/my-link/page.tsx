'use client';

import { useAuth } from '@/hooks/use-auth';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Copy, Share2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { Skeleton } from '@/components/ui/skeleton';

export default function MyLinkPage() {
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

  const shareLink = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'Send me an anonymous whisper!',
          text: 'I\'m waiting for your secrets...',
          url: whisperLink,
        });
        toast({ title: 'Shared successfully!' });
      } catch (error) {
        toast({ variant: 'destructive', title: 'Could not share', description: 'There was an error trying to share your link.' });
      }
    } else {
        copyLink();
        toast({ title: 'Share not supported', description: 'Link copied to clipboard instead.' });
    }
  };

  return (
    <div className="p-4 md:p-8 space-y-8">
      <div>
        <h1 className="text-3xl font-headline text-glow">Your Unique Link</h1>
        <p className="text-muted-foreground">Share this link to start receiving anonymous whispers.</p>
      </div>

      <Card className="bg-card/50 backdrop-blur-sm border-border/20 max-w-2xl mx-auto text-center">
        <CardHeader>
          <CardTitle className="font-headline text-2xl">Share Your Whisper Box</CardTitle>
          <CardDescription>Anyone with this link can send you a message anonymously.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="p-4 bg-background rounded-lg border text-lg font-mono break-all">
            {loading ? <Skeleton className="h-7 w-full" /> : whisperLink}
          </div>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" onClick={copyLink} disabled={loading}>
              <Copy className="mr-2 h-5 w-5" /> Copy
            </Button>
            <Button size="lg" variant="outline" onClick={shareLink} disabled={loading}>
              <Share2 className="mr-2 h-5 w-5" /> Share
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
