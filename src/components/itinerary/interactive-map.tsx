'use client';

import { useEffect, useRef, useState } from 'react';
import { MapPin, LoaderCircle } from 'lucide-react';
import type { ItineraryDay } from '@/lib/itinerary-data';

declare global {
  interface Window {
    L: any;
  }
}

interface InteractiveMapProps {
  activeDayData?: ItineraryDay;
}

export function InteractiveMap({ activeDayData }: InteractiveMapProps) {
  const [leafletLoaded, setLeafletLoaded] = useState(false);
  const mapRef = useRef(null);
  const mapInstance = useRef<any>(null);
  const layerGroup = useRef<any>(null);

  useEffect(() => {
    if (window.L) {
      setLeafletLoaded(true);
      return;
    }

    if (!document.getElementById('leaflet-js')) {
      const script = document.createElement('script');
      script.id = 'leaflet-js';
      script.src = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.js';
      script.integrity = 'sha256-20nQCchB9co0qIjJZRGuk2/Z9VM+kNiyxNV1lvTlZBo=';
      script.crossOrigin = '';
      script.onload = () => setLeafletLoaded(true);
      document.body.appendChild(script);
    }

    return () => {
      if (mapInstance.current) {
        mapInstance.current.remove();
        mapInstance.current = null;
      }
    };
  }, []);

  useEffect(() => {
    if (!leafletLoaded || !window.L || !activeDayData) return;

    const L = window.L;

    if (!mapInstance.current && mapRef.current) {
      mapInstance.current = L.map(mapRef.current, {
        zoomControl: false,
      });

      L.control.zoom({ position: 'bottomright' }).addTo(mapInstance.current);

      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; OpenStreetMap contributors',
      }).addTo(mapInstance.current);

      layerGroup.current = L.layerGroup().addTo(mapInstance.current);
    }

    const map = mapInstance.current;
    const layers = layerGroup.current;

    layers.clearLayers();

    const latlngs: [number, number][] = [];
    const bounds = L.latLngBounds();

    activeDayData.locations.forEach((loc, index) => {
      latlngs.push(loc.coords);
      bounds.extend(loc.coords);

      const customNumberedIcon = L.divIcon({
        className: 'leaflet-custom-icon',
        html: `
          <div class="leaflet-custom-icon-ping"></div>
          <div class="leaflet-custom-icon-dot">${index + 1}</div>
        `,
        iconSize: [32, 32],
        iconAnchor: [16, 16],
        popupAnchor: [0, -16],
      });

      const marker = L.marker(loc.coords, { icon: customNumberedIcon }).addTo(
        layers
      );

      const popupContent = `
        <div class="font-sans text-sm">
          <div class="font-bold mb-1">Stop ${index + 1}</div>
          <div class="font-medium text-primary">${loc.name}</div>
        </div>
      `;
      marker.bindPopup(popupContent);
    });

    L.polyline(latlngs, {
      color: 'hsl(var(--primary))',
      weight: 4,
      opacity: 0.7,
      dashArray: '8, 8',
      lineJoin: 'round',
    }).addTo(layers);

    if (latlngs.length > 0) {
      map.fitBounds(bounds, { padding: [50, 50], maxZoom: 11, duration: 1 });
    }
  }, [activeDayData, leafletLoaded]);

  return (
    <div className="flex-1 relative h-[50vh] md:h-screen w-full bg-muted z-0">
      {!leafletLoaded && (
        <div className="absolute inset-0 flex items-center justify-center bg-background z-10">
          <div className="flex flex-col items-center gap-3">
            <LoaderCircle className="w-8 h-8 text-primary animate-spin" />
            <p className="text-muted-foreground font-medium">
              Loading Interactive Map...
            </p>
          </div>
        </div>
      )}

      <div id="map-root" ref={mapRef} className="w-full h-full"></div>

      {activeDayData && (
        <div className="absolute top-4 left-4 z-[400] bg-card/90 backdrop-blur-sm px-4 py-2 rounded-lg shadow-sm border border-border flex items-center gap-2 pointer-events-none">
          <MapPin className="w-4 h-4 text-primary" />
          <span className="font-semibold text-foreground text-sm">
            Day {activeDayData.day} Route
          </span>
        </div>
      )}
    </div>
  );
}
