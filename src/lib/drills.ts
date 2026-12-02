// The Daily Drill: one 30-second emergency question a day, and a tip of the day.
// Answers follow American Heart Association first-aid and CPR guidance and standard fire-safety practice.
export type Drill = { tag: "CPR" | "AED" | "First aid" | "Fire" | "EV fire" | "Evacuation"; q: string; a: string[]; ok: number; why: string };

export const drills: Drill[] = [
  { tag: "CPR", q: "A colleague collapses and isn't breathing normally. What do you do first?", a: ["Check their pulse for a full minute", "Call 112, send someone for an AED and start chest compressions", "Give them water and wait", "Wait for the ambulance before touching them"], ok: 1, why: "Every minute without CPR lowers the chance of survival. Call for help, get an AED moving, and start pushing hard and fast in the centre of the chest." },
  { tag: "CPR", q: "How fast should you push during chest compressions?", a: ["60 to 80 per minute", "100 to 120 per minute", "140 to 160 per minute", "As fast as you possibly can"], ok: 1, why: "100 to 120 compressions a minute keeps blood moving to the brain. The beat of 'Stayin' Alive' is a handy guide." },
  { tag: "CPR", q: "How deep should compressions be for an adult?", a: ["About 1 cm", "About 2 to 3 cm", "At least 5 cm, but not more than 6 cm", "As deep as the chest will go"], ok: 2, why: "At least 5 cm, then let the chest rise fully between pushes. Shallow compressions don't move enough blood." },
  { tag: "CPR", q: "Where do you place your hands for adult CPR?", a: ["On the left side of the chest", "In the centre of the chest, on the lower half of the breastbone", "On the stomach", "At the base of the neck"], ok: 1, why: "Heel of one hand in the centre of the chest, the other hand on top, arms straight, shoulders above your hands." },
  { tag: "CPR", q: "You've never been trained in rescue breaths. Can you still help?", a: ["No, leave it to someone trained", "Yes, do hands-only CPR: continuous chest compressions", "Only if a doctor tells you to over the phone", "Only if the person is a family member"], ok: 1, why: "Hands-only CPR is recommended for untrained bystanders. Pushing hard and fast in the centre of the chest can double or triple the chance of survival." },
  { tag: "CPR", q: "How long should you keep doing CPR?", a: ["Two minutes, then stop", "Until you've done 100 compressions", "Until an AED or medical help takes over, or the person starts breathing normally", "Until the person opens their eyes once"], ok: 2, why: "Keep going. If someone else is trained, swap every two minutes so compressions stay strong." },
  { tag: "AED", q: "The AED arrives while you're doing CPR. What now?", a: ["Finish ten minutes of CPR first", "Switch it on and follow its voice prompts", "Read the manual before using it", "Wait for a doctor to operate it"], ok: 1, why: "Switch it on straight away. The AED talks you through every step and only delivers a shock if one is needed." },
  { tag: "AED", q: "The person's chest is wet with sweat or rain. Before attaching AED pads you should…", a: ["Attach the pads anyway", "Quickly wipe the chest dry", "Pour water to cool the skin", "Skip the AED"], ok: 1, why: "Pads need good contact with dry skin. A quick wipe takes seconds. Move them out of standing water if you can." },
  { tag: "AED", q: "The AED says 'Shock advised'. What must everyone do?", a: ["Hold the person's hands", "Stand clear and touch no one", "Keep doing compressions during the shock", "Remove the pads"], ok: 1, why: "Say 'Everyone clear!' and check no one is touching the person, then press the shock button. Restart CPR as soon as the AED tells you to." },
  { tag: "AED", q: "Can an untrained person use an AED?", a: ["No, only doctors can", "Yes, it gives spoken instructions and won't shock unless it's needed", "Only with a licence", "Only in a hospital"], ok: 1, why: "AEDs are built for bystanders. Training makes you faster and more confident, but the device guides anyone." },
  { tag: "First aid", q: "An adult is choking and can't speak, cough or breathe. You should…", a: ["Give them water to drink", "Give firm back blows and abdominal thrusts until the object comes out", "Wait for them to cough it up", "Lay them flat on their back"], ok: 1, why: "Act at once. If they become unresponsive, call 112 and start CPR." },
  { tag: "First aid", q: "Someone is bleeding heavily from a cut on the arm. First step?", a: ["Wash the wound under a tap for five minutes", "Press firmly on the wound with a clean cloth and keep pressing", "Apply turmeric to stop the bleeding", "Raise the arm and wait"], ok: 1, why: "Firm, direct pressure stops most bleeding. For life-threatening bleeding that pressure can't control, a trained person applies a tourniquet." },
  { tag: "First aid", q: "A colleague burns their hand on hot equipment. What's the right first aid?", a: ["Apply ice directly", "Cool it under cool running water for about 20 minutes", "Spread toothpaste or butter on it", "Pop any blisters"], ok: 1, why: "Cool running water limits the damage. No ice, no home remedies, and leave blisters intact. Seek medical help for large or deep burns." },
  { tag: "First aid", q: "Someone's face droops on one side and their speech is slurred. You suspect…", a: ["Tiredness", "A stroke: call 112 and note the time symptoms started", "Low blood sugar only", "An allergy"], ok: 1, why: "Remember FAST: Face drooping, Arm weakness, Speech difficulty, Time to call. Knowing when it started guides treatment." },
  { tag: "First aid", q: "A person is unresponsive but breathing normally. How should you position them?", a: ["Sitting upright", "On their side in the recovery position", "Flat on their stomach", "Standing, supported"], ok: 1, why: "On their side keeps the airway clear if they vomit. Call 112 and keep checking their breathing." },
  { tag: "First aid", q: "A co-worker is having a seizure. What should you NOT do?", a: ["Move hard objects away", "Put something in their mouth", "Time the seizure", "Cushion their head"], ok: 1, why: "Never put anything in their mouth or hold them down. Call 112 if it lasts more than 5 minutes or they are injured." },
  { tag: "First aid", q: "Someone has a nosebleed. What's correct?", a: ["Tilt the head back", "Lean forward and pinch the soft part of the nose for 10 to 15 minutes", "Lie flat", "Blow the nose hard"], ok: 1, why: "Leaning forward stops blood running down the throat. Get medical help if it doesn't stop within 20 minutes." },
  { tag: "First aid", q: "A worker in the heat is confused, with hot skin, and has stopped sweating. What's happening?", a: ["Mild tiredness", "Possible heatstroke: call 112 and cool them fast", "A cold", "Hunger"], ok: 1, why: "Heatstroke is an emergency. Move them to shade and cool them with water and fanning while help is on the way." },
  { tag: "First aid", q: "A chemical splashes into someone's eye. First action?", a: ["Rub the eye", "Rinse with clean running water for at least 15 minutes", "Apply eye drops", "Cover it and wait"], ok: 1, why: "Flush immediately and keep flushing, then get medical help. Check the chemical's safety data sheet." },
  { tag: "First aid", q: "Someone has chest pain and suspects a heart attack. They're awake. You should…", a: ["Ask them to walk it off", "Call 112, keep them resting, and offer aspirin to chew if they're not allergic", "Give them a large meal", "Drive them yourself without calling"], ok: 1, why: "Call for help first. Keep them still and calm, and have someone fetch the AED in case they collapse." },
  { tag: "Fire", q: "A small fire starts in a waste bin. How do you use a fire extinguisher?", a: ["Spray the top of the flames", "PASS: Pull the pin, Aim at the base, Squeeze, Sweep side to side", "Shake it hard and throw it", "Spray from very close range"], ok: 1, why: "Aim at the base, where the fuel is. Only tackle small fires, and always keep your exit behind you." },
  { tag: "Fire", q: "The fire alarm sounds in a multi-storey office. How do you leave?", a: ["Take the lift, it's faster", "Use the stairs and go to the assembly point", "Finish your work first", "Hide in a washroom"], ok: 1, why: "Lifts can stop or open onto a burning floor. Use the stairs and report to your assembly point for the headcount." },
  { tag: "Fire", q: "The corridor is filling with smoke. How should you move?", a: ["Run upright", "Stay low, below the smoke, and head for the nearest safe exit", "Open every door you pass", "Go back for your belongings"], ok: 1, why: "Cleaner air is near the floor. Feel doors with the back of your hand before opening, and close doors behind you." },
  { tag: "Fire", q: "Someone's clothes catch fire. What should they do?", a: ["Run outside", "Stop, drop and roll", "Pour oil on it", "Wave their arms"], ok: 1, why: "Running fans the flames. Stop, drop to the ground, cover the face and roll. Smother with a fire blanket if one is nearby." },
  { tag: "Fire", q: "An electrical panel is burning. What should you never use?", a: ["A CO2 extinguisher", "Water", "The building's alarm", "The emergency exit"], ok: 1, why: "Water conducts electricity. Cut the power if it's safe to, and use a CO2 or suitable extinguisher." },
  { tag: "Fire", q: "Cooking oil in a pan catches fire. What do you do?", a: ["Throw water on it", "Turn off the heat if safe, and cover it with a fire blanket or lid", "Carry the pan outside", "Fan the flames"], ok: 1, why: "Water on burning oil causes a fireball. Smother it and leave it covered until it has fully cooled." },
  { tag: "EV fire", q: "An electric scooter's battery starts smoking while charging. What's the safest response?", a: ["Pick it up and carry it outside", "Get everyone away from it and call the fire brigade (101 or 112)", "Pour a bottle of water on it", "Keep charging and watch it"], ok: 1, why: "Lithium-ion batteries can burst into intense fire and give off toxic smoke. Keep people clear and let trained responders handle it." },
  { tag: "EV fire", q: "An EV fire looks like it's out. Is it safe now?", a: ["Yes, drive it away", "Not necessarily: battery fires can reignite hours later", "Yes, if the smoke has stopped", "Yes, after five minutes"], ok: 1, why: "Damaged cells can keep heating inside the pack. Keep your distance and tell the fire brigade it's an EV battery fire." },
  { tag: "EV fire", q: "What does an EV fire blanket do?", a: ["Cools the battery instantly", "Smothers the flames, holds in smoke and protects nearby cars and the building", "Charges the car safely", "Replaces the need to call the fire brigade"], ok: 1, why: "Trained staff pull it over the vehicle to contain the fire until the fire brigade arrives. It doesn't replace calling them." },
  { tag: "Evacuation", q: "You've reached the assembly point. What's next?", a: ["Go home", "Report to your floor warden so everyone is accounted for", "Go back in for your laptop", "Wait in your car"], ok: 1, why: "The headcount tells responders whether anyone is still inside. Never re-enter until you're told it's safe." },
  { tag: "Evacuation", q: "What is India's single emergency number?", a: ["100", "112", "911", "999"], ok: 1, why: "112 connects police, fire and ambulance. 108 (ambulance) and 101 (fire) also work in most states." },
];

