/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Quote, ChevronLeft, ChevronRight, Star } from "lucide-react";
import { TestimonialItem } from "../types";

const TESTIMONIALS: TestimonialItem[] = [
  {
    id: "t1",
    name: "Rajesh Kumar",
    location: "Koramangala, Bangalore",
    rating: 5,
    text: "Garuda Gold Buying Company made selling my ancestral jewelry incredibly secure and transparent. The computerized testing was done right in front of my eyes. I received almost 15% more value than other standard pawn dealers offered in Bangalore!",
    date: "May 2026",
  },
  {
    id: "t2",
    name: "Priya Sharma",
    location: "Indiranagar, Bangalore",
    rating: 5,
    text: "Extremely professional service. The staff explained the evaluation process step-by-step. They use refined spectrometry which leaves no room for guesswork or unscientific melt deductions. Walked away with instant IMPS payment.",
    date: "April 2026",
  },
  {
    id: "t3",
    name: "Col. Sandeep Verma (Retd.)",
    location: "Sadashivanagar, Bangalore",
    rating: 5,
    text: "Safety and reputation were my primary concerns. Garuda is a company of absolute integrity. Their transparent rate sheets are pinned to real-time market spot rates, and they deliver precisely what they calculate. Highly recommended.",
    date: "March 2026",
  },
  {
    id: "t4",
    name: "Dr. Ananya Hegde",
    location: "Jayanagar, Bangalore",
    rating: 5,
    text: "I visited them for a consultation on gold jewelry evaluations. The consultants were immensely cordial and skilled. They guided me through current financial models of jewelry values, charging absolutely no commissions. Highly impressive!",
    date: "June 2026",
  },
];

export const Testimonials: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev === 0 ? TESTIMONIALS.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev === TESTIMONIALS.length - 1 ? 0 : prev + 1));
  };

  const active = TESTIMONIALS[currentIndex];

  return (
    <div className="relative max-w-4xl mx-auto px-4" id="testimonials-slider">
      {/* Background radial soft light behind testmonial */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(212,175,55,0.05),transparent)] pointer-events-none -z-10" />

      {/* Main Glass block */}
      <div className="glass-panel rounded-2xl p-8 md:p-12 relative shadow-2xl border border-gold-primary/10 overflow-hidden">
        {/* Quote Accent Icons */}
        <div className="absolute -top-4 -left-4 text-gold-primary/10 select-none pointer-events-none">
          <Quote className="w-48 h-48 -rotate-12" />
        </div>
        <div className="absolute -bottom-10 -right-10 text-gold-primary/5 select-none pointer-events-none">
          <Quote className="w-64 h-64 rotate-180" />
        </div>

        {/* Dynamic Card Animation container */}
        <div className="relative min-h-[220px] flex flex-col justify-between z-10">
          <AnimatePresence mode="wait">
            <motion.div
              key={active.id}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.4 }}
              className="space-y-6"
            >
              {/* Star Rating */}
              <div className="flex gap-1">
                {Array.from({ length: active.rating }).map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-gold-primary text-gold-primary" />
                ))}
              </div>

              {/* Testimonial Quote body */}
              <p className="font-sans text-neutral-200 text-base md:text-lg italic leading-relaxed tracking-wide">
                "{active.text}"
              </p>

              {/* User Bio and details */}
              <div className="flex items-center justify-between pt-4 border-t border-neutral-900">
                <div>
                  <h5 className="font-serif font-bold text-gold-light tracking-wide text-sm sm:text-base">
                    {active.name}
                  </h5>
                  <p className="text-xs text-neutral-400 font-sans">
                    {active.location}
                  </p>
                </div>
                <span className="text-[10px] font-mono uppercase tracking-widest text-gold-primary/60 bg-gold-primary/5 px-2.5 py-1 rounded border border-gold-primary/10 font-bold">
                  {active.date}
                </span>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Custom Controller Buttons - Styled for Elite Rolex-tier Brand feel */}
        <div className="flex justify-end gap-3 mt-8 relative z-20">
          <button
            onClick={prevSlide}
            className="w-10 h-10 rounded-full border border-gold-primary/20 bg-neutral-950/60 text-gold-primary hover:bg-gold-primary hover:text-black transition-all duration-300 flex items-center justify-center cursor-pointer active:scale-90"
            aria-label="Previous Testimonial"
            id="testimonial-prev-arrow"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            onClick={nextSlide}
            className="w-10 h-10 rounded-full border border-gold-primary/20 bg-neutral-950/60 text-gold-primary hover:bg-gold-primary hover:text-black transition-all duration-300 flex items-center justify-center cursor-pointer active:scale-90"
            aria-label="Next Testimonial"
            id="testimonial-next-arrow"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Slide Indicators dot index */}
      <div className="flex justify-center gap-2 mt-4">
        {TESTIMONIALS.map((t, idx) => (
          <button
            key={t.id}
            onClick={() => setCurrentIndex(idx)}
            className={`h-2 rounded-full transition-all duration-500 cursor-pointer ${
              currentIndex === idx
                ? "w-8 bg-gold-primary"
                : "w-2 bg-neutral-800 hover:bg-gold-primary/40"
            }`}
            aria-label={`Go to slide ${idx + 1}`}
            id={`testimonial-dot-${idx}`}
          />
        ))}
      </div>
    </div>
  );
};
