"use client";

import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function WhoWeAre() {
  return (
    <section id="about" className="py-24 bg-white scroll-mt-20">
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col gap-16">
        {/* Header Block */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-cream border border-brand-peach/40 text-xs font-semibold text-brand-dark">
            <span className="w-2 h-2 rounded-full bg-brand-blue"></span>
            Who We Are
          </div>
          <Button className="bg-transparent hover:bg-brand-cream text-brand-dark hover:text-brand-dark rounded-full px-6 py-5 flex items-center gap-2 group transition-all duration-300 border border-brand-peach/40 font-medium cursor-pointer">
            Read More
            <span className="bg-brand-blue w-6 h-6 rounded-full flex items-center justify-center text-white group-hover:rotate-45 transition-transform duration-300">
              <ArrowUpRight className="w-3.5 h-3.5" />
            </span>
          </Button>
        </div>

        {/* Big Heading Paragraph */}
        <div className="max-w-5xl">
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-brand-dark leading-snug tracking-tight">
            At Roofora Roofing, we specialize in reliable roof repairs, replacements, and maintenance for residential and commercial properties in Odessa. With high-quality materials & skilled craftsmanship.
          </h2>
        </div>

        {/* Two-Column Details & Images */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          {/* Left Column */}
          <div className="lg:col-span-6 flex flex-col gap-6">
            <div className="relative w-full aspect-[4/3] rounded-[32px] overflow-hidden shadow-lg border border-brand-peach/20 bg-brand-cream">
              <Image
                src="/images/worker_repairing.png"
                alt="Roofer installing shingles"
                fill
                className="object-cover hover:scale-103 transition-transform duration-500"
              />
            </div>
            <div className="flex flex-col gap-2 max-w-md mt-2">
              <span className="text-3xl font-extrabold text-brand-dark tracking-tight">
                100K+ Active User
              </span>
              <p className="text-brand-dark/60 text-sm leading-relaxed">
                Our satisfied customers over the world enjoy our long-lasting roofing warranties and reliable emergency repairs.
              </p>
            </div>
          </div>

          {/* Right Column */}
          <div className="lg:col-span-6 flex flex-col justify-between gap-8">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
              <div className="md:col-span-6 relative w-full aspect-square rounded-[32px] overflow-hidden shadow-lg border border-brand-peach/20 bg-brand-cream">
                <Image
                  src="/images/worker_safety_vest.png"
                  alt="Roofing Contractor in yellow safety vest"
                  fill
                  className="object-cover hover:scale-103 transition-transform duration-500"
                />
              </div>
              <div className="md:col-span-6 flex flex-col gap-4">
                <p className="text-brand-dark/70 text-base leading-relaxed">
                  Trust our experienced team to keep your home safe, stylish, and well-protected — no matter the weather. We use premium, weather-tested coatings and double-fastened installations.
                </p>
              </div>
            </div>

            {/* Stats section */}
            <div className="grid grid-cols-2 gap-8 border-t border-brand-peach/30 pt-8 mt-auto">
              <div className="flex flex-col gap-2">
                <span className="text-4xl md:text-5xl font-extrabold text-brand-dark tracking-tight">
                  92%
                </span>
                <span className="text-xs uppercase font-bold text-brand-dark/50 tracking-wider">
                  Feel More Relax
                </span>
                <p className="text-brand-dark/60 text-[11px] leading-normal">
                  Homeowners feel secure knowing their roofs can withstand storm winds.
                </p>
              </div>

              <div className="flex flex-col gap-2">
                <span className="text-4xl md:text-5xl font-extrabold text-brand-dark tracking-tight">
                  98%
                </span>
                <span className="text-xs uppercase font-bold text-brand-dark/50 tracking-wider">
                  Feel More Balanced
                </span>
                <p className="text-brand-dark/60 text-[11px] leading-normal">
                  Our clients report smooth communication and no hidden extra charges.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
