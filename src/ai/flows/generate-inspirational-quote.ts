'use server';

/**
 * @fileOverview Generates an inspirational quote using AI.
 *
 * - generateInspirationalQuote - A function that generates an inspirational quote.
 * - GenerateInspirationalQuoteInput - The input type for the generateInspirationalQuote function.
 * - GenerateInspirationalQuoteOutput - The return type for the generateInspirationalQuote function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateInspirationalQuoteInputSchema = z.object({
  category: z
    .string()
    .optional()
    .describe('The category of quote to generate (e.g., motivational, humorous, philosophical).'),
});
export type GenerateInspirationalQuoteInput = z.infer<
  typeof GenerateInspirationalQuoteInputSchema
>;

const GenerateInspirationalQuoteOutputSchema = z.object({
  quote: z.string().describe('The generated inspirational quote.'),
});
export type GenerateInspirationalQuoteOutput = z.infer<
  typeof GenerateInspirationalQuoteOutputSchema
>;

export async function generateInspirationalQuote(
  input: GenerateInspirationalQuoteInput
): Promise<GenerateInspirationalQuoteOutput> {
  return generateInspirationalQuoteFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateInspirationalQuotePrompt',
  input: {schema: GenerateInspirationalQuoteInputSchema},
  output: {schema: GenerateInspirationalQuoteOutputSchema},
  prompt: `You are an AI that generates inspirational quotes.

  {% if category %}The category is: {{{category}}}.{% endif %}

  Generate an inspirational quote.`,
});

const generateInspirationalQuoteFlow = ai.defineFlow(
  {
    name: 'generateInspirationalQuoteFlow',
    inputSchema: GenerateInspirationalQuoteInputSchema,
    outputSchema: GenerateInspirationalQuoteOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
