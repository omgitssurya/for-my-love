import { useState, useRef, useCallback } from "react";
import { PROPOSAL } from "@/data/content";
import { useScrollReveal } from "@/hooks/useScrollReveal";

const FinalProposal = () => {
  const [celebration, setCelebration] = useState(false);
  const noRef = useRef<HTMLButtonElement>(null);
  const ref = useScrollReveal();

  const handleNoHover = useCallback(() => {
    const btn = noRef.current;
    if (!btn) return;
    const x = Math.random() * 200 - 100;
    const y = Math.random() * 100 - 50;
    btn.style.transform = `translate(${x}px, ${y}px)`;
  }, []);

  const handleYes = useCallback(() => {
    setCelebration(true);
  }, []);

  return (
    <section className="py-20 px-4 sm:px-6 min-h-[80vh] flex flex-col items-center justify-center relative overflow-hidden">
      <div ref={ref} className="reveal text-center relative z-10">
        <h2 className="text-3xl sm:text-5xl font-display text-gradient-rose mb-12 leading-snug">
          {PROPOSAL.question}
        </h2>

        {!celebration ? (
          <div className="flex gap-6 justify-center items-center relative" style={{ minHeight: 120 }}>
            <button
              onClick={handleYes}
              className="px-10 py-4 rounded-full bg-primary text-primary-foreground font-display text-xl tracking-wide transition-all duration-300 hover:scale-110 glow-rose animate-pulse-glow"
            >
              {PROPOSAL.yes}
            </button>

            <button
              ref={noRef}
              onMouseEnter={handleNoHover}
              onTouchStart={handleNoHover}
              className="px-10 py-4 rounded-full bg-secondary text-secondary-foreground font-display text-xl tracking-wide transition-all duration-300"
            >
              {PROPOSAL.no}
            </button>
          </div>
        ) : (
          <div className="animate-scale-pop text-center">
            <div className="text-6xl sm:text-8xl mb-6 animate-heartbeat">❤️</div>
            <p className="text-2xl sm:text-3xl font-display text-gradient-gold">
              I knew it!! I love you forever 💕
            </p>
          </div>
        )}
      </div>

      {/* Confetti */}
      {celebration && (
        <div className="fixed inset-0 pointer-events-none z-50">
          {[...Array(30)].map((_, i) => (
            <div
              key={i}
              className="absolute text-xl"
              style={{
                left: `${Math.random() * 100}%`,
                top: "-5%",
                animation: `confetti-fall ${2 + Math.random() * 3}s linear ${Math.random() * 1}s forwards`,
              }}
            >
              {["❤️", "💕", "✨", "🌹", "💖", "🥰"][i % 6]}
            </div>
          ))}
        </div>
      )}
    </section>
  );
};

export default FinalProposal;
