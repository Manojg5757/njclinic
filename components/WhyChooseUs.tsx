"use client";

import { motion } from "framer-motion";

export default function WhyChooseUs() {
  return (
    <section className="bg-primary text-white py-20 md:py-32">
      <div className="container mx-auto px-4 md:px-8">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl md:text-5xl font-display font-bold mb-8 leading-tight">
              Why Families Trust <span className="italic text-accent-soft">N J Clinic</span>
            </h2>
            <ul className="space-y-6 mb-10">
              {[
                "Kind & patient-first approach with children",
                "Experienced orthopedic and pediatric specialists",
                "Affordable, transparent pricing",
                "Convenient location in Palakarai, Trichy"
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-4">
                  <div className="w-6 h-6 rounded-full bg-accent text-white flex items-center justify-center text-sm font-bold flex-shrink-0 mt-1">✓</div>
                  <span className="text-lg text-white/90">{item}</span>
                </li>
              ))}
            </ul>
          </motion.div>
          
          <motion.div
             initial={{ opacity: 0, scale: 0.95 }}
             whileInView={{ opacity: 1, scale: 1 }}
             viewport={{ once: true }}
             transition={{ duration: 0.8, delay: 0.2 }}
             className="bg-white/10 p-10 rounded-3xl backdrop-blur-sm border border-white/20 relative"
          >
            <div className="text-accent text-6xl font-serif absolute top-6 left-6 opacity-30">&quot;</div>
            <p className="font-accent italic text-2xl md:text-3xl leading-relaxed text-white relative z-10 pt-8 pb-6">
              Doctor was very kind and friendly. Visiting second time — a good experience. Treating children very kindly.
            </p>
            <div className="flex items-center gap-4 border-t border-white/20 pt-6">
              <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-primary font-bold text-xl">G</div>
              <div>
                <p className="font-bold">Google Reviewer</p>
                <div className="text-accent text-sm">⭐⭐⭐⭐⭐</div>
              </div>
            </div>
          </motion.div>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-20 pt-16 border-t border-white/20">
          <div className="text-center">
            <p className="text-4xl md:text-5xl font-display font-bold text-accent mb-2">4.9★</p>
            <p className="text-white/80 font-medium">Rating</p>
          </div>
          <div className="text-center">
            <p className="text-4xl md:text-5xl font-display font-bold text-accent mb-2">218+</p>
            <p className="text-white/80 font-medium">Reviews</p>
          </div>
          <div className="text-center">
            <p className="text-4xl md:text-5xl font-display font-bold text-accent mb-2">500+</p>
            <p className="text-white/80 font-medium">Families</p>
          </div>
          <div className="text-center">
            <p className="text-4xl md:text-5xl font-display font-bold text-accent mb-2">10+</p>
            <p className="text-white/80 font-medium">Years Experience</p>
          </div>
        </div>
      </div>
    </section>
  );
}
