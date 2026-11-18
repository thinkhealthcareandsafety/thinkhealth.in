export const site = {
  name: "Think Health",
  legalName: "Think Health Care and Safety",
  url: "https://www.thinkhealth.in",
  tagline: "India's #1 CPR & AED Training Partner",
  description:
    "AHA-certified CPR, AED, first aid, fire safety and emergency response training for workplaces across India and South Asia. 70,000+ people trained since 2011.",
  phones: ["+918007700006", "+919356080806", "+919823101908", "+918007000884"],
  phoneDisplay: "+91 80077 00006",
  emails: { sales: "sales@thinkhealth.in", training: "training@thinkhealth.in" },
  address: {
    // Matches the Google Business Profile exactly (confirm Rainbow Plaza / 411027 vs 411017 with the team)
    street: "Office 302, 3rd Floor, Kunal Icon Road, Sunshine Villas, Dwarkadheesh Gardens, Pimple Saudagar",
    locality: "Pimpri-Chinchwad",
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
  stats: { trained: "70,000+", clients: "200+", since: "2011" },
  sister: {
    shop: "https://www.buyaedindia.com",
    aedsmartx: "https://aedsmartx.com",
    inspector: "https://inspector.aedsmartx.com",
    gatesmartx: "https://gatesmartx.com",
    actionreadyx: "https://actionreadyx.gatesmartx.com",
  },
  social: [] as string[],
};

export const nav = [
  { href: "/", label: "Home" },
  { href: "/about-us", label: "About" },
  { href: "/trainings", label: "Trainings" },
  { href: "/safety-packages", label: "Safety packages" },
  { href: "/solutions", label: "Software" },
  { href: "/gallery", label: "Gallery" },
];
