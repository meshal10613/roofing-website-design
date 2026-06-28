"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowUpRight, Star, Video, Image as ImageIcon, Sparkles, Wand2, Info } from "lucide-react";
import { Button } from "@/components/ui/button";

type RoofStyle = "metal" | "slate" | "shingle";

interface StyleDetails {
  id: RoofStyle;
  name: string;
  image: string;
  textureClass: string;
  hotspotLabel: string;
  hotspotText: string;
}

const ROOF_STYLES: StyleDetails[] = [
  {
    id: "metal",
    name: "Metal Seam",
    image: "/images/hero_house_metal.png",
    textureClass: "bg-linear-to-br from-slate-700 via-slate-600 to-slate-800",
    hotspotLabel: "Boral Steel Roofing",
    hotspotText: "Double-coated premium aluzinc steel roof, lightweight and hurricane-proof.",
  },
  {
    id: "slate",
    name: "Slate Tile",
    image: "/images/hero_house_slate.png",
    textureClass: "bg-linear-to-br from-slate-500 via-gray-600 to-zinc-700",
    hotspotLabel: "Natural Slate Stone",
    hotspotText: "Hand-split premium Spanish slate, 100+ year durability rating, elegant aesthetics.",
  },
  {
    id: "shingle",
    name: "Asphalt Shingle",
    image: "/images/hero_house_shingle.png",
    textureClass: "bg-linear-to-br from-neutral-600 via-stone-500 to-neutral-700",
    hotspotLabel: "Architectural Shingles",
    hotspotText: "Multi-layered fiberglass asphalt shingles with Class A fire resistance.",
  },
];

