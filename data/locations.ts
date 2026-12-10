export const locationServices = [
  "web-development","software-development","ai-machine-learning","cloud-devops","cybersecurity","ui-ux-design","digital-marketing","social-media-management","erp-digital-transformation"
] as const;

export const locations = [
  { slug: "london-united-kingdom", city: "London", country: "United Kingdom" },
  { slug: "manchester-united-kingdom", city: "Manchester", country: "United Kingdom" },
  { slug: "new-york-united-states", city: "New York", country: "United States" },
  { slug: "san-francisco-united-states", city: "San Francisco", country: "United States" },
  { slug: "toronto-canada", city: "Toronto", country: "Canada" },
  { slug: "sydney-australia", city: "Sydney", country: "Australia" },
  { slug: "dublin-ireland", city: "Dublin", country: "Ireland" },
  { slug: "dubai-united-arab-emirates", city: "Dubai", country: "United Arab Emirates" },
  { slug: "abu-dhabi-united-arab-emirates", city: "Abu Dhabi", country: "United Arab Emirates" },
  { slug: "singapore-singapore", city: "Singapore", country: "Singapore" },
  { slug: "berlin-germany", city: "Berlin", country: "Germany" },
  { slug: "amsterdam-netherlands", city: "Amsterdam", country: "Netherlands" },
  { slug: "lahore-pakistan", city: "Lahore", country: "Pakistan" },
  { slug: "karachi-pakistan", city: "Karachi", country: "Pakistan" },
  { slug: "islamabad-pakistan", city: "Islamabad", country: "Pakistan" },
  { slug: "mumbai-india", city: "Mumbai", country: "India" },
  { slug: "riyadh-saudi-arabia", city: "Riyadh", country: "Saudi Arabia" },
  { slug: "doha-qatar", city: "Doha", country: "Qatar" },
];

export function locationBySlug(slug: string) { return locations.find(l => l.slug === slug); }
