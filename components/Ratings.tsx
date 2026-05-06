"use client";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";

export default function Ratings() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.5 });

  const bars = [
    { stars: 5, pct: 90 },
    { stars: 4, pct: 7 },
    { stars: 3, pct: 2 },
    { stars: 2, pct: 0.5 },
    { stars: 1, pct: 0.5 },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4 md:px-8 max-w-4xl">
        <div className="bg-bg rounded-[2.5rem] p-8 md:p-16 border border-border shadow-sm flex flex-col md:flex-row gap-12 items-center">
          
          <div className="text-center md:text-left flex-1">
            <h2 className="text-8xl font-display font-bold text-text-dark leading-none mb-4">4.9</h2>
            <div className="text-accent text-2xl tracking-widest mb-4">⭐⭐⭐⭐⭐</div>
            <p className="text-text-mid font-medium">Based on 218 Google Reviews<br/>+ 214 JustDial votes</p>
            <div className="flex justify-center md:justify-start gap-4 mt-8">
              <div className="bg-white px-4 py-2 rounded-lg font-bold text-sm shadow-sm border border-border flex items-center gap-2">
                <span className="text-blue-500">G</span> Google
              </div>
              <div className="bg-white px-4 py-2 rounded-lg font-bold text-sm shadow-sm border border-border flex items-center gap-2">
                <span className="text-orange-500">Jd</span> JustDial
              </div>
            </div>
          </div>

          <div className="flex-1 w-full" ref={ref}>
            <div className="space-y-4">
              {bars.map((bar) => (
                <div key={bar.stars} className="flex items-center gap-4">
                  <span className="w-8 text-sm font-bold text-text-dark">{bar.stars} ★</span>
                  <div className="flex-1 h-3 bg-white rounded-full overflow-hidden border border-border">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={inView ? { width: `${bar.pct}%` } : { width: 0 }}
                      transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
                      className="h-full bg-accent"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