export default function HeroSection() {
  const [activeStyle, setActiveStyle] = useState<RoofStyle>("metal");
  const [showHotspot, setShowHotspot] = useState(false);
  const [inputText, setInputText] = useState("");
  const [visualizerMessage, setVisualizerMessage] = useState<string | null>(null);

  const currentStyle = ROOF_STYLES.find((s) => s.id === activeStyle) || ROOF_STYLES[0];

  const handleAction = (type: string) => {
    if (type === "suggest") {
      setVisualizerMessage("Based on your home's structure, we suggest our energy-efficient Metal Seam roof for long-term savings.");
    } else if (type === "generate") {
      if (!inputText.trim()) {
        setVisualizerMessage("Please describe your roof or enter a design style first!");
        return;
      }
      setVisualizerMessage(`Generating visual model for: "${inputText}"... Please wait.`);
      setTimeout(() => {
        setVisualizerMessage(`Visual model for "${inputText}" has been rendered successfully! Check the active style.`);
      }, 1500);
    } else {
      setVisualizerMessage(`Opening media uploader for: ${type}`);
    }
  };

  return (
    <section className="relative min-h-screen pt-28 pb-12 bg-gradient-to-br from-brand-cream to-[#fceee1] overflow-hidden flex flex-col justify-between">
      {/* Background blobs for premium depth */}
      <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] rounded-full bg-brand-blue/5 blur-3xl pointer-events-none" />
      <div className="absolute bottom-[-10%] left-[-10%] w-[600px] h-[600px] rounded-full bg-brand-peach/20 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center z-10 my-auto">
        {/* Left Column (Copy and Estimator Card) */}
        <div className="lg:col-span-5 flex flex-col gap-6 items-start">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/80 border border-brand-peach/40 shadow-sm text-xs font-semibold text-brand-dark/80">
            <span className="w-2 h-2 rounded-full bg-brand-blue animate-pulse"></span>
            Trusted Roofing Experts
          </div>

          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-brand-dark tracking-tight leading-[1.1]">
            Smart Roofing for <br />
            <span className="text-brand-dark">Modern Homes.</span>
          </h1>

          <p className="text-brand-dark/70 text-lg leading-relaxed max-w-md">
            Our expert roofing services are designed to protect your home with quality, longevity, and precision craftsmanship.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
            <Button className="bg-brand-dark hover:bg-brand-dark/95 text-white rounded-full px-8 py-6 text-base font-medium flex items-center justify-center gap-3 group shadow-lg cursor-pointer border-none">
              Get Started Now
              <span className="bg-brand-blue w-7 h-7 rounded-full flex items-center justify-center text-white group-hover:rotate-45 transition-transform duration-300">
                <ArrowUpRight className="w-4 h-4" />
              </span>
            </Button>
          </div>

          {/* Roof Visualizer Box */}
          <div className="w-full max-w-md bg-white/70 backdrop-blur-md border border-white/60 rounded-3xl p-5 shadow-xl flex flex-col gap-4 mt-4 transition-all duration-300 hover:shadow-2xl">
            <div className="flex justify-between items-center">
              <div>
                <h3 className="font-bold text-brand-dark text-sm">Modern Roof Style</h3>
                <p className="text-[10px] text-brand-dark/50">Simulate premium finishes</p>
              </div>
              <span className="text-[11px] font-semibold text-brand-blue bg-brand-blue/10 px-2.5 py-1 rounded-full flex items-center gap-1">
                <Video className="w-3.5 h-3.5" /> Interactive
              </span>
            </div>

            {/* Texture Selectors */}
            <div className="flex gap-4">
              {ROOF_STYLES.map((style) => (
                <button
                  key={style.id}
                  onClick={() => {
                    setActiveStyle(style.id);
                    setVisualizerMessage(null);
                  }}
                  className={`w-12 h-12 rounded-xl relative overflow-hidden transition-all duration-300 ${
                    activeStyle === style.id
                      ? "ring-2 ring-brand-blue scale-105 shadow-md"
                      : "opacity-75 hover:opacity-100 hover:scale-102"
                  }`}
                  title={style.name}
                >
                  <div className={`w-full h-full ${style.textureClass}`} />
                  {activeStyle === style.id && (
                    <div className="absolute inset-0 bg-brand-blue/10 flex items-center justify-center">
                      <span className="w-1.5 h-1.5 rounded-full bg-white" />
                    </div>
                  )}
                </button>
              ))}
            </div>

            {/* Input area */}
            <div className="flex flex-col gap-2">
              <input
                type="text"
                placeholder="Upload or type a style/material description..."
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                className="w-full bg-white/90 border border-brand-peach/40 rounded-xl px-3 py-2 text-xs text-brand-dark outline-none focus:border-brand-blue transition-colors placeholder-brand-dark/40"
              />
              <div className="flex gap-2 flex-wrap">
                <button
                  onClick={() => handleAction("suggest")}
                  className="bg-brand-cream hover:bg-brand-peach/30 text-brand-dark/80 text-[10px] font-semibold py-1.5 px-3 rounded-lg transition-colors flex items-center gap-1 cursor-pointer border border-brand-peach/20"
                >
                  Suggest
                </button>
                <button
                  onClick={() => handleAction("image")}
                  className="bg-brand-cream hover:bg-brand-peach/30 text-brand-dark/80 text-[10px] font-semibold py-1.5 px-3 rounded-lg transition-colors flex items-center gap-1 cursor-pointer border border-brand-peach/20"
                >
                  <ImageIcon className="w-3 h-3 text-brand-blue" /> Image
                </button>
                <button
                  onClick={() => handleAction("video")}
                  className="bg-brand-cream hover:bg-brand-peach/30 text-brand-dark/80 text-[10px] font-semibold py-1.5 px-3 rounded-lg transition-colors flex items-center gap-1 cursor-pointer border border-brand-peach/20"
                >
                  <Video className="w-3 h-3 text-brand-blue" /> Video
                </button>
                <button
                  onClick={() => handleAction("generate")}
                  className="bg-brand-dark hover:bg-brand-dark/90 text-white text-[10px] font-semibold py-1.5 px-3 rounded-lg transition-colors flex items-center gap-1 ml-auto cursor-pointer border-none"
                >
                  <Wand2 className="w-3 h-3" /> Generate
                </button>
              </div>
            </div>

            {visualizerMessage && (
              <div className="text-[11px] bg-brand-blue/5 border border-brand-blue/20 rounded-xl p-2.5 text-brand-dark/80 flex items-start gap-1.5 animate-in fade-in duration-200">
                <Info className="w-4 h-4 text-brand-blue shrink-0 mt-0.5" />
                <span>{visualizerMessage}</span>
              </div>
            )}
          </div>
        </div>

        {/* Right Column (Hero Image & Overlays) */}
        <div className="lg:col-span-7 relative w-full h-[320px] sm:h-[450px] lg:h-[550px] flex items-center justify-center">
          {/* Main Visualizer Image */}
          <div className="relative w-full h-full rounded-[40px] overflow-hidden shadow-2xl border-4 border-white/60 bg-brand-peach/10">
            {ROOF_STYLES.map((style) => (
              <div
                key={style.id}
                className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
                  activeStyle === style.id ? "opacity-100 z-10" : "opacity-0 z-0"
                }`}
              >
                <Image
                  src={style.image}
                  alt={`Modern house with ${style.name}`}
                  fill
                  priority
                  className="object-cover"
                />
              </div>
            ))}

            {/* Hotspot Pulsar */}
            <div className="absolute top-[32%] left-[48%] z-20">
              <button
                onMouseEnter={() => setShowHotspot(true)}
                onMouseLeave={() => setShowHotspot(false)}
                onClick={() => setShowHotspot(!showHotspot)}
                className="relative flex items-center justify-center w-8 h-8 focus:outline-none"
              >
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-blue opacity-75"></span>
                <span className="relative inline-flex rounded-full h-4 w-4 bg-brand-blue shadow-lg border-2 border-white"></span>
              </button>

              {/* Hotspot details tooltip */}
              <div
                className={`absolute bottom-full left-1/2 -translate-x-1/2 mb-3 w-56 bg-brand-dark/95 text-white p-3 rounded-2xl shadow-xl transition-all duration-300 z-30 ${
                  showHotspot
                    ? "opacity-100 visible translate-y-0 scale-100"
                    : "opacity-0 invisible translate-y-2 scale-95"
                }`}
              >
                <div className="flex flex-col gap-1">
                  <span className="font-bold text-xs text-brand-blue">{currentStyle.hotspotLabel}</span>
                  <span className="text-[10px] text-white/80 leading-normal">{currentStyle.hotspotText}</span>
                </div>
                <div className="absolute top-full left-1/2 -translate-x-1/2 border-8 border-transparent border-t-brand-dark/95"></div>
              </div>
            </div>

            {/* Reviews Overlay Card */}
            <div className="absolute bottom-6 right-6 z-20 bg-white/70 backdrop-blur-md border border-white/60 p-3.5 rounded-2xl shadow-lg flex items-center gap-3">
              <div className="flex -space-x-2.5">
                <div className="w-8 h-8 rounded-full border-2 border-white bg-slate-300 relative overflow-hidden">
                  <Image src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=80" alt="avatar" fill className="object-cover" />
                </div>
                <div className="w-8 h-8 rounded-full border-2 border-white bg-slate-400 relative overflow-hidden">
                  <Image src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=100&q=80" alt="avatar" fill className="object-cover" />
                </div>
                <div className="w-8 h-8 rounded-full border-2 border-white bg-slate-500 relative overflow-hidden">
                  <Image src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=100&q=80" alt="avatar" fill className="object-cover" />
                </div>
              </div>
              <div className="flex flex-col">
                <div className="flex items-center gap-1">
                  <span className="font-bold text-xs text-brand-dark">4.9/5</span>
                  <div className="flex text-amber-500">
                    <Star className="w-3 h-3 fill-amber-500" />
                    <Star className="w-3 h-3 fill-amber-500" />
                    <Star className="w-3 h-3 fill-amber-500" />
                    <Star className="w-3 h-3 fill-amber-500" />
                    <Star className="w-3 h-3 fill-amber-500" />
                  </div>
                </div>
                <span className="text-[9px] text-brand-dark/60 font-medium">Based on 240 Verified Reviews</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Brand Logos Carousel Section */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 w-full mt-12 z-10">
        <div className="border-t border-brand-peach/30 pt-8 pb-4 flex flex-col md:flex-row md:items-center justify-between gap-6 overflow-hidden">
          <span className="text-brand-dark/40 font-semibold text-xs tracking-wider uppercase shrink-0">
            Trusted By Global Partners
          </span>
          <div className="flex items-center justify-between gap-12 overflow-x-auto no-scrollbar py-2 w-full md:w-auto">
            {/* SVG Logo Mockups */}
            <div className="flex items-center gap-3 font-semibold text-brand-dark/30 tracking-tight text-lg">
              <Sparkles className="w-5 h-5 text-brand-dark/20" /> logoipsum
            </div>
            <div className="flex items-center gap-3 font-semibold text-brand-dark/30 tracking-tight text-lg">
              <Wand2 className="w-5 h-5 text-brand-dark/20" /> logoipsum
            </div>
            <div className="flex items-center gap-3 font-semibold text-brand-dark/30 tracking-tight text-lg">
              <Star className="w-5 h-5 text-brand-dark/20" /> logoipsum
            </div>
            <div className="flex items-center gap-3 font-semibold text-brand-dark/30 tracking-tight text-lg">
              <Video className="w-5 h-5 text-brand-dark/20" /> logoipsum
            </div>
            <div className="flex items-center gap-3 font-semibold text-brand-dark/30 tracking-tight text-lg">
              <ImageIcon className="w-5 h-5 text-brand-dark/20" /> logoipsum
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
