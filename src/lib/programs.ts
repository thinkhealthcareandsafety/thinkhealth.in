export type Program = {
  slug: string;
  name: string;
  short: string;
  word: string;
  tag: string;
  desc: string;
  learn: string[];
  outcome: string;
  img: string;
  cover?: boolean;
  wide?: boolean;
  badge?: string;
  teaser: string;
};

export const programs: Program[] = [
  {
    slug: "cpr-aed",
    name: "CPR & AED Training",
    short: "CPR & AED",
    word: "CPR",
    badge: "Most popular · AHA certified",
    tag: "Be ready when every second counts.",
    teaser: "Master hands-on CPR and operate AEDs with speed and accuracy.",
    desc: "Cardiac emergencies can strike anyone, anywhere. Certified by the American Heart Association, this is our most popular and impactful program.",
    learn: ["Hands-on CPR for adults, children and infants", "Correct use of Automated External Defibrillators", "Real-time emergency simulations", "Workplace emergency protocols"],
    outcome: "Your people act in the first minutes, before help arrives.",
    img: "/img/trainings/prog-cpr.png",
  },
  {
    slug: "first-aid",
    name: "First Aid Training",
    short: "First Aid",
    word: "FIRST AID",
    tag: "Confidence in crisis starts here.",
    teaser: "Treat injuries and stabilise patients before help arrives.",
    desc: "Equips teams to respond to everyday workplace injuries and medical emergencies, and to stabilise patients until professional help arrives.",
    learn: ["Stopping bleeding, treating burns, managing fractures", "Wound care and bandaging", "Choking, fainting and common emergencies", "Safe handling of injured people"],
    outcome: "Lower injury severity and a safer workplace culture.",
    img: "/img/trainings/prog-firstaid-v2.png",
  },
  {
    slug: "trauma-triage",
    name: "Emergency Response, Trauma & Triage",
    short: "Trauma & Triage",
    word: "TRIAGE",
    tag: "Critical care for high-pressure environments.",
    teaser: "Assess, prioritise and manage multiple casualties.",
    desc: "Built for high-risk industries and large facilities: managing multiple casualties and trauma situations.",
    learn: ["Triage techniques for prioritising patients", "Trauma management in accidents and disasters", "Coordinating emergency response teams"],
    outcome: "Teams stay calm and effective in chaotic emergencies.",
    img: "/img/trainings/prog-trauma-v2.png",
  },
  {
    slug: "fire-safety",
    name: "Fire Safety & Evacuation",
    short: "Fire Safety",
    word: "FIRE",
    tag: "Protect lives and workplaces from fire.",
    teaser: "Extinguisher use, hazard spotting and safe evacuation.",
    desc: "Fires spread fast. Hands-on drills prepare teams to act, not freeze.",
    learn: ["Proper use of fire extinguishers", "Identifying workplace fire hazards", "Evacuation planning and safe exits"],
    outcome: "Calm, efficient response that reduces risk to life and property.",
    img: "/img/trainings/prog-fire.png",
  },
  {
    slug: "self-defense",
    name: "Women's Safety & Self-Defense",
    short: "Self-Defense",
    word: "DEFENSE",
    tag: "Preparedness that empowers.",
    teaser: "Simple, effective moves and the confidence to use them.",
    desc: "Practical self-defense skills, situational awareness and emergency readiness for women at work and beyond.",
    learn: ["Simple, effective self-defense moves", "Spotting and avoiding risky situations", "Building confidence and assertiveness"],
    outcome: "Participants feel safer, more empowered and able to protect others.",
    img: "/img/trainings/prog-selfdefense.png",
  },
  {
    slug: "health-camps",
    name: "Onsite Health Camps",
    short: "Health Camp",
    word: "HEALTH",
    tag: "Proactive care for healthier workplaces.",
    teaser: "Preventive check-ups and awareness sessions at your site.",
    desc: "Preventive healthcare brought directly to your organisation through onsite camps and awareness sessions.",
    learn: ["Preventive health check-ups at your location", "Sessions on lifestyle diseases, nutrition and emergency care", "Better overall well-being and readiness"],
    outcome: "A culture of health and safety that goes beyond emergencies.",
    img: "/img/trainings/prog-healthcamp.png",
    wide: true,
  },
];
