import { HERO, REASONS } from "@/data/content";
import heroBg from "@/assets/hero-bg.jpg";

const HeroSection = () => {
  const scrollToLetter = () => {
    document.getElementById("letter")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${heroBg})` }}
      />
      <div className="absolute inset-0 overlay-dark" />

      {/* Floating Reasons */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {REASONS.map((reason, i) => (
          <div
            key={i}
            className="absolute text-xs sm:text-sm text-foreground/40 font-body whitespace-nowrap animate-float-slow"
            style={{
              left: `${5 + ((i * 17) % 80)}%`,
              top: `${8 + ((i * 23) % 75)}%`,
              animationDelay: `${i * 1.5}s`,
              animationDuration: `${7 + i * 1.2}s`,
            }}
          >
            {reason}
          </div>
        ))}
      </div>

      {/* Glass Card */}
      <div className="relative z-10 glass-card-strong rounded-2xl p-8 sm:p-12 mx-4 max-w-lg text-center animate-fade-in-up">
        <p className="text-sm sm:text-base tracking-[0.2em] text-accent mb-6 font-elegant">
          {HERO.sparkle}
        </p>

        <h1 className="text-4xl sm:text-6xl font-display font-bold text-gradient-rose mb-4 leading-tight">
          {HERO.name}
        </h1>

        <p className="text-lg sm:text-xl font-elegant italic text-foreground/80 mb-8">
          "{HERO.quote}"
        </p>

        <button
          onClick={scrollToLetter}
          className="inline-flex items-center gap-2 px-8 py-3 rounded-full bg-primary text-primary-foreground font-body text-sm tracking-wide transition-all duration-300 hover:scale-105 glow-rose animate-pulse-glow"
        >
          {HERO.cta}
        </button>
      </div>
    </section>
  );
};

export default HeroSection;
