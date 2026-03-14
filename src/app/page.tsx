import { ItineraryClientPage } from '@/components/itinerary/itinerary-client-page';
import { itineraryData } from '@/lib/itinerary-data';

export default function Home() {
  return (
    <main>
      <ItineraryClientPage itineraryData={itineraryData} />
    </main>
  );
}
