'use server';
/**
 * @fileOverview AI tool to modify an existing quote to fit a specific context provided by the user.
 *
 * - refineQuoteForContext - A function that handles the quote refinement process.
 * - RefineQuoteForContextInput - The input type for the refineQuoteForContext function.
 * - RefineQuoteForContextOutput - The return type for the refineQuoteForContext function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const RefineQuoteForContextInputSchema = z.object({
  quote: z.string().describe('The original quote to be refined.'),
  context: z.string().describe('The specific context for which the quote should be tailored.'),
});
export type RefineQuoteForContextInput = z.infer<typeof RefineQuoteForContextInputSchema>;

const RefineQuoteForContextOutputSchema = z.object({
  refinedQuote: z.string().describe('The refined quote tailored to the specified context.'),
});
export type RefineQuoteForContextOutput = z.infer<typeof RefineQuoteForContextOutputSchema>;

export async function refineQuoteForContext(input: RefineQuoteForContextInput): Promise<RefineQuoteForContextOutput> {
  return refineQuoteForContextFlow(input);
}

const prompt = ai.definePrompt({
  name: 'refineQuoteForContextPrompt',
  input: {schema: RefineQuoteForContextInputSchema},
  output: {schema: RefineQuoteForContextOutputSchema},
  prompt: `You are an AI assistant specializing in refining quotes to fit specific contexts.

  Original Quote: {{{quote}}}
  Context: {{{context}}}

  Please refine the given quote so that it is more relevant and impactful for the provided context. Ensure the refined quote retains the original meaning and inspiration but is tailored to resonate with the specific audience or situation.
  \n  Refined Quote: `,
});

const refineQuoteForContextFlow = ai.defineFlow(
  {
    name: 'refineQuoteForContextFlow',
    inputSchema: RefineQuoteForContextInputSchema,
    outputSchema: RefineQuoteForContextOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
