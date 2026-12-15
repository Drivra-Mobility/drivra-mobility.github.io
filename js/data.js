// Content for the site. Edit here; nothing else needs to change.
// Rule: every line must agree with Drivra's GSMA Innovation Fund application
// (December 2026). No counts, revenue or other figures on the site.
// Nepali lines (np) are drafts: a Nepali speaker checks them before release.

export const OFFICE = {
  address: "Chandol Chowk, Kathmandu - 04, Nepal",
  addressNp: "चण्डोल चोक, काठमाडौं - ४",
  phones: ["+977-9768601858", "+977-9768601859"],
  email: "salina0124@gmail.com",
  map: "https://www.google.com/maps?q=27.725153866044774,85.33718287246091&z=17&output=embed",
};

// The two things Drivra offers. Only these appear on the home page.
export const OFFERINGS = [
  {
    id: "ride-to-own",
    path: "/ride-to-own",
    status: "Pilot from March 2027",
    name: "Drivra Ride to Own",
    np: "किस्ता तिर्दै बाइक आफ्नो बनाउनुहोस्।",
    tagline:
      "Ride one of our two-wheelers from day one and own it through fixed instalments you can afford in weak weeks.",
  },
  {
    id: "fleet",
    path: "/fleet",
    status: "On the road in Kathmandu",
    name: "Drivra Fleet",
    np: "Yango मा Drivra मार्फत राइड गर्नुहोस्।",
    tagline:
      "Ride on Yango through our fleet park with your own two-wheeler, or drive one of ours as a salaried driver.",
  },
];

// Ride to Own, in the words of the GSMA application.
export const RIDE_TO_OWN = {
  problem: [
    "Ride-hailing is work anyone with a licence and a two-wheeler can start. Most people who want it do not own a bike and cannot buy one.",
    "Banks lend against land, and hire purchase needs a large down payment. So people rent a bike, or ride someone else's on salary, and never build anything of their own.",
    "Income also swings from week to week, so a payment set on an average week is too heavy in a weak one.",
  ],
  steps: [
    {
      title: "Ride with us",
      body: "Start in our fleet or our Yango park. Every ride builds your record with Drivra.",
    },
    {
      title: "Qualify on your rides",
      body: "We look at the days, hours and fares you ride, not land, savings or a credit history.",
    },
    {
      title: "Pick a plan that fits",
      body: "Choose 3, 6 or 12 months on a new or used bike, with a small deposit. Each instalment is fixed and sized for your weak weeks, not your average.",
    },
    {
      title: "Own it",
      body: "Drivra owns the bike until your last instalment. Then it is yours.",
    },
  ],
  fair: [
    "A small deposit, not a large down payment",
    "A fixed price, shown up front",
    "No late fees",
    "Skip days when a week goes badly",
    "Insurance, road tax and tracking included in the instalment",
    "A spare bike if yours breaks down",
    "A weekly drop-in session at our office, open to any rider",
  ],
  pay: [
    {
      title: "You ride on Yango through Drivra",
      body: "Yango pays your fares to Drivra and we pay you. Your instalment is taken at payout, so there is nothing to remember.",
    },
    {
      title: "You ride on Uber or Pathao",
      body: "Pay your instalment to Drivra by eSewa or Khalti.",
    },
  ],
  data: [
    "We are building tools that read your ride record to see whether you qualify, which plan fits your weak weeks, and when your income starts to fall, so we can call you and offer skip days before you fall behind.",
    "Our staff make every decision and can show you the reasons. Your data is used with your consent and never sold.",
  ],
  women: {
    title: "Women riders welcome",
    np: "महिला राइडरहरूलाई स्वागत छ।",
    body: "From January 2027 we are recruiting women for Ride to Own, with onboarding led by women on our team, scooter training and help getting a licence.",
  },
};

export const FLEET = {
  ways: [
    {
      title: "Have a two-wheeler? Ride on Yango through Drivra",
      body: "Register on Yango through our fleet park. Yango pays your fares to Drivra, and we pay you by bank transfer through ConnectIPS.",
    },
    {
      title: "No bike? Drive one of ours",
      body: "Drive a Drivra-owned two-wheeler as a salaried driver. We handle the bike, its tracking and its upkeep.",
    },
  ],
  extras: [
    "Every Drivra bike is tracked by GPS, for its safety and yours",
    "Help at our office when you need it",
    "A path from riding to owning, through Drivra Ride to Own",
  ],
  platforms:
    "Ride-hailing platforms: we run fleet parks in Kathmandu and are open to partnering.",
};

// Listed off the home page only (footer and About).
export const MORE = [
  {
    id: "express",
    path: "/express",
    name: "Drivra Express",
    tagline: "A B2B delivery platform we built for businesses in the Kathmandu Valley.",
    body: "Merchants book a pickup, parcels move through a central hub, and customers follow each one by tracking code, with cash on delivery.",
  },
];

export const MISSION =
  "To help people across Nepal earn a steadier income from ride-hailing and own the two-wheeler they earn with.";

export const VISION =
  "A Nepal where every ride-hailing rider can forecast their income and own the vehicle they ride.";

export const ENGINE =
  "At the centre is the Drivra engine, our own platform. It recruits riders, runs our fleet, reads ride data live from our ride-hailing partner and tracks every bike by GPS.";

// Titles follow the GSMA application: two founders, a CEO, two investors.
export const TEAM = [
  {
    name: "Salina Sharma",
    role: "CEO",
    bio: "MBA with 10+ years of experience in project management, business development, and organizational leadership, driving execution and strategic growth.",
  },
  {
    name: "Sandeep Sharma",
    role: "Co-founder, Managing Director",
    bio: "Educator, engineer, and entrepreneur with leadership experience across education, technology, mobility, and venture building, focused on scaling high-growth businesses.",
  },
  {
    name: "Ayush Subedi",
    role: "Co-founder, CTO",
    bio: "Builds AI products and runs HuSig, a Kathmandu AI company. Former CTO of Tootle, with deep expertise in ride-hailing platforms and scalable software systems.",
  },
  {
    name: "Diwas Shrestha",
    role: "Investor",
    bio: "15+ years of experience in business development, operations and professional training across Nepal and Australia.",
  },
  {
    name: "Suman KC",
    role: "Investor",
    bio: "Founder of four driving centers across Kathmandu, with extensive expertise in driver training, licensing, recruitment and fleet operations.",
  },
];
