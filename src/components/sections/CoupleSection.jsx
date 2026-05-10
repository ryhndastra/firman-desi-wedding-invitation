import React from "react";
import { motion } from "framer-motion";
import {
  DecorativeDivider,
  fadeUpVariant,
  staggerContainer,
} from "../Ornaments";
import InstagramIcon from "../InstagramIcon";

const CoupleSection = () => (
  <section className="relative w-full py-32 px-6 z-20">
    <motion.div
      variants={fadeUpVariant}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
      className="text-center mb-20 relative z-10"
    >
      <p className="font-cinzel text-xs tracking-widest text-[#D4AF37] uppercase mb-4">
        Sang Mempelai
      </p>
      <h2 className="font-serif text-4xl md:text-5xl text-[#2C3539] mb-4">
        Dua Jiwa, Satu Ikatan
      </h2>
      <DecorativeDivider />
    </motion.div>

    <motion.div
      variants={staggerContainer}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      className="flex flex-col md:flex-row items-center justify-center gap-16 md:gap-32 w-full max-w-5xl mx-auto"
    >
      {/* Mempelai Pria */}
      <motion.div
        variants={fadeUpVariant}
        className="flex flex-col items-center"
      >
        <div className="w-64 h-80 md:w-72 md:h-96 bg-white p-3 shadow-2xl border border-[#D4AF37]/30 mb-8 rounded-t-full rounded-b-xl relative group">
          <div className="w-full h-full overflow-hidden rounded-t-full rounded-b-lg relative">
            <img
              src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=800"
              className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-700"
              alt="Firman"
            />
            <div className="absolute inset-0 border-[2px] border-white/50 rounded-t-full rounded-b-lg m-2 pointer-events-none mix-blend-overlay"></div>
          </div>
        </div>
        <h3 className="font-script text-5xl text-[#2C3539] mb-2">
          Firman Suparman
        </h3>
        <p className="font-sans text-[10px] tracking-widest text-[#8A867D] uppercase mt-2 text-center mb-5">
          Putra dari <br />
          Bpk. Suparman & Ibu Suparni
        </p>
        <a
          href="https://instagram.com/"
          target="_blank"
          rel="noreferrer"
          className="flex items-center gap-2 px-6 py-2.5 border border-[#D4AF37] text-[#D4AF37] rounded-full text-xs hover:bg-[#D4AF37] hover:text-white transition-all hover:shadow-lg"
        >
          <InstagramIcon size={14} color="currentColor" strokeWidth={2} />{" "}
          @firman_sp
        </a>
      </motion.div>

      {/* Mempelai Wanita */}
      <motion.div
        variants={fadeUpVariant}
        className="flex flex-col items-center"
      >
        <div className="w-64 h-80 md:w-72 md:h-96 bg-white p-3 shadow-2xl border border-[#D4AF37]/30 mb-8 rounded-t-full rounded-b-xl relative group">
          <div className="w-full h-full overflow-hidden rounded-t-full rounded-b-lg relative">
            <img
              src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=800"
              className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-700"
              alt="Desi"
            />
            <div className="absolute inset-0 border-[2px] border-white/50 rounded-t-full rounded-b-lg m-2 pointer-events-none mix-blend-overlay"></div>
          </div>
        </div>
        <h3 className="font-script text-5xl text-[#2C3539] mb-2">
          Desi Suharti
        </h3>
        <p className="font-sans text-[10px] tracking-widest text-[#8A867D] uppercase mt-2 text-center mb-5">
          Putri dari <br />
          Bpk. Suhardiman & Ibu Suharti
        </p>
        <a
          href="https://instagram.com/"
          target="_blank"
          rel="noreferrer"
          className="flex items-center gap-2 px-6 py-2.5 border border-[#D4AF37] text-[#D4AF37] rounded-full text-xs hover:bg-[#D4AF37] hover:text-white transition-all hover:shadow-lg"
        >
          <InstagramIcon size={14} color="currentColor" strokeWidth={2} />{" "}
          @desi_shr
        </a>
      </motion.div>
    </motion.div>
  </section>
);
export default CoupleSection;
