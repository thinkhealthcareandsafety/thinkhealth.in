import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import Legal from "@/components/Legal";

export const metadata: Metadata = pageMeta({
  title: "Returns and Refund Policy",
  description: "Returns, refunds and exchanges for AEDs and safety products bought from Think Health: eligibility, timelines and how to start a return.",
  path: "/returns-and-refunds",
});

export default function Page() {
  return <Legal k="returns-and-refunds" path="/returns-and-refunds" />;
}
