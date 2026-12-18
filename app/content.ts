// All business details live here so they're easy to update in one place.
// Items marked "CONFIRM" are reasonable defaults based on local market research —
// verify them with the owner before launch.

export const business = {
  name: "Swim Haven",
  tagline: "Pool + Spa · Service + Repair",
  owner: "Amanda Phillips",
  phoneDisplay: "(559) 705-4365",
  phoneHref: "tel:+15597054365",
  smsHref: "sms:+15597054365",
  email: "aavp0023@gmail.com",
  // CONFIRM: exact cities served
  serviceArea: ["Fresno", "Clovis", "Madera", "Sanger", "Selma", "Kerman"],
  // CONFIRM: business hours
  hours: [
    { days: "Mon – Fri", time: "7:00 AM – 6:00 PM" },
    { days: "Saturday", time: "8:00 AM – 2:00 PM" },
    { days: "Sunday", time: "Closed" },
  ],
};

export type IconName =
  | "wave"
  | "spa"
  | "wrench"
  | "sparkle"
  | "filter"
  | "brush";

export const services: {
  icon: IconName;
  title: string;
  blurb: string;
  points: string[];
}[] = [
  {
    icon: "wave",
    title: "Weekly Pool Service",
    blurb:
      "Same day every week: we clean the pool, balance the water and check the equipment so you only have to swim.",
    points: ["Skim, brush & vacuum", "Chemical testing & balancing", "Basket & equipment check"],
  },
  {
    icon: "spa",
    title: "Spa & Hot Tub Care",
    blurb:
      "Attached spa or stand-alone hot tub, we keep it clean, sanitized and running at the right temperature.",
    points: ["Water balancing", "Filter rinse & replacement", "Drain, clean & refill"],
  },
  {
    icon: "wrench",
    title: "Equipment Repair",
    blurb:
      "We diagnose and fix the gear that keeps your water moving, warm and clean.",
    points: ["Pumps & motors", "Heaters & heat pumps", "Salt systems, timers & leaks"],
  },
  {
    icon: "sparkle",
    title: "Green Pool Rescue",
    blurb:
      "Swamp to swimmable. We shock, scrub and filter neglected or algae-filled pools until the water is clear.",
    points: ["Algae treatment", "Debris removal", "Full water rebalance"],
  },
  {
    icon: "filter",
    title: "Filter Cleaning",
    blurb:
      "A clean filter means clearer water, lower pressure and less strain on your pump. Recommended 2–3× a year.",
    points: ["Cartridge filters", "DE filters & grids", "Sand filter service"],
  },
  {
    icon: "brush",
    title: "One-Time Cleanups",
    blurb:
      "Getting ready for a party, a home sale or the start of summer? We'll get it looking its best.",
    points: ["Seasonal openings", "Tile line cleaning", "Move-in / move-out cleans"],
  },
];

export const weeklyChecklist = [
  "Skim the surface and remove floating debris",
  "Brush walls, steps and tile line",
  "Vacuum the pool floor",
  "Empty skimmer and pump baskets",
  "Test and balance chlorine, pH and alkalinity",
  "Check filter pressure and backwash as needed",
  "Inspect pump, filter, heater and timers",
  "Let you know what we found and what we did",
];

// CONFIRM: pricing. Defaults reflect typical Fresno-area rates
// ($120–$190/mo for weekly service).
export const plans = [
  {
    name: "Chem Check",
    price: "$95",
    period: "/mo",
    desc: "For owners who handle the cleaning and want the water chemistry done right.",
    features: [
      "Weekly water test",
      "Chemicals balanced & added",
      "Basket check",
      "Equipment glance-over",
    ],
    featured: false,
  },
  {
    name: "Full Service",
    price: "$145",
    period: "/mo",
    desc: "Our most popular plan. A clean pool every week without lifting a finger.",
    features: [
      "Everything in Chem Check",
      "Skim, brush & vacuum",
      "Filter backwash as needed",
      "Equipment inspection",
      "Visit notes after every service",
    ],
    featured: true,
  },
  {
    name: "Pool + Spa",
    price: "$175",
    period: "/mo",
    desc: "Full weekly service for your pool and the attached spa or hot tub.",
    features: [
      "Everything in Full Service",
      "Spa cleaning & balancing",
      "Spa filter rinse",
      "Priority repair scheduling",
    ],
    featured: false,
  },
];

export const marquee = [
  "Weekly Pool Service",
  "Spa + Hot Tub Care",
  "Equipment Repair",
  "Green Pool Rescue",
  "Filter Cleaning",
  "One-Time Cleanups",
];

// Standard residential target ranges, shown on the "service ticket".
// `pos` = where the marker sits on the gauge (0–100).
export const waterTargets = [
  { label: "Free chlorine", range: "1–3 ppm", pos: 50 },
  { label: "pH", range: "7.4–7.6", pos: 55 },
  { label: "Total alkalinity", range: "80–120 ppm", pos: 48 },
  { label: "Calcium hardness", range: "200–400 ppm", pos: 52 },
  { label: "Stabilizer (CYA)", range: "30–50 ppm", pos: 45 },
];

export const greenRescue = [
  "Algae shock & targeted treatment",
  "Brushing walls, floor and steps",
  "Leaf & debris removal",
  "Filter clean so the water stays clear",
  "Full chemical rebalance",
];

export const steps = [
  {
    title: "Call or text",
    text: "Tell us about your pool or spa. Quotes are free and we'll get back to you quickly.",
  },
  {
    title: "We take a look",
    text: "We check your water, equipment and setup, then recommend the right plan.",
  },
  {
    title: "Enjoy the water",
    text: "Service starts on a set day each week. You swim, we handle the rest.",
  },
];

export const faqs = [
  {
    q: "Do I need to be home during service?",
    a: "No. We just need access to the backyard and equipment, so leave the gate unlocked or share a code. Please keep pets inside on service day.",
  },
  {
    q: "Are chemicals included in the monthly price?",
    a: "Standard chemicals (chlorine, acid and basic balancers) are included in our weekly plans. Specialty treatments like algaecide, phosphate remover or a green pool rescue are quoted separately.",
  },
  {
    q: "How often should my pool be serviced?",
    a: "Weekly service is the standard for Central Valley pools. Our hot summers, sun and dust make water chemistry change fast, and weekly visits keep algae from getting a foothold.",
  },
  {
    q: "Do you service spas and hot tubs?",
    a: "Yes. Pool + spa is in our name. We service attached spas and stand-alone hot tubs, either with your pool plan or on their own.",
  },
  {
    q: "My pool is green. Can you fix it?",
    a: "Yes. Our Green Pool Rescue clears algae-filled pools. Most turn around within a few visits, depending on how far gone the water is. Call for a free quote.",
  },
  {
    q: "Do you do one-time cleanings or repairs without a contract?",
    a: "Yes. One-time cleanups, filter cleans and equipment repairs are all available without a weekly plan.",
  },
];
