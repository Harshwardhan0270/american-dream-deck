// American Dream Mall — Sales Deck Content Data

export const PROPERTY = {
  name: "American Dream",
  tagline: "The World's Most Extraordinary Destination",
  location: "East Rutherford, New Jersey",
  address: "1 American Dream Way, East Rutherford, NJ 07073",
  squareFeet: "3.5M",
  squareFeetFull: "3,500,000",
  openedYear: 2019,
  website: "https://www.americandream.com",
};

export const HERO_STATS = [
  { value: "40M+", label: "Annual Visitors" },
  { value: "3.5M", label: "Square Feet" },
  { value: "450+", label: "Brands & Experiences" },
  { value: "#1", label: "Entertainment Destination in the Americas" },
];

export const WHY_STATS = [
  {
    value: "40M+",
    label: "Annual Visitors",
    sub: "More than Disney World's annual attendance",
  },
  {
    value: "120M",
    label: "People Within 1 Hour",
    sub: "The largest consumer market on Earth",
  },
  {
    value: "$85K",
    label: "Avg. Household Income",
    sub: "Premium purchasing power in the catchment area",
  },
  {
    value: "3.5M",
    label: "Square Feet",
    sub: "2nd largest mall in the Western Hemisphere",
  },
  {
    value: "55%",
    label: "Entertainment & F&B",
    sub: "Unmatched non-retail mix drives repeat visits",
  },
  {
    value: "365",
    label: "Days of Programming",
    sub: "Year-round events, activations, and experiences",
  },
];

export const DEMOGRAPHICS = {
  catchment: "120M people within 1 hour",
  avgAge: 34,
  femaleShare: 58,
  householdIncome: "$85,000+",
  internationalVisitors: "35%",
  repeatVisitRate: "72%",
  avgDwellTime: "4.2 hours",
  segments: [
    { label: "Families", pct: 38 },
    { label: "Millennials & Gen Z", pct: 31 },
    { label: "Luxury Shoppers", pct: 18 },
    { label: "International Tourists", pct: 13 },
  ],
};

export const RETAIL_TENANTS = [
  { name: "Hermès", tier: "luxury", category: "Fashion" },
  { name: "Louis Vuitton", tier: "luxury", category: "Fashion" },
  { name: "Gucci", tier: "luxury", category: "Fashion" },
  { name: "Saks Fifth Avenue", tier: "luxury", category: "Department" },
  { name: "Barneys New York", tier: "luxury", category: "Department" },
  { name: "Zara", tier: "premium", category: "Fashion" },
  { name: "H&M", tier: "premium", category: "Fashion" },
  { name: "Apple", tier: "premium", category: "Tech" },
  { name: "Nike", tier: "premium", category: "Sportswear" },
  { name: "Adidas", tier: "premium", category: "Sportswear" },
  { name: "Uniqlo", tier: "premium", category: "Fashion" },
  { name: "Primark", tier: "value", category: "Fashion" },
];

export const RETAIL_STATS = [
  { value: "450+", label: "Retail & Dining Tenants" },
  { value: "$1,200", label: "Sales Per Sq Ft (Luxury Wing)" },
  { value: "97%", label: "Occupancy Rate" },
  { value: "3x", label: "Higher Dwell Time vs. Traditional Malls" },
];

export const LUXURY_FEATURES = [
  {
    title: "The Luxury Collection",
    description:
      "A curated wing housing the world's most coveted brands. Marble floors, bespoke lighting, and a clientele that expects nothing less than extraordinary.",
    icon: "diamond",
  },
  {
    title: "Private Shopping Suites",
    description:
      "Invitation-only spaces for VIP clients. Personal stylists, champagne service, and a shopping experience that rivals the finest boutiques in Paris or Milan.",
    icon: "crown",
  },
  {
    title: "Concierge & Valet",
    description:
      "White-glove service from arrival to departure. Dedicated parking, personal shopping assistance, and seamless coordination across the entire property.",
    icon: "star",
  },
];

export const DINING_VENUES = [
  {
    name: "Don Angie",
    type: "Fine Dining",
    description: "Michelin-starred Italian-American cuisine",
    image: null,
  },
  {
    name: "Nobu",
    type: "Fine Dining",
    description: "World-renowned Japanese fusion",
    image: null,
  },
  {
    name: "The Food Hall",
    type: "Food Hall",
    description: "50+ artisan vendors under one roof",
    image: null,
  },
  {
    name: "Shake Shack",
    type: "Fast Casual",
    description: "Iconic New York burger institution",
    image: null,
  },
  {
    name: "Din Tai Fung",
    type: "Asian Cuisine",
    description: "World-famous Taiwanese dumplings",
    image: null,
  },
  {
    name: "Eataly",
    type: "Italian Market",
    description: "Immersive Italian food marketplace",
    image: null,
  },
];

export const DINING_STATS = [
  { value: "100+", label: "Dining Concepts" },
  { value: "$180M", label: "Annual F&B Revenue" },
  { value: "4.2hrs", label: "Average Dwell Time" },
  { value: "3", label: "Michelin-Starred Concepts" },
];

