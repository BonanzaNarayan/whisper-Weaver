'use server';
/**
 * @fileOverview A Genkit flow for generating whimsical and engaging whisper prompt suggestions.
 *
 * - generateWhisperPrompts - A function that generates whisper prompt suggestions.
 * - GenerateWhisperPromptsInput - The input type for the generateWhisperPrompts function.
 * - GenerateWhisperPromptsOutput - The return type for the generateWhisperPrompts function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const GenerateWhisperPromptsInputSchema = z
  .object({})
  .describe('No specific input is required for generating whisper prompts.');
export type GenerateWhisperPromptsInput = z.infer<
  typeof GenerateWhisperPromptsInputSchema
>;

const GenerateWhisperPromptsOutputSchema = z.object({
  suggestions: z
    .array(z.string())
    .describe('An array of whimsical and engaging whisper prompt suggestions.'),
});
export type GenerateWhisperPromptsOutput = z.infer<
  typeof GenerateWhisperPromptsOutputSchema
>;

export async function generateWhisperPrompts(
  input: GenerateWhisperPromptsInput
): Promise<GenerateWhisperPromptsOutput> {
  return generateWhisperPromptsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateWhisperPromptsPrompt',
  input: { schema: GenerateWhisperPromptsInputSchema },
  output: { schema: GenerateWhisperPromptsOutputSchema },
  prompt: `You are a creative assistant tasked with generating fun, whimsical, and engaging starter templates or prompt suggestions for anonymous messages, similar to platforms like NGL.link.

The user wants inspiration to send anonymous whispers. Provide a list of varied and intriguing suggestions.
Examples of suggestions include:
- "Ask me anything"
- "Never have I ever..."
- "Confess something"
- "3 words to describe me"
- "What's your biggest dream?"
- "A secret I've always wanted to tell you is..."
- "If you were a color, what would you be and why?"
- "What's one thing you admire about me?"

Generate at least 5 to 7 unique and creative suggestions. Ensure they are in the JSON format specified by the output schema.`,
});

const generateWhisperPromptsFlow = ai.defineFlow(
  {
    name: 'generateWhisperPromptsFlow',
    inputSchema: GenerateWhisperPromptsInputSchema,
    outputSchema: GenerateWhisperPromptsOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  }
);
