import type { Metadata } from "next";
import Hero from "@/components/home/Hero";
import Trust from "@/components/home/Trust";
import Industries from "@/components/home/Industries";
import Ecosystem from "@/components/home/Ecosystem";
import Programs from "@/components/home/Programs";
import Equipment from "@/components/home/Equipment";
import Social from "@/components/home/Social";
import ReviewsStrip from "@/components/home/ReviewsStrip";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Think Health | CPR, AED & First Aid Training in India",
  description:
    "India's #1 CPR & AED training partner. AHA-certified CPR, AED, first aid and fire safety training, genuine AEDs and AEDSmartx software. 75,000+ people trained since 2011.",
  path: "/",
});

export default function Home() {
  return (
    <>
      <Hero />
      <Trust />
      <Ecosystem />
      <Programs />
      <Equipment />
      <Industries />
      <ReviewsStrip />
      <Social />
    </>
  );
}