export const ATTRACTIONS = [
  {
    name: "Nickelodeon Universe",
    category: "Theme Park",
    description:
      "The largest indoor theme park in the Western Hemisphere. 35 rides and attractions across 8 acres of pure adrenaline.",
    stats: "35 Rides · 8 Acres · 3M+ Annual Riders",
    color: "#FF6B35",
    icon: "🎢",
  },
  {
    name: "DreamWorks Water Park",
    category: "Water Park",
    description:
      "The largest indoor water park in North America. 40 water slides, a wave pool, and year-round tropical temperatures.",
    stats: "40 Slides · 532,000 Sq Ft · Year-Round",
    color: "#0EA5E9",
    icon: "🌊",
  },
  {
    name: "Big SNOW",
    category: "Indoor Ski",
    description:
      "America's only year-round indoor ski and snowboard resort. Real snow, real slopes, real thrills — regardless of the season.",
    stats: "180,000 Sq Ft · Real Snow · 365 Days",
    color: "#94A3B8",
    icon: "⛷️",
  },
  {
    name: "SEA LIFE Aquarium",
    category: "Aquarium",
    description:
      "An immersive underwater journey through 10 themed zones. Over 5,000 sea creatures in a state-of-the-art facility.",
    stats: "5,000+ Sea Creatures · 10 Zones",
    color: "#06B6D4",
    icon: "🐠",
  },
  {
    name: "Legoland Discovery Center",
    category: "Family Entertainment",
    description:
      "An interactive LEGO adventure for families. 4D cinema, master builder sessions, and a miniature New York City.",
    stats: "4D Cinema · Master Builder Classes",
    color: "#EAB308",
    icon: "🧱",
  },
  {
    name: "KidZania",
    category: "Edutainment",
    description:
      "A child-sized city where kids role-play 100+ real-world professions. The world's most innovative edutainment concept.",
    stats: "100+ Professions · 75,000 Sq Ft",
    color: "#8B5CF6",
    icon: "🏙️",
  },
];

export const EVENTS_HIGHLIGHTS = [
  {
    title: "Global Music Acts",
    description:
      "From intimate acoustic sets to full arena productions. Our 5,000-seat performing arts center has hosted Grammy winners and emerging artists alike.",
    stat: "200+ Events/Year",
  },
  {
    title: "Brand Activations",
    description:
      "Nike, Samsung, and Porsche have all activated here. 40M annual visitors means your brand reaches the most valuable audience in North America.",
    stat: "50+ Brand Partners",
  },
  {
    title: "Fashion & Culture",
    description:
      "New York Fashion Week overflow events, art installations, and cultural programming that keeps the property in the cultural conversation year-round.",
    stat: "12 Major Annual Events",
  },
  {
    title: "Corporate & Convention",
    description:
      "500,000 sq ft of flexible event space. Product launches, corporate summits, and trade shows with unmatched logistics and hospitality.",
    stat: "500K Sq Ft Event Space",
  },
];

export const VENUE_SPECS = {
  performingArts: {
    name: "American Dream Performing Arts Center",
    capacity: "5,000",
    sqft: "85,000",
    features: [
      "State-of-the-art acoustics",
      "Full production rigging",
      "Green rooms & artist suites",
      "Broadcast-ready infrastructure",
      "Flexible floor configurations",
    ],
  },
  exposition: {
    name: "American Dream Exposition Center",
    capacity: "20,000",
    sqft: "500,000",
    features: [
      "Column-free floor plan",
      "Loading dock access",
      "Integrated AV systems",
      "Catering & hospitality",
      "Adjacent hotel rooms",
    ],
  },
};

export const SPONSORSHIP_TIERS = [
  {
    tier: "Founding Partner",
    investment: "$5M+/year",
    color: "#C9A84C",
    benefits: [
      "Naming rights to a major venue or attraction",
      "Exclusive category rights across the property",
      "Year-round branded activations",
      "VIP hospitality suite",
      "Co-branded marketing campaigns",
      "Executive access & relationship management",
    ],
  },
  {
    tier: "Premier Partner",
    investment: "$1M–$5M/year",
    color: "#94A3B8",
    benefits: [
      "Prominent digital and physical signage",
      "Seasonal activation opportunities",
      "Category exclusivity in key zones",
      "Event co-sponsorship rights",
      "Data & audience insights sharing",
    ],
  },
  {
    tier: "Associate Partner",
    investment: "$250K–$1M/year",
    color: "#78716C",
    benefits: [
      "Targeted zone presence",
      "Pop-up activation space",
      "Digital advertising inventory",
      "Event participation rights",
    ],
  },
];

export const LEASING_PATHS = [
  {
    category: "Luxury Flagship",
    sqft: "2,000–15,000 sq ft",
    description:
      "Position your brand alongside the world's most prestigious names. The Luxury Collection offers unmatched co-tenancy and a clientele that spends.",
    cta: "Explore Luxury Leasing",
    color: "#C9A84C",
    icon: "💎",
  },
  {
    category: "Retail & Fashion",
    sqft: "500–5,000 sq ft",
    description:
      "High-traffic corridors with 40M annual visitors. Premium inline and anchor positions available across multiple retail zones.",
    cta: "View Available Spaces",
    color: "#8B5CF6",
    icon: "🛍️",
  },
  {
    category: "Food & Beverage",
    sqft: "200–10,000 sq ft",
    description:
      "From fast casual to fine dining. Join a curated F&B mix that drives destination visits and extends dwell time beyond any traditional mall.",
    cta: "F&B Opportunities",
    color: "#EF4444",
    icon: "🍽️",
  },
  {
    category: "Pop-Up & Experiential",
    sqft: "100–2,000 sq ft",
    description:
      "Short-term, high-impact. Test a concept, launch a product, or create a moment. Flexible terms, premium locations, immediate audience.",
    cta: "Book a Pop-Up",
    color: "#06B6D4",
    icon: "⚡",
  },
];

export const NAV_SECTIONS = [
  { id: "hero", label: "Home" },
  { id: "why", label: "Why American Dream" },
  { id: "retail", label: "Retail" },
  { id: "luxury", label: "Luxury" },
  { id: "dining", label: "Dining" },
  { id: "attractions", label: "Entertainment" },
  { id: "events", label: "Events" },
  { id: "leasing", label: "Leasing" },
  { id: "sponsorship", label: "Sponsorship" },
  { id: "contact", label: "Contact" },
];