export const tips: string[] = [
  "Know where your nearest AED is. Find it today, before you need it.",
  "Push hard and fast in the centre of the chest: 100 to 120 a minute.",
  "Save 112 as a favourite. It connects police, fire and ambulance.",
  "Cool a burn under running water for 20 minutes. No ice, no toothpaste.",
  "In a fire, take the stairs, never the lift.",
  "Check your AED's status light today. Green means ready.",
  "Firm, direct pressure stops most bleeding.",
  "FAST spots a stroke: Face, Arm, Speech, Time to call.",
  "Never charge e-scooter batteries near exits or escape routes.",
  "Keep fire extinguishers visible, unblocked and in date.",
  "Everyone on a team should know the assembly point.",
  "Pads and batteries expire. Check the dates on your AED.",
  "Stay low under smoke. Cleaner air is near the floor.",
  "Never put anything in the mouth of someone having a seizure.",
  "Lean forward and pinch the nose to stop a nosebleed.",
  "EV battery fires can reignite. Keep clear even after the flames stop.",
  "Hands-only CPR works. You don't need to give breaths to help.",
  "Run a fire drill this quarter. Practice makes people calm.",
  "First-aid kits run out. Restock after every use.",
  "An AED talks you through it. Anyone can use one.",
  "Wet chest? Wipe it dry before attaching AED pads.",
  "PASS: Pull, Aim at the base, Squeeze, Sweep.",
  "Keep EV parking bays clear of stored materials.",
  "Learn the recovery position. It keeps an airway open.",
  "Water on an oil fire causes a fireball. Smother it instead.",
  "Heatstroke is an emergency: shade, cool water, call 112.",
  "Flush chemical splashes in the eye for at least 15 minutes.",
  "Close doors behind you as you evacuate. It slows the fire.",
  "A refresher every year keeps CPR skills sharp.",
  "Tell the fire brigade if a vehicle fire involves an EV battery.",
];

// One per day, in India's time zone, the same for everyone.
export function dayIndex(d = new Date()): number {
  const ist = d.getTime() + 5.5 * 3600 * 1000;
  return Math.floor(ist / 86400000);
}
// Walk the bank in a fixed shuffled order so topics alternate.
const ORDER = [0, 20, 11, 6, 26, 1, 21, 12, 7, 27, 2, 22, 13, 8, 28, 3, 23, 14, 9, 29, 4, 24, 15, 10, 30, 5, 25, 16, 17, 18, 19];
export const drillFor = (day: number) => drills[ORDER[((day % ORDER.length) + ORDER.length) % ORDER.length] % drills.length];
export const tipFor = (day: number) => tips[((day * 7) % tips.length + tips.length) % tips.length];
