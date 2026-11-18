// Rule-based site assistant. No AI service: every answer below is written by us,
// so it can only say things that are true about Think Health.
// Answer text supports **bold** and [label](href).

export type Reply = { text: string; tone?: "danger" | "warn"; next?: string[] };
type Intent = { id: string; keys: string[]; reply: Reply; weight?: number };

const SALES = "Call [+91 80077 00006](tel:+918007700006), WhatsApp [+91 93560 80806](https://wa.me/919356080806) or email [sales@thinkhealth.in](mailto:sales@thinkhealth.in).";

const intents: Intent[] = [
  // Safety first: a real emergency outranks everything.
  { id: "emergency", weight: 3, keys: ["collapsed", "collapse", "not breathing", "unconscious", "heart attack", "cardiac arrest", "emergency now", "dying", "fainted", "no pulse", "help someone"],
    reply: { tone: "danger", text: "**Call 112 now.** Then:\n1. Check if they respond and breathe normally.\n2. If not, push hard and fast in the centre of the chest, about 100–120 times a minute.\n3. Send someone for the nearest AED, switch it on and follow its voice prompts.\nKeep going until help arrives." } },

  { id: "greet", keys: ["hi", "hello", "hey", "namaste", "good morning", "good evening", "good afternoon", "hii", "helo"],
    reply: { text: "Hello! I can help with CPR & AED training, AEDs and safety kits, safety packages, our software, or booking a session. What would you like to know?", next: ["Trainings", "Buy an AED", "Safety packages", "Book a session"] } },
  { id: "thanks", keys: ["thanks", "thank you", "thx", "great", "awesome", "perfect", "helpful", "dhanyavad", "shukriya"],
    reply: { text: "Happy to help. Anything else I can answer?", next: ["Book a session", "Contact sales"] } },
  { id: "bye", keys: ["bye", "goodbye", "see you", "that's all", "thats all", "nothing else"],
    reply: { text: "Thank you for visiting Think Health. Stay safe, and stay ready." } },

  { id: "about", keys: ["about", "who are you", "company", "think health", "what do you do", "founded", "history", "since", "experience", "background"],
    reply: { text: "Think Health is a Pune company, founded in **2011**, that makes workplaces emergency-ready across India and South Asia. We do AHA-certified CPR, AED, first aid, fire and trauma training, supply original AEDs and kits, and build readiness software. **70,000+** people trained, **200+** organisations. [Our story](/about-us)", next: ["Trainings", "Founder", "Certifications"] } },
  { id: "founder", keys: ["founder", "ceo", "owner", "sumit", "shah", "who started", "director"],
    reply: { text: "Think Health was founded by **Sumit Shah**, Founder & CEO. He took his first CPR class in 2008 and set out to make India emergency-ready. [Meet the team](/about-us)" } },
  { id: "team", keys: ["team", "staff", "trainer", "trainers", "instructor", "instructors", "ashish", "people work"],
    reply: { text: "Our trainers are AHA-certified instructors. The Pune team includes Ashish Dalal (Head of Sales), Shikha Dixit (Business Development), Nikita Shah (Admin & Accounts), Arti Sirohi (Customer Relationships) and Shreya Gajarmal (Digital Marketing). [Meet them](/about-us)" } },
  { id: "cert", keys: ["certified", "certification", "certificate", "aha", "american heart", "iso", "accredited", "msme", "recognised", "recognized", "valid", "card", "dish"],
    reply: { text: "We are an **American Heart Association Authorized Training Center** and an **ISO 9001:2015** certified, MSME-registered company. Participants who complete an AHA course receive AHA certification. AHA course cards are typically valid for **2 years**.", next: ["CPR & AED training", "Book a session"] } },
  { id: "iit", keys: ["iit", "bombay", "research", "mechanical cpr", "device", "r&d", "innovation"],
    reply: { text: "We have an exclusive R&D partnership with **IIT Bombay** to build India's first mechanical CPR device." } },

  { id: "trainings", keys: ["training", "trainings", "course", "courses", "program", "programs", "programme", "class", "classes", "workshop", "learn", "teach", "session"],
    reply: { text: "We run six programs:\n• **CPR & AED** (AHA-certified, most popular)\n• **First Aid**\n• **Emergency Response, Trauma & Triage**\n• **Fire Safety & Evacuation**\n• **Women's Safety & Self-Defense**\n• **Onsite Health Camps**\n[See all trainings](/trainings)", next: ["CPR & AED training", "Fire safety", "Book a session"] } },
  { id: "cpr", weight: 1.2, keys: ["cpr", "bls", "basic life support", "resuscitation", "chest compression", "compressions", "cpr training", "cpr & aed training"],
    reply: { text: "**CPR & AED Training** is AHA-certified and hands-on: CPR for adults, children and infants, correct AED use, real-time emergency simulations and workplace emergency protocols. Everyone practises on manikins and AED trainers. [Details](/trainings#cpr-aed)", next: ["Book a session", "Price", "Group size"] } },
  { id: "firstaid", keys: ["first aid", "firstaid", "bleeding", "burns", "fracture", "bandage", "choking", "wound"],
    reply: { text: "**First Aid Training** covers bleeding, burns, fractures, wound care and bandaging, choking and fainting, and safe handling of injured people. [Details](/trainings#first-aid)" } },
  { id: "trauma", keys: ["trauma", "triage", "ert", "emergency response", "mass casualty", "disaster", "casualties"],
    reply: { text: "**Emergency Response, Trauma & Triage** is built for high-risk industries and large facilities: triage, trauma management in accidents and disasters, and coordinating emergency response teams. [Details](/trainings#trauma-triage)" } },
  { id: "fire", keys: ["fire", "extinguisher", "evacuation", "fire drill", "fire blanket", "ev blanket", "mock drill"],
    reply: { text: "We offer **Fire Safety & Evacuation** training (extinguisher use, hazard spotting, evacuation planning and drills) and supply **fire extinguishers, fire blankets and EV fire blankets**. [Training](/trainings#fire-safety) · [Packages](/safety-packages)" } },
  { id: "selfdef", keys: ["self defense", "self-defense", "self defence", "women safety", "women's safety", "womens safety", "women"],
    reply: { text: "**Women's Safety & Self-Defense**: simple, effective self-defense moves, spotting and avoiding risky situations, and building confidence. [Details](/trainings#self-defense)" } },
  { id: "camp", keys: ["health camp", "camp", "checkup", "check-up", "screening", "blood pressure", "doctor", "medical camp"],
    reply: { text: "Our **Onsite Health Camps** bring preventive check-ups to your workplace, campus or community. [Details](/trainings#health-camps)" } },

  { id: "aed", weight: 1.1, keys: ["aed", "aeds", "defibrillator", "defib", "philips", "zoll", "cardiac science", "heartstart", "powerheart", "buy aed", "an aed"],
    reply: { text: "We supply **100% original AEDs** from Philips, ZOLL, Cardiac Science and more, with cabinets, signage, pads and batteries. Shop at [BuyAEDIndia.com](https://www.buyaedindia.com) or ask us for a bulk quote.", next: ["Price", "AED tracking software", "Contact sales"] } },
  { id: "kits", weight: 1.3, keys: ["kit", "kits", "trauma bag", "first aid kit", "first-aid kit", "manikin", "manikins", "supplies", "equipment", "products", "shop", "store"],
    reply: { text: "We supply **trauma bags, first-aid kits, fast-response kits, fire safety equipment and CPR manikins**. Browse at [BuyAEDIndia.com](https://www.buyaedindia.com), or let us build a custom kit for your site." } },
  { id: "packages", keys: ["package", "packages", "bundle", "safety package", "essential", "workplace pro", "hospitality premium", "complete solution"],
    reply: { text: "Our **safety packages** bundle equipment, training and software:\n• **Essential**: offices and clinics up to 50 people\n• **Workplace Pro**: factories, IT campuses, warehouses\n• **Hospitality Premium**: hotels, malls, large premises\nQuantities are finalised after a **free site survey**. [Compare packages](/safety-packages)", next: ["Free site survey", "Price"] } },
  { id: "survey", keys: ["site survey", "survey", "audit", "assessment", "visit our site", "inspection of site"],
    reply: { text: "We do a **free site survey** to plan AED placement, kits and training for your premises. [Request one](/contact-us)" } },

  { id: "software", keys: ["software", "app", "platform", "dashboard", "technology", "digital", "ai", "aedsmartx", "aed tracking", "aed tracking software"],
    reply: { text: "Our software keeps you ready between trainings:\n• **AEDSmartx**: track every AED, inspection and expiry across sites\n• **AEDSmartx Inspector**: free AI check of an AED from photos\n• **GateSmartX**: visitor and gate management on WhatsApp\n• **ActionReadyX**: see if your emergency response team is ready and who is available now\n[See software](/solutions)" } },
  { id: "inspector", weight: 1.5, keys: ["inspector", "inspection", "free inspection", "check my aed", "aed check", "inspect"],
    reply: { text: "**AEDSmartx Inspector** is free: photograph six things on your defibrillator and our AI checks it and emails a PDF report in about 3 minutes. [inspector.aedsmartx.com](https://inspector.aedsmartx.com)" } },
  { id: "gate", keys: ["gatesmartx", "visitor", "visitors", "gate", "security gate", "courier"],
    reply: { text: "**GateSmartX** manages visitors, events, material and couriers, approved on WhatsApp in one tap. [gatesmartx.com](https://gatesmartx.com)" } },
  { id: "actionready", keys: ["actionreadyx", "action ready", "ert ready", "who is available", "response team ready"],
    reply: { text: "**ActionReadyX** tells hotel and premises owners whether their emergency response team is ready, and who is available right now. Ask our team for a demo. " + SALES } },

  { id: "price", weight: 1.6, keys: ["price", "prices", "pricing", "cost", "costs", "fee", "fees", "charges", "rate", "rates", "quote", "quotation", "how much", "kitna", "budget", "expensive", "cheap"],
    reply: { text: "Prices depend on the program, team size and location, so we send a tailored quote, usually within a working day. [Request a quote](/contact-us) or " + SALES.charAt(0).toLowerCase() + SALES.slice(1) } },
  { id: "book", keys: ["book", "booking", "schedule", "register", "enroll", "enrol", "sign up", "join", "batch", "next batch", "date", "dates", "slot", "book a session"],
    reply: { text: "Tell us your team size, location and preferred dates and we'll confirm a session. [Book here](/contact-us) or " + SALES.charAt(0).toLowerCase() + SALES.slice(1), next: ["Group size", "Onsite or at your office?"] } },
  { id: "group", keys: ["group size", "how many people", "participants", "batch size", "minimum", "maximum", "large team", "employees", "students"],
    reply: { text: "Sessions are sized so **everyone gets hands-on practice** on manikins and AED trainers. For large teams we run several batches, even on the same day. Tell us your headcount and we'll plan it. [Plan a session](/contact-us)" } },
  { id: "onsite", keys: ["onsite", "on-site", "on site", "our office", "come to", "at our", "travel", "venue", "where do you train", "onsite or at your office"],
    reply: { text: "We train **at your venue**: offices, hotels, schools, plants and remote sites, bringing all manikins and equipment. In Pune you can also join a batch at our Pimple Saudagar office." } },
  { id: "where", weight: 2.5, keys: ["city", "cities", "location", "locations", "serve", "service area", "mumbai", "bangalore", "bengaluru", "delhi", "hyderabad", "goa", "kolkata", "chennai", "india", "nepal", "sri lanka", "maldives", "abroad", "outside pune"],
    reply: { text: "We're based in **Pune** and train across **India and South Asia** (Nepal, Sri Lanka, Maldives and more), including Mumbai, Bengaluru, Delhi NCR, Hyderabad, Goa and Kolkata. [CPR training in Pune](/cpr-training/pune)" } },
  { id: "duration", keys: ["duration", "how long", "hours", "how many hours", "days", "time taken", "length"],
    reply: { text: "Duration depends on the program and your team. Our team will share the exact schedule with your quote. " + SALES } },
  { id: "industries", keys: ["industry", "industries", "hotel", "hotels", "hospitality", "school", "schools", "college", "factory", "manufacturing", "it company", "corporate", "hospital", "airline", "aviation", "security forces", "clients", "customers", "who have you trained"],
    reply: { text: "We train IT parks, factories and warehouses, hotels and malls, schools and colleges, airlines and airports, hospitals, and security forces. Clients include Mercedes-Benz, IndiGo, Starbucks, Air India Express and JW Marriott." } },
  { id: "reviews", keys: ["review", "reviews", "rating", "ratings", "google", "feedback", "testimonial", "trust", "good company", "reliable"],
    reply: { text: "We're rated **5.0 on Google** from **945 reviews**. [Read them](/customer-reviews)" } },
  { id: "story", keys: ["saved a life", "success story", "lives saved", "real story", "sanskruti"],
    reply: { text: "At Sanskruti School, Pune, we trained every staff member and 2,500 children. Months later, the school's founder used those CPR skills to save a man's life." } },

  { id: "contact", keys: ["contact", "phone", "number", "call", "whatsapp", "email", "mail", "talk to", "speak", "sales", "human", "person", "agent", "representative", "contact sales", "reach"],
    reply: { text: "Our sales team is happy to help. " + SALES } },
  { id: "address", keys: ["address", "office", "where are you", "located", "directions", "map", "visit"],
    reply: { text: "**302 Rainbow Plaza, Pimple Saudagar, Pune 411017**. [Get directions](https://www.google.com/maps/search/?api=1&query=Think+Health+CPR+AED+Training+Pimple+Saudagar)" } },
  { id: "hours", keys: ["timing", "timings", "open", "opening", "working hours", "office hours", "saturday", "sunday", "when are you open"],
    reply: { text: "Monday to Friday, 9 am to 6 pm, and Saturday, 9 am to 4 pm." } },
  { id: "refund", keys: ["refund", "return", "returns", "exchange", "cancel", "cancellation", "damaged", "defective", "warranty"],
    reply: { text: "Products can be returned within **5 days** if unused and in original packaging; defective or damaged items are replaced. [Returns policy](/returns-and-refunds). For warranty questions, " + SALES.charAt(0).toLowerCase() + SALES.slice(1) } },
  { id: "privacy", keys: ["privacy", "data", "personal information", "terms", "policy"],
    reply: { text: "See our [Privacy Policy](/privacy-policy) and [Terms of Service](/terms-of-services). We never share your details." } },
  { id: "job", keys: ["job", "jobs", "career", "careers", "hiring", "vacancy", "internship", "work with you", "become trainer"],
    reply: { text: "For careers and internships, email [sales@thinkhealth.in](mailto:sales@thinkhealth.in) with your CV and the role you're interested in." } },
  { id: "bot", keys: ["are you a bot", "are you human", "who am i talking", "your name", "are you ai", "robot"],
    reply: { text: "I'm the Think Health assistant. I answer common questions; for anything else, our sales team takes over. " + SALES } },
];

