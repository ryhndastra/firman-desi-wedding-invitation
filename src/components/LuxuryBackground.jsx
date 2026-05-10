import React, { useMemo } from "react";

const LuxuryBackground = () => {
  const particles = useMemo(() => {
    return Array.from({ length: 25 }).map((_, i) => ({
      id: i,
      size: Math.random() * 4 + 2, // 2px - 6px
      left: Math.random() * 100,
      duration: Math.random() * 15 + 15, // 15 - 30 detik
      delay: Math.random() * -20,
    }));
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 bg-[#fdfbf7] overflow-hidden">
      <style>
        {`
          @keyframes floatUp {
            0% { transform: translate3d(0, 110vh, 0); opacity: 0; }
            10% { opacity: 0.6; }
            90% { opacity: 0.6; }
            100% { transform: translate3d(20px, -10vh, 0); opacity: 0; }
          }
          .animate-particle {
            animation: floatUp linear infinite;
            will-change: transform, opacity; /* Kunci rahasia anti lag */
          }
          @keyframes pulseGlow {
            0%, 100% { opacity: 0.15; transform: scale(1); }
            50% { opacity: 0.25; transform: scale(1.05); }
          }
          .animate-glow {
            animation: pulseGlow 8s ease-in-out infinite;
            will-change: transform, opacity;
          }
        `}
      </style>

      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(212,175,55,0.05)_0%,transparent_70%)]"></div>

      <div
        className="absolute inset-0 opacity-40 mix-blend-multiply"
        style={{
          backgroundImage:
            "url('https://www.transparenttextures.com/patterns/light-paper-fibers.png')",
        }}
      ></div>

      <div className="animate-glow absolute top-[-20%] left-[-10%] w-[60vw] h-[60vh] bg-[#D4AF37] rounded-full blur-[90px]"></div>
      <div
        className="animate-glow absolute bottom-[-10%] right-[-10%] w-[50vw] h-[50vh] bg-[#D4AF37] rounded-full blur-[80px]"
        style={{ animationDelay: "-4s" }}
      ></div>

      {particles.map((p) => (
        <div
          key={p.id}
          className="animate-particle absolute rounded-full bg-[#D4AF37]"
          style={{
            width: p.size,
            height: p.size,
            left: `${p.left}%`,
            animationDuration: `${p.duration}s`,
            animationDelay: `${p.delay}s`,
            boxShadow: "0 0 5px 1px rgba(212,175,55,0.4)",
          }}
        />
      ))}
    </div>
  );
};

export default LuxuryBackground;
