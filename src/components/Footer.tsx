"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Phone, Mail, MapPin, Facebook, Instagram, Twitter, ShieldCheck } from "lucide-react";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setSubscribed(true);
    setEmail("");
    setTimeout(() => setSubscribed(false), 3000);
  };

  return (
    <footer className="bg-brand-dark text-white pt-20 pb-10 mt-auto">
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col gap-16">
        {/* Main Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-start">
          {/* Brand Column */}
          <div className="md:col-span-4 flex flex-col gap-6">
            <Link href="/" className="flex items-center gap-2 group w-fit">
              <div className="relative w-8 h-8 flex items-center justify-center">
                <span className="absolute top-0 left-0 w-5 h-5 rounded-full bg-brand-blue opacity-85"></span>
                <span className="absolute bottom-0 right-0 w-5 h-5 rounded-full bg-brand-blue opacity-50 translate-x-1"></span>
              </div>
              <span className="font-bold text-2xl tracking-tight text-white">
                Roofora
              </span>
            </Link>
            <p className="text-white/60 text-sm leading-relaxed max-w-sm">
              We combine premium materials with skilled craftsmanship to deliver durable, energy-efficient roofing systems that shield your home for decades.
            </p>
            <div className="flex items-center gap-4 text-white/50">
              <Link href="#" className="hover:text-brand-blue transition-colors">
                <Facebook className="w-5 h-5" />
              </Link>
              <Link href="#" className="hover:text-brand-blue transition-colors">
                <Instagram className="w-5 h-5" />
              </Link>
              <Link href="#" className="hover:text-brand-blue transition-colors">
                <Twitter className="w-5 h-5" />
              </Link>
            </div>
          </div>

          {/* Quick Links Column */}
          <div className="md:col-span-2 flex flex-col gap-4">
            <h4 className="font-bold text-sm tracking-wider uppercase text-white/40">Navigation</h4>
            <nav className="flex flex-col gap-2.5 text-sm text-white/70">
              <Link href="#" className="hover:text-white transition-colors">Home</Link>
              <Link href="#about" className="hover:text-white transition-colors">About Us</Link>
              <Link href="#" className="hover:text-white transition-colors">Services</Link>
              <Link href="#projects" className="hover:text-white transition-colors">Projects</Link>
            </nav>
          </div>

          {/* Contact Details Column */}
          <div className="md:col-span-3 flex flex-col gap-4">
            <h4 className="font-bold text-sm tracking-wider uppercase text-white/40">Contact Support</h4>
            <div className="flex flex-col gap-3.5 text-sm text-white/70">
              <a href="tel:+15556627156" className="flex items-center gap-3.5 hover:text-white transition-colors">
                <Phone className="w-4 h-4 text-brand-blue shrink-0" />
                <span>+1 (555) 662-7156</span>
              </a>
              <a href="mailto:hello@roofora.support" className="flex items-center gap-3.5 hover:text-white transition-colors">
                <Mail className="w-4 h-4 text-brand-blue shrink-0" />
                <span>hello@roofora.support</span>
              </a>
              <div className="flex items-start gap-3.5">
                <MapPin className="w-4 h-4 text-brand-blue shrink-0 mt-0.5" />
                <span>1204 Grand Avenue, Odessa, TX 79761</span>
              </div>
            </div>
          </div>

          {/* Newsletter Column */}
          <div className="md:col-span-3 flex flex-col gap-4">
            <h4 className="font-bold text-sm tracking-wider uppercase text-white/40">Newsletter</h4>
            <p className="text-white/60 text-xs leading-relaxed">
              Sign up to stay ahead on roof care tips, maintenance checklists, and exclusive discount codes.
            </p>
            <form onSubmit={handleSubmit} className="flex flex-col gap-2 mt-1">
              <div className="relative flex items-center">
                <input
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-white/10 border border-white/10 rounded-full px-4.5 py-3 text-xs text-white outline-none focus:border-brand-blue/50 transition-colors placeholder-white/40"
                  required
                />
                <button
                  type="submit"
                  className="absolute right-1.5 w-9 h-9 rounded-full bg-brand-blue hover:bg-brand-blue/90 text-white flex items-center justify-center transition-colors cursor-pointer border-none"
                >
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
              {subscribed && (
                <span className="text-[10px] text-emerald-400 font-medium flex items-center gap-1 animate-in fade-in duration-200">
                  <ShieldCheck className="w-3.5 h-3.5" /> Subscribed successfully!
                </span>
              )}
            </form>
          </div>
        </div>

        {/* Bottom border & copyright */}
        <div className="border-t border-white/10 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-white/45">
          <span>&copy; {new Date().getFullYear()} Roofora Roofing Inc. All rights reserved.</span>
          <div className="flex gap-6">
            <Link href="#" className="hover:text-white/70 transition-colors">Privacy Policy</Link>
            <Link href="#" className="hover:text-white/70 transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
