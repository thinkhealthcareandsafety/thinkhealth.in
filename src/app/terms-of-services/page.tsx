import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import Legal from "@/components/Legal";

export const metadata: Metadata = pageMeta({
  title: "Terms of Service",
  description: "The terms that apply when you use thinkhealth.in and buy training, AEDs or safety products from Think Health Care and Safety.",
  path: "/terms-of-services",
});

export default function Page() {
  return <Legal k="terms-of-services" path="/terms-of-services" />;
}
