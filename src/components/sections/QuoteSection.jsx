import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  DecorativeDivider,
  fadeUpVariant,
  staggerContainer,
} from "../Ornaments";

const QuoteSection = () => {
  const [timeLeft, setTimeLeft] = useState({ d: 0, h: 0, m: 0, s: 0 });

  useEffect(() => {
    const targetDate = new Date("June 8, 2026 08:00:00").getTime();
    const interval = setInterval(() => {
      const now = new Date().getTime();
      const distance = targetDate - now;

      if (distance < 0) {
        clearInterval(interval);
      } else {
        setTimeLeft({
          d: Math.floor(distance / (1000 * 60 * 60 * 24)),
          h: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
          m: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
          s: Math.floor((distance % (1000 * 60)) / 1000),
        });
      }
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative w-full py-32 px-6 z-20 border-b border-[#D4AF37]/10">
      <div className="max-w-4xl mx-auto space-y-24">
        <motion.div
          variants={fadeUpVariant}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="text-center bg-white border border-[#D4AF37]/30 shadow-xl p-8 md:p-16 relative overflow-hidden rounded-tr-[4rem] rounded-bl-[4rem]"
        >
          <div className="absolute inset-3 border border-[#D4AF37]/10 rounded-tr-[3.5rem] rounded-bl-[3.5rem]"></div>

          <p
            className="text-3xl md:text-4xl text-[#2C3539] mb-8 font-serif leading-loose relative z-10"
            dir="rtl"
            lang="ar"
          >
            وَمِنْ آيَاتِهِ أَنْ خَلَقَ لَكُم مِّنْ أَنفُسِكُمْ أَزْوَاجًا
            لِّتَسْكُنُوا إِلَيْهَا وَجَعَلَ بَيْنَكُم مَّوَدَّةً وَرَحْمَةً ۚ
            إِنَّ فِي ذَٰلِكَ لَآيَاتٍ لِّقَوْمٍ يَتَفَكَّرُونَ
          </p>

          <p className="text-lg md:text-2xl text-[#8A867D] mb-8 font-serif italic relative z-10 leading-relaxed">
            "Dan di antara tanda-tanda kekuasaan-Nya ialah Dia menciptakan
            untukmu istri-istri dari jenismu sendiri, supaya kamu cenderung dan
            merasa tenteram kepadanya, dan dijadikan-Nya diantaramu rasa kasih
            dan sayang."
          </p>
          <p className="font-cinzel text-xs tracking-[0.4em] text-[#D4AF37] relative z-10">
            — QS. Ar-Rum : 21 —
          </p>
        </motion.div>

        <motion.div
          variants={fadeUpVariant}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="text-center"
        >
          <DecorativeDivider />
          <p className="font-cinzel text-xs tracking-[0.4em] text-[#D4AF37] uppercase mb-10">
            Menuju Hari Bahagia
          </p>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="flex justify-center gap-6 md:gap-16"
          >
            {[
              { l: "Hari", v: timeLeft.d },
              { l: "Jam", v: timeLeft.h },
              { l: "Menit", v: timeLeft.m },
              { l: "Detik", v: timeLeft.s },
            ].map((item, idx) => (
              <motion.div
                key={idx}
                variants={fadeUpVariant}
                className="flex flex-col items-center"
              >
                <span className="font-serif text-5xl md:text-7xl text-[#2C3539] min-w-[60px] md:min-w-[80px]">
                  {String(item.v).padStart(2, "0")}
                </span>
                <div className="w-8 h-[1px] bg-[#D4AF37] my-4 opacity-50"></div>
                <span className="font-cinzel text-[9px] tracking-widest text-[#8A867D] uppercase">
                  {item.l}
                </span>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};
export default QuoteSection;
