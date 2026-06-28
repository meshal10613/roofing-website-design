"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowUpRight, Play, X, Star } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function PartnerSection() {
  const [isVideoOpen, setIsVideoOpen] = useState(false);

  return (
    <section className="py-24 bg-brand-cream/40">
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col gap-16">
        {/* Header Block */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-8 flex flex-col gap-4">
            <h2 className="text-3xl md:text-4xl font-bold text-brand-dark tracking-tight leading-tight">
              Your Reliable Partner <br />
              for Every Project.
            </h2>
            <p className="text-brand-dark/70 text-base max-w-lg leading-relaxed">
              We believe quality lies in the details. From personalized assessments and fair pricing to premium, certified roofing workmanship that lasts.
            </p>
          </div>
          <div className="lg:col-span-4 lg:flex lg:justify-end shrink-0">
            <Button className="bg-brand-dark hover:bg-brand-dark/90 text-white rounded-full px-7 py-6 flex items-center gap-2 group transition-all duration-300 font-medium cursor-pointer border-none shadow-md">
              Get Free Quote
              <span className="bg-brand-blue w-6 h-6 rounded-full flex items-center justify-center text-white group-hover:rotate-45 transition-transform duration-300">
                <ArrowUpRight className="w-3.5 h-3.5" />
              </span>
            </Button>
          </div>
        </div>

        {/* Feature Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Card 1: Sunset Metal Roof with Stat Overlay */}
          <div className="lg:col-span-7 relative group rounded-[40px] overflow-hidden aspect-[16/10] bg-zinc-800 shadow-xl border border-brand-peach/10 flex flex-col justify-between p-8">
            <Image
              src="/images/metal_roof_sunset.png"
              alt="Metal roof with solar panels at sunset"
              fill
              className="object-cover opacity-85 group-hover:scale-102 transition-transform duration-500"
            />
            {/* Top row */}
            <div className="z-10 flex justify-between items-start">
              <span className="bg-white/20 backdrop-blur-md border border-white/20 px-4.5 py-1.5 rounded-full text-xs font-semibold text-white tracking-wide">
                Recent Project
              </span>
            </div>

            {/* Bottom Row */}
            <div className="z-10 flex flex-col sm:flex-row justify-between items-start sm:items-end gap-6 bg-linear-to-t from-black/60 via-black/30 to-transparent p-6 rounded-3xl -mx-6 -mb-6 backdrop-blur-[2px]">
              <div className="flex flex-col">
                <span className="text-4xl md:text-5xl font-extrabold text-white tracking-tight">825+</span>
                <span className="text-xs font-semibold text-white/80 uppercase tracking-wider mt-1">
                  Projects Completed Successfully
                </span>
              </div>
              <div className="flex items-center gap-3">
                <div className="flex -space-x-2">
                  <div className="w-7 h-7 rounded-full border border-white bg-slate-300 relative overflow-hidden">
                    <Image src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=100&q=80" alt="avatar" fill className="object-cover" />
                  </div>
                  <div className="w-7 h-7 rounded-full border border-white bg-slate-400 relative overflow-hidden">
                    <Image src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=100&q=80" alt="avatar" fill className="object-cover" />
                  </div>
                  <div className="w-7 h-7 rounded-full border border-white bg-slate-500 relative overflow-hidden">
                    <Image src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=80" alt="avatar" fill className="object-cover" />
                  </div>
                </div>
                <div className="flex flex-col">
                  <span className="text-[11px] font-bold text-white leading-none">+100k Clients</span>
                  <span className="text-[9px] text-white/70 leading-normal">Satisfied Worldwide</span>
                </div>
              </div>
            </div>
          </div>

          {/* Card 2: Interactive Video Preview */}
          <div className="lg:col-span-5 relative group rounded-[40px] overflow-hidden aspect-[16/14] bg-neutral-900 shadow-xl border border-brand-peach/10 flex flex-col justify-between p-8">
            <Image
              src="/images/worker_safety_vest.png"
              alt="Roofer pointing"
              fill
              className="object-cover opacity-80 group-hover:scale-102 transition-transform duration-500"
            />
            {/* Play Button Overlay */}
            <div className="absolute inset-0 flex items-center justify-center z-10">
              <button
                onClick={() => setIsVideoOpen(true)}
                className="w-16 h-16 rounded-full bg-brand-blue hover:bg-brand-blue/90 text-white flex items-center justify-center shadow-lg transition-transform duration-300 hover:scale-110 active:scale-95 cursor-pointer"
              >
                <Play className="w-6 h-6 fill-white ml-1" />
              </button>
            </div>

            {/* Bottom Row Stat Overlay */}
            <div className="z-10 bg-white/70 backdrop-blur-md border border-white/60 p-5 rounded-3xl mt-auto shadow-md">
              <div className="flex items-start gap-4">
                <span className="text-3xl font-extrabold text-brand-dark shrink-0">90%</span>
                <div className="flex flex-col gap-1">
                  <span className="font-bold text-xs text-brand-dark leading-tight">
                    Durable, Energy-Efficient Coating
                  </span>
                  <span className="text-[10px] text-brand-dark/60 leading-normal">
                    We shield houses with certified UV-resistant primers, helping to lower energy costs by keeping structures cooler.
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Video Modal */}
      {isVideoOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4 animate-in fade-in duration-200">
          <div className="relative w-full max-w-3xl aspect-video rounded-3xl overflow-hidden shadow-2xl bg-zinc-950 border border-white/10">
            <button
              onClick={() => setIsVideoOpen(false)}
              className="absolute top-4 right-4 z-10 w-8 h-8 rounded-full bg-black/60 hover:bg-black/80 text-white flex items-center justify-center transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
            <iframe
              className="w-full h-full"
              src="https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1"
              title="Roofora Roofing Workmanship"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            ></iframe>
          </div>
        </div>
      )}
    </section>
  );
}
