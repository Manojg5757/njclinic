"use client";

import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 60);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? "bg-white/90 backdrop-blur-md shadow-sm py-4" : "bg-transparent py-6"}`}>
      <div className="container mx-auto px-4 md:px-8 flex justify-between items-center">
        <Link href="/" className="flex items-center gap-2">
          <Image src="/images/logo.png" alt="NJ Clinic Logo" width={40} height={40} className="w-10 h-10 object-contain" />
          <span className="font-display font-semibold text-xl text-primary">N J Clinic</span>
        </Link>
        
        <nav className="hidden md:flex gap-8 items-center">
          <Link href="#about" className="text-text-mid hover:text-primary transition-colors text-sm font-medium tracking-wide">About</Link>
          <Link href="#services" className="text-text-mid hover:text-primary transition-colors text-sm font-medium tracking-wide">Services</Link>
          <Link href="#reviews" className="text-text-mid hover:text-primary transition-colors text-sm font-medium tracking-wide">Reviews</Link>
          <Link href="#contact" className="text-text-mid hover:text-primary transition-colors text-sm font-medium tracking-wide">Contact</Link>
          <a href="tel:+918428166810" className="bg-accent hover:bg-accent/90 text-white px-6 py-2 rounded-full transition-colors text-sm font-semibold shadow-sm">
            Book Appointment
          </a>
        </nav>

        <button className="md:hidden text-text-dark" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {isMobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 bg-white border-t border-border shadow-lg p-4 flex flex-col gap-4">
          <Link href="#about" className="p-2 text-text-dark font-medium" onClick={() => setIsMobileMenuOpen(false)}>About</Link>
          <Link href="#services" className="p-2 text-text-dark font-medium" onClick={() => setIsMobileMenuOpen(false)}>Services</Link>
          <Link href="#reviews" className="p-2 text-text-dark font-medium" onClick={() => setIsMobileMenuOpen(false)}>Reviews</Link>
          <Link href="#contact" className="p-2 text-text-dark font-medium" onClick={() => setIsMobileMenuOpen(false)}>Contact</Link>
          <a href="tel:+918428166810" className="bg-accent text-center text-white px-6 py-3 rounded-lg font-semibold mt-2">
            Book Appointment
          </a>
        </div>
      )}
    </header>
  );
}
