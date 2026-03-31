'use client';

import { useAuth } from '@/hooks/use-auth';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { signOutUser } from '@/actions/auth';
import { LogOut } from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Skeleton } from '@/components/ui/skeleton';

export default function ProfilePage() {
  const { user, loading } = useAuth();
  const defaultAvatar = PlaceHolderImages.find(img => img.id === 'default-avatar');

  return (
    <div className="p-4 md:p-8 space-y-8">
      <div>
        <h1 className="text-3xl font-headline text-glow">Your Profile</h1>
        <p className="text-muted-foreground">Manage your account details.</p>
      </div>

      <Card className="bg-card/50 backdrop-blur-sm border-border/20 max-w-lg mx-auto">
        <CardHeader>
          <CardTitle className="font-headline">Account Information</CardTitle>
          <CardDescription>This is how others see you (well, just your username!).</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="flex items-center gap-4">
            {loading ? <Skeleton className="h-16 w-16 rounded-full" /> : (
              <Avatar className="h-16 w-16">
                <AvatarImage src={user?.photoURL ?? defaultAvatar?.imageUrl} alt={user?.displayName ?? 'User'} />
                <AvatarFallback>{user?.displayName?.charAt(0).toUpperCase() ?? 'U'}</AvatarFallback>
              </Avatar>
            )}
            <div className='flex-1'>
              {loading ? (
                <div className='space-y-2'>
                    <Skeleton className='h-5 w-32' />
                    <Skeleton className='h-4 w-40' />
                </div>
              ) : (
                <>
                    <p className="text-xl font-semibold">{user?.displayName}</p>
                    <p className="text-muted-foreground">@{user?.username}</p>
                </>
              )}
            </div>
          </div>
          
          <div className="space-y-2">
            <label className="text-sm font-medium text-muted-foreground">Email</label>
            {loading ? <Skeleton className='h-6 w-full' /> : <p className="font-semibold">{user?.email}</p>}
          </div>

          <Button variant="destructive" onClick={() => signOutUser()} className="w-full">
            <LogOut className="mr-2 h-4 w-4" /> Sign Out
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
