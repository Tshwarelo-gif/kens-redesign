// Single source of truth for business/contact info.
// This exists specifically to fix the original site's biggest trust problem:
// different pages listed different names and numbers. Every component
// imports from here, so the whole site can never contradict itself.
export const business = {
  name: "Ken's Driving School",
  founded: 1998,
  phoneDisplay: "011 900 7005",
  phoneHref: "tel:+27119007005",
  whatsappDisplay: "074 148 6288",
  whatsappHref: "https://wa.me/27741486288",
  email: "info@kensdrivingschool.co.za",
  address: "10 Kareeberg Place, Albertsdal, Alberton, 1448",
  hours: "Mon – Fri, 08:00 – 16:30",
};

export const pricing = [
  {
    tier: "Single Lesson",
    price: "R380",
    unit: "per hour",
    features: [
      "Code 8 manual or automatic",
      "Dual-control Polo Vivo",
      "Picked up from home or work",
    ],
  },
  {
    tier: "5-Lesson Package",
    price: "R1 750",
    unit: "save R150",
    featured: true,
    features: [
      "Best for building confidence",
      "Flexible scheduling",
      "Progress check-in after lesson 3",
    ],
  },
  {
    tier: "Learner's + K53 Prep",
    price: "R2 950",
    unit: "full package",
    features: [
      "Learner's licence theory prep",
      "K53 route-specific coaching",
      "Mock test before the real one",
    ],
  },
];

export const journey = [
  { step: 1, label: "Learner's Licence", detail: "Theory prep for the written test" },
  { step: 2, label: "Lessons", detail: "Dual-control car, patient instructors" },
  { step: 3, label: "K53 Test Prep", detail: "Mock tests on real routes" },
  { step: 4, label: "Licensed", detail: "Confident, safe, road-ready" },
];

export const regions = [
  {
    name: "North",
    suburbs: ["Sandton", "Bryanston", "Morningside", "Rivonia", "Randburg", "Fourways", "Broadacres", "Douglasdale"],
  },
  {
    name: "South",
    suburbs: ["Alberton", "Albertsdal", "Brackendowns", "Rosettenville", "Johannesburg South"],
  },
  {
    name: "East",
    suburbs: ["Edenvale", "Bedfordview", "Kempton Park", "Linbro Park", "Greenstone"],
  },
  {
    name: "West",
    suburbs: ["Roodepoort", "Randfontein"],
  },
];
