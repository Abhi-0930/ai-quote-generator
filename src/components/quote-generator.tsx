
'use client';

import { useState } from 'react';
import { generateQuoteAction, refineQuoteAction } from '@/app/actions';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { Loader2, Twitter, Clipboard, WandSparkles, Sparkles } from 'lucide-react';
import { Label } from './ui/label';

const categories = ["Any", "Motivational", "Humorous", "Philosophical", "Inspirational"];

export function QuoteGenerator() {
  const [quote, setQuote] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [category, setCategory] = useState(categories[0]);

  const [context, setContext] = useState('');
  const [isRefining, setIsRefining] = useState(false);
  const [refinedQuote, setRefinedQuote] = useState<string | null>(null);

  const { toast } = useToast();

  const handleGenerate = async () => {
    setIsLoading(true);
    setQuote(null);
    setRefinedQuote(null);
    setContext('');
    try {
      const result = await generateQuoteAction(category);
      setQuote(result);
    } catch (error) {
      toast({ title: "Error", description: "Failed to generate quote.", variant: "destructive" });
      console.error(error);
    }
    setIsLoading(false);
  };

  const handleRefine = async () => {
    if (!quote || !context.trim()) {
      toast({ title: "Uh oh!", description: "Please generate a quote and provide context to refine it.", variant: "destructive" });
      return;
    }
    setIsRefining(true);
    setRefinedQuote(null);
    try {
      const result = await refineQuoteAction(quote, context);
      setRefinedQuote(result);
    } catch (error) {
      toast({ title: "Error", description: "Failed to refine quote.", variant: "destructive" });
      console.error(error);
    }
    setIsRefining(false);
  };

  const displayQuote = refinedQuote || quote;

  const handleCopy = () => {
    if (!displayQuote) return;
    navigator.clipboard.writeText(displayQuote);
    toast({ title: "Copied!", description: "Quote copied to clipboard." });
  };

  const handleShareTwitter = () => {
    if (!displayQuote) return;
    const tweetText = encodeURIComponent(`"${displayQuote}" - via WisdomAI`);
    const twitterUrl = `https://twitter.com/intent/tweet?text=${tweetText}`;
    window.open(twitterUrl, '_blank');
  };

  return (
    <main className="flex flex-col items-center justify-center min-h-screen p-4 sm:p-6 md:p-8">
      <header className="text-center mb-10">
        <h1 className="font-headline text-5xl md:text-7xl font-bold text-gray-800">
          WisdomAI
        </h1>
        <p className="text-muted-foreground mt-3 text-lg">
          Your daily dose of AI-powered inspiration.
        </p>
      </header>

      <div className="w-full max-w-2xl space-y-6">
        <Card className="shadow-lg rounded-xl">
          <CardContent className="p-8 min-h-[250px] flex items-center justify-center">
            {isLoading ? (
              <Loader2 className="h-10 w-10 animate-spin text-primary" />
            ) : displayQuote ? (
              <div key={displayQuote} className="animate-in fade-in slide-in-from-bottom-5 duration-700 w-full">
                <blockquote className="text-center">
                  <p className="font-headline text-2xl md:text-3xl italic leading-relaxed">
                    &ldquo;{displayQuote}&rdquo;
                  </p>
                </blockquote>
              </div>
            ) : (
              <div className="text-center text-muted-foreground animate-in fade-in duration-500">
                <WandSparkles className="mx-auto h-12 w-12 mb-4" />
                <p className="font-body">Select a category and generate a quote to begin.</p>
              </div>
            )}
          </CardContent>
          {displayQuote && !isLoading && (
            <CardFooter className="flex justify-end gap-2 p-4 border-t bg-slate-50/50">
              <Button variant="ghost" size="icon" onClick={handleCopy} aria-label="Copy quote">
                <Clipboard className="h-5 w-5" />
              </Button>
              <Button variant="ghost" size="icon" onClick={handleShareTwitter} aria-label="Share on Twitter">
                <Twitter className="h-5 w-5" />
              </Button>
            </CardFooter>
          )}
        </Card>

        <Card>
          <CardContent className="p-6 flex flex-col sm:flex-row gap-4 items-center">
            <div className="w-full sm:w-1/2">
              <Label htmlFor="category-select" className="mb-2 block">Category</Label>
              <Select value={category} onValueChange={setCategory}>
                <SelectTrigger id="category-select" className="w-full">
                  <SelectValue placeholder="Select a category" />
                </SelectTrigger>
                <SelectContent>
                  {categories.map((cat) => (
                    <SelectItem key={cat} value={cat}>{cat}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="w-full sm:w-1/2 flex items-end h-full">
               <Button onClick={handleGenerate} className="w-full" disabled={isLoading}>
                {isLoading ? <Loader2 className="animate-spin" /> : <WandSparkles className="mr-2" />}
                Generate Quote
              </Button>
            </div>
          </CardContent>
        </Card>
        
        {quote && !isLoading && (
          <div className="animate-in fade-in slide-in-from-bottom-5 duration-700">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 font-headline">
                  <Sparkles className="text-primary"/>
                  Refine Your Quote
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="refine-context" className="mb-2 block">What's the occasion?</Label>
                    <Textarea
                      id="refine-context"
                      placeholder="e.g., for a morning motivation speech, a tweet about startups..."
                      value={context}
                      onChange={(e) => setContext(e.target.value)}
                      className="min-h-[100px]"
                    />
                  </div>
                  <Button onClick={handleRefine} disabled={isRefining || !context.trim()} className="w-full">
                    {isRefining ? <Loader2 className="animate-spin" /> : <Sparkles className="mr-2" />}
                    Refine with AI
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </main>
  );
}
