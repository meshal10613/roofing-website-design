"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { ArrowUpRight, Menu, X, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 10) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-brand-cream/80 backdrop-blur-md border-b border-brand-peach/30 py-3 shadow-sm"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 group">
          <div className="relative w-8 h-8 flex items-center justify-center">
            <span className="absolute top-0 left-0 w-5 h-5 rounded-full bg-brand-blue opacity-80 group-hover:scale-110 transition-transform"></span>
            <span className="absolute bottom-0 right-0 w-5 h-5 rounded-full bg-brand-blue opacity-50 translate-x-1 group-hover:scale-110 transition-transform"></span>
          </div>
          <span className="font-bold text-2xl text-brand-dark tracking-tight">
            Roofora
          </span>
        </Link>

        {/* Desktop Nav Links */}
        <nav className="hidden md:flex items-center gap-8 font-medium text-brand-dark/70 text-sm">
          <Link
            href="#"
            className="hover:text-brand-dark transition-colors relative after:absolute after:bottom-[-4px] after:left-0 after:w-0 after:h-[2px] after:bg-brand-blue hover:after:w-full after:transition-all"
          >
            Home
          </Link>
          <Link
            href="#about"
            className="hover:text-brand-dark transition-colors relative after:absolute after:bottom-[-4px] after:left-0 after:w-0 after:h-[2px] after:bg-brand-blue hover:after:w-full after:transition-all"
          >
            About
          </Link>

          {/* Services Dropdown */}
          <div className="relative group cursor-pointer py-2">
            <span className="flex items-center gap-1 hover:text-brand-dark transition-colors">
              Services <ChevronDown className="w-4 h-4" />
            </span>
            <div className="absolute top-full left-0 mt-1 w-52 bg-white rounded-xl shadow-lg border border-brand-peach/30 p-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 translate-y-2 group-hover:translate-y-0">
              <Link
                href="#"
                className="block px-4 py-2 hover:bg-brand-cream rounded-lg text-brand-dark/80 hover:text-brand-dark transition-colors"
              >
                Roof Installation
              </Link>
              <Link
                href="#"
                className="block px-4 py-2 hover:bg-brand-cream rounded-lg text-brand-dark/80 hover:text-brand-dark transition-colors"
              >
                Roof Repair & Patching
              </Link>
              <Link
                href="#"
                className="block px-4 py-2 hover:bg-brand-cream rounded-lg text-brand-dark/80 hover:text-brand-dark transition-colors"
              >
                Maintenance & Inspection
              </Link>
              <Link
                href="#"
                className="block px-4 py-2 hover:bg-brand-cream rounded-lg text-brand-dark/80 hover:text-brand-dark transition-colors"
              >
                Commercial Roofing
              </Link>
            </div>
          </div>

          {/* Areas Dropdown */}
          <div className="relative group cursor-pointer py-2">
            <span className="flex items-center gap-1 hover:text-brand-dark transition-colors">
              Areas <ChevronDown className="w-4 h-4" />
            </span>
            <div className="absolute top-full left-0 mt-1 w-48 bg-white rounded-xl shadow-lg border border-brand-peach/30 p-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 translate-y-2 group-hover:translate-y-0">
              <Link
                href="#"
                className="block px-4 py-2 hover:bg-brand-cream rounded-lg text-brand-dark/80 hover:text-brand-dark transition-colors"
              >
                Residential Odessa
              </Link>
              <Link
                href="#"
                className="block px-4 py-2 hover:bg-brand-cream rounded-lg text-brand-dark/80 hover:text-brand-dark transition-colors"
              >
                Commercial Odessa
              </Link>
              <Link
                href="#"
                className="block px-4 py-2 hover:bg-brand-cream rounded-lg text-brand-dark/80 hover:text-brand-dark transition-colors"
              >
                Surrounding Counties
              </Link>
            </div>
          </div>

          <Link
            href="#projects"
            className="hover:text-brand-dark transition-colors relative after:absolute after:bottom-[-4px] after:left-0 after:w-0 after:h-[2px] after:bg-brand-blue hover:after:w-full after:transition-all"
          >
            Projects
          </Link>
        </nav>

        {/* CTA Button */}
        <div className="hidden md:flex items-center">
          <Button className="bg-brand-dark hover:bg-brand-dark/90 text-white rounded-full px-6 py-5 flex items-center gap-2 group transition-all duration-300 hover:shadow-md cursor-pointer border-none font-medium">
            Get Free Quote
            <span className="bg-brand-blue w-6 h-6 rounded-full flex items-center justify-center text-white group-hover:rotate-45 transition-transform duration-300">
              <ArrowUpRight className="w-3.5 h-3.5" />
            </span>
          </Button>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="md:hidden p-2 text-brand-dark hover:text-brand-blue transition-colors focus:outline-none"
        >
          {isMobileMenuOpen ? (
            <X className="w-6 h-6" />
          ) : (
            <Menu className="w-6 h-6" />
          )}
        </button>
      </div>

      {/* Mobile Drawer */}
      {isMobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 bg-white border-b border-brand-peach/30 shadow-lg px-6 py-6 flex flex-col gap-4 animate-in fade-in slide-in-from-top duration-200">
          <Link
            href="#"
            onClick={() => setIsMobileMenuOpen(false)}
            className="font-medium text-brand-dark py-2 hover:text-brand-blue"
          >
            Home
          </Link>
          <Link
            href="#about"
            onClick={() => setIsMobileMenuOpen(false)}
            className="font-medium text-brand-dark py-2 hover:text-brand-blue"
          >
            About
          </Link>
          <div className="flex flex-col gap-2 pl-2 border-l-2 border-brand-peach/30">
            <span className="font-semibold text-brand-dark/60 text-xs uppercase tracking-wider">
              Services
            </span>
            <Link
              href="#"
              onClick={() => setIsMobileMenuOpen(false)}
              className="text-brand-dark/80 hover:text-brand-blue text-sm py-1"
            >
              Roof Installation
            </Link>
            <Link
              href="#"
              onClick={() => setIsMobileMenuOpen(false)}
              className="text-brand-dark/80 hover:text-brand-blue text-sm py-1"
            >
              Roof Repair
            </Link>
            <Link
              href="#"
              onClick={() => setIsMobileMenuOpen(false)}
              className="text-brand-dark/80 hover:text-brand-blue text-sm py-1"
            >
              Maintenance
            </Link>
          </div>
          <Link
            href="#projects"
            onClick={() => setIsMobileMenuOpen(false)}
            className="font-medium text-brand-dark py-2 hover:text-brand-blue"
          >
            Projects
          </Link>
          <Button
            className="bg-brand-dark hover:bg-brand-dark/90 text-white rounded-full w-full py-6 flex items-center justify-center gap-2 group transition-all border-none font-medium mt-2"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            Get Free Quote
            <span className="bg-brand-blue w-6 h-6 rounded-full flex items-center justify-center text-white group-hover:rotate-45 transition-transform duration-300">
              <ArrowUpRight className="w-3.5 h-3.5" />
            </span>
          </Button>
        </div>
      )}
    </header>
  );
}
