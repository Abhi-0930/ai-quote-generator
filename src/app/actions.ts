
'use server';

import { generateInspirationalQuote } from '@/ai/flows/generate-inspirational-quote';
import { refineQuoteForContext } from '@/ai/flows/refine-quote-for-context';

export async function generateQuoteAction(category: string): Promise<string> {
  try {
    const input = category === 'Any' ? {} : { category };
    const { quote } = await generateInspirationalQuote(input);
    return quote;
  } catch (error) {
    console.error('Error generating quote:', error);
    throw new Error('Failed to generate quote. Please try again.');
  }
}

export async function refineQuoteAction(quote: string, context: string): Promise<string> {
  try {
    const { refinedQuote } = await refineQuoteForContext({ quote, context });
    return refinedQuote;
  } catch (error) {
    console.error('Error refining quote:', error);
    throw new Error('Failed to refine quote. Please try again.');
  }
}
