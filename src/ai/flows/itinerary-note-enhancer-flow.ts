'use server';
/**
 * @fileOverview An AI agent that enhances daily itinerary notes, providing deeper insights, practical tips, or further context.
 *
 * - enhanceItineraryNote - A function that handles the itinerary note enhancement process.
 * - EnhanceItineraryNoteInput - The input type for the enhanceItineraryNote function.
 * - EnhanceItineraryNoteOutput - The return type for the enhanceItineraryNote function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const EnhanceItineraryNoteInputSchema = z.object({
  dayTitle: z.string().describe('The main title of the travel day, e.g., "Guwahati → Dirang".'),
  dayDescription: z.string().describe('A brief description of the day\'s route and main stops, e.g., "via Orchid Garden, Nichifula, Nag Mandir".'),
  locations: z.array(z.object({
    name: z.string().describe('The name of a location visited on this day.'),
  })).describe('A list of key locations or stops for the day.'),
  note: z.string().describe('The original, concise travel note for the day, which needs expansion.'),
});
export type EnhanceItineraryNoteInput = z.infer<typeof EnhanceItineraryNoteInputSchema>;

const EnhanceItineraryNoteOutputSchema = z.object({
  enhancedNote: z.string().describe('An expanded version of the travel note, offering deeper insights, practical tips, or further context.'),
});
export type EnhanceItineraryNoteOutput = z.infer<typeof EnhanceItineraryNoteOutputSchema>;

export async function enhanceItineraryNote(input: EnhanceItineraryNoteInput): Promise<EnhanceItineraryNoteOutput> {
  return enhanceItineraryNoteFlow(input);
}

const prompt = ai.definePrompt({
  name: 'enhanceItineraryNotePrompt',
  input: {schema: EnhanceItineraryNoteInputSchema},
  output: {schema: EnhanceItineraryNoteOutputSchema},
  prompt: `You are an expert travel guide providing detailed and helpful information for travelers exploring the Himalayas.

Your task is to take a brief travel note and expand upon it, offering deeper insights, practical tips, or further context. Consider the day's route, locations, and the original note to provide a comprehensive and useful enhanced note.

Original Travel Day Title: {{{dayTitle}}}
Original Travel Day Route Description: {{{dayDescription}}}
Key Locations for the day: {{#each locations}}{{{this.name}}}{{#unless @last}}, {{/unless}}{{/each}}
Original Note: "{{{note}}}"

Based on the above, provide an enhanced note that is more descriptive and helpful. Focus on:
- Expanding on the original note's meaning or implication.
- Adding practical tips related to the route or locations.
- Providing additional context or interesting facts about the mentioned places.
- Keeping a friendly and informative tone.

Enhanced Note:`,
});

const enhanceItineraryNoteFlow = ai.defineFlow(
  {
    name: 'enhanceItineraryNoteFlow',
    inputSchema: EnhanceItineraryNoteInputSchema,
    outputSchema: EnhanceItineraryNoteOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
