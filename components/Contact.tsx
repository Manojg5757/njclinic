"use client";

import { Phone, MapPin, Clock } from "lucide-react";

export default function Contact() {
  return (
    <section id="contact" className="py-20 md:py-32 bg-white">
      <div className="container mx-auto px-4 md:px-8">
        <div className="grid md:grid-cols-2 gap-12 lg:gap-20 items-center">
          
          <div>
            <p className="text-primary font-bold tracking-widest text-sm uppercase mb-4 flex items-center gap-2">
              <span className="w-8 h-px bg-primary inline-block"></span>
              Visit Us
            </p>
            <h2 className="text-4xl md:text-5xl font-display font-bold text-text-dark mb-10">
              Get in Touch
            </h2>
            
            <div className="space-y-8 mb-12">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-bg flex items-center justify-center rounded-full text-primary shrink-0">
                  <MapPin size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-lg text-text-dark mb-1">Clinic Location</h4>
                  <p className="text-text-mid leading-relaxed">No 3A/1 Kajapettai Main Road,<br/>Palakarai, Sangillyandapuram,<br/>Tiruchirappalli – 620001</p>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-bg flex items-center justify-center rounded-full text-primary shrink-0">
                  <Phone size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-lg text-text-dark mb-1">Phone Number</h4>
                  <a href="tel:+918428166810" className="text-text-mid hover:text-primary transition-colors block text-lg font-medium">+91 84281 66810</a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-bg flex items-center justify-center rounded-full text-primary shrink-0">
                  <Clock size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-lg text-text-dark mb-1">Timings</h4>
                  <p className="text-text-mid">Open Mon-Sat until 8:30 PM</p>
                </div>
              </div>
            </div>

            <a href="https://wa.me/918428166810" target="_blank" rel="noopener noreferrer" className="inline-block bg-primary hover:bg-primary-light text-white px-8 py-4 rounded-full text-lg font-semibold shadow-lg shadow-shadow transition-all hover:-translate-y-1">
              Book via WhatsApp
            </a>
          </div>

          <div className="h-[500px] w-full rounded-3xl overflow-hidden border-4 border-white shadow-xl shadow-shadow bg-bg">
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3919.167822557404!2d78.6830!3d10.8157!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTDCsDQ4JzU2LjUiTiA3OMKwNDAnNTguOCJF!5e0!3m2!1sen!2sin!4v1620000000000!5m2!1sen!2sin" 
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen={false} 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>

        </div>
      </div>
    </section>
  );
}
