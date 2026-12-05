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
    reply: { text: "Think Health is a Pune company, founded in **2011**, that makes workplaces emergency-ready across India and South Asia. We do AHA-certified CPR, AED, first aid, fire and trauma training, supply genuine AEDs and kits, and build readiness software. **75,000+** people trained, **250+** organisations. [Our story](/about-us)", next: ["Trainings", "Founder", "Certifications"] } },
  { id: "founder", keys: ["founder", "ceo", "owner", "sumit", "shah", "who started", "director"],
    reply: { text: "Think Health was founded by **Sumit Shah**, Founder & CEO. He took his first CPR class in 2008 and set out to make India emergency-ready. [Meet the team](/about-us)" } },
  { id: "team", keys: ["team", "staff", "trainer", "trainers", "instructor", "instructors", "ashish", "people work"],
    reply: { text: "Our trainers are AHA-certified instructors. The Pune team includes Ashish Dalal (Head of Sales), Shikha Dixit (Business Development), Nikita Shah (Admin & Accounts), Arti Sirohi (Customer Relationships) and Shreya Gajarmal (Digital Marketing). [Meet them](/about-us)" } },
  { id: "cert", keys: ["certified", "certification", "certificate", "aha", "american heart", "iso", "accredited", "msme", "recognised", "recognized", "valid", "card", "dish"],
    reply: { text: "We are an **American Heart Association Authorized Training Center** and an **ISO 9001:2015** certified, MSME-registered company. Participants who complete an AHA course receive AHA certification. AHA course cards are typically valid for **2 years**.", next: ["CPR & AED training", "Book a session"] } },
  { id: "iit", keys: ["iit", "bombay", "research", "mechanical cpr", "device", "r&d", "innovation"],
    reply: { text: "We have an exclusive R&D partnership with **IIT Bombay** to build India's first mechanical CPR device." } },

  { id: "trainings", weight: 0.6, keys: ["training", "trainings", "course", "courses", "program", "programs", "programme", "class", "classes", "workshop", "learn", "teach", "session"],
    reply: { text: "We run six programs:\n• **CPR & AED** (AHA-certified, most popular)\n• **First Aid**\n• **Emergency Response, Trauma & Triage**\n• **Fire Safety & Evacuation**\n• **Women's Safety & Self-Defence**\n• **On-site Health Camps**\n[See all trainings](/trainings)", next: ["CPR & AED training", "Fire safety", "Book a session"] } },
  { id: "cpr", weight: 1.2, keys: ["cpr", "bls", "basic life support", "resuscitation", "chest compression", "compressions", "cpr training", "cpr & aed training"],
    reply: { text: "**CPR & AED Training** is AHA-certified and hands-on: CPR for adults, children and infants, correct AED use, real-time emergency simulations and workplace emergency protocols. Everyone practises on manikins and AED trainers. [Details](/trainings#cpr-aed)", next: ["Book a session", "Price", "Group size"] } },
  { id: "firstaid", keys: ["first aid", "firstaid", "bleeding", "burns", "fracture", "bandage", "choking", "wound"],
    reply: { text: "**First Aid Training** covers bleeding, burns, fractures, wound care and bandaging, choking and fainting, and safe handling of injured people. [Details](/trainings#first-aid)" } },
  { id: "trauma", keys: ["trauma", "triage", "ert", "emergency response", "mass casualty", "disaster", "casualties"],
    reply: { text: "**Emergency Response, Trauma & Triage** is built for high-risk industries and large facilities: triage, trauma management in accidents and disasters, and coordinating emergency response teams. [Details](/trainings#trauma-triage)" } },
  { id: "fire", keys: ["fire", "extinguisher", "evacuation", "fire drill", "fire blanket", "ev blanket", "mock drill"],
    reply: { text: "We offer **Fire Safety & Evacuation** training (extinguisher use, hazard spotting, evacuation planning and drills) and supply **fire extinguishers, fire blankets and EV fire blankets**. [Training](/trainings#fire-safety) · [Packages](/safety-packages)" } },
  { id: "selfdef", keys: ["self defense", "self-defence", "self defence", "women safety", "women's safety", "womens safety", "women"],
    reply: { text: "**Women's Safety & Self-Defence**: simple, effective self-defence moves, spotting and avoiding risky situations, and building confidence. [Details](/trainings#self-defence)" } },
  { id: "camp", keys: ["health camp", "camp", "checkup", "check-up", "screening", "blood pressure", "doctor", "medical camp"],
    reply: { text: "Our **On-site Health Camps** bring preventive check-ups to your workplace, campus or community. [Details](/trainings#health-camps)" } },

  { id: "aed", weight: 1.1, keys: ["aed", "aeds", "defibrillator", "defib", "philips", "zoll", "cardiac science", "heartstart", "powerheart", "buy aed", "an aed"],
    reply: { text: "We supply **100% genuine AEDs** from Philips, ZOLL, Cardiac Science and more, with cabinets, signage, pads and batteries. Shop at [BuyAEDIndia.com](https://www.buyaedindia.com) or ask us for a bulk quote.", next: ["Price", "AED tracking software", "Contact sales"] } },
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
  { id: "actionready", keys: ["actionreadyx", "action ready", "ert ready", "ert", "who is available", "response team ready", "evacuation", "evacuate", "muster", "assembly point", "headcount"],
    reply: { text: "**ActionReadyX** answers one question: who can respond right now? It shows a **live ERT board**, sends a **one-tap evacuation** alert with the assembly point to everyone on site, and keeps a **live muster count** so every person is accounted for. Built for hotels, malls and large campuses. [See it](/solutions#actionreadyx) or " + SALES.charAt(0).toLowerCase() + SALES.slice(1) } },

  { id: "price", weight: 1.6, keys: ["price", "prices", "pricing", "cost", "costs", "fee", "fees", "charges", "rate", "rates", "quote", "quotation", "how much", "kitna", "budget", "expensive", "cheap"],
    reply: { text: "Prices depend on the program, team size and location, so we send a tailored quote, usually within a working day. [Request a quote](/contact-us) or " + SALES.charAt(0).toLowerCase() + SALES.slice(1) } },
  { id: "book", keys: ["book", "booking", "schedule", "register", "enroll", "enrol", "sign up", "join", "batch", "next batch", "date", "dates", "slot", "book a session"],
    reply: { text: "Tell us your team size, location and preferred dates and we'll confirm a session. [Book here](/contact-us) or " + SALES.charAt(0).toLowerCase() + SALES.slice(1), next: ["Group size", "On-site or at your office?"] } },
  { id: "group", keys: ["group size", "how many people", "participants", "batch size", "minimum", "maximum", "large team", "employees", "students"],
    reply: { text: "Sessions are sized so **everyone gets hands-on practice** on manikins and AED trainers. For large teams we run several batches, even on the same day. Tell us your headcount and we'll plan it. [Plan a session](/contact-us)" } },
  { id: "onsite", keys: ["onsite", "on-site", "on site", "our office", "come to", "at our", "travel", "venue", "where do you train", "on-site or at your office"],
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
  { id: "refund", keys: ["refund", "return", "returns", "exchange", "cancel", "cancellation", "damaged", "defective", "money back"],
    reply: { text: "Products can be returned within **5 days** if unused and in original packaging; defective or damaged items are replaced. [Returns policy](/returns-and-refunds)" } },

  // Business and buying questions. Where we don't publish a fixed answer, we say the team confirms it.
  { id: "warranty", weight: 2.6, keys: ["warranty", "guarantee", "guaranty", "genuine", "original", "fake", "duplicate", "authentic"],
    reply: { text: "Every AED we supply is **100% genuine** and comes with the **manufacturer's warranty**. The exact warranty period depends on the brand and model, and our team confirms it in your quote. " + SALES } },
  { id: "gst", weight: 1.6, keys: ["gst", "gstin", "invoice", "tax invoice", "bill", "billing", "input credit", "tax"],
    reply: { text: "Share your company name and GSTIN with your enquiry and our team will issue the quote and invoice in your company's name. For tax or billing questions, " + SALES.charAt(0).toLowerCase() + SALES.slice(1) } },
  { id: "payment", weight: 1.4, keys: ["payment", "pay", "payments", "payment terms", "advance", "credit", "upi", "neft", "rtgs", "emi", "cod", "cash on delivery", "purchase order", "po"],
    reply: { text: "Payment options and terms (advance, purchase order, credit) are agreed with your quote. Online orders on [BuyAEDIndia.com](https://www.buyaedindia.com) can be paid at checkout. For PO-based or credit terms, " + SALES.charAt(0).toLowerCase() + SALES.slice(1) } },
  { id: "bulk", weight: 1.3, keys: ["bulk", "bulk order", "wholesale", "corporate order", "multiple sites", "pan india", "large order", "discount", "offer", "deal", "negotiate"],
    reply: { text: "For bulk and multi-site orders we put together a single tailored quote covering AEDs, kits, training and software, so you deal with one partner. Discounts depend on quantity and scope. [Request a quote](/contact-us) or " + SALES.charAt(0).toLowerCase() + SALES.slice(1), next: ["Free site survey", "Safety packages"] } },
  { id: "delivery", weight: 1.4, keys: ["delivery", "deliver", "shipping", "ship", "dispatch", "courier charges", "stock", "in stock", "available", "availability", "lead time", "kab milega", "how soon", "urgent"],
    reply: { text: "We deliver across India. Delivery time depends on the model, quantity and your location, so our team confirms availability and a delivery date with your quote. For urgent needs, call or WhatsApp us. " + SALES } },
  { id: "install", weight: 2.4, keys: ["install", "installation", "mount", "mounting", "setup", "set up", "fix on wall", "wall mount"],
    reply: { text: "We plan **where each AED, cabinet and sign should go** during a free site survey. What's included for installation at your site is confirmed in your quote. [Request a survey](/contact-us)" } },
  { id: "amc", weight: 1.5, keys: ["amc", "annual maintenance", "maintenance contract", "service contract", "after sales", "after-sales", "support", "repair"],
    reply: { text: "For ongoing AED care we supply **original pads and batteries**, and **AEDSmartx** tracks every device, inspection and expiry so nothing lapses. For maintenance contracts or repairs, our team will confirm what's available for your models. " + SALES, next: ["AED tracking software", "Free AED inspection"] } },
  { id: "choose", weight: 1.4, keys: ["which aed", "best aed", "which model", "recommend", "suggest", "choose", "compare", "comparison", "better", "fully automatic", "semi automatic", "semi-automatic", "model", "models", "brand", "brands"],
    reply: { text: "The right AED depends on your site. Things we look at with you:\n• **Fully automatic or semi-automatic** shock\n• **Child mode** if children may be present\n• **Dust and water resistance** for outdoor or industrial sites\n• **Clear voice prompts** and CPR coaching\n• **Running cost** of pads and batteries\nWe supply Philips, ZOLL, Cardiac Science and more. Tell us about your site and we'll recommend a model. " + SALES, next: ["Price", "Free site survey"] } },
  { id: "howmany", weight: 1.5, keys: ["how many aed", "how many aeds", "number of aed", "placement", "where to put", "where to place", "floors", "coverage"],
    reply: { text: "A common guideline is that an AED should be reachable within about **3 minutes** from anywhere on your site, so the number depends on floors, buildings and how spread out people are. Our **free site survey** maps exact positions for you. [Request one](/contact-us)" } },
  { id: "compliance", weight: 1.3, keys: ["compliance", "mandatory", "legal", "law", "regulation", "rules", "required by law", "iso 45001", "osha", "factory act", "nabh", "audit ready", "records"],
    reply: { text: "Requirements differ by sector and state, so our team will advise on what applies to you. We help you stay **audit-ready**: certified training records, AED inspection logs in **AEDSmartx**, and documented drills. " + SALES } },
  { id: "refresher", weight: 1.5, keys: ["refresher", "recertification", "recertify", "renew", "renewal", "expired card", "re-training", "retraining"],
    reply: { text: "AHA course cards are typically valid for **2 years**, so plan a **refresher** before they lapse. Book it the same way as a new session and we'll schedule it for your team. [Book](/contact-us)" } },
  { id: "tot", weight: 1.6, keys: ["train the trainer", "trainer course", "instructor course", "become instructor", "become an instructor", "tot", "teach cpr"],
    reply: { text: "Interested in becoming a CPR instructor or a train-the-trainer program? Our team will confirm current options and eligibility. " + SALES } },
  { id: "individual", weight: 2.2, keys: ["individual", "myself", "alone", "single person", "public batch", "open batch", "for me"],
    reply: { text: "Yes, individuals are welcome. In Pune you can join a batch at our **Pimple Saudagar** office. Tell us your preferred dates and we'll confirm a seat. [Enquire](/contact-us) or " + SALES.charAt(0).toLowerCase() + SALES.slice(1) } },
  { id: "language", weight: 1.5, keys: ["language", "languages", "hindi", "marathi", "english", "gujarati", "tamil", "telugu", "kannada", "bengali", "regional"],
    reply: { text: "Tell us your team's preferred language and our team will confirm the trainer and materials for your batch. " + SALES } },
  { id: "weekend", weight: 2.2, keys: ["weekend", "weekends", "night shift", "shift", "shifts", "evening", "holiday"],
    reply: { text: "Share your preferred days and shift times, including weekends, and we'll confirm a session that fits. [Plan a session](/contact-us)" } },
  { id: "certtime", weight: 1.6, keys: ["when will i get certificate", "certificate when", "card when", "e-card", "ecard", "certificate time", "my certificate", "get certificate", "receive certificate", "my card", "get my card", "lost card", "duplicate card"],
    reply: { text: "AHA course cards are issued after you complete the course. For timing, a lost card or a copy, our team will help. " + SALES } },
  { id: "csr", weight: 1.5, keys: ["csr", "ngo", "donate", "donation", "community", "government", "govt", "municipal", "police", "public place", "railway"],
    reply: { text: "We work with companies, NGOs and public bodies on **CSR programs**: CPR training and AEDs for schools, communities and public places. Tell us your goal and our team will plan it with you. " + SALES } },
  { id: "brochure", weight: 1.5, keys: ["brochure", "catalogue", "catalog", "pdf", "profile", "company profile", "deck", "presentation", "proposal"],
    reply: { text: "Ask our team for a brochure, company profile or proposal and they'll email it to you. " + SALES } },
  { id: "privacy", keys: ["privacy", "data", "personal information", "terms", "policy"],
    reply: { text: "See our [Privacy Policy](/privacy-policy) and [Terms of Service](/terms-of-services). We never share your details." } },
  { id: "job", keys: ["job", "jobs", "career", "careers", "hiring", "vacancy", "internship", "work with you", "become trainer"],
    reply: { text: "For careers and internships, email [sales@thinkhealth.in](mailto:sales@thinkhealth.in) with your CV and the role you're interested in." } },
  { id: "bot", keys: ["are you a bot", "are you human", "who am i talking", "your name", "are you ai", "robot"],
    reply: { text: "I'm the **Think Health Assistant**. I answer common questions; for anything else, our sales team takes over. " + SALES } },
  { id: "aedcare", keys: ["pads", "pad", "battery", "batteries", "expiry", "expire", "expired", "maintenance", "service", "servicing", "replace", "replacement", "spare", "accessories", "cabinet", "signage"],
    reply: { text: "AED pads and batteries expire and must be replaced on time. We supply **original pads, batteries, cabinets and signage**, and **AEDSmartx** reminds you before anything expires. [Shop accessories](https://www.buyaedindia.com) or [check an AED free](https://inspector.aedsmartx.com).", next: ["AED tracking software", "Contact sales"] } },
  { id: "online", keys: ["online", "virtual", "e-learning", "elearning", "zoom", "remote", "blended", "video course"],
    reply: { text: "We use **blended learning**: classroom, online and simulation. The hands-on skills part is always done in person, on manikins and AED trainers, so it sticks. [Ask about a format](/contact-us)" } },
  { id: "kids", keys: ["child", "children", "kids", "infant", "baby", "babies", "paediatric", "pediatric", "school kids"],
    reply: { text: "Yes. Our CPR training covers **adults, children and infants**, and we train schools: at Sanskruti School, Pune we trained every staff member and 2,500 children. [CPR & AED training](/trainings#cpr-aed)" } },
  { id: "demo", keys: ["demo", "trial", "free trial", "walkthrough"],
    reply: { text: "Want to see it working? **AEDSmartx** has a free trial at [aedsmartx.com](https://aedsmartx.com), the **AI Inspector** is free at [inspector.aedsmartx.com](https://inspector.aedsmartx.com), and our team can demo GateSmartX and ActionReadyX. " + SALES } },
  { id: "partner", keys: ["dealer", "distributor", "distribution", "partnership", "reseller", "vendor", "supplier registration", "collaborate", "collaboration", "tender"],
    reply: { text: "For partnerships, dealerships, vendor registration and tenders, our sales team will take it from here. " + SALES } },
];

