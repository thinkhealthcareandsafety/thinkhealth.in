export type City = { slug: string; name: string; state: string; note: string };

// Local landing pages for "CPR training in <city>" searches.
export const cities: City[] = [
  { slug: "pune", name: "Pune", state: "Maharashtra", note: "Our head office in Pimple Saudagar runs open and on-site batches every week." },
  { slug: "pimpri-chinchwad", name: "Pimpri-Chinchwad", state: "Maharashtra", note: "Minutes from our head office, with on-site training for plants, IT parks and societies." },
  { slug: "mumbai", name: "Mumbai", state: "Maharashtra", note: "On-site training for corporate offices, hotels and hospitals across Mumbai and Navi Mumbai." },
  { slug: "bengaluru", name: "Bengaluru", state: "Karnataka", note: "Onsite CPR and AED training for tech parks and campuses across Bengaluru." },
  { slug: "delhi-ncr", name: "Delhi NCR", state: "Delhi", note: "On-site programs for offices, hotels and institutions across Delhi, Gurugram and Noida." },
  { slug: "hyderabad", name: "Hyderabad", state: "Telangana", note: "On-site workplace CPR, AED and first aid training across Hyderabad." },
  { slug: "goa", name: "Goa", state: "Goa", note: "Hospitality-focused CPR, AED and first aid training for hotels and resorts in Goa." },
  { slug: "kolkata", name: "Kolkata", state: "West Bengal", note: "Onsite CPR, AED and first aid training for workplaces across Kolkata." },
];
