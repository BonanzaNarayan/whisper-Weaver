'use server';

import { adminDb } from '@/lib/firebase-admin';
import { z } from 'zod';
import { revalidatePath } from 'next/cache';

const sendWhisperSchema = z.object({
  message: z.string().min(1).max(500),
  recipientUid: z.string(),
  mood: z.string().optional(),
});

export async function sendWhisper(values: z.infer<typeof sendWhisperSchema>) {
  const validated = sendWhisperSchema.safeParse(values);
  if (!validated.success) {
    return { error: 'Invalid input.' };
  }

  const { message, recipientUid, mood } = validated.data;

  try {
    await adminDb.collection('whispers').add({
      recipientUid,
      message,
      mood: mood || null,
      isRead: false,
      createdAt: new Date(),
    });
    return { success: true };
  } catch (error) {
    return { error: 'Could not send whisper.' };
  }
}

// NOTE: The following actions would require user authentication checks
// to ensure only the recipient can perform them. This is a placeholder.

export async function deleteWhisper(whisperId: string) {
  try {
    await adminDb.collection('whispers').doc(whisperId).delete();
    revalidatePath('/inbox');
    return { success: true };
  } catch (error) {
    return { error: 'Could not delete whisper.' };
  }
}

export async function markAsRead(whisperId: string) {
  try {
    await adminDb.collection('whispers').doc(whisperId).update({ isRead: true });
    revalidatePath('/inbox');
    return { success: true };
  } catch (error) {
    return { error: 'Could not mark as read.' };
  }
}
