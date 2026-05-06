import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Services from "@/components/Services";
import WhyChooseUs from "@/components/WhyChooseUs";
import Ratings from "@/components/Ratings";
import Reviews from "@/components/Reviews";
import Gallery from "@/components/Gallery";
import Hours from "@/components/Hours";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col">
      <Navbar />
      <Hero />
      <About />
      <Services />
      <WhyChooseUs />
      <Ratings />
      <Reviews />
      <Gallery />
      <div className="bg-bg-alt py-16">
        <Hours />
      </div>
      <Contact />
      <Footer />
    </main>
  );
}
