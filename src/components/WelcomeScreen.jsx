import React from "react";
import { motion, AnimatePresence } from "framer-motion";

const WelcomeScreen = ({ guestName, onOpen, isOpened }) => {
  return (
    <div
      className={`fixed inset-0 z-[100] perspective-[2000px] flex items-center justify-center ${isOpened ? "pointer-events-none" : ""}`}
    >
      <motion.div
        initial={false}
        animate={{ rotateY: isOpened ? -105 : 0 }}
        transition={{ duration: 1.8, ease: [0.4, 0, 0.2, 1] }} // Ease yang sangat smooth
        className="absolute left-0 top-0 w-1/2 h-full bg-[#fdfbf7] border-r border-[#D4AF37]/30 shadow-[10px_0_30px_rgba(0,0,0,0.05)] origin-left flex items-center justify-center overflow-hidden"
      >
        <div className="absolute inset-4 border-[3px] border-double border-[#D4AF37]/20"></div>
        {/* Teks Transparan */}
        <h1 className="font-script text-[15vw] text-[#D4AF37]/10 -rotate-90 select-none">
          Firman
        </h1>
      </motion.div>

      <motion.div
        initial={false}
        animate={{ rotateY: isOpened ? 105 : 0 }}
        transition={{ duration: 1.8, ease: [0.4, 0, 0.2, 1] }}
        className="absolute right-0 top-0 w-1/2 h-full bg-[#fdfbf7] border-l border-[#D4AF37]/30 shadow-[-10px_0_30px_rgba(0,0,0,0.05)] origin-right flex items-center justify-center overflow-hidden"
      >
        <div className="absolute inset-4 border-[3px] border-double border-[#D4AF37]/20"></div>
        <h1 className="font-script text-[15vw] text-[#D4AF37]/10 -rotate-90 select-none">
          Desi
        </h1>
      </motion.div>

      <AnimatePresence>
        {!isOpened && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.5, filter: "blur(10px)" }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
            className="absolute z-10 flex flex-col items-center justify-center w-[350px] h-[350px] md:w-[450px] md:h-[450px] bg-white rounded-full shadow-[0_20px_50px_rgba(0,0,0,0.1)] border border-[#D4AF37]/20"
          >
            {/* Inner Border Lingkaran */}
            <div className="absolute inset-3 border border-[#D4AF37]/10 rounded-full pointer-events-none"></div>

            <div className="relative z-20 flex flex-col items-center text-center px-8">
              <p className="font-cinzel text-[10px] tracking-[0.4em] text-[#D4AF37] mb-2 uppercase">
                The Wedding Of
              </p>
              <h2 className="font-script text-5xl md:text-6xl text-[#2C3539] leading-tight mb-2">
                Firman <span className="text-3xl">&</span> Desi
              </h2>

              <div className="w-24 h-[1px] bg-[#D4AF37]/40 my-4"></div>

              <p className="font-cinzel text-[8px] tracking-widest text-[#8A867D] uppercase mb-2">
                Kepada Yth.
              </p>
              <p className="font-serif text-xl italic text-[#2C3539] mb-6 font-medium">
                {guestName}
              </p>

              <button
                onClick={onOpen}
                className="px-8 py-3 bg-gradient-to-r from-[#D4AF37] to-[#e2c98a] text-white font-cinzel text-[10px] tracking-widest uppercase shadow-lg hover:shadow-[#D4AF37]/50 hover:scale-105 transition-all duration-300 active:scale-95"
              >
                Buka Undangan
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default WelcomeScreen;
