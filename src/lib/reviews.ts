// Verbatim Google reviews of Think Health Care and Safety, collected 2026-11-20 from the
// Google reviews widget on the live thinkhealth.in/customer-reviews page. Shown with light
// spelling and punctuation fixes only; cuts are marked with an ellipsis. Never add reviews or change meaning.

export type Review = { name: string; img: string; text: string; at?: string };

// Reviewers whose Google profile shows their own face, for the hero.
export const faces = ["tapash", "nisha", "pratyasha", "yoganand", "sugra", "akash", "harleen", "amit", "snigdha", "pravanjan"].map((k) => `/img/reviews/${k}.jpg`);

export const featured: { quote: string; name: string; img: string; at: string }[] = [
  { quote: "Learning today can help save a life tomorrow.", name: "Mohammed Mahtab S.", img: "/img/reviews/mohammed.jpg", at: "First aid training, The Westin Pune Koregaon Park" },
  { quote: "The hands-on practice gave me the confidence to act in a real emergency.", name: "Sunil K.", img: "/img/reviews/sunil.jpg", at: "First-aid and CPR training" },
  { quote: "The training was informative, practical, and very helpful. The team was supportive and professional throughout the session.", name: "Vaibhav P.", img: "/img/reviews/vaibhav.jpg", at: "AED and safety training" },
];

export const reviews: Review[] = [
  { name: "Tapash M.", img: "/img/reviews/tapash.jpg", at: "JW Marriott Mumbai Sahar", text: "It was amazing, they conducted a training session in our hotel. They were very friendly and professional at the same time, they have given us so much knowledge about how to give CPR and how to use AED device and first aid help to any emergency situation." },
  { name: "Pratyasha P.", img: "/img/reviews/pratyasha.jpg", at: "Hotel staff training", text: "Very informative session learned a lot our trainer Baiju Stephen was superb, very knowledgeable very glad we were able to impart this training to hotel staff." },
  { name: "Abhijeet I.", img: "/img/reviews/abhijeet.jpg", text: "Training was really good, engaging and knowledgeable. It's really important to conduct this kind of training in every school, colleges and work places for the safety of every one." },
  { name: "Neha J.", img: "/img/reviews/neha.jpg", text: "Had a great session by Mr. Sumit. Proud to earn my Good Samaritan Certificate." },
  { name: "Girish G.", img: "/img/reviews/girish.jpg", at: "Bought equipment", text: "Very good experience. Genuine products, timely delivery." },
  { name: "mohankumar n.", img: "/img/reviews/mohankumar.jpg", text: "Ashish has given good knowledge about CPR and W position and how to give the first aid to the injured person on emergency basis, how to respond at the time." },
  { name: "Sugra R.", img: "/img/reviews/sugra.jpg", text: "Ashish Dalal and Sumit Shah… unhone bahut achhe se samjhaya, mujhe bahut achha laga, bahut kuch sikhne ko mila. Ye sab sikhne ke baad kisi ki bhi help karne ke liye mujhe sochna nahi padega, because I'm trained." },
  { name: "Nisha", img: "/img/reviews/nisha.jpg", text: "It was a wonderful and fruitful session. It will be very beneficial in days to come, if any emergency occurred I can be able to help out." },
  { name: "Snigdha G.", img: "/img/reviews/snigdha.jpg", text: "Excellent source of knowledge on how first aid should be given! Mr. Ashish Dalal was an excellent trainer." },
  { name: "Yoganand P.", img: "/img/reviews/yoganand.jpg", text: "Nice demonstration of first aid and emergency response, especially CPR and usage of AED machine." },
  { name: "Amit I.", img: "/img/reviews/amit.jpg", text: "Extremely well conducted trainings. Must have training for all." },
  { name: "Akash P.", img: "/img/reviews/akash.jpg", text: "The session was very insightful. Mr. Ganesh and Ashish taken a great session for CPR/AED." },
  { name: "Kumar S.", img: "/img/reviews/kumar.jpg", text: "The session provided a wealth of useful information and would be very helpful when facing circumstances like this." },
  { name: "Tushar T.", img: "/img/reviews/tushar.jpg", text: "Very helpful training. Learned CPR and first aid clearly. Thank you!" },
  { name: "Atharva S.", img: "/img/reviews/atharva.jpg", text: "Thank you so much for imparting such valuable and helpful knowledge. The session was extremely informative." },
  { name: "Gowda M.", img: "/img/reviews/gowda.jpg", text: "Amazing sessions with Sumit sir and likes choking topics." },
  { name: "Lydia L.", img: "/img/reviews/lydia.jpg", text: "Brilliant trainer Mr Sumit and we learnt a lot from him." },
  { name: "vivek n.", img: "/img/reviews/vivek.jpg", text: "Great first aid training, learning lots of knowledge about CPR. We are ready to save a life." },
  { name: "mangesh g.", img: "/img/reviews/mangesh.jpg", text: "Excellent and informative training. Very professional trainers." },
  { name: "Suriyabhan S.", img: "/img/reviews/suriyabhan.jpg", text: "It was useful to save life and learn lot from trainers. We will use this knowledge to save lives." },
  { name: "Sukhi S.", img: "/img/reviews/sukhi.jpg", text: "He is a very good trainer and explains everything clearly and effectively." },
  { name: "Pravanjan J.", img: "/img/reviews/pravanjan.jpg", text: "Very helpful for understanding first-aid knowledge to prevent and protect people from danger situations." },
  { name: "harleen k.", img: "/img/reviews/harleen.jpg", text: "The training was very informative and helpful. Thank you Ashish for the training!" },
  { name: "Raja M.", img: "/img/reviews/raja.jpg", text: "Training was very helpful and informative, trainer is very knowledgeable." },
];