// Kept short and literal; matched on whole words only.
const abuse = ["fuck", "fucking", "fucker", "shit", "bitch", "bastard", "asshole", "dick", "cunt", "slut", "whore", "motherfucker", "chutiya", "chutiye", "madarchod", "bhenchod", "behenchod", "bsdk", "gandu", "randi", "harami", "kamina", "mc", "bc", "lund", "lavda", "lauda", "porn", "sex", "nude"];

const norm = (s: string) => s.toLowerCase().replace(/[’']/g, "'").replace(/[^a-z0-9&'\s-]/g, " ").replace(/\s+/g, " ").trim();

export const welcome: Reply = {
  text: "Hi, I'm the Think Health assistant. Ask me about training, AEDs, safety packages or our software.",
  next: ["Trainings", "Buy an AED", "Safety packages", "Price", "Contact sales"],
};

export function answer(input: string): Reply {
  const q = ` ${norm(input)} `;
  if (!q.trim()) return welcome;
  const words = new Set(q.trim().split(" "));
  if (abuse.some((w) => words.has(w))) {
    return { tone: "warn", text: "I'm here to help with safety, training and equipment questions, so let's keep it respectful. What can I help you with?", next: ["Trainings", "Contact sales"] };
  }
  let best: Intent | null = null;
  let top = 0;
  for (const it of intents) {
    let sc = 0;
    for (const k of it.keys) {
      const hit = k.includes(" ") ? q.includes(` ${k} `) || q.includes(` ${k}`) : words.has(k) || (k.length >= 5 && [...words].some((w) => w.length >= 5 && w.startsWith(k)));
      if (hit) sc += k.includes(" ") ? 2 : 1;
    }
    sc *= it.weight ?? 1;
    if (sc > top) { top = sc; best = it; }
  }
  // Small talk only wins when the message is small talk.
  if (best && ["greet", "thanks"].includes(best.id) && words.size > 4 && top < 2) best = null;
  if (best && top > 0) return best.reply;
  return {
    text: "I don't have an answer for that yet, but our sales team will. " + SALES,
    next: ["Trainings", "Safety packages", "Book a session"],
  };
}
