import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Copy, Gift } from "lucide-react";
import { fadeUpVariant, staggerContainer } from "../Ornaments";
import Toast from "../Toast";

const GiftSection = () => {
  const [isGiftOpen, setIsGiftOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState("");
  const [showToast, setShowToast] = useState(false);

  const handleCopy = (text, name) => {
    navigator.clipboard.writeText(text);
    setToastMessage(`Berhasil menyalin no. ${name}`);
    setShowToast(true);
    setTimeout(() => setShowToast(false), 3000);
  };

  const CardChip = () => (
    <div className="w-12 h-9 bg-gradient-to-br from-yellow-200 to-yellow-500 rounded-md border border-yellow-600/30 shadow-sm flex flex-col justify-around p-1 opacity-90">
      <div className="w-full h-[1px] bg-black/10"></div>
      <div className="w-full h-[1px] bg-black/10"></div>
      <div className="w-full h-[1px] bg-black/10"></div>
    </div>
  );

  return (
    <section className="relative w-full py-32 px-6 z-20">
      <Toast message={toastMessage} isVisible={showToast} />

      <motion.div
        variants={fadeUpVariant}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        className="max-w-6xl mx-auto text-center border border-[#D4AF37]/30 bg-white/90 backdrop-blur-sm p-8 md:p-14 shadow-2xl rounded-[3rem]"
      >
        <Gift
          className="w-12 h-12 text-[#D4AF37] mx-auto mb-6"
          strokeWidth={1}
        />
        <h2 className="font-serif text-4xl text-[#2C3539] mb-4">
          Wedding Gift
        </h2>
        <p className="font-serif text-lg text-[#8A867D] mb-10 max-w-lg mx-auto leading-relaxed">
          Doa Restu Anda merupakan karunia yang sangat berarti bagi kami. Namun
          jika ingin memberi kado, Anda dapat memberi kado secara cashless.
        </p>

        <button
          onClick={() => setIsGiftOpen(!isGiftOpen)}
          className="px-10 py-4 bg-[#2C3539] text-white font-cinzel text-[10px] tracking-widest uppercase hover:bg-[#D4AF37] hover:-translate-y-1 transition-all shadow-lg flex items-center gap-2 mx-auto rounded-full"
        >
          <Gift size={16} /> {isGiftOpen ? "Tutup Amplop" : "Kirim Amplop"}
        </button>

        <AnimatePresence>
          {isGiftOpen && (
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              animate="visible"
              exit="hidden"
              className="overflow-hidden flex flex-col lg:flex-row gap-6 items-center justify-center mt-12 w-full"
            >
              {/* BCA CARD */}
              <motion.div
                variants={fadeUpVariant}
                className="relative w-full lg:w-1/3 max-w-[400px] h-56 bg-gradient-to-br from-[#e1e9f0] to-[#f8fafc] rounded-2xl p-8 shadow-xl border border-white flex flex-col justify-between overflow-hidden"
              >
                <div className="flex justify-between items-start z-10">
                  <CardChip />
                  <h3 className="font-black italic text-2xl text-[#005EAA]">
                    BCA
                  </h3>
                </div>
                <div className="text-left z-10">
                  <p className="font-sans text-[11px] text-gray-500 font-bold mb-1 uppercase tracking-[0.2em]">
                    Assyifa Dania
                  </p>
                  <p className="font-mono text-xl md:text-2xl text-gray-800 tracking-[0.15em] mb-4">
                    1234 5678 90
                  </p>
                  <button
                    onClick={() => handleCopy("1234567890", "BCA")}
                    className="bg-[#005EAA] hover:bg-[#003a6b] px-5 py-2 rounded-lg text-xs font-bold text-white flex items-center gap-2 transition-all active:scale-95 w-max"
                  >
                    <Copy size={14} /> Salin Rekening
                  </button>
                </div>
                {/* Watermark Decor */}
                <div className="absolute top-[-20%] right-[-10%] w-40 h-40 bg-[#005EAA]/5 rounded-full blur-2xl pointer-events-none"></div>
              </motion.div>

              {/* BRI CARD */}
              <motion.div
                variants={fadeUpVariant}
                className="relative w-full lg:w-1/3 max-w-[400px] h-56 bg-gradient-to-br from-[#00529C] to-[#003366] rounded-2xl p-8 shadow-xl border border-white/20 flex flex-col justify-between overflow-hidden text-white"
              >
                <div className="flex justify-between items-start z-10">
                  <CardChip />
                  <h3 className="font-black italic text-2xl">BRI</h3>
                </div>
                <div className="text-left z-10">
                  <p className="font-sans text-[11px] text-blue-100 font-bold mb-1 uppercase tracking-[0.2em]">
                    Firman Suparman
                  </p>
                  <p className="font-mono text-xl md:text-2xl tracking-[0.15em] mb-4">
                    0987 6543 21
                  </p>
                  <button
                    onClick={() => handleCopy("0987654321", "BRI")}
                    className="bg-[#F37021] hover:bg-[#d15e16] px-5 py-2 rounded-lg text-xs font-bold text-white flex items-center gap-2 transition-all active:scale-95 w-max"
                  >
                    <Copy size={14} /> Salin Rekening
                  </button>
                </div>
                {/* Watermark Decor */}
                <div className="absolute bottom-[-20%] right-[-10%] w-40 h-40 bg-[#F37021]/10 rounded-full blur-2xl pointer-events-none"></div>
              </motion.div>

              {/* DANA CARD */}
              <motion.div
                variants={fadeUpVariant}
                className="relative w-full lg:w-1/3 max-w-[400px] h-56 bg-gradient-to-br from-[#118EEA] to-[#0A64A8] rounded-2xl p-8 shadow-xl border border-[#118EEA] flex flex-col justify-between overflow-hidden text-white"
              >
                <div className="flex justify-between items-start z-10">
                  <CardChip />
                  <h3 className="font-black italic text-2xl tracking-widest">
                    DANA
                  </h3>
                </div>
                <div className="text-left z-10">
                  <p className="font-sans text-[11px] text-blue-50 font-bold mb-1 uppercase tracking-[0.2em]">
                    Desi Suharti
                  </p>
                  <p className="font-mono text-xl md:text-2xl tracking-[0.15em] mb-4">
                    0812 3456 7890
                  </p>
                  <button
                    onClick={() => handleCopy("081234567890", "DANA")}
                    className="bg-white hover:bg-gray-100 px-5 py-2 rounded-lg text-xs font-bold text-[#118EEA] flex items-center gap-2 transition-all active:scale-95 w-max"
                  >
                    <Copy size={14} /> Salin Nomor
                  </button>
                </div>
                {/* Watermark Decor */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 bg-white/10 rounded-full blur-3xl pointer-events-none"></div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </section>
  );
};
export default GiftSection;
