'use client';

import {
  Map,
  Navigation,
  Info,
  ArrowRight,
  MountainSnow,
  Cloud,
  CloudSun,
} from 'lucide-react';
import type { ItineraryDay } from '@/lib/itinerary-data';
import { AiSummary } from './ai-summary';
import { Button } from '../ui/button';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip';

interface ItinerarySidebarProps {
  itineraryData: ItineraryDay[];
  selectedDay: number;
  onSelectDay: (day: number) => void;
  activeDayData?: ItineraryDay;
}

const iconMap = {
  MountainSnow: MountainSnow,
  Cloud: Cloud,
  CloudSun: CloudSun,
};

export function ItinerarySidebar({
  itineraryData,
  selectedDay,
  onSelectDay,
  activeDayData,
}: ItinerarySidebarProps) {
  return (
    <div className="w-full md:w-[400px] lg:w-[450px] bg-card h-[50vh] md:h-screen shadow-xl z-10 flex flex-col overflow-hidden border-r border-border shrink-0">
      <div className="bg-titlecard text-titlecard-foreground p-6 shadow-md shrink-0">
        <div className="flex items-center space-x-3 mb-2">
          <Map className="w-6 h-6 text-titlecard-foreground/80" />
          <h1 className="text-xl font-bold tracking-tight">
            Tawang Trip
          </h1>
        </div>
        <p className="text-titlecard-foreground/80 text-sm">
          6 Days • Guwahati to Tawang & Back
        </p>
      </div>

      <TooltipProvider>
        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {itineraryData.map((day) => {
            const Icon =
              day.weatherSuggestion &&
              iconMap[day.weatherSuggestion.icon as keyof typeof iconMap];
            return (
              <div
                key={day.day}
                onClick={() => onSelectDay(day.day)}
                className={`
                  cursor-pointer transition-all duration-300 border rounded-xl overflow-hidden
                  ${
                    selectedDay === day.day
                      ? 'border-primary/50 bg-primary/5 shadow-md ring-1 ring-primary'
                      : 'border-border bg-card hover:border-primary/50 hover:bg-muted/50'
                  }
                `}
              >
                <div className="p-4 flex items-start gap-4">
                  <div
                    className={`
                      flex items-center justify-center w-10 h-10 rounded-full font-bold text-sm shrink-0 transition-colors
                      ${
                        selectedDay === day.day
                          ? 'bg-primary text-primary-foreground'
                          : 'bg-muted text-muted-foreground'
                      }
                    `}
                  >
                    D{day.day}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <h3
                        className={`font-bold transition-colors ${
                          selectedDay === day.day
                            ? 'text-primary'
                            : 'text-foreground'
                        }`}
                      >
                        {day.title}
                      </h3>
                      {Icon && (
                        <Tooltip>
                          <TooltipTrigger>
                            <Icon className="h-5 w-5 text-muted-foreground" />
                          </TooltipTrigger>
                          <TooltipContent>
                            <p>{day.weatherSuggestion.text}</p>
                          </TooltipContent>
                        </Tooltip>
                      )}
                    </div>
                    <p className="text-xs text-muted-foreground mt-1 line-clamp-1">
                      {day.description}
                    </p>
                  </div>
                </div>

                {selectedDay === day.day && activeDayData && (
                  <div className="px-4 pb-4 pt-2 border-t border-primary/20 bg-primary/5">
                    <div className="mt-4 relative before:absolute before:inset-0 before:ml-[11px] before:h-full before:w-0.5 before:bg-gradient-to-b before:from-primary/30 before:via-primary/50 before:to-transparent">
                      {day.locations.map((loc, idx) => (
                        <div
                          key={idx}
                          className="relative flex items-center mb-3 pl-8 group"
                        >
                          <div className="absolute left-0 flex items-center justify-center w-6 h-6 rounded-full bg-primary border-2 border-card shadow-sm z-10 text-[11px] font-bold text-primary-foreground">
                            {idx + 1}
                          </div>
                          <span className="text-sm font-medium text-foreground/90">
                            {loc.name}
                          </span>
                          {idx < day.locations.length - 1 && (
                            <ArrowRight className="w-3 h-3 mx-2 text-muted-foreground inline-block shrink-0" />
                          )}
                        </div>
                      ))}
                    </div>

                    <div className="mt-5 space-y-3">
                      <AiSummary dayData={activeDayData} />

                      <div className="flex items-start gap-3 bg-card/80 p-3 rounded-lg border border-border">
                        <Info className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                        <p className="text-xs text-muted-foreground leading-relaxed">
                          {day.note}
                        </p>
                      </div>

                      <Button asChild className="w-full bg-titlecard text-titlecard-foreground hover:bg-titlecard/90">
                        <a
                          href={day.googleMapsLink}
                          target="_blank"
                          rel="noreferrer"
                        >
                          <Navigation />
                          Open in Google Maps
                        </a>
                      </Button>

                      {day.googleMapsLink2 && (
                        <Button asChild className="w-full" variant="secondary">
                          <a
                            href={day.googleMapsLink2}
                            target="_blank"
                            rel="noreferrer"
                          >
                            <Navigation />
                            Evening Route (Maps)
                          </a>
                        </Button>
                      )}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </TooltipProvider>
    </div>
  );
}
