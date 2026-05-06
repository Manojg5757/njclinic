"use client";

import { motion } from "framer-motion";

const services = [
  { icon: "👶", title: "Pediatric Consultations", desc: "General child health checkups and illness treatment" },
  { icon: "🦴", title: "Orthopedic Care", desc: "Bone, joint & muscle disorders for all ages" },
  { icon: "💉", title: "Child Vaccinations", desc: "Immunization schedules and health tracking" },
  { icon: "📈", title: "Growth Monitoring", desc: "Height, weight, and developmental tracking" },
  { icon: "🏥", title: "Fracture Treatment", desc: "Cast, splint, and fracture management" },
  { icon: "🚑", title: "Emergency Care", desc: "Same-day urgent consultations" },
];

export default function Services() {
  return (
    <section id="services" className="py-20 md:py-32 bg-bg">
      <div className="container mx-auto px-4 md:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="text-primary font-bold tracking-widest text-sm uppercase mb-4">Our Services</p>
          <h2 className="text-4xl md:text-5xl font-display font-bold text-text-dark mb-6">Comprehensive Care</h2>
          <p className="text-text-mid text-lg">Specialized treatments tailored for pediatric and orthopedic needs.</p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="bg-white p-8 rounded-2xl border-t-4 border-primary shadow-sm hover:shadow-xl hover:shadow-shadow transition-all duration-300 transform hover:-translate-y-1"
            >
              <div className="w-14 h-14 rounded-full bg-accent-soft text-2xl flex items-center justify-center mb-6 shadow-inner">
                {service.icon}
              </div>
              <h3 className="font-display text-2xl font-bold text-text-dark mb-3">{service.title}</h3>
              <p className="text-text-mid leading-relaxed">{service.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
