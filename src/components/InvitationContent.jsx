import React from "react";
import { motion } from "framer-motion";

import HeroSection from "./sections/HeroSection";
import QuoteSection from "./sections/QuoteSection";
import CoupleSection from "./sections/CoupleSection";
import StorySection from "./sections/StorySection";
import EventSection from "./sections/EventSection";
import GiftSection from "./sections/GiftSection";
import ClosingSection from "./sections/ClosingSection";

const InvitationContent = ({ isOpened }) => {
  return (
    <motion.div
      initial={{ scale: 1.15, opacity: 0, y: 20 }}
      animate={
        isOpened
          ? { scale: 1, opacity: 1, y: 0 }
          : { scale: 1.15, opacity: 0, y: 20 }
      }
      transition={{ duration: 1.5, delay: 0.8, ease: [0.25, 0.8, 0.25, 1] }}
      className="relative w-full min-h-screen bg-transparent overflow-hidden"
    >
      <HeroSection />
      <QuoteSection />
      <CoupleSection />
      <StorySection />
      <EventSection />
      <GiftSection />
      <ClosingSection />
    </motion.div>
  );
};

export default InvitationContent;
