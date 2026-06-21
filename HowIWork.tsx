import { ArrowRight, ArrowDown } from "lucide-react";

interface Step {
  number: number;
  title: string;
  description: string;
  badgeColor: string;
  borderColor: string;
  bgColor: string;
}

const steps: Step[] = [
  {
    number: 1,
    title: "Instruction",
    description:
      "Tell me what you need — a fix, a feature, a new section, anything. Clear brief, no back-and-forth confusion.",
    badgeColor: "bg-slate-700 text-white",
    borderColor: "border-slate-300",
    bgColor: "bg-slate-50",
  },
  {
    number: 2,
    title: "Build",
    description:
      "I get to work and build it out. No payment required upfront — you see real results before any money changes hands.",
    badgeColor: "bg-teal-600 text-white",
    borderColor: "border-teal-300",
    bgColor: "bg-teal-50",
  },
  {
    number: 3,
    title: "Review",
    description:
      "You check the result. Like it, hate it, somewhere in between — your honest reaction is all I need.",
    badgeColor: "bg-amber-500 text-white",
    borderColor: "border-amber-300",
    bgColor: "bg-amber-50",
  },
  {
    number: 4,
    title: "Continue or Walk Away",
    description:
      "Happy with it? Pay and we move forward. Not the right fit? No hard feelings, no payment, no obligation. Walk away anytime.",
    badgeColor: "bg-violet-600 text-white",
    borderColor: "border-violet-300",
    bgColor: "bg-violet-50",
  },
];

export default function HowIWork() {
  return (
    <section id="how-i-work" className="py-20 px-4 bg-white">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-3xl font-bold text-center text-gray-900 mb-12 tracking-tight">
          How I Work
        </h2>

        {/* Card row */}
        <div className="flex flex-col lg:flex-row lg:items-stretch gap-0">
          {steps.map((step, index) => (
            <div key={step.number} className="flex flex-col lg:flex-row lg:items-center flex-1">
              {/* Card */}
              <div
                className={`
                  relative flex-1 rounded-xl border ${step.borderColor} ${step.bgColor}
                  p-6 transition-shadow duration-200
                  hover:shadow-md hover:-translate-y-0.5
                  flex flex-col gap-3
                `}
              >
                {/* Numbered badge */}
                <span
                  className={`
                    self-start inline-flex items-center justify-center
                    w-7 h-7 rounded-full text-xs font-bold
                    ${step.badgeColor}
                    shrink-0
                  `}
                >
                  {step.number}
                </span>

                {/* Title */}
                <h3 className="text-base font-semibold text-gray-900 leading-snug">
                  {step.title}
                </h3>

                {/* Description */}
                <p className="text-sm text-gray-600 leading-relaxed">
                  {step.description}
                </p>
              </div>

              {/* Connector arrow — only between cards, not after the last */}
              {index < steps.length - 1 && (
                <>
                  {/* Desktop: right arrow */}
                  <div className="hidden lg:flex items-center justify-center px-2 shrink-0 text-gray-400">
                    <ArrowRight size={18} strokeWidth={1.75} />
                  </div>

                  {/* Mobile: down arrow */}
                  <div className="flex lg:hidden items-center justify-center py-2 text-gray-400">
                    <ArrowDown size={18} strokeWidth={1.75} />
                  </div>
                </>
              )}
            </div>
          ))}
        </div>

        {/* Closing line */}
        <p className="mt-10 text-center text-sm text-gray-500 italic max-w-xl mx-auto">
          No contracts to sign before you&apos;ve even seen my work. No pressure.
          Just instruction → execution → your honest call.
        </p>
      </div>
    </section>
  );
}
