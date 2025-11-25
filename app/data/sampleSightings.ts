export type Sighting = {
  id: string;
  date: string;
  time: string;
  type: string;
  notes: string;
  city: string;
  state: string;
  latitude: number;
  longitude: number;
};

export const sampleSightings: Sighting[] = [
  {
    id: "s-001",
    date: "2024-10-29",
    time: "22:41",
    type: "Full Apparition",
    notes: "Scarlet silhouette pacing along abandoned rail line.",
    city: "Chicago",
    state: "IL",
    latitude: 41.8826,
    longitude: -87.6233,
  },
  {
    id: "s-002",
    date: "2024-11-04",
    time: "00:17",
    type: "Spectral Lights",
    notes: "Three hovering orbs forming a spiral then vanishing.",
    city: "Sedona",
    state: "AZ",
    latitude: 34.8697,
    longitude: -111.7609,
  },
  {
    id: "s-003",
    date: "2024-09-18",
    time: "03:12",
    type: "Shadow Figure",
    notes: "Tall figure standing beside canyon overlook railing.",
    city: "Moab",
    state: "UT",
    latitude: 38.5733,
    longitude: -109.5498,
  },
  {
    id: "s-004",
    date: "2024-11-11",
    time: "19:05",
    type: "Poltergeist Activity",
    notes: "Unoccupied diner booth rattled dishes for 40 seconds.",
    city: "Tulsa",
    state: "OK",
    latitude: 36.1539,
    longitude: -95.9928,
  },
  {
    id: "s-005",
    date: "2024-10-02",
    time: "01:54",
    type: "EVP",
    notes: "Deep whisper captured in abandoned lighthouse stairwell.",
    city: "Portland",
    state: "ME",
    latitude: 43.6591,
    longitude: -70.2568,
  },
  {
    id: "s-006",
    date: "2024-11-14",
    time: "05:22",
    type: "Residual Haunting",
    notes: "Repeating footsteps crossing the wheat field in fog.",
    city: "Wichita",
    state: "KS",
    latitude: 37.6872,
    longitude: -97.3301,
  },
];

