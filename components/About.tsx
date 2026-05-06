"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function About() {
  return (
    <section id="about" className="py-20 md:py-32 relative bg-white overflow-hidden">
      <div className="absolute top-0 right-0 w-full h-full bg-[radial-gradient(#0D6E6E_1px,transparent_1px)] [background-size:32px_32px] opacity-[0.03] pointer-events-none" />
      
      <div className="container mx-auto px-4 md:px-8">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="aspect-square rounded-[2rem] overflow-hidden bg-bg-alt relative z-10">
              <Image src="/images/about.png" alt="About Us" fill className="object-cover" />
            </div>
            <div className="absolute -bottom-8 -right-8 w-64 h-64 bg-accent-soft rounded-full -z-10" />
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <p className="text-primary font-bold tracking-widest text-sm uppercase mb-4 flex items-center gap-2">
              <span className="w-8 h-px bg-primary inline-block"></span>
              About Us
            </p>
            
            <h2 className="text-4xl md:text-5xl font-display font-bold text-text-dark mb-6 leading-tight">
              Dedicated to Children & <span className="text-primary italic">Orthopedic Excellence</span>
            </h2>
            
            <p className="text-text-mid text-lg mb-8 leading-relaxed">
              At N J Clinic, we combine expert medical knowledge with a warm, patient-first approach. Whether it&apos;s monitoring your child&apos;s growth or treating complex bone and joint conditions, our specialized team is dedicated to providing the highest standard of care for your family.
            </p>
            
            <div className="flex gap-4 mb-10">
              <div className="bg-bg py-2 px-4 rounded-full text-sm font-semibold text-primary border border-primary/10">✓ Child Specialist</div>
              <div className="bg-bg py-2 px-4 rounded-full text-sm font-semibold text-primary border border-primary/10">✓ Ortho Specialist</div>
            </div>
            
            <div className="flex items-center gap-4 pt-8 border-t border-border">
              <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center overflow-hidden">
                <span className="text-xl">👨‍⚕️</span>
              </div>
              <div>
                <h3 className="font-display text-xl font-bold text-text-dark">Expert Doctor</h3>
                <p className="text-text-mid text-sm">Pediatric & Orthopedic Specialist</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
