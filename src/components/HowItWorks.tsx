"use client";

import { useState } from "react";
import Image from "next/image";
import { BookOpen, Search, Hammer, ChevronRight } from "lucide-react";

interface StepDetails {
  num: string;
  title: string;
  description: string;
  icon: any;
  avatar: string;
}

const STEPS: StepDetails[] = [
  {
    num: "01",
    title: "Book Your Service",
    description: "Submit a request online or call us. We schedule a convenient time slot that fits your busy life.",
    icon: BookOpen,
    avatar: "https://images.unsplash.com/photo-1540569014015-19a7be504e3a?auto=format&fit=crop&w=100&q=80",
  },
  {
    num: "02",
    title: "Get a Free Assessment",
    description: "Our certified specialist inspects your roof, taking photos and measurements to present a clear, flat-rate quote.",
    icon: Search,
    avatar: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=100&q=80",
  },
  {
    num: "03",
    title: "We Get to Work",
    description: "Our team arrives on schedule, preps the yard to protect plants, performs quality installation, and cleans up completely.",
    icon: Hammer,
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=80",
  },
];

export default function HowItWorks() {
  const [activeStep, setActiveStep] = useState(0);

  const activeStepDetails = STEPS[activeStep];

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
        {/* Left Column - Image with Step Overlay */}
        <div className="lg:col-span-6 relative">
          <div className="relative w-full aspect-[4/3] rounded-[40px] overflow-hidden shadow-2xl border border-brand-peach/10 bg-brand-cream">
            <Image
              src="/images/worker_repairing.png"
              alt="Installation team work"
              fill
              className="object-cover"
            />
          </div>

          {/* Active Step Float card */}
          <div className="absolute -bottom-8 -right-4 md:right-8 z-10 bg-white/80 backdrop-blur-md border border-brand-peach/30 p-5 rounded-3xl shadow-xl w-64 flex flex-col gap-3 animate-in slide-in-from-bottom duration-300">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-brand-blue/10 flex items-center justify-center text-brand-blue">
                <activeStepDetails.icon className="w-5 h-5" />
              </div>
              <span className="font-bold text-xs text-brand-dark uppercase tracking-wider">
                Step {activeStepDetails.num} Live
              </span>
            </div>
            <div className="flex items-center gap-3 mt-1">
              <div className="w-8 h-8 rounded-full relative overflow-hidden bg-slate-200">
                <Image src={activeStepDetails.avatar} alt="Agent avatar" fill className="object-cover" />
              </div>
              <div className="flex flex-col">
                <span className="text-[10px] font-bold text-brand-dark leading-none">Marjorie Jenkins</span>
                <span className="text-[8px] text-brand-dark/50 leading-normal">Project Lead</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column - Steps details list */}
        <div className="lg:col-span-6 flex flex-col gap-8">
          <div className="flex flex-col gap-3">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-cream border border-brand-peach/40 text-xs font-semibold text-brand-dark w-fit">
              <span className="w-2 h-2 rounded-full bg-brand-blue"></span>
              How It Works
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-brand-dark tracking-tight leading-tight">
              Trusted Hands for Your <br />
              Home&apos;s Protection.
            </h2>
            <p className="text-brand-dark/70 text-sm max-w-md leading-relaxed mt-1">
              We care for your home the way you would — with honesty, dedication, and unmatched skill. It starts with a strong, dependable roof.
            </p>
          </div>

          {/* Interactive Steps List */}
          <div className="flex flex-col gap-4 mt-2">
            {STEPS.map((step, idx) => {
              const isActive = activeStep === idx;
              return (
                <div
                  key={step.num}
                  onClick={() => setActiveStep(idx)}
                  className={`cursor-pointer rounded-2xl border p-5 transition-all duration-300 flex items-start justify-between gap-4 ${
                    isActive
                      ? "bg-brand-cream/50 border-brand-blue shadow-sm"
                      : "bg-transparent border-brand-peach/20 hover:bg-brand-cream/20"
                  }`}
                >
                  <div className="flex items-start gap-4">
                    <span
                      className={`text-sm font-bold mt-0.5 tracking-tight ${
                        isActive ? "text-brand-blue" : "text-brand-dark/40"
                      }`}
                    >
                      {step.num}
                    </span>
                    <div className="flex flex-col gap-1.5">
                      <h3 className="font-bold text-brand-dark text-base">{step.title}</h3>
                      {isActive && (
                        <p className="text-brand-dark/70 text-xs leading-relaxed max-w-md animate-in fade-in slide-in-from-top-1 duration-200">
                          {step.description}
                        </p>
                      )}
                    </div>
                  </div>
                  <ChevronRight
                    className={`w-5 h-5 shrink-0 transition-all mt-1 ${
                      isActive ? "text-brand-blue rotate-90" : "text-brand-dark/30"
                    }`}
                  />
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
