import { TIMELINE_EVENTS } from "@/data/content";
import { useScrollRevealAll } from "@/hooks/useScrollReveal";

const TimelineSection = () => {
  const containerRef = useScrollRevealAll();

  return (
    <section className="py-20 px-4 sm:px-6" ref={containerRef}>
      <h2 className="text-3xl sm:text-4xl font-display text-center text-gradient-gold mb-16 reveal">
        Our Story
      </h2>

      <div className="max-w-3xl mx-auto relative">
        {/* Center line - desktop */}
        <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-primary/40 to-transparent" />

        {/* Mobile line */}
        <div className="md:hidden absolute left-6 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-primary/40 to-transparent" />

        <div className="flex flex-col gap-10 md:gap-14">
          {TIMELINE_EVENTS.map((event, i) => (
            <div
              key={i}
              className={`reveal relative flex items-start md:items-center gap-6 md:gap-8 ${
                i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
              }`}
              style={{ transitionDelay: `${i * 0.1}s` }}
            >
              {/* Mobile dot */}
              <div className="md:hidden relative z-10 flex-shrink-0 mt-6">
                <div className="w-3 h-3 rounded-full bg-primary glow-rose" />
                <div className="absolute inset-0 w-3 h-3 rounded-full bg-primary/40 animate-ping" />
              </div>

              {/* Card */}
              <div className={`flex-1 max-w-sm w-full ${i % 2 === 0 ? "md:text-right" : "md:text-left"}`}>
                <div className="glass-card-strong rounded-xl p-5 border border-primary/20 shadow-romantic transition-all duration-300 hover:border-primary/40 hover:glow-rose">
                  <div className="text-3xl mb-2">{event.emoji}</div>
                  <h3 className="text-lg font-display text-foreground mb-1">
                    {event.title}
                  </h3>
                  <p className="text-xs text-accent font-elegant tracking-wider uppercase mb-2">
                    {event.date}
                  </p>
                  <p className="text-sm text-muted-foreground font-body">
                    {event.description}
                  </p>
                </div>
              </div>

              {/* Desktop dot */}
              <div className="hidden md:flex relative z-10 flex-shrink-0">
                <div className="w-4 h-4 rounded-full bg-primary glow-rose border-2 border-background" />
                <div className="absolute inset-0 w-4 h-4 rounded-full bg-primary/30 animate-ping" />
              </div>

              {/* Spacer */}
              <div className="hidden md:block flex-1 max-w-sm" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TimelineSection;
