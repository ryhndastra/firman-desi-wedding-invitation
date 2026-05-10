import React from "react";
import { motion, AnimatePresence } from "framer-motion";

const Toast = ({ message, isVisible }) => (
  <div className="fixed top-10 left-0 w-full flex justify-center z-[9999] pointer-events-none">
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          className="bg-[#2C3539] text-[#fdfbf7] px-6 py-3 rounded-full shadow-2xl flex items-center gap-3 border border-[#D4AF37]/30"
        >
          <span className="w-2 h-2 rounded-full bg-[#D4AF37]"></span>
          <p className="font-sans text-xs tracking-widest uppercase whitespace-nowrap">
            {message}
          </p>
        </motion.div>
      )}
    </AnimatePresence>
  </div>
);

export default Toast;
