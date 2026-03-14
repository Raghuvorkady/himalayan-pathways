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
  weatherSuggestion: {
    icon: 'MountainSnow' | 'CloudSun' | 'Cloud';
    text: string;
  };
};

export const itineraryData: ItineraryDay[] = [
  {
    day: 1,
    title: 'Guwahati → Dirang',
    description: 'via Orchid Garden, Nichifula Waterfall, and Nag Mandir.',
    googleMapsLink:
      'https://www.google.com/maps/dir/YOUR_START_POINT/Tippi+Orchid+Centre,+Tippi,+Arunachal+Pradesh/Nichiphula+Waterfall,+Nichipu,+Arunachal+Pradesh/Nag+Mandir,+Nichipu,+Arunachal+Pradesh/Dirang,+Arunachal+Pradesh/',
    note: 'Pick up at 7-7:30am from Jalukbari/Paltan Bazar/Khanapara. You can skip “Tippi Orchid Centre” if you don’t visit the Orchid Garden.',
    locations: [
      { name: 'Guwahati', coords: [26.1445, 91.7362] },
      { name: 'Orchid Garden (Tippi)', coords: [27.025, 92.625] },
      { name: 'Nichiphula Waterfall', coords: [27.1, 92.65] },
      { name: 'Nag Mandir', coords: [27.15, 92.68] },
      { name: 'Dirang', coords: [27.3592, 92.2353] },
    ],
    weatherSuggestion: {
      icon: 'Cloud',
      text: 'Cool & breezy. A light jacket is recommended.',
    },
  },
  {
    day: 2,
    title: 'Dirang → Tawang',
    description: 'via Sela Pass, Jaswant Garh, Jang Falls',
    googleMapsLink:
      'https://www.google.com/maps/dir/Dirang,+Arunachal+Pradesh/Sela+Pass,+Arunachal+Pradesh/Jaswant+Garh+War+Memorial,+Arunachal+Pradesh/Nuranang+Falls,+Tawang,+Arunachal+Pradesh/Tawang,+Arunachal+Pradesh/',
    note: 'Start at 8-8:30am. This covers the standard sightseeing stretch Dirang–Tawang via Sela.',
    locations: [
      { name: 'Dirang', coords: [27.3592, 92.2353] },
      { name: 'Sela Pass (Sela Lake)', coords: [27.5036, 92.0526] },
      { name: 'Jaswant Garh War Memorial', coords: [27.55, 92.0] },
      { name: 'Jang/Nuranang Falls', coords: [27.58, 91.98] },
      { name: 'Tawang', coords: [27.5861, 91.869] },
    ],
    weatherSuggestion: {
      icon: 'MountainSnow',
      text: 'Freezing temperatures and snow. Heavy winter clothing is essential.',
    },
  },
  {
    day: 3,
    title: 'Tawang Local Excursion',
    description: 'Bumla Pass, Madhuri Lake, PT Tso Lake, Giant Buddha, Market, and War Memorial.',
    googleMapsLink:
      'https://www.google.com/maps/dir/Tawang,+Arunachal+Pradesh/Bum+La+Pass/Sangetsar+Lake/Pankang+Teng+Tso+Lake/Tawang,+Arunachal+Pradesh/',
    googleMapsLink2:
      'https://www.google.com/maps/dir/Tawang,+Arunachal+Pradesh/Giant+Buddha+Statue,+Tawang,+Arunachal+Pradesh/Tawang+War+Memorial,+Tawang,+Arunachal+Pradesh/Tawang+Market,+Tawang,+Arunachal+Pradesh/Tawang,+Arunachal+Pradesh/',
    note: 'Excursion includes Bumla Pass (Indo-China Border), Madhuri Lake, PTso Lake. Evening: Light & Sound Show at Tawang War Memorial. Maps may not show the full road to Bumla Pass.',
    locations: [
      { name: 'Tawang', coords: [27.5861, 91.869] },
      { name: 'Bumla Pass', coords: [27.71, 91.88] },
      { name: 'Sangetsar (Madhuri) Lake', coords: [27.7, 91.95] },
      { name: 'PT Tso Lake', coords: [27.65, 91.88] },
      { name: 'Giant Buddha Statue', coords: [27.583, 91.862] },
      { name: 'Tawang Market', coords: [27.585, 91.865] },
      { name: 'Tawang War Memorial', coords: [27.581, 91.87] },
    ],
    weatherSuggestion: {
      icon: 'MountainSnow',
      text: 'Very cold, especially at high altitudes like Bumla Pass. Pack your warmest gear.',
    },
  },
  {
    day: 4,
    title: 'Tawang → Dirang',
    description: 'via Tawang Monastery, Chakzam Bridge, Sela Tunnel',
    googleMapsLink:
      'https://www.google.com/maps/dir/Tawang,+Arunachal+Pradesh/Tawang+Monastery,+Tawang,+Arunachal+Pradesh/Chakzam+Bridge,+Tawang,+Arunachal+Pradesh/Sela+Tunnel,+Arunachal+Pradesh/Dirang,+Arunachal+Pradesh/',
    note: 'Start at 8-8:30am. If “Sela Tunnel” does not appear on Maps, pick “Sela Pass” instead; the road alignment is the same stretch.',
    locations: [
      { name: 'Tawang', coords: [27.5861, 91.869] },
      { name: 'Tawang Monastery', coords: [27.586, 91.859] },
      { name: 'Chakzam Bridge', coords: [27.55, 91.9] },
      { name: 'Sela Tunnel/Pass', coords: [27.5, 92.05] },
      { name: 'Dirang', coords: [27.3592, 92.2353] },
    ],
    weatherSuggestion: {
      icon: 'MountainSnow',
      text: 'Cold day with temperatures around freezing. Winter wear is necessary.',
    },
  },
  {
    day: 5,
    title: 'Dirang Local Sightseeing',
    description: 'Mandala Top, Dirang Monastery, Sangti Valley, Sheep Farm',
    googleMapsLink:
      'https://www.google.com/maps/dir/Dirang,+Arunachal+Pradesh/Mandala+Top,+Dirang,+Arunachal+Pradesh/Dirang+Monastery,+Dirang,+Arunachal+Pradesh/Sangti+Valley,+Dirang,+Arunachal+Pradesh/Sheep+Farm,+Sangti,+Dirang,+Arunachal+Pradesh/Dirang+Market,+Dirang,+Arunachal+Pradesh/',
    note: 'Mandala Top and Sangti Valley are the key Dirang local spots. Visit Dirang Market in the evening.',
    locations: [
      { name: 'Dirang', coords: [27.3592, 92.2353] },
      { name: 'Mandala Top', coords: [27.3, 92.2] },
      { name: 'Dirang Monastery', coords: [27.36, 92.24] },
      { name: 'Sangti Valley', coords: [27.4, 92.28] },
      { name: 'Sheep Farm', coords: [27.41, 92.29] },
      { name: 'Dirang Market', coords: [27.365, 92.235] },
    ],
    weatherSuggestion: {
      icon: 'CloudSun',
      text: 'Mixed conditions from freezing to mild. Layering your clothes is key.',
    },
  },
  {
    day: 6,
    title: 'Dirang → Guwahati',
    description: 'via Shergaon',
    googleMapsLink:
      'https://www.google.com/maps/dir/Dirang,+Arunachal+Pradesh/Shergaon,+Arunachal+Pradesh/Guwahati,+Assam/',
    note: 'Start at 8-8:30am. Drop at Guwahati between 6-8pm. In Shergaon, check out the hanging bridge and riverside.',
    locations: [
      { name: 'Dirang', coords: [27.3592, 92.2353] },
      { name: 'Shergaon (Hanging Bridge)', coords: [27.15, 92.25] },
      { name: 'Guwahati', coords: [26.1445, 91.7362] },
    ],
    weatherSuggestion: {
      icon: 'Cloud',
      text: 'Pleasantly cool. A light jacket or sweater should be comfortable.',
    },
  },
];
