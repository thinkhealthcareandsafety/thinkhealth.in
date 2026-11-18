import type { Metadata } from "next";
import Hero from "@/components/home/Hero";
import Trust from "@/components/home/Trust";
import Why from "@/components/home/Why";
import Ecosystem from "@/components/home/Ecosystem";
import Software from "@/components/Software";
import MapSection from "@/components/home/MapSection";
import Programs from "@/components/home/Programs";
import Stories from "@/components/home/Stories";
import Industries from "@/components/home/Industries";
import Samaritan from "@/components/home/Samaritan";
import Contact from "@/components/Contact";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Think Health | CPR, AED & First Aid Training in India",
  description:
    "India's #1 CPR & AED training partner. AHA-certified CPR, AED, first aid and fire safety training, original AEDs and AEDSmartx software. 70,000+ people trained since 2011.",
  path: "/",
});

export default function Home() {
  return (
    <>
      <Hero />
      <Trust />
      <Why />
      <Ecosystem />
      <Software />
      <MapSection />
      <Programs />
      <Stories />
      <Industries />
      <Samaritan />
      <Contact />
    </>
  );
}
