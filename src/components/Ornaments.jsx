import React from "react";
import { motion } from "framer-motion";

export const DecorativeDivider = () => (
  <div className="flex items-center justify-center gap-4 my-10 opacity-70">
    <div className="w-20 h-[1px] bg-gradient-to-r from-transparent to-[#D4AF37]"></div>
    <div className="w-2 h-2 rotate-45 border border-[#D4AF37]"></div>
    <div className="w-2 h-2 rotate-45 bg-[#D4AF37]"></div>
    <div className="w-2 h-2 rotate-45 border border-[#D4AF37]"></div>
    <div className="w-20 h-[1px] bg-gradient-to-l from-transparent to-[#D4AF37]"></div>
  </div>
);

export const fadeUpVariant = {
  hidden: { opacity: 0, y: 80, scale: 0.95 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 1, ease: [0.25, 0.8, 0.25, 1] },
  },
};

export const staggerContainer = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.2 } },
};
