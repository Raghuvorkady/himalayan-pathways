export type Location = {
  name: string;
  coords: [number, number];
};

export type ItineraryDay = {
  day: number;
  title: string;
  description: string;
  googleMapsLink: string;
  googleMapsLink2?: string;
  note: string;
  locations: Location[];
};

export const itineraryData: ItineraryDay[] = [
  {
    day: 1,
    title: 'Guwahati → Dirang',
    description: 'via Orchid Garden, Nichifula, Nag Mandir',
    googleMapsLink:
      'https://www.google.com/maps/dir/YOUR_START_POINT/Tippi+Orchid+Centre,+Tippi,+Arunachal+Pradesh/Nichiphula+Waterfall,+Nichipu,+Arunachal+Pradesh/Nag+Mandir,+Nichipu,+Arunachal+Pradesh/Dirang,+Arunachal+Pradesh/',
    note: 'You can skip “Tippi Orchid Centre” from the route if you don’t visit the Orchid Garden.',
    locations: [
      { name: 'Guwahati', coords: [26.1445, 91.7362] },
      { name: 'Orchid Garden (Tippi)', coords: [27.025, 92.625] },
      { name: 'Nichiphula Waterfall', coords: [27.1, 92.65] },
      { name: 'Nag Mandir', coords: [27.15, 92.68] },
      { name: 'Dirang', coords: [27.3592, 92.2353] },
    ],
  },
  {
    day: 2,
    title: 'Dirang → Tawang',
    description: 'via Sela Pass, Jaswant Garh, Jang Falls',
    googleMapsLink:
      'https://www.google.com/maps/dir/Dirang,+Arunachal+Pradesh/Sela+Pass,+Arunachal+Pradesh/Jaswant+Garh+War+Memorial,+Arunachal+Pradesh/Nuranang+Falls,+Tawang,+Arunachal+Pradesh/Tawang,+Arunachal+Pradesh/',
    note: 'This covers the standard sightseeing stretch Dirang–Tawang via Sela.',
    locations: [
      { name: 'Dirang', coords: [27.3592, 92.2353] },
      { name: 'Sela Pass (Sela Lake)', coords: [27.5036, 92.0526] },
      { name: 'Jaswant Garh War Memorial', coords: [27.55, 92.0] },
      { name: 'Jang/Nuranang Falls', coords: [27.58, 91.98] },
      { name: 'Tawang', coords: [27.5861, 91.869] },
    ],
  },
  {
    day: 3,
    title: 'Tawang Local Sightseeing',
    description: 'Bumla, Madhuri, PT Tso, Buddha, Market, War Memorial',
    googleMapsLink:
      'https://www.google.com/maps/dir/Tawang,+Arunachal+Pradesh/PT+Tso+Lake,+Tawang,+Arunachal+Pradesh/Sangetsar+Lake+(Madhuri+Lake),+Tawang,+Arunachal+Pradesh/Tawang,+Arunachal+Pradesh/',
    googleMapsLink2:
      'https://www.google.com/maps/dir/Tawang,+Arunachal+Pradesh/Giant+Buddha+Statue,+Tawang,+Arunachal+Pradesh/Tawang+War+Memorial,+Tawang,+Arunachal+Pradesh/Tawang+Market,+Tawang,+Arunachal+Pradesh/Tawang,+Arunachal+Pradesh/',
    note: 'Maps often does not show the military road to Bumla fully. Driver will take you further to Bumla from Sangetsar.',
    locations: [
      { name: 'Tawang', coords: [27.5861, 91.869] },
      { name: 'PT Tso Lake', coords: [27.65, 91.88] },
      { name: 'Sangetsar (Madhuri) Lake', coords: [27.7, 91.95] },
      { name: 'Bumla Pass', coords: [27.71, 91.88] },
      { name: 'Giant Buddha Statue', coords: [27.583, 91.862] },
      { name: 'Tawang War Memorial', coords: [27.581, 91.87] },
      { name: 'Tawang Market', coords: [27.585, 91.865] },
    ],
  },
  {
    day: 4,
    title: 'Tawang → Dirang',
    description: 'via Tawang Monastery, Chakzam Bridge, Sela Tunnel',
    googleMapsLink:
      'https://www.google.com/maps/dir/Tawang,+Arunachal+Pradesh/Tawang+Monastery,+Tawang,+Arunachal+Pradesh/Chakzam+Bridge,+Tawang,+Arunachal+Pradesh/Sela+Tunnel,+Arunachal+Pradesh/Dirang,+Arunachal+Pradesh/',
    note: 'If “Sela Tunnel” does not appear, pick “Sela Pass” instead; the road alignment is the same stretch.',
    locations: [
      { name: 'Tawang', coords: [27.5861, 91.869] },
      { name: 'Tawang Monastery', coords: [27.586, 91.859] },
      { name: 'Chakzam Bridge', coords: [27.55, 91.9] },
      { name: 'Sela Tunnel/Pass', coords: [27.5, 92.05] },
      { name: 'Dirang', coords: [27.3592, 92.2353] },
    ],
  },
  {
    day: 5,
    title: 'Dirang Local',
    description: 'Mandala, Monastery, Sangti, Sheep Farm, Market',
    googleMapsLink:
      'https://www.google.com/maps/dir/Dirang,+Arunachal+Pradesh/Mandala+Top,+Dirang,+Arunachal+Pradesh/Dirang+Monastery,+Dirang,+Arunachal+Pradesh/Sangti+Valley,+Dirang,+Arunachal+Pradesh/Sheep+Farm,+Sangti,+Dirang,+Arunachal+Pradesh/Dirang+Market,+Dirang,+Arunachal+Pradesh/',
    note: 'Mandala Top and Sangti Valley are the key Dirang local spots in most tour plans.',
    locations: [
      { name: 'Dirang', coords: [27.3592, 92.2353] },
      { name: 'Mandala Top', coords: [27.3, 92.2] },
      { name: 'Dirang Monastery', coords: [27.36, 92.24] },
      { name: 'Sangti Valley', coords: [27.4, 92.28] },
      { name: 'Sheep Farm', coords: [27.41, 92.29] },
      { name: 'Dirang Market', coords: [27.365, 92.235] },
    ],
  },
  {
    day: 6,
    title: 'Dirang → Guwahati',
    description: 'via Shergaon',
    googleMapsLink:
      'https://www.google.com/maps/dir/Dirang,+Arunachal+Pradesh/Shergaon,+Arunachal+Pradesh/Guwahati,+Assam/',
    note: 'Inside Shergaon, pin the exact “hanging bridge” spot once you are there or ask your stay/driver.',
    locations: [
      { name: 'Dirang', coords: [27.3592, 92.2353] },
      { name: 'Shergaon (Hanging Bridge)', coords: [27.15, 92.25] },
      { name: 'Guwahati', coords: [26.1445, 91.7362] },
    ],
  },
];
