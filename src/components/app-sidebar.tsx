'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Home,
  Inbox,
  Link2,
  User as UserIcon,
  LogOut,
  Sparkles,
} from 'lucide-react';
import { useAuth } from '@/hooks/use-auth';
import { signOutUser } from '@/actions/auth';
import { useIsMobile } from '@/hooks/use-mobile';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const navItems = [
  { href: '/dashboard', icon: Home, label: 'Dashboard' },
  { href: '/inbox', icon: Inbox, label: 'Inbox' },
  { href: '/my-link', icon: Link2, label: 'My Link' },
  { href: '/profile', icon: UserIcon, label: 'Profile' },
];

const defaultAvatar = PlaceHolderImages.find(img => img.id === 'default-avatar');

export default function AppSidebar() {
  const { user, loading } = useAuth();
  const isMobile = useIsMobile();
  const pathname = usePathname();

  const handleSignOut = async () => {
    await signOutUser();
  };
  
  if (loading) return null;

  if (isMobile) {
    return (
      <div className="fixed bottom-0 left-0 right-0 bg-card/80 backdrop-blur-lg border-t z-50">
        <div className="flex justify-around items-center h-16">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link href={item.href} key={item.href} className="flex flex-col items-center justify-center text-xs gap-1">
                <item.icon className={`w-6 h-6 ${isActive ? 'text-accent' : 'text-muted-foreground'}`} />
                <span className={isActive ? 'text-accent' : 'text-muted-foreground'}>{item.label}</span>
              </Link>
            );
          })}
        </div>
      </div>
    );
  }

  return (
    <aside className="fixed top-0 left-0 h-full w-64 bg-card/30 backdrop-blur-lg border-r z-20 flex flex-col p-4">
      <div className="flex items-center gap-2 p-4 mb-4">
        <Sparkles className="w-8 h-8 text-accent" />
        <h1 className="font-headline text-2xl font-bold">Whisper Weaver</h1>
      </div>
      <nav className="flex-1">
        <ul>
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={`flex items-center gap-3 p-3 my-1 rounded-lg transition-colors text-lg ${
                    isActive
                      ? 'bg-primary/20 text-accent font-semibold'
                      : 'text-foreground hover:bg-primary/10'
                  }`}
                >
                  <item.icon className="w-6 h-6" />
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
      <div className="mt-auto">
        <div className="p-2 border-t">
          <div className="flex items-center gap-3">
            <Avatar>
              <AvatarImage src={user?.photoURL ?? defaultAvatar?.imageUrl} alt={user?.displayName ?? 'User'} />
              <AvatarFallback>{user?.displayName?.charAt(0) ?? 'U'}</AvatarFallback>
            </Avatar>
            <div className="flex-1 overflow-hidden">
              <p className="font-semibold truncate">{user?.displayName}</p>
              <p className="text-sm text-muted-foreground truncate">@{user?.username}</p>
            </div>
            <Button variant="ghost" size="icon" onClick={handleSignOut}>
              <LogOut className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </div>
    </aside>
  );
}
