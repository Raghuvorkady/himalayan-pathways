'use client';

import { useState, useMemo } from 'react';
import { ItinerarySidebar } from './itinerary-sidebar';
import { InteractiveMap } from './interactive-map';
import type { ItineraryDay } from '@/lib/itinerary-data';

interface ItineraryClientPageProps {
  itineraryData: ItineraryDay[];
}

export function ItineraryClientPage({
  itineraryData,
}: ItineraryClientPageProps) {
  const [selectedDay, setSelectedDay] = useState(1);

  const activeDayData = useMemo(
    () => itineraryData.find((d) => d.day === selectedDay),
    [itineraryData, selectedDay]
  );

  return (
    <div className="flex flex-col md:flex-row h-screen w-full bg-background text-foreground font-body overflow-hidden">
      <ItinerarySidebar
        itineraryData={itineraryData}
        selectedDay={selectedDay}
        onSelectDay={setSelectedDay}
        activeDayData={activeDayData}
      />
      <InteractiveMap activeDayData={activeDayData} />
    </div>
  );
}
