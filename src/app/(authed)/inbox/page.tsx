import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { MessageCircle } from "lucide-react";

export default function InboxPage() {
  return (
    <div className="p-4 md:p-8 space-y-8">
      <div>
        <h1 className="text-3xl font-headline text-glow">Your Inbox</h1>
        <p className="text-muted-foreground">All the secret whispers you&apos;ve received.</p>
      </div>
      
      <Card className="bg-card/50 backdrop-blur-sm border-border/20">
        <CardHeader>
          <CardTitle>Whispers</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col items-center justify-center text-center p-8 border-2 border-dashed rounded-lg">
            <MessageCircle className="w-16 h-16 text-muted-foreground mb-4" />
            <h3 className="text-xl font-semibold">It's quiet in here...</h3>
            <p className="text-muted-foreground">Share your link to start receiving anonymous whispers!</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
