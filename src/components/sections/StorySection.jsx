import React from "react";
import { motion } from "framer-motion";
import { DecorativeDivider, fadeUpVariant } from "../Ornaments";

const StorySection = () => {
  const stories = [
    {
      date: "10 Agustus 2023",
      title: "Pertemuan Pertama",
      text: "Berawal dari sapaan singkat di sebuah kedai kopi. Senyumnya di sore itu menjadi awal dari cerita panjang yang tak pernah kami duga sebelumnya.",
      img: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=800",
    },
    {
      date: "12 Mei 2024",
      title: "Mengikat Janji",
      text: "Di bawah langit senja, dengan disaksikan keluarga terdekat, ia menyematkan cincin. Hari bahagia yang dipenuhi tangis haru.",
      img: "https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?q=80&w=800",
    },
    {
      date: "14 Februari 2026",
      title: "Menuju Pelaminan",
      text: "Perjalanan panjang ini akhirnya membawa kami pada satu titik yang sama. Lembaran baru untuk mengarungi sisa hidup bersama.",
      img: "https://images.unsplash.com/photo-1606800052052-a08af7148866?q=80&w=800",
    },
  ];

  return (
    <section className="relative w-full py-32 px-6 z-20 bg-white/40 border-y border-[#D4AF37]/10">
      <div className="max-w-5xl mx-auto">
        <motion.div
          variants={fadeUpVariant}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="text-center mb-24"
        >
          <p className="font-cinzel text-xs tracking-widest text-[#D4AF37] uppercase mb-4">
            Our Story
          </p>
          <h2 className="font-serif text-5xl text-[#2C3539]">
            Kisah Cinta Kami
          </h2>
          <DecorativeDivider />
        </motion.div>

        <div className="space-y-20 relative before:absolute before:inset-0 before:ml-[1.1rem] md:before:mx-auto before:-translate-x-px md:before:translate-x-0 before:h-full before:w-[2px] before:bg-gradient-to-b before:from-transparent before:via-[#D4AF37]/40 before:to-transparent">
          {stories.map((story, i) => (
            <motion.div
              key={i}
              variants={fadeUpVariant}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              className={`relative flex flex-col md:flex-row items-center gap-10 group ${i % 2 !== 0 ? "md:flex-row-reverse" : ""}`}
            >
              {/* Dot Center */}
              <div className="absolute left-[1.1rem] md:left-1/2 w-5 h-5 rounded-full bg-[#fdfbf7] border-[4px] border-[#D4AF37] shadow-lg md:-translate-x-1/2 -translate-x-[0.6rem] z-10"></div>

              <div
                className={`ml-14 md:ml-0 md:w-1/2 ${i % 2 !== 0 ? "md:pl-16 text-left" : "md:pr-16 text-left md:text-right"}`}
              >
                <span className="font-sans text-xs font-bold text-[#D4AF37] tracking-widest uppercase mb-3 block bg-[#D4AF37]/10 w-max px-3 py-1 rounded-full">
                  {story.date}
                </span>
                <h3 className="font-script text-4xl text-[#2C3539] mb-4">
                  {story.title}
                </h3>
                <p className="font-serif text-[#8A867D] leading-relaxed text-lg">
                  {story.text}
                </p>
              </div>

              <div
                className={`w-full ml-14 md:ml-0 md:w-1/2 ${i % 2 !== 0 ? "md:pr-16" : "md:pl-16"}`}
              >
                <div
                  className={`bg-white p-2 shadow-xl border border-[#D4AF37]/20 rounded-xl transition-all duration-700 ${i % 2 === 0 ? "rotate-3 group-hover:rotate-0" : "-rotate-3 group-hover:rotate-0"}`}
                >
                  <div className="w-full h-64 overflow-hidden rounded-lg">
                    <img
                      src={story.img}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000"
                      alt={story.title}
                    />
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
export default StorySection;