// Kept short and literal; matched on whole words only.
const abuse = new Set(["fuck", "fucking", "fucker", "fuk", "shit", "bitch", "bastard", "asshole", "dick", "cunt", "slut", "whore", "motherfucker", "chutiya", "chutiye", "madarchod", "bhenchod", "behenchod", "bsdk", "gandu", "randi", "harami", "kamina", "mc", "bc", "lund", "lavda", "lauda", "porn", "sex", "nude", "idiot", "stupid"]);

// Everyday words, Hinglish and common variants mapped onto the words our answers use.
const synonyms: Record<string, string> = {
  defibrillator: "aed", defibrilator: "aed", defib: "aed", aeds: "aed",
  charges: "price", charge: "price", rate: "price", rates: "price", fees: "price", fee: "price", kitna: "price", kitne: "price", paisa: "price", paise: "price", rupees: "price", inr: "price", cost: "price", costs: "price", costing: "price", quote: "price", quotation: "price", budget: "price",
  timing: "timings", timings: "timings",
  kaha: "address", kahan: "address",
  certificate: "certification", certificates: "certification", certified: "certification", certify: "certification",
  courses: "training", course: "training", classes: "training", programme: "training", programs: "training", program: "training", sikhna: "training",
  booking: "book", registration: "book", enroll: "book", enrol: "book", signup: "book",
  bls: "cpr", resuscitation: "cpr",
  extinguishers: "extinguisher",
  apps: "software", application: "software",
  // Hinglish and everyday words
  daam: "price", dam: "price", keemat: "price", kimat: "price", kharcha: "price", mehenga: "price", sasta: "price",
  sikhate: "training", sikhao: "training", sikhana: "training", sikhne: "training", padhate: "training",
  machine: "aed", shock: "aed", defibrilators: "aed", defibrillators: "aed",
  pata: "address", jagah: "address",
  bill: "invoice", bills: "invoice", invoices: "invoice",
  delivered: "delivery", shipped: "delivery", dispatched: "delivery",
  installed: "install", installing: "install",
  warrenty: "warranty", waranty: "warranty", guarantee: "warranty",
  refresh: "refresher", recertify: "refresher",
  brochures: "brochure", catalogues: "catalogue",
  certifcate: "certification", certificat: "certification",
  traning: "training", trainning: "training", trainig: "training",
  employee: "employees", staffs: "staff", log: "people",
};

