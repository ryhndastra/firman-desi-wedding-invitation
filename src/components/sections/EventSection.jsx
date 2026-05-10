import React from "react";
import { motion } from "framer-motion";
import { Heart, Music, MapPin } from "lucide-react";
import { fadeUpVariant } from "../Ornaments";
import AutoSlideshow from "../AutoSlideshow";

const EventSection = () => {
  const venuePhotos = [
    "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?q=80&w=1200",
    "https://images.unsplash.com/photo-1465495910484-c4b24d73237a?q=80&w=1200",
  ];

  return (
    <section className="relative w-full py-32 px-6 z-20 min-h-screen flex items-center justify-center overflow-hidden">
      <AutoSlideshow images={venuePhotos} />

      <div className="max-w-6xl mx-auto text-center relative z-10">
        <motion.div
          variants={fadeUpVariant}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          <p className="font-cinzel text-xs tracking-widest text-[#D4AF37] uppercase mb-4 drop-shadow-md">
            Rangkaian Acara
          </p>
          <h2 className="font-serif text-5xl text-white mb-16 drop-shadow-lg">
            Waktu & Tempat
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* AKAD CARD */}
          <motion.div
            variants={fadeUpVariant}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="bg-black/40 backdrop-blur-md p-10 border border-white/20 shadow-2xl flex flex-col items-center rounded-2xl text-white"
          >
            <Heart className="w-8 h-8 text-[#D4AF37] mb-6" />
            <h3 className="font-script text-5xl mb-4">Akad Nikah</h3>
            <p className="font-cinzel text-xs tracking-widest text-[#D4AF37] mb-6 uppercase">
              Senin, 8 Juni 2026
            </p>
            <div className="font-serif text-lg text-gray-200 space-y-2 mb-10 flex-grow">
              <p>Pukul 08:00 WIB - 10:00 WIB</p>
              <p className="font-semibold text-white mt-2 text-xl">
                Masjid Raya Bandung
              </p>
              <p className="text-sm">Jl. Dalem Kaum No.14, Bandung</p>
            </div>
            <a
              href="https://maps.google.com/?q=Masjid+Raya+Bandung"
              target="_blank"
              rel="noreferrer"
              className="w-full py-3 bg-white text-[#2C3539] font-bold font-cinzel text-[10px] tracking-widest uppercase hover:bg-[#D4AF37] transition-colors flex justify-center items-center gap-2 rounded-lg"
            >
              <MapPin size={14} /> Lihat Lokasi Akad
            </a>
          </motion.div>

          {/* RESEPSI CARD */}
          <motion.div
            variants={fadeUpVariant}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, transition: { delay: 0.2 } }}
            className="bg-black/40 backdrop-blur-md p-10 border border-white/20 shadow-2xl flex flex-col items-center rounded-2xl text-white"
          >
            <Music className="w-8 h-8 text-[#D4AF37] mb-6" />
            <h3 className="font-script text-5xl mb-4">Resepsi</h3>
            <p className="font-cinzel text-xs tracking-widest text-[#D4AF37] mb-6 uppercase">
              Senin, 8 Juni 2026
            </p>
            <div className="font-serif text-lg text-gray-200 space-y-2 mb-10 flex-grow">
              <p>Pukul 11:00 WIB - Selesai</p>
              <p className="font-semibold text-white mt-2 text-xl">
                Grand Ballroom Trans Hotel
              </p>
              <p className="text-sm">Jl. Gatot Subroto No. 289, Bandung</p>
            </div>
            <a
              href="https://maps.google.com/?q=Trans+Luxury+Hotel+Bandung"
              target="_blank"
              rel="noreferrer"
              className="w-full py-3 bg-white text-[#2C3539] font-bold font-cinzel text-[10px] tracking-widest uppercase hover:bg-[#D4AF37] transition-colors flex justify-center items-center gap-2 rounded-lg"
            >
              <MapPin size={14} /> Lihat Lokasi Resepsi
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
export default EventSection;
