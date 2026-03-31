'use server';

import { generateWhisperPrompts } from '@/ai/flows/generate-whisper-prompts';

export async function getWhisperSuggestions() {
  try {
    const result = await generateWhisperPrompts({});
    return { suggestions: result.suggestions };
  } catch (error) {
    console.error('AI suggestion generation failed:', error);
    return { suggestions: [], error: 'Could not generate suggestions.' };
  }
}
