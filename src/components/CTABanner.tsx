"use client";

import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function CTABanner() {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="relative rounded-[40px] overflow-hidden bg-linear-to-r from-cyan-600 via-teal-600 to-emerald-600 p-8 md:p-16 shadow-xl flex flex-col lg:flex-row justify-between items-center gap-12 group">
          {/* Decorative glowing backlights */}
          <div className="absolute -top-32 -left-32 w-96 h-96 rounded-full bg-cyan-400/20 blur-3xl pointer-events-none group-hover:bg-cyan-400/30 transition-all duration-700" />
          <div className="absolute -bottom-32 -right-32 w-96 h-96 rounded-full bg-emerald-400/20 blur-3xl pointer-events-none group-hover:bg-emerald-400/30 transition-all duration-700" />

          {/* Left content block */}
          <div className="flex flex-col gap-6 items-start z-10 max-w-xl">
            <span className="bg-white/10 backdrop-blur-md border border-white/20 px-4.5 py-1.5 rounded-full text-xs font-semibold text-white tracking-wide">
              Free Trial & Inspection
            </span>
            <h2 className="text-3xl md:text-5xl font-extrabold text-white tracking-tight leading-tight">
              Roof Care That Stands the Test of Time.
            </h2>
            <p className="text-white/80 text-sm md:text-base leading-relaxed">
              At our roofing company, we believe in delivering quality that lasts. Our expert team uses top-grade materials, follows strict safety procedures, and delivers absolute peace of mind.
            </p>

            <div className="flex flex-wrap gap-4 items-center mt-2">
              <Button className="bg-brand-dark hover:bg-brand-dark/90 text-white rounded-full px-7 py-6 flex items-center gap-2 group transition-all duration-300 font-medium cursor-pointer border-none shadow-lg">
                Get Free Quote
                <span className="bg-brand-blue w-6 h-6 rounded-full flex items-center justify-center text-white group-hover:rotate-45 transition-transform duration-300">
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </span>
              </Button>
            </div>
          </div>

          {/* Right Column - Workmanship Image with masked edge */}
          <div className="relative w-full lg:w-96 aspect-square max-w-sm rounded-[32px] overflow-hidden border-4 border-white/20 shadow-2xl z-10 shrink-0 bg-teal-800">
            <Image
              src="/images/worker_repairing.png"
              alt="Worker installing sheet"
              fill
              className="object-cover group-hover:scale-103 transition-transform duration-500"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
