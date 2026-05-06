"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";

const reviews = [
  {
    name: "Google Reviewer",
    text: "Doctor was very kind and friendly. Service is very good.",
    platform: "Google"
  },
  {
    name: "Google Reviewer",
    text: "Visiting second time — a good experience. Treating children very kindly.",
    platform: "Google"
  },
  {
    name: "Priya S.",
    text: "Best pediatric clinic in Trichy. The doctor explains everything clearly.",
    platform: "Google"
  },
  {
    name: "Rajan M.",
    text: "Clean clinic, friendly staff. My son loves going here — that says it all!",
    platform: "Google"
  },
  {
    name: "Kavitha R.",
    text: "My daughter&apos;s fracture healed perfectly. Highly recommend the ortho care.",
    platform: "Google"
  }
];

export default function Reviews() {
  return (
    <section id="reviews" className="py-20 md:py-32 bg-bg overflow-hidden">
      <div className="container mx-auto px-4 md:px-8 mb-16">
        <h2 className="text-4xl md:text-5xl font-display font-bold text-text-dark text-center">
          What Parents Say
        </h2>
      </div>

      <div className="pl-4 md:pl-8 lg:pl-0">
        <Swiper
          spaceBetween={24}
          slidesPerView={1.2}
          breakpoints={{
            640: { slidesPerView: 2.2 },
            1024: { slidesPerView: 3.5, centeredSlides: true, loop: true },
          }}
          className="w-full max-w-[1400px] mx-auto"
        >
          {reviews.map((rev, idx) => (
            <SwiperSlide key={idx} className="h-auto">
              <div className="bg-white rounded-3xl p-8 shadow-sm border border-border h-full flex flex-col hover:shadow-lg transition-shadow">
                <div className="text-primary text-4xl font-serif leading-none mb-4 opacity-50">&quot;</div>
                <p className="text-text-mid flex-grow text-lg mb-8 leading-relaxed font-body">
                  {rev.text}
                </p>
                <div className="flex items-center gap-4 mt-auto">
                  <div className="w-12 h-12 bg-accent-soft rounded-full flex items-center justify-center text-primary font-bold">
                    {rev.name.charAt(0)}
                  </div>
                  <div>
                    <p className="font-bold text-text-dark">{rev.name}</p>
                    <div className="flex items-center gap-2">
                      <div className="text-accent text-sm">⭐⭐⭐⭐⭐</div>
                      <span className="text-xs text-text-light font-medium bg-bg px-2 py-0.5 rounded">{rev.platform}</span>
                    </div>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}
