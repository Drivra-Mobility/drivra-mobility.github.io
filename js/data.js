// Content for the site. Edit here; render.js turns it into pages.
// Keep it to what a rider or partner needs: no counts, revenue or other figures.

export const OFFICE = {
  address: "Chandol Chowk, Kathmandu - 04, Nepal",
  phones: ["+977-9768601858", "+977-9768601859"],
  map: "https://www.google.com/maps?q=27.725153866044774,85.33718287246091&z=17&output=embed",
};

export const PARTNERS = {
  yango: { name: "Yango", logo: "/assets/partners/yango.svg" },
};

export const PARTNER_NOTE =
  "Ride-hailing platforms: we run fleet parks in Kathmandu and are open to partnering.";

// The three ways to ride, in the order they appear everywhere.
export const OFFERINGS = [
  {
    id: "fleet",
    path: "/fleet",
    status: "On the road in Kathmandu",
    name: "Drivra Fleet",
    photo: "/assets/fleet.jpg",
    tagline: "No bike? Drive a Drivra two-wheeler as a salaried driver. We look after the bike.",
  },
  {
    id: "aggregator",
    path: "/aggregator",
    status: "Live with Yango",
    name: "Drivra Aggregator",
    partner: "yango",
    // Photo: Saroj Khanal, WordPress Photo Directory, CC0 1.0.
    photo: "/assets/aggregator.jpg",
    tagline: "Have a two-wheeler? Ride on Yango through Drivra. Yango pays your fares to us, and we pay you.",
  },
  {
    id: "ride-to-own",
    path: "/ride-to-own",
    status: "Pilot from March 2027",
    name: "Drivra Ride to Own",
    photo: "/assets/finance.jpg",
    tagline:
      "Ride one of our two-wheelers from day one and own it through fixed instalments you can afford in weak weeks.",
  },
];

// Home: the path from first visit to owning a bike. art = a drawing in art.js.
export const HOW_IT_WORKS = [
  { art: "office", title: "Visit our office", body: "Come to Chandol Chowk and talk to our team about the way to ride that suits you." },
  { art: "register", title: "Get set up", body: "We sign you up and get you ready to ride, with a Drivra bike or your own." },
  { art: "ride", title: "Ride", body: "Take rides on your own two-wheeler, or on one of ours." },
  { art: "payout", title: "Get paid", body: "Fleet drivers earn a salary. Aggregator riders are paid to their bank account." },
  { art: "key", title: "Own your bike", body: "From March 2027, your record with us can help you qualify for Ride to Own." },
];

export const WHY = [
  { title: "One office to come to", body: "Questions about pay, your bike or the app are answered in person, at Chandol Chowk." },
  { title: "Paid to your bank", body: "Yango pays your fares to Drivra, and we transfer your earnings to your bank account through ConnectIPS." },
  { title: "Bikes looked after", body: "Every Drivra bike is tracked by GPS and kept in good repair, for its safety and yours." },
  { title: "Kept in the loop", body: "We keep riders posted by SMS, in plain words." },
  { title: "A path to owning", body: "Drivra Ride to Own lets riders own the two-wheeler they earn with, through fixed instalments." },
  { title: "Your data, your consent", body: "We use your ride record only with your consent, and we never sell it." },
];

