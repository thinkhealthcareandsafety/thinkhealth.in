export const site = {
  name: "Think Health",
  legalName: "Think Health Care and Safety",
  url: "https://www.thinkhealth.in",
  tagline: "India's #1 CPR & AED Training Partner",
  description:
    "AHA-certified CPR, AED, first aid, fire safety and emergency response training for workplaces across India and South Asia. 75,000+ people trained since 2011.",
  phones: ["+918007700006", "+919356080806", "+919823101908", "+918007000884"],
  phoneDisplay: "+91 80077 00006",
  emails: { sales: "sales@thinkhealth.in", training: "training@thinkhealth.in" },
  address: {
    // Confirmed by the owner. Keep the Google Business Profile identical to this.
    street: "302 Rainbow Plaza, Pimple Saudagar",
    locality: "Pune",
    region: "Maharashtra",
    postalCode: "411017",
    country: "IN",
  },
  hours: [
    { days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], opens: "09:00", closes: "18:00" },
    { days: ["Saturday"], opens: "09:00", closes: "16:00" },
  ],
  google: { rating: "5.0", reviews: "945", maps: "https://www.google.com/maps/search/?api=1&query=Think+Health+CPR+AED+Training+Pimple+Saudagar" },
  founded: "2011",
  stats: { trained: "75,000+", clients: "250+", since: "2011" },
  sister: {
    shop: "https://www.buyaedindia.com",
    aedsmartx: "https://aedsmartx.com",
    inspector: "https://inspector.aedsmartx.com",
    gatesmartx: "https://gatesmartx.com",
    actionreadyx: "/solutions#actionreadyx", // its own domain is not live yet
  },
  social: [
    { name: "Instagram", handle: "@think_health_india", href: "https://www.instagram.com/think_health_india/" },
    { name: "LinkedIn", handle: "Think Health", href: "https://www.linkedin.com/in/thinkhealth/" },
    { name: "Facebook", handle: "Think Health Care Pune", href: "https://www.facebook.com/people/Think-Health-Care-Pune/61560270224373/" },
  ] as { name: string; handle: string; href: string }[],
};

export const nav = [
  { href: "/trainings", label: "Training" },
  { href: "/safety-packages", label: "Packages" },
  { href: "/solutions", label: "Software" },
  { href: "/gallery", label: "Gallery" },
  { href: "/about-us", label: "About" },
];
