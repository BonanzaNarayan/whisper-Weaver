import { getDocs, collection, query, where, limit } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { notFound } from 'next/navigation';
import WhisperForm from '@/components/whisper-form';
import BackgroundParticles from '@/components/background-particles';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { AppUser } from '@/types';

async function getUserData(username: string): Promise<AppUser | null> {
  const usersRef = collection(db, 'users');
  const q = query(usersRef, where('username', '==', username), limit(1));
  const querySnapshot = await getDocs(q);

  if (querySnapshot.empty) {
    return null;
  }
  const userDoc = querySnapshot.docs[0];
  return { uid: userDoc.id, ...userDoc.data() } as AppUser;
}

export default async function WhisperPage({ params }: { params: { username: string } }) {
  const user = await getUserData(params.username);

  if (!user) {
    notFound();
  }

  return (
    <div className="relative min-h-screen flex items-center justify-center p-4">
      <BackgroundParticles />
      <div className="z-10 w-full max-w-2xl text-center">
        <div className="flex flex-col items-center mb-6">
          <Avatar className="w-24 h-24 mb-4 border-4 border-accent shadow-lg">
            <AvatarImage src={user.photoURL} alt={user.displayName} />
            <AvatarFallback>{user.displayName.charAt(0).toUpperCase()}</AvatarFallback>
          </Avatar>
          <h1 className="text-3xl font-headline text-glow">
            @{user.username}&apos;s Whisper Box
          </h1>
          <p className="text-muted-foreground mt-1">Send them an anonymous message!</p>
        </div>
        <WhisperForm recipientUid={user.uid} />
      </div>
    </div>
  );
}
