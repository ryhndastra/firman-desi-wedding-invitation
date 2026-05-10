import React, { useState, useEffect, useRef } from "react";
import { Pause, Music } from "lucide-react";
import WelcomeScreen from "./components/WelcomeScreen";
import InvitationContent from "./components/InvitationContent";
import LuxuryBackground from "./components/LuxuryBackground";

function App() {
  const [isOpened, setIsOpened] = useState(false);
  const [guestName, setGuestName] = useState("Tamu Undangan");

  // Audio State
  const audioRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const to = params.get("to");
    if (to) setGuestName(to);

    if (!isOpened) {
      document.body.style.overflow = "hidden";
      window.scrollTo(0, 0);
    } else {
      setTimeout(() => {
        document.body.style.overflow = "auto";
      }, 1500);
    }
  }, [isOpened]);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = 0.7;

      const playPromise = audioRef.current.play();
      if (playPromise !== undefined) {
        playPromise
          .then(() => {
            setIsPlaying(true);
          })
          .catch((error) => {
            console.log(
              "Browser memblokir autoplay. Menunggu klik pertama dari user.",
              error,
            );
          });
      }
    }

    const handleFirstInteraction = () => {
      if (audioRef.current && audioRef.current.paused) {
        audioRef.current
          .play()
          .then(() => setIsPlaying(true))
          .catch(() => {});
      }
      window.removeEventListener("click", handleFirstInteraction);
      window.removeEventListener("touchstart", handleFirstInteraction);
    };

    window.addEventListener("click", handleFirstInteraction);
    window.addEventListener("touchstart", handleFirstInteraction);

    return () => {
      window.removeEventListener("click", handleFirstInteraction);
      window.removeEventListener("touchstart", handleFirstInteraction);
    };
  }, []);

  const handleOpenInvitation = () => {
    setIsOpened(true);
    if (audioRef.current && audioRef.current.paused) {
      audioRef.current
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => {});
    }
  };

  const toggleMusic = () => {
    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play();
    }
    setIsPlaying(!isPlaying);
  };

  return (
    <div className="relative w-full min-h-screen bg-[#fdfbf7] selection:bg-[#D4AF37] selection:text-white font-serif overflow-x-hidden">
      <LuxuryBackground />

      <audio ref={audioRef} src="/jvke.mp3" loop preload="auto" />

      <div className="fixed bottom-8 right-8 z-[150]">
        <button
          onClick={toggleMusic}
          className="w-14 h-14 bg-white/90 backdrop-blur-md rounded-full border border-[#D4AF37]/50 shadow-2xl flex items-center justify-center text-[#D4AF37] hover:bg-[#D4AF37] hover:text-white transition-all duration-300"
        >
          {isPlaying ? <Pause size={22} /> : <Music size={22} />}
        </button>
      </div>

      <div
        className={`transition-all duration-1000 ease-in-out ${isOpened ? "opacity-100" : "opacity-0 pointer-events-none"}`}
      >
        <InvitationContent isOpened={isOpened} />
      </div>

      <WelcomeScreen
        guestName={guestName}
        isOpened={isOpened}
        onOpen={handleOpenInvitation}
      />
    </div>
  );
}

export default App;
