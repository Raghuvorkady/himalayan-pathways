'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { dailyItinerarySummary } from '@/ai/flows/daily-itinerary-summary';
import type { ItineraryDay } from '@/lib/itinerary-data';
import { Sparkles, LoaderCircle, Terminal } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { useToast } from '@/hooks/use-toast';

interface AiSummaryProps {
  dayData: ItineraryDay;
}

export function AiSummary({ dayData }: AiSummaryProps) {
  const [summary, setSummary] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleGenerateSummary = async () => {
    setIsLoading(true);
    setSummary('');
    try {
      const result = await dailyItinerarySummary({
        title: dayData.title,
        description: dayData.description,
        locations: dayData.locations.map((loc) => ({
          name: loc.name,
          coords: loc.coords,
        })),
        note: dayData.note,
      });
      setSummary(result);
    } catch (e) {
      console.error(e);
      toast({
        variant: 'destructive',
        title: 'Error Generating Summary',
        description: 'Failed to generate AI summary. Please try again later.',
      });
    } finally {
      setIsLoading(false);
    }
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center rounded-lg border border-dashed p-4 text-sm text-muted-foreground">
        <LoaderCircle className="mr-2 h-4 w-4 animate-spin" />
        Generating your summary...
      </div>
    );
  }

  if (summary) {
    return (
      <div className="space-y-2 rounded-lg border bg-card/80 p-4">
        <h4 className="font-semibold text-sm flex items-center">
          <Sparkles className="mr-2 h-4 w-4 text-primary" /> AI Summary
        </h4>
        <p className="text-sm text-foreground/80">{summary}</p>
      </div>
    );
  }

  return (
    <Button
      onClick={handleGenerateSummary}
      className="w-full"
      variant="outline"
    >
      <Sparkles className="mr-2 h-4 w-4" />
      Get AI-Powered Summary
    </Button>
  );
}
