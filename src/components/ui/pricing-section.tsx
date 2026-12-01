"use client";
import Link from "next/link";
import { useRef } from "react";
import { BriefcaseMedical, CheckCheck, Flame, HeartPulse, ShieldPlus, Siren } from "lucide-react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { TimelineContent } from "@/components/ui/timeline-animation";

// Safety packages. Quote-based: quantities and models are set after a free site survey.
const plans = [
  {
    name: "Essential",
    description: "Offices and clinics, up to 50 people",
    buttonText: "Get a quote",
    features: [
      { text: "1 AED with wall cabinet and signage", icon: <HeartPulse size={20} /> },
      { text: "First-aid kit", icon: <BriefcaseMedical size={20} /> },
      { text: "Fire extinguisher and fire blanket", icon: <Flame size={20} /> },
    ],
    includes: ["Training and software:", "AHA CPR & AED training for your team", "AEDSmartx tracking"],
  },
  {
    name: "Workplace Pro",
    description: "Factories, IT campuses and warehouses",
    buttonText: "Get a quote",
    popular: true,
    features: [
      { text: "Multiple AEDs, placed by site survey", icon: <HeartPulse size={20} /> },
      { text: "Trauma bag and first-aid stations", icon: <BriefcaseMedical size={20} /> },
      { text: "Fire extinguishers, fire and EV blankets", icon: <Flame size={20} /> },
    ],
    includes: ["Everything in Essential, plus:", "CPR, AED and First Aid training", "Fire safety and evacuation drill", "AEDSmartx with inspection reminders", "Annual readiness audit"],
  },
  {
    name: "Hospitality Premium",
    description: "Hotels, malls and large premises",
    buttonText: "Talk to us",
    features: [
      { text: "AEDs across floors and public areas", icon: <HeartPulse size={20} /> },
      { text: "Trauma, first-aid and fire safety kits", icon: <ShieldPlus size={20} /> },
      { text: "Emergency Response Team set-up", icon: <Siren size={20} /> },
    ],
    includes: ["Everything in Workplace Pro, plus:", "Emergency Response Team (ERT) training", "Guest-emergency and evacuation drills", "ActionReadyX: ERT readiness, live", "AEDSmartx and GateSmartX"],
  },
];

export default function PricingSection() {
  const ref = useRef<HTMLElement>(null);

  const reveal = {
    visible: (i: number) => ({ y: 0, opacity: 1, filter: "blur(0px)", transition: { delay: i * 0.25, duration: 0.6 } }),
    hidden: { filter: "blur(10px)", y: -20, opacity: 0 },
  };

  return (
    <section ref={ref} id="packages" aria-labelledby="pk-h" className="relative isolate overflow-hidden bg-[#f3f5f8] px-4 py-24 sm:py-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-[10%] right-[10%] -z-10"
        style={{ backgroundImage: "radial-gradient(circle at center, #0086c4 0%, transparent 70%)", opacity: 0.35, mixBlendMode: "multiply" }}
      />

      <div className="mx-auto mb-10 max-w-3xl text-center">
        <TimelineContent as="h2" animationNum={0} timelineRef={ref} customVariants={reveal} className="mb-4 text-[clamp(34px,5vw,64px)] font-extrabold leading-[1.02] tracking-[-0.045em] text-ink">
          <span id="pk-h">Packages that make your workplace </span>
          <TimelineContent as="span" animationNum={1} timelineRef={ref} customVariants={reveal} className="inline-block rounded-xl border border-dashed border-[#0086c4] bg-[#dff1fa] px-3 py-1 text-[#0086c4]">
            ready
          </TimelineContent>
        </TimelineContent>
        <TimelineContent as="p" animationNum={2} timelineRef={ref} customVariants={reveal} className="mx-auto w-[90%] text-base font-medium text-neutral-600 sm:w-[75%] sm:text-lg">
          Each package includes delivery, installation, signage and training. Sizes adjust to your team and sites.
        </TimelineContent>
      </div>

      <div className="mx-auto grid max-w-[1144px] gap-5 md:grid-cols-3">
        {plans.map((plan, index) => (
          <TimelineContent key={plan.name} as="div" animationNum={3 + index} timelineRef={ref} customVariants={reveal}>
            <Card className={`relative h-full rounded-3xl border-neutral-200 ${plan.popular ? "bg-[#eaf6fc] ring-2 ring-[#0086c4]" : "bg-white"}`}>
              <CardHeader className="p-7 text-left">
                <div className="flex items-start justify-between gap-3">
                  <h3 className="mb-1 text-[28px] font-extrabold leading-tight tracking-[-0.03em] text-ink">{plan.name}</h3>
                  {plan.popular && <span className="shrink-0 rounded-full bg-[#0086c4] px-3 py-1 text-xs font-bold uppercase tracking-wider text-white">Most chosen</span>}
                </div>
                <p className="text-[15px] font-medium text-neutral-600">{plan.description}</p>
              </CardHeader>

              <CardContent className="flex flex-col p-7 pt-0">
                <Link
                  href="/contact-us"
                  className={`mb-6 block w-full rounded-2xl border p-4 text-center text-lg font-bold !text-white !no-underline transition-transform hover:-translate-y-0.5 ${
                    plan.popular
                      ? "border-[#33a7dc] bg-gradient-to-t from-[#0077b0] to-[#0a96d6] shadow-lg shadow-[#0086c4]/40"
                      : "border-neutral-700 bg-gradient-to-t from-neutral-900 to-neutral-600 shadow-lg shadow-neutral-900/40"
                  }`}
                >
                  {plan.buttonText}
                </Link>

                <ul className="m-0 list-none space-y-3 p-0 pb-5 font-semibold">
                  {plan.features.map((f) => (
                    <li key={f.text} className="flex items-center">
                      <span className="mr-3 grid shrink-0 place-content-center text-[#0086c4]">{f.icon}</span>
                      <span className="text-[15px] text-neutral-700">{f.text}</span>
                    </li>
                  ))}
                </ul>

                <div className="space-y-3 border-t border-neutral-200 pt-5">
                  <h4 className="m-0 mb-3 text-base font-bold text-ink">{plan.includes[0]}</h4>
                  <ul className="m-0 list-none space-y-2.5 p-0 font-semibold">
                    {plan.includes.slice(1).map((x) => (
                      <li key={x} className="flex items-center">
                        <span className="mr-3 grid h-6 w-6 shrink-0 place-content-center rounded-full border border-[#0086c4] bg-[#eaf6fc]">
                          <CheckCheck className="h-4 w-4 text-[#0086c4]" />
                        </span>
                        <span className="text-[14.5px] text-neutral-600">{x}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </CardContent>
            </Card>
          </TimelineContent>
        ))}
      </div>
      <p className="mx-auto mt-8 max-w-3xl text-center text-sm font-medium text-neutral-500">Quantities and models are finalised after a free site survey. Prices on request.</p>
    </section>
  );
}
