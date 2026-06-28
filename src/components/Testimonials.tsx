"use client";

import Image from "next/image";
import { Star } from "lucide-react";

interface TestimonialCard {
  name: string;
  role: string;
  avatar: string;
  text: string;
}

const SIDE_TESTIMONIALS_LEFT: TestimonialCard[] = [
  {
    name: "Marjorie Jenkins",
    role: "Property Manager",
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=100&q=80",
    text: "They inspected my roof and gave me a fair estimate. No hidden costs, just excellent work and honest guidance.",
  },
  {
    name: "David Sterling",
    role: "Digital Studio Director",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=100&q=80",
    text: "The quality of materials and attention to detail were impressive. Clean cleanup at the end. Worth every penny.",
  },
];

const SIDE_TESTIMONIALS_RIGHT: TestimonialCard[] = [
  {
    name: "Sarah Lindqvist",
    role: "CEO, Sanni Las",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=100&q=80",
    text: "They provided a fair quote and delivered exceptional results. The installation team was fast. My home feels safer.",
  },
  {
    name: "Marcus Aurelius",
    role: "Local Business Owner",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=100&q=80",
    text: "The communication was smooth, and they made sure I was happy with the finished work. Exceptional service all around.",
  },
];

export default function Testimonials() {
  return (
    <section className="py-24 bg-brand-cream/20">
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col gap-16">
        {/* Header Block */}
        <div className="flex flex-col items-center text-center gap-3">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-cream border border-brand-peach/40 text-xs font-semibold text-brand-dark">
            <span className="w-2 h-2 rounded-full bg-brand-blue"></span>
            Our Testimonials
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-brand-dark tracking-tight leading-tight mt-1">
            What Our Clients Say About Us
          </h2>
        </div>

        {/* 3-Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left Column - Small Testimonials */}
          <div className="lg:col-span-4 flex flex-col justify-between gap-6">
            {SIDE_TESTIMONIALS_LEFT.map((t, idx) => (
              <div
                key={idx}
                className="bg-white border border-brand-peach/10 rounded-3xl p-6 shadow-sm flex flex-col gap-4 flex-1 hover:shadow-md transition-shadow"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full relative overflow-hidden bg-slate-100 border border-brand-peach/20">
                    <Image src={t.avatar} alt={t.name} fill className="object-cover" />
                  </div>
                  <div className="flex flex-col">
                    <span className="font-bold text-xs text-brand-dark leading-none">{t.name}</span>
                    <span className="text-[10px] text-brand-dark/50 leading-normal mt-1">{t.role}</span>
                  </div>
                </div>
                <p className="text-brand-dark/70 text-xs leading-relaxed italic">
                  &ldquo;{t.text}&rdquo;
                </p>
                <div className="flex text-amber-500 mt-auto pt-2">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-3 h-3 fill-amber-500" />
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Center Column - Large Spotlight Testimonial */}
          <div className="lg:col-span-4 bg-brand-dark text-white rounded-[40px] p-8 shadow-xl flex flex-col justify-between gap-8 items-center text-center relative overflow-hidden group">
            {/* Soft background blue glow */}
            <div className="absolute top-[-20%] left-[-20%] w-64 h-64 rounded-full bg-brand-blue/20 blur-3xl pointer-events-none group-hover:bg-brand-blue/30 transition-colors duration-500" />

            <div className="w-20 h-20 rounded-full relative overflow-hidden bg-slate-300 border-4 border-white/10 z-10 shrink-0">
              <Image
                src="https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=150&q=80"
                alt="Spotlight Avatar"
                fill
                className="object-cover"
              />
            </div>

            <div className="flex flex-col gap-4 z-10 max-w-sm">
              <span className="text-xs uppercase font-extrabold tracking-widest text-brand-blue">
                CEO, GreenLab
              </span>
              <p className="text-lg md:text-xl font-medium leading-relaxed italic text-white/95">
                &ldquo;Quick to respond, reliable in service, and unmatched in roofing excellence. That&apos;s their promise to you.&rdquo;
              </p>
            </div>

            {/* Central Stats block */}
            <div className="w-full grid grid-cols-2 gap-4 border-t border-white/10 pt-6 z-10">
              <div className="flex flex-col gap-1 border-r border-white/10">
                <span className="text-3xl font-extrabold text-brand-blue tracking-tight">98%</span>
                <span className="text-[9px] uppercase font-bold text-white/50 tracking-wider">
                  Client Satisfaction
                </span>
              </div>
              <div className="flex flex-col gap-1">
                <span className="text-3xl font-extrabold text-brand-blue tracking-tight">4+</span>
                <span className="text-[9px] uppercase font-bold text-white/50 tracking-wider">
                  Project Experience
                </span>
              </div>
            </div>
          </div>

          {/* Right Column - Small Testimonials */}
          <div className="lg:col-span-4 flex flex-col justify-between gap-6">
            {SIDE_TESTIMONIALS_RIGHT.map((t, idx) => (
              <div
                key={idx}
                className="bg-white border border-brand-peach/10 rounded-3xl p-6 shadow-sm flex flex-col gap-4 flex-1 hover:shadow-md transition-shadow"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full relative overflow-hidden bg-slate-100 border border-brand-peach/20">
                    <Image src={t.avatar} alt={t.name} fill className="object-cover" />
                  </div>
                  <div className="flex flex-col">
                    <span className="font-bold text-xs text-brand-dark leading-none">{t.name}</span>
                    <span className="text-[10px] text-brand-dark/50 leading-normal mt-1">{t.role}</span>
                  </div>
                </div>
                <p className="text-brand-dark/70 text-xs leading-relaxed italic">
                  &ldquo;{t.text}&rdquo;
                </p>
                <div className="flex text-amber-500 mt-auto pt-2">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-3 h-3 fill-amber-500" />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
