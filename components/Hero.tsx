"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function Hero() {
  return (
    <section className="relative min-h-screen pt-24 pb-16 md:pt-32 flex items-center overflow-hidden">
      <div className="absolute top-0 right-0 w-2/3 h-full bg-primary/5 rounded-bl-full -z-10" />
      
      <div className="container mx-auto px-4 md:px-8 grid md:grid-cols-12 gap-12 items-center">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="md:col-span-7 flex flex-col items-start"
        >
          <div className="inline-flex items-center gap-2 bg-accent-soft text-accent px-4 py-1.5 rounded-full text-sm font-semibold mb-6">
            <span>⭐</span> 4.9 · 218 Google Reviews
          </div>
          
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-display font-bold leading-tight text-text-dark mb-6">
            Caring for Your Child&apos;s <span className="text-primary italic">Health &amp; Mobility</span>
          </h1>
          
          <p className="text-lg md:text-xl text-text-mid mb-10 max-w-2xl leading-relaxed">
            Specialist clinic for Pediatrics & Orthopedics in Tiruchirappalli. Providing expert, compassionate care for growing bodies.
          </p>
          
          <div className="flex flex-wrap gap-4 mb-12">
            <a href="tel:+918428166810" className="bg-primary hover:bg-primary-light text-white px-8 py-3.5 rounded-full text-base font-semibold shadow-lg shadow-shadow transition-all hover:-translate-y-0.5">
              Book Appointment
            </a>
            <a href="#services" className="border-2 border-border hover:border-primary hover:text-primary text-text-dark px-8 py-3.5 rounded-full text-base font-semibold transition-all">
              Learn More
            </a>
          </div>
          
          <div className="grid grid-cols-3 gap-6 pt-8 border-t border-border w-full">
            <div>
              <p className="font-display text-2xl font-bold text-primary mb-1">500+</p>
              <p className="text-sm text-text-light font-medium">Patients</p>
            </div>
            <div>
              <p className="font-display text-2xl font-bold text-primary mb-1">Expert</p>
              <p className="text-sm text-text-light font-medium">Pediatric Care</p>
            </div>
            <div>
              <p className="font-display text-2xl font-bold text-primary mb-1">Specialist</p>
              <p className="text-sm text-text-light font-medium">Orthopedics</p>
            </div>
          </div>
        </motion.div>
        
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="md:col-span-5 relative"
        >
          <div className="relative aspect-[4/5] rounded-[2rem] overflow-hidden bg-bg-alt">
            <Image src="/images/hero.png" alt="Hero Image" fill className="object-cover" priority />
          </div>
          
          <div className="absolute -bottom-6 -left-6 bg-white p-4 rounded-2xl shadow-xl shadow-shadow border border-border/50 max-w-xs">
            <div className="flex items-center gap-3">
              <div className="flex text-accent">⭐⭐⭐⭐⭐</div>
              <p className="text-xs font-semibold text-text-dark">4.9 Rating</p>
            </div>
            <p className="text-sm text-text-mid mt-1">Trusted by 500+ Families in Trichy</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