const STOP = new Set(["the", "a", "an", "is", "are", "do", "does", "you", "your", "i", "we", "me", "my", "our", "to", "for", "of", "in", "on", "and", "or", "can", "what", "it", "this", "that", "be", "with", "about", "please", "pls", "tell", "want", "need", "know", "have", "has", "hai", "ka", "ki", "ke", "kya", "se", "mein", "ko", "u", "ur", "chahiye", "chaiye", "hain", "ho", "kar", "karna", "karo", "sakte", "sakta", "batao", "bataye", "bataiye", "mujhe", "hume", "humein", "hamare", "hamara", "apna", "aap", "aapka", "aapke", "ji", "bhai", "sir", "madam", "mam", "ok", "okay", "kindly", "also", "would", "like", "could", "should", "will", "get", "any", "some", "there", "they", "them", "if", "at", "by", "from", "how", "which", "who", "when", "much"]);

const norm = (s: string) => s.toLowerCase().replace(/[’']/g, "'").replace(/[^a-z0-9&'\s-]/g, " ").replace(/\s+/g, " ").trim();
const stem = (w: string) => (w.length > 5 && w.endsWith("ing") ? w.slice(0, -3) : w.length > 3 && w.endsWith("s") && !w.endsWith("ss") ? w.slice(0, -1) : w);

// Levenshtein distance within 1 (2 for long words), so typos like "certifcate" still match.
function close(a: string, b: string) {
  const max = Math.min(a.length, b.length) >= 8 ? 2 : 1;
  if (Math.abs(a.length - b.length) > max) return false;
  const d: number[][] = Array.from({ length: a.length + 1 }, (_, i) => [i, ...Array(b.length).fill(0)]);
  for (let j = 1; j <= b.length; j++) d[0][j] = j;
  for (let i = 1; i <= a.length; i++)
    for (let j = 1; j <= b.length; j++)
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
  return d[a.length][b.length] <= max;
}

// Topics a follow-up ("how much?", "book it") can refer back to.
const TOPICS: Record<string, string> = {
  cpr: "CPR & AED Training", firstaid: "First Aid Training", trauma: "Emergency Response, Trauma & Triage", fire: "fire safety",
  selfdef: "Women's Safety & Self-Defence", camp: "On-site Health Camps", aed: "AEDs", kits: "trauma and first-aid kits",
  packages: "safety packages", software: "our software", inspector: "AEDSmartx Inspector", gate: "GateSmartX", actionready: "ActionReadyX", aedcare: "AED pads and batteries",
};
const ASPECT = new Set(["price", "book", "duration", "group", "onsite", "cert", "demo", "online", "kids", "aedcare"]);
const PREFIX = new Set(["price", "book", "duration", "group", "onsite"]);
const SMALL = new Set(["greet", "thanks", "bye"]);
const TRAINING = new Set(["cpr", "firstaid", "trauma", "fire", "selfdef", "camp"]);


// Plain-language explanations for "what is ..." questions.
const DEFS: { keys: string[]; text: string; next?: string[] }[] = [
  { keys: ["difference", "vs", "versus"], text: "", next: [] }, // placeholder, handled below
  { keys: ["aed", "defibrillator", "automated external defibrillator"],
    text: "An **AED (Automated External Defibrillator)** is a portable device that checks the heart rhythm of someone in sudden cardiac arrest and, if needed, gives an electric shock to restore a normal rhythm. It speaks every step aloud, so anyone can use it. Used together with CPR in the first few minutes, it greatly improves the chance of survival.",
    next: ["Buy an AED", "AED training", "Free AED inspection"] },
  { keys: ["cpr", "cardiopulmonary resuscitation"],
    text: "**CPR (Cardiopulmonary Resuscitation)** means pushing hard and fast on the centre of the chest, about 100–120 times a minute, to keep blood flowing to the brain and heart when someone's heart has stopped. You keep going until an AED or medical help takes over.",
    next: ["CPR & AED training", "Book a session"] },
  { keys: ["cardiac arrest", "sudden cardiac arrest", "sca"],
    text: "**Sudden cardiac arrest** is when the heart suddenly stops pumping blood, usually because of an electrical problem. The person collapses, stops responding and isn't breathing normally. Call 112, start CPR and use an AED: every minute counts.",
    next: ["What is an AED?", "CPR & AED training"] },
  { keys: ["heart attack"],
    text: "A **heart attack** is a blockage of blood flow to part of the heart muscle. The person is usually awake, often with chest pain or discomfort, and should get medical help immediately: call 112. A heart attack can lead to cardiac arrest, which is when CPR and an AED are needed.",
    next: ["What is cardiac arrest?", "CPR & AED training"] },
  { keys: ["first aid", "firstaid"],
    text: "**First aid** is the immediate care you give an injured or ill person until professional help arrives: stopping bleeding, treating burns, helping someone who is choking, supporting fractures and keeping them safe.",
    next: ["First aid training", "First aid kits"] },
  { keys: ["bls", "basic life support"],
    text: "**BLS (Basic Life Support)** is the American Heart Association's course in high-quality CPR, AED use and relieving choking for adults, children and infants. It's the standard for healthcare and workplace responders.",
    next: ["CPR & AED training", "Book a session"] },
  { keys: ["triage"],
    text: "**Triage** is sorting casualties by how urgently they need care, so the most critical people are treated first when many are injured, for example in a factory accident or a disaster.",
    next: ["Trauma & triage training"] },
  { keys: ["aha", "american heart association"],
    text: "The **American Heart Association (AHA)** publishes the science-based guidelines for CPR and emergency cardiac care used around the world. Think Health is an **AHA Authorized Training Center**.",
    next: ["Certifications", "CPR & AED training"] },
  { keys: ["defibrillation", "shock"],
    text: "**Defibrillation** is an electric shock that can stop a chaotic heart rhythm so the heart can restart a normal beat. An AED decides by itself whether a shock is needed, so it won't shock someone who doesn't need it.",
    next: ["What is an AED?", "Buy an AED"] },
  { keys: ["ert", "emergency response team"],
    text: "An **ERT (Emergency Response Team)** is the group of trained people on a site who respond first to medical emergencies, fires and evacuations until professional services arrive. **ActionReadyX** shows who on your ERT is available right now.",
    next: ["Trauma & triage training", "ActionReadyX"] },
];
const ASK = /\b(what is|what's|whats|what are|what does|meaning of|meaning|define|definition|explain|kya hai|kya hota|kya hoti|matlab)\b/;

function define(raw: string): Reply | null {
  const q = ` ${raw} `;
  // "difference between a heart attack and cardiac arrest"
  if (/\b(difference|different|vs|versus)\b/.test(raw) && raw.includes("heart attack") && raw.includes("arrest")) {
    return { text: "A **heart attack** is a blocked artery: the person is usually awake, often with chest pain, and needs a hospital fast. **Cardiac arrest** is the heart stopping: the person collapses and isn't breathing normally, and needs CPR and an AED within minutes. A heart attack can trigger a cardiac arrest. In both cases, call 112 first.", next: ["CPR & AED training", "What is an AED?"] };
  }
  if (!ASK.test(raw)) return null;
  // Questions about price, buying or our details are not definitions.
  if (/\b(price|prices|cost|costs|rate|fee|fees|kitna|buy|purchase|where|address|timing|timings|book)\b/.test(raw)) return null;
  for (const d of DEFS.slice(1)) {
    if (d.keys.some((k) => q.includes(` ${k} `) || q.includes(` ${k}?`) || q.includes(` an ${k}`) || q.includes(` a ${k}`))) return { text: d.text, next: d.next };
  }
  return null;
}

export const welcome: Reply = {
  text: "Hi, I'm the **Think Health Assistant**. Ask me anything about training, AEDs, safety packages or our software.",
  next: ["Trainings", "Buy an AED", "Safety packages", "Price", "Contact sales"],
};

export type Ctx = { topic?: string };

// Keys used by many intents (like "training") say less than rare ones (like "gstin").
const DF: Record<string, number> = {};
for (const it of intents) {
  const own = new Set(it.keys.map((k0) => norm(k0)).filter((k) => !k.includes(" ")).map((k) => stem(synonyms[k] ?? k)));
  for (const k of own) DF[k] = (DF[k] ?? 0) + 1;
}
const rarity = (k: string) => ((DF[k] ?? 1) <= 1 ? 1 : (DF[k] ?? 1) === 2 ? 0.85 : 0.7);

function score(q: string, words: string[], it: Intent) {
  let sc = 0;
  const seen = new Set<string>();
  for (const k0 of it.keys) {
    const k = norm(k0);
    if (k.includes(" ")) {
      if (q.includes(` ${k} `)) sc += 2.2;
      continue;
    }
    const ks = stem(synonyms[k] ?? k);
    if (seen.has(ks)) continue;
    seen.add(ks);
    if (words.includes(ks)) sc += rarity(ks);
    else if (ks.length >= 5 && words.some((w) => w.length >= 5 && (w.startsWith(ks) || close(w, ks)))) sc += 0.8 * rarity(ks);
  }
  return sc * (it.weight ?? 1);
}

export function answer(input: string, ctx: Ctx = {}): { reply: Reply; ctx: Ctx } {
  const raw = norm(input);
  if (!raw) return { reply: welcome, ctx };
  const toks = raw.split(" ");
  if (toks.some((w) => abuse.has(w))) {
    return { reply: { tone: "warn", text: "I'm here to help with safety, training and equipment questions, so let's keep it respectful. What can I help you with?", next: ["Trainings", "Contact sales"] }, ctx };
  }
  const def = define(raw);
  if (def) return { reply: def, ctx };
  const words = toks.filter((w) => !STOP.has(w)).map((w) => stem(synonyms[w] ?? w));
  // "training for 80 employees" is a group-size question too.
  if (/\b\d{2,}\s*(people|persons|employees|staff|students|log|members|participants|workers|pax)\b/.test(raw)) words.push("participant");
  const q = ` ${raw} ${words.join(" ")} `;

  const ranked = intents
    .map((it) => ({ it, sc: score(q, words, it) }))
    .filter((r) => r.sc > 0)
    .sort((a, b) => b.sc - a.sc);

  // Small talk only wins when the whole message is small talk.
  const real = ranked.filter((r) => !SMALL.has(r.it.id) || words.length <= 3);
  const best = real[0];

  if (!best) {
    const hint = ctx.topic ? ` Or ask me more about **${TOPICS[ctx.topic]}**.` : "";
    return { reply: { text: "I don't have an answer for that yet, but our sales team will. " + SALES + hint, next: ["Trainings", "Safety packages", "Book a session"] }, ctx };
  }

  // Aspect questions (price, duration, booking, kids, online...) win over the topic
  // they are about, and are answered for that topic.
  const aspect0 = real.find((r) => ASPECT.has(r.it.id) && r.sc >= 1);
  // A clearly stronger specific question (warranty, weekend, install...) is not just an aspect of a topic.
  const aspect = aspect0 && best.it.id !== aspect0.it.id && !TOPICS[best.it.id] && !ASPECT.has(best.it.id) && best.sc >= aspect0.sc * 1.3 ? undefined : aspect0;
  const topics = real.filter((r) => TOPICS[r.it.id]);
  if (aspect && best.it.id !== "emergency" && !(aspect.it.id === "onsite" && best.it.id === "where")) {
    const named = topics.filter((r) => r.sc >= topics[0].sc * 0.6).slice(0, 2).map((r) => r.it.id);
    // An earlier product topic doesn't carry over to a question about training.
    const keep = ctx.topic && !(words.some((w) => w.startsWith("train")) && !TRAINING.has(ctx.topic));
    const ts = named.length ? named : keep && ctx.topic ? [ctx.topic] : [];
    const label = ts.map((x) => `**${TOPICS[x]}**`).join(" and ");
    const text = ts.length && PREFIX.has(aspect.it.id) ? `For ${label}: ${aspect.it.reply.text}` : aspect.it.reply.text;
    return { reply: { ...aspect.it.reply, text }, ctx: ts.length ? { topic: ts[0] } : ctx };
  }

  const id = best.it.id;
  const nextCtx: Ctx = TOPICS[id] ? { topic: id } : ctx;

  // Two clear, different questions in one message get both answers.
  const second = real.find((r) => r.it.id !== id && !SMALL.has(r.it.id) && r.sc >= best.sc * 0.8 && r.sc >= 1);
  if (second && id !== "emergency") {
    return { reply: { text: `${best.it.reply.text}\n\n${second.it.reply.text}`, tone: best.it.reply.tone, next: second.it.reply.next ?? best.it.reply.next }, ctx: nextCtx };
  }
  return { reply: best.it.reply, ctx: nextCtx };
}
