# **App Name**: Himalayan Pathways

## Core Features:

- Interactive Itinerary Display: Visualize daily routes and points of interest on an interactive map, dynamically updating based on selected day.
- Day-by-Day Route Overview: View a list of all travel days, with clear titles and brief descriptions of the route taken for each day.
- Detailed Daily Breakdown: Access expanded details for a selected day, including a chronological list of stops with a mini-timeline visualization.
- External Map Integration: Direct links to Google Maps for comprehensive navigation for each day's route, including handling multiple links for complex days.
- Travel Notes & Tips Display: Show specific notes and helpful information relevant to each day's travel or locations.
- Personalized Daily Summary Tool: Generate a concise, descriptive summary of what to expect for the selected day based on the list of locations and highlights.

## Style Guidelines:

- Color scheme: Light, drawing inspiration from serene Himalayan landscapes and clear skies. Primary color (e.g., for accents, active states, and calls to action): A balanced and calming slate blue, hex #4289A9. Background color: A very soft, cool off-white, closely aligned with the primary hue but highly desaturated, hex #ECF3F5. Accent color: A gentle, muted aqua-green to signify natural elements and fresh spaces, hex #B3CFCF, offering good contrast with the primary.
- Body and headline font: 'Inter' (sans-serif), chosen for its modern, clear, and highly readable qualities, making it suitable for both short headlines and detailed itinerary descriptions.
- Use `lucide-react` icons (Map, MapPin, Navigation, Calendar, ExternalLink, Info, ArrowRight) throughout the interface to provide clear visual cues and enhance user experience, consistent with the existing implementation.
- Implement a two-panel, responsive layout with a sticky left sidebar for the itinerary list and a dynamic right panel for the interactive map. The layout should adapt smoothly from a horizontal desktop arrangement (sidebar left, map right) to a vertical mobile arrangement (sidebar top, map bottom) for optimal viewing on various devices.
- Incorporate subtle animations for UI elements to improve user feedback and engagement. This includes smooth transitions for selected itinerary days, pulsating effects for active map markers, and a loading spinner when the interactive map initializes.