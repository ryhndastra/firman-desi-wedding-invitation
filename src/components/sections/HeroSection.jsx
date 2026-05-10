import React from "react";
import { motion } from "framer-motion";
import AutoSlideshow from "../AutoSlideshow";

const HeroSection = () => {
  const heroPhotos = [
    "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?q=80&w=1200",
    "https://images.unsplash.com/photo-1606800052052-a08af7148866?q=80&w=1200",
  ];

  return (
    <section className="relative w-full min-h-screen flex items-center justify-center overflow-hidden">
      <AutoSlideshow images={heroPhotos} />

      <div className="absolute inset-6 border border-[#fdfbf7]/20 z-10 pointer-events-none rounded-3xl"></div>
      <div className="absolute inset-8 border border-[#D4AF37]/30 z-10 pointer-events-none rounded-[1.5rem]"></div>

      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1.5, duration: 1.2, ease: "easeOut" }}
        className="text-center relative z-10 w-full max-w-3xl px-6 mt-20"
      >
        <p className="font-cinzel text-xs tracking-[0.5em] text-[#fdfbf7] uppercase mb-8 drop-shadow-md">
          ~ Pernikahan Suci ~
        </p>
        <h1 className="font-script text-7xl md:text-[10rem] text-white leading-none drop-shadow-2xl">
          Firman
        </h1>
        <span className="font-script text-6xl md:text-8xl text-[#D4AF37] my-4 block drop-shadow-lg">
          &
        </span>
        <h1 className="font-script text-7xl md:text-[10rem] text-white leading-none mb-10 drop-shadow-2xl">
          Desi
        </h1>
        <div className="w-48 h-[2px] bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent mx-auto mb-6"></div>
        <p className="font-cinzel text-sm tracking-[0.6em] text-[#fdfbf7] uppercase drop-shadow-md">
          8 · Juni · 2026
        </p>
      </motion.div>
    </section>
  );
};
export default HeroSection;