export const FLEET = {
  intro: [
    "Drivra Fleet is for people who want to earn from ride-hailing but do not have a bike.",
    "You drive a Drivra-owned two-wheeler as a salaried driver. We handle the bike, its tracking and its upkeep, so you can focus on riding.",
  ],
  who: [
    "People who want ride-hailing work but do not own a bike",
    "Riders who would rather earn a salary than pay rent on a bike",
  ],
  get: [
    "A Drivra two-wheeler to ride",
    "A salary, with no bike to buy or rent",
    "Upkeep of the bike, handled by us",
    "GPS tracking, for the bike's safety and yours",
    "Help at our office whenever you need it",
    "A path to a bike of your own, through Drivra Ride to Own",
  ],
  join: [
    { art: "office", title: "Visit our office", body: "Bring your driving licence to Chandol Chowk." },
    { art: "team", title: "Meet our team", body: "We talk through the work and the bike, and answer your questions." },
    { art: "bike", title: "Get your bike", body: "We hand over a Drivra two-wheeler, tracked by GPS and ready to ride." },
    { art: "ride", title: "Start riding", body: "Take rides and earn your salary, with our team behind you." },
  ],
  faq: [
    { q: "Who owns the bike?", a: "Drivra does. You drive it as a salaried driver, and we handle its tracking and upkeep." },
    { q: "Can I own a bike later?", a: "Yes. Drivra Ride to Own lets riders own a two-wheeler through fixed instalments. Our pilot starts in March 2027." },
    { q: "What do I need to start?", a: "Your driving licence. Come to our office and our team will take it from there." },
  ],
};

export const AGGREGATOR = {
  intro: [
    "Drivra Aggregator is for riders who have their own two-wheeler.",
    "Drivra is a Yango fleet park in Kathmandu. You register on Yango through us and ride with the Yango app. Yango pays your fares to Drivra, and we pay you.",
  ],
  flow: [
    { art: "ride", title: "You ride on Yango", body: "Take rides with the Yango app, on your own two-wheeler." },
    { art: "fares", title: "Yango pays Drivra", body: "Your fares are paid to Drivra, your fleet park." },
    { art: "payout", title: "Drivra pays you", body: "We transfer your earnings to your bank account through ConnectIPS." },
  ],
  join: [
    { art: "office", title: "Visit our office", body: "Come to Chandol Chowk with your driving licence and your two-wheeler." },
    { art: "register", title: "Register on Yango", body: "We sign you up on Yango through our fleet park." },
    { art: "ride", title: "Start riding", body: "Take rides with the Yango app." },
    { art: "help", title: "Get help when you need it", body: "Questions about pay or the app are answered at our office." },
  ],
  who: [
    "Riders with their own two-wheeler",
    "Riders new to ride-hailing who want help getting started",
    "Riders who want a local team to talk to",
  ],
  get: [
    "Help signing up on Yango",
    "Earnings paid to your bank account through ConnectIPS",
    "Help at our office, in person",
    "Updates by SMS",
    "A path to a new bike, through Drivra Ride to Own",
  ],
  faq: [
    { q: "Do I need my own bike?", a: "Yes, for Drivra Aggregator. If you do not have one, Drivra Fleet lets you drive one of ours as a salaried driver." },
    { q: "Who pays me?", a: "Drivra. Yango pays your fares to us, and we transfer your earnings to your bank account through ConnectIPS." },
    { q: "Is Drivra part of Yango?", a: "No. Drivra is an independent company in Kathmandu and a Yango fleet park partner." },
  ],
};

export const RIDE_TO_OWN = {
  problem: [
    "Ride-hailing is work anyone with a licence and a two-wheeler can start. Most people who want it do not own a bike and cannot buy one.",
    "Banks lend against land, and hire purchase needs a large down payment. So people rent a bike, or ride someone else's on salary, and never build anything of their own.",
    "Income also swings from week to week, so a payment set on an average week is too heavy in a weak one.",
  ],
  steps: [
    { art: "ride", title: "Ride with us", body: "Start in Drivra Fleet or Drivra Aggregator. Every ride builds your record with Drivra." },
    { art: "score", title: "Qualify on your rides", body: "We look at the days, hours and fares you ride, not land, savings or a credit history." },
    { art: "plan", title: "Pick a plan that fits", body: "Choose 3, 6 or 12 months on a new or used bike, with a small deposit. Each instalment is fixed and sized for your weak weeks." },
    { art: "key", title: "Own it", body: "Drivra owns the bike until your last instalment. Then it is yours." },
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
    { title: "You ride on Yango through Drivra", body: "Yango pays your fares to Drivra and we pay you. Your instalment is taken at payout, so there is nothing to remember." },
    { title: "You ride on another app", body: "Pay your instalment to Drivra by eSewa or Khalti." },
  ],
  care: [
    "We look at your ride record to see whether you qualify and which plan fits your weak weeks. If your rides start to drop, we call you and offer skip days before you fall behind.",
    "Our staff make every decision and can show you the reasons. Your data is used with your consent and never sold.",
  ],
  faq: [
    { q: "When does Ride to Own start?", a: "Our pilot starts in March 2027. Come to our office to ask about joining." },
    { q: "How long are the plans?", a: "3, 6 or 12 months, on a new or used bike." },
    { q: "Do I need a large down payment?", a: "No. You pay a small deposit instead of the large down payment hire purchase needs." },
    { q: "Who owns the bike while I pay?", a: "Drivra owns it until your last instalment. Then it is yours." },
    { q: "What if I have a bad week?", a: "Instalments are sized for your weak weeks, skip days help when a week goes badly, and there are no late fees." },
  ],
};

