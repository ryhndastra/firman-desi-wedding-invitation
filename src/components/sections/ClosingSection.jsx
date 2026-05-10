import React from "react";
import { motion } from "framer-motion";
import AutoSlideshow from "../AutoSlideshow";
import { fadeUpVariant } from "../Ornaments";

const ClosingSection = () => {
  const thanksPhotos = [
    "https://images.unsplash.com/photo-1583939003579-730e3918a45a?q=80&w=1200",
    "https://images.unsplash.com/photo-1520854221256-17451cc331bf?q=80&w=1200",
  ];

  return (
    <section className="relative w-full py-32 px-6 z-20 text-white min-h-[90vh] flex items-center justify-center overflow-hidden">
      <AutoSlideshow images={thanksPhotos} />

      <motion.div
        variants={fadeUpVariant}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        className="max-w-3xl mx-auto text-center relative z-10"
      >
        <h2 className="font-serif text-4xl text-white mb-6 drop-shadow-md">
          Kehadiran Anda
        </h2>
        <p className="font-serif text-xl italic text-gray-200 mb-8 leading-relaxed">
          "Merupakan suatu kehormatan dan kebahagiaan apabila
          Bapak/Ibu/Saudara/i berkenan hadir untuk memberikan doa restu."
        </p>

        <a
          href="https://wa.me/"
          target="_blank"
          rel="noreferrer"
          className="inline-block px-12 py-4 bg-[#D4AF37] text-white hover:bg-white hover:text-[#2C3539] transition-all font-cinzel text-[10px] tracking-widest uppercase rounded-full shadow-[0_5px_15px_rgba(212,175,55,0.4)]"
        >
          Konfirmasi Kehadiran (WhatsApp)
        </a>

        <div className="mt-40">
          <h2 className="font-script text-6xl md:text-8xl text-white mb-4 drop-shadow-lg">
            Terima Kasih
          </h2>
          <p className="font-cinzel text-xs tracking-[0.5em] text-gray-300 uppercase drop-shadow-md">
            Firman & Desi | 2026
          </p>
        </div>
      </motion.div>
    </section>
  );
};
export default ClosingSection;
