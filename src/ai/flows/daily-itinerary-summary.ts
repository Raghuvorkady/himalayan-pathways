'use server';
/**
 * @fileOverview A GenAI flow for generating a concise summary of a daily travel itinerary.
 *
 * - dailyItinerarySummary - A function that handles the generation of the daily itinerary summary.
 * - DailyItinerarySummaryInput - The input type for the dailyItinerarySummary function.
 * - DailyItinerarySummaryOutput - The return type for the dailyItinerarySummary function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const DailyItinerarySummaryInputSchema = z.object({
  title: z.string().describe("The title of the day's itinerary."),
  description: z.string().describe("A brief description of the day's route or activities."),
  locations: z.array(
    z.object({
      name: z.string().describe('The name of a location or stop.'),
      coords: z.array(z.number()).length(2).describe('Geographic coordinates [latitude, longitude] of the location.'),
    })
  ).describe('A list of key locations or stops for the day.'),
  note: z.string().describe('Any important notes or tips for the day.'),
});
export type DailyItinerarySummaryInput = z.infer<typeof DailyItinerarySummaryInputSchema>;

const DailyItinerarySummaryOutputSchema = z.string().describe('A concise, descriptive summary of the day\'s itinerary.');
export type DailyItinerarySummaryOutput = z.infer<typeof DailyItinerarySummaryOutputSchema>;

export async function dailyItinerarySummary(input: DailyItinerarySummaryInput): Promise<DailyItinerarySummaryOutput> {
  return dailyItinerarySummaryFlow(input);
}

const dailyItinerarySummaryPrompt = ai.definePrompt({
  name: 'dailyItinerarySummaryPrompt',
  input: { schema: DailyItinerarySummaryInputSchema },
  output: { schema: DailyItinerarySummaryOutputSchema },
  prompt: `You are an expert travel guide. Your task is to generate a concise, descriptive summary of what to expect for a specific day's travel itinerary. Focus on the main points, highlights, and activities, making it engaging for a traveler.

Here is the itinerary information:

Day Title: {{{title}}}
Route Description: {{{description}}}
Key Locations:
{{#each locations}}- {{{name}}}
{{/each}}
Important Note: {{{note}}}

Generate a summary no longer than 3 sentences.`,
});

const dailyItinerarySummaryFlow = ai.defineFlow(
  {
    name: 'dailyItinerarySummaryFlow',
    inputSchema: DailyItinerarySummaryInputSchema,
    outputSchema: DailyItinerarySummaryOutputSchema,
  },
  async (input) => {
    const { output } = await dailyItinerarySummaryPrompt(input);
    return output!;
  }
);
