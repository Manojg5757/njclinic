import Link from "next/link";
import Image from "next/image";

export default function Footer() {
  return (
    <footer className="bg-[#101919] text-white pt-20 pb-8">
      <div className="container mx-auto px-4 md:px-8">
        <div className="grid md:grid-cols-3 gap-12 mb-16">
          
          <div>
            <div className="flex items-center gap-2 mb-6">
              <Image src="/images/logo.png" alt="NJ Clinic Logo" width={48} height={48} className="w-12 h-12 object-contain" />
              <span className="font-display font-semibold text-2xl">N J Clinic</span>
            </div>
            <p className="text-white/70 max-w-sm mb-6 leading-relaxed">
              Tiruchirappalli&apos;s most trusted pediatric and orthopedic clinic. Dedicated to your family&apos;s health and mobility.
            </p>
            <div className="flex items-center gap-2 text-accent">
              <span>⭐⭐⭐⭐⭐</span>
              <span className="text-white/90 text-sm font-semibold">4.9/5 Rating</span>
            </div>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-6 border-b border-white/10 pb-4 inline-block">Quick Links</h4>
            <ul className="space-y-3">
              <li><Link href="#about" className="text-white/70 hover:text-white transition-colors">About the Clinic</Link></li>
              <li><Link href="#services" className="text-white/70 hover:text-white transition-colors">Pediatric Services</Link></li>
              <li><Link href="#services" className="text-white/70 hover:text-white transition-colors">Orthopedic Care</Link></li>
              <li><Link href="#reviews" className="text-white/70 hover:text-white transition-colors">Patient Reviews</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-6 border-b border-white/10 pb-4 inline-block">Contact</h4>
            <ul className="space-y-4 text-white/70">
              <li>No 3A/1 Kajapettai Main Road,<br/>Palakarai, Trichy</li>
              <li><a href="tel:+918428166810" className="hover:text-white transition-colors">+91 84281 66810</a></li>
              <li className="text-accent font-medium">Emergency Consultations Available</li>
            </ul>
          </div>

        </div>

        <div className="pt-8 border-t border-white/10 text-center flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-white/50 text-sm">© 2025 NJ Child & Ortho Speciality Clinic. All rights reserved.</p>
          <p className="text-white/50 text-sm">Designed for excellence in Trichy.</p>
        </div>
      </div>
    </footer>
  );
}
