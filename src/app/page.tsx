import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowRight, Lock, MessageCircle, Share2, Sparkles } from 'lucide-react';
import BackgroundParticles from '@/components/background-particles';

export default function LandingPage() {
  const features = [
    {
      icon: <Share2 className="w-8 h-8 text-accent" />,
      title: 'Share Your Link',
      description: 'Get a unique, personal link to share anywhere.',
    },
    {
      icon: <Lock className="w-8 h-8 text-accent" />,
      title: 'Receive Anonymously',
      description: 'Friends and followers can send you secret messages.',
    },
    {
      icon: <MessageCircle className="w-8 h-8 text-accent" />,
      title: 'View Your Whispers',
      description: 'See what people have to say in your private inbox.',
    },
  ];

  return (
    <div className="relative min-h-screen w-full overflow-hidden">
      <BackgroundParticles />
      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen text-center text-foreground p-4">
        <header className="absolute top-0 left-0 right-0 p-4 flex justify-between items-center">
          <Link href="/" className="font-headline text-2xl font-bold text-glow">
            Whisper Weaver
          </Link>
          <Button asChild variant="ghost">
            <Link href="/login">Login</Link>
          </Button>
        </header>

        <main className="flex flex-col items-center justify-center flex-grow">
          <Sparkles className="w-16 h-16 text-accent animate-pulse" />
          <h1 className="font-headline text-5xl md:text-7xl font-bold mt-4 text-glow">
            Weave Your Web of Whispers
          </h1>
          <p className="mt-4 max-w-2xl text-lg md:text-xl text-muted-foreground">
            Create your own special link, share it with the world, and receive anonymous messages, confessions, and compliments. What secrets will you uncover?
          </p>
          <div className="mt-8">
            <Button asChild size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90 rounded-full text-lg px-8 py-6 shadow-lg shadow-accent/20 transition-transform transform hover:scale-105">
              <Link href="/login">
                Create My Whisper Link <ArrowRight className="ml-2 w-5 h-5" />
              </Link>
            </Button>
          </div>
        </main>

        <section className="w-full max-w-5xl mx-auto py-16">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <Card key={index} className="bg-card/50 backdrop-blur-sm border-border/20">
                <CardHeader className="items-center">
                  <div className="p-4 bg-primary/20 rounded-full mb-4">{feature.icon}</div>
                  <CardTitle className="font-headline text-2xl">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        <footer className="w-full py-6 text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} Whisper Weaver. All rights reserved.</p>
        </footer>
      </div>
    </div>
  );
}
