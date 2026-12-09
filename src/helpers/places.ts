// Where each of you lives: a city and its IANA time zone ("Europe/Rome").

// This device's time zone, the default until you choose one.
export const myZone = () => Intl.DateTimeFormat().resolvedOptions().timeZone;

// Common cities for the picker. Any other city can be typed; its zone is then
// picked by hand.
export const cities: readonly { city: string; zone: string }[] = [
  { city: "Amsterdam", zone: "Europe/Amsterdam" },
  { city: "Athens", zone: "Europe/Athens" },
  { city: "Auckland", zone: "Pacific/Auckland" },
  { city: "Bangkok", zone: "Asia/Bangkok" },
  { city: "Barcelona", zone: "Europe/Madrid" },
  { city: "Berlin", zone: "Europe/Berlin" },
  { city: "Bogotá", zone: "America/Bogota" },
  { city: "Boston", zone: "America/New_York" },
  { city: "Bucharest", zone: "Europe/Bucharest" },
  { city: "Buenos Aires", zone: "America/Argentina/Buenos_Aires" },
  { city: "Cairo", zone: "Africa/Cairo" },
  { city: "Cape Town", zone: "Africa/Johannesburg" },
  { city: "Chicago", zone: "America/Chicago" },
  { city: "Denver", zone: "America/Denver" },
  { city: "Dubai", zone: "Asia/Dubai" },
  { city: "Dublin", zone: "Europe/Dublin" },
  { city: "Hong Kong", zone: "Asia/Hong_Kong" },
  { city: "Honolulu", zone: "Pacific/Honolulu" },
  { city: "Istanbul", zone: "Europe/Istanbul" },
  { city: "Jakarta", zone: "Asia/Jakarta" },
  { city: "Lagos", zone: "Africa/Lagos" },
  { city: "Lisbon", zone: "Europe/Lisbon" },
  { city: "London", zone: "Europe/London" },
  { city: "Los Angeles", zone: "America/Los_Angeles" },
  { city: "Madrid", zone: "Europe/Madrid" },
  { city: "Manila", zone: "Asia/Manila" },
  { city: "Melbourne", zone: "Australia/Melbourne" },
  { city: "Mexico City", zone: "America/Mexico_City" },
  { city: "Miami", zone: "America/New_York" },
  { city: "Milan", zone: "Europe/Rome" },
  { city: "Montreal", zone: "America/Toronto" },
  { city: "Mumbai", zone: "Asia/Kolkata" },
  { city: "Nairobi", zone: "Africa/Nairobi" },
  { city: "New York", zone: "America/New_York" },
  { city: "Paris", zone: "Europe/Paris" },
  { city: "Rome", zone: "Europe/Rome" },
  { city: "San Francisco", zone: "America/Los_Angeles" },
  { city: "São Paulo", zone: "America/Sao_Paulo" },
  { city: "Seattle", zone: "America/Los_Angeles" },
  { city: "Seoul", zone: "Asia/Seoul" },
  { city: "Shanghai", zone: "Asia/Shanghai" },
  { city: "Singapore", zone: "Asia/Singapore" },
  { city: "Stockholm", zone: "Europe/Stockholm" },
  { city: "Sydney", zone: "Australia/Sydney" },
  { city: "Tokyo", zone: "Asia/Tokyo" },
  { city: "Toronto", zone: "America/Toronto" },
  { city: "Vancouver", zone: "America/Vancouver" },
  { city: "Vienna", zone: "Europe/Vienna" },
  { city: "Warsaw", zone: "Europe/Warsaw" },
  { city: "Zurich", zone: "Europe/Zurich" },
];

// "rome " -> "Europe/Rome"; undefined for a city not in the list.
export const zoneForCity = (city: string) => {
  const c = city.trim().toLowerCase();
  return cities.find((x) => x.city.toLowerCase() === c)?.zone;
};

// Every zone this browser knows, for the zone picker. `keep` (a saved zone or
// this device's) is added if the browser's list leaves it out, e.g. "UTC".
export const allZones = (...keep: (string | null | undefined)[]) => {
  const zones = new Set(Intl.supportedValuesOf("timeZone"));
  for (const z of keep) if (z) zones.add(z);
  return [...zones].sort();
};

// "America/Argentina/Buenos_Aires" -> "America / Argentina / Buenos Aires"
export const zoneLabel = (zone: string) => zone.replaceAll("_", " ").replaceAll("/", " / ");
