import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import Legal from "@/components/Legal";

export const metadata: Metadata = pageMeta({
  title: "Privacy Policy",
  description: "How Think Health collects, uses and protects your personal information when you visit thinkhealth.in, enquire about training or buy from us.",
  path: "/privacy-policy",
});

export default function Page() {
  return <Legal k="privacy-policy" path="/privacy-policy" />;
}