export const HOME_FAQ = [
  { q: "Do I need my own two-wheeler?", a: "No. With Drivra Fleet you drive one of ours as a salaried driver. If you have your own, Drivra Aggregator lets you ride on Yango through us." },
  { q: "Which app do I ride on?", a: "Yango. Drivra is a Yango fleet park, so you register on Yango through us." },
  { q: "How do I get paid?", a: "Fleet drivers earn a salary. Aggregator riders: Yango pays your fares to Drivra, and we pay you by bank transfer through ConnectIPS." },
  { q: "Can I own the bike I ride?", a: "That is what Drivra Ride to Own is for. Our pilot starts in March 2027." },
  { q: "How do I sign up?", a: "Come to our office at Chandol Chowk with your driving licence. Our team will set you up." },
];

// Listed off the home page only (footer and About).
export const MORE = [
  {
    id: "express",
    path: "/express",
    name: "Drivra Express",
    photo: "/assets/logistics.jpg",
    tagline: "A B2B delivery platform we built for businesses in the Kathmandu Valley.",
    body: "Merchants book a pickup, parcels move through a central hub, and customers follow each one by tracking code, with cash on delivery.",
  },
];

export const MISSION =
  "To help people across Nepal earn a steadier income from ride-hailing and own the two-wheeler they earn with.";

export const VISION =
  "A Nepal where every ride-hailing rider can forecast their income and own the vehicle they ride.";

export const HOW_WE_WORK = [
  "We run our own software to sign riders up, look after our bikes, pay riders and keep them posted by SMS. Every Drivra bike is tracked by GPS.",
  "Our team works from our office at Chandol Chowk, and any rider can come in.",
];

export const VALUES = [
  { title: "Fair, fixed terms", body: "Prices are shown up front, with no late fees." },
  { title: "People decide", body: "Our staff make every Ride to Own decision, and can show you the reasons." },
  { title: "Consent first", body: "We use riders' data only with their consent, and never sell it." },
  { title: "A path to owning", body: "We want riders to own the two-wheeler they earn with." },
];

export const CAREERS = [
  { title: "Fleet drivers", body: "Drive a Drivra two-wheeler as a salaried driver." },
  { title: "Riders", body: "Ride on Yango through Drivra, on your own two-wheeler." },
  { title: "Office and operations", body: "Help riders sign up, look after our fleet and run our office in Kathmandu." },
];

export const TEAM = [
  {
    name: "Sandeep Sharma",
    role: "Co-founder",
    bio: "Educator, engineer, and entrepreneur with leadership experience across education, technology, mobility, and venture building, focused on scaling high-growth businesses.",
  },
  {
    name: "Ayush Subedi",
    role: "Co-founder",
    bio: "Principal AI engineer. Former CTO of Tootle, former CEO of Code for Nepal, and formerly with the World Bank. Deep expertise in ride-hailing platforms and scalable software systems.",
  },
  {
    name: "Salina Sharma",
    role: "CEO",
    bio: "MBA with 10+ years of experience in project management, business development, and organizational leadership, driving execution and strategic growth.",
  },
];
