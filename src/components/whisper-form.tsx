'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormMessage } from '@/components/ui/form';
import { Loader2, Send, Sparkles, Wand2 } from 'lucide-react';
import { sendWhisper } from '@/actions/whispers';
import { getWhisperSuggestions } from '@/actions/ai';
import { motion, AnimatePresence } from 'framer-motion';

const whisperSchema = z.object({
  message: z.string().min(1, 'Whisper cannot be empty.').max(500, 'Whisper is too long.'),
});

const HeartIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M19.5 12.572l-7.5 7.428l-7.5-7.428a5 5 0 1 1 7.5-6.566a5 5 0 1 1 7.5 6.572"/>
  </svg>
);

export default function WhisperForm({ recipientUid }: { recipientUid: string }) {
  const [loading, setLoading] = useState(false);
  const [isSent, setIsSent] = useState(false);
  const [prompts, setPrompts] = useState<string[]>([]);
  const [promptsLoading, setPromptsLoading] = useState(false);
  
  const form = useForm<z.infer<typeof whisperSchema>>({
    resolver: zodResolver(whisperSchema),
    defaultValues: { message: '' },
  });

  const handleGeneratePrompts = async () => {
    setPromptsLoading(true);
    const result = await getWhisperSuggestions();
    if (result.suggestions) {
      setPrompts(result.suggestions);
    }
    setPromptsLoading(false);
  };
  
  const onSubmit = async (values: z.infer<typeof whisperSchema>) => {
    setLoading(true);
    const result = await sendWhisper({ ...values, recipientUid });
    if (result.success) {
      setIsSent(true);
    }
    setLoading(false);
  };

  if (isSent) {
    return (
      <Card className="bg-card/50 backdrop-blur-sm border-border/20 text-center p-8">
        <motion.div initial={{ scale: 0.5, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}>
            <div className="relative w-24 h-24 mx-auto mb-4">
            {[...Array(15)].map((_, i) => (
                <HeartIcon key={i} className="absolute text-accent" style={{ 
                    top: `${Math.random() * 100}%`,
                    left: `${Math.random() * 100}%`,
                    transform: `scale(${Math.random() * 0.5 + 0.5})`,
                    animation: `float-up 2s ${i * 0.1}s ease-out forwards`,
                    opacity: 0,
                }} />
            ))}
            <style jsx>{`
            @keyframes float-up {
                to {
                    transform: translateY(-50px) scale(0);
                    opacity: 1;
                }
            }
            `}</style>
          <Send className="w-24 h-24 text-primary" />
          </div>
          <h2 className="text-2xl font-headline">Whisper Sent!</h2>
          <p className="text-muted-foreground mt-2">Your anonymous message is on its way.</p>
          <Button onClick={() => {setIsSent(false); form.reset();}} className="mt-6">Send Another</Button>
        </motion.div>
      </Card>
    );
  }

  return (
    <Card className="bg-card/50 backdrop-blur-sm border-border/20">
      <CardContent className="p-6">
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <FormField
              control={form.control}
              name="message"
              render={({ field }) => (
                <FormItem>
                  <FormControl>
                    <Textarea
                      placeholder="Send an anonymous whisper... 💌"
                      className="resize-none h-36 text-lg"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <div className="flex flex-col sm:flex-row gap-2">
              <Button type="button" variant="outline" onClick={handleGeneratePrompts} disabled={promptsLoading} className="flex-1">
                {promptsLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Wand2 className="mr-2 h-4 w-4" />}
                Suggest a prompt
              </Button>
              <Button type="submit" disabled={loading} className="flex-1">
                {loading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Send className="mr-2 h-4 w-4" />}
                Send Whisper
              </Button>
            </div>
          </form>
        </Form>
        <AnimatePresence>
            {prompts.length > 0 && (
                <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} className="mt-4 space-y-2">
                    <h4 className="font-semibold text-sm flex items-center gap-2 text-muted-foreground"><Sparkles className="w-4 h-4 text-accent" /> Try one of these:</h4>
                    <div className="flex flex-wrap gap-2">
                    {prompts.map((prompt, i) => (
                        <Button key={i} variant="secondary" size="sm" onClick={() => form.setValue('message', prompt)}>
                            {prompt}
                        </Button>
                    ))}
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
      </CardContent>
    </Card>
  );
}
