import { BUCKET_LIST } from "@/data/content";
import { useScrollRevealAll } from "@/hooks/useScrollReveal";

const BucketListSection = () => {
  const containerRef = useScrollRevealAll();

  return (
    <section className="py-20 px-4 sm:px-6" ref={containerRef}>
      <h2 className="text-3xl sm:text-4xl font-display text-center text-gradient-gold mb-12 reveal">
        Future with you ✨
      </h2>

      <div className="max-w-2xl mx-auto grid grid-cols-1 sm:grid-cols-2 gap-4">
        {BUCKET_LIST.map((item, i) => (
          <div
            key={i}
            className="reveal glass-card-strong rounded-xl px-6 py-4 text-sm sm:text-base font-body text-foreground/90 border border-primary/15 shadow-romantic transition-all duration-300 hover:border-primary/40 hover:glow-rose hover:scale-[1.03] cursor-default"
            style={{ transitionDelay: `${i * 0.08}s` }}
          >
            {item}
          </div>
        ))}
      </div>
    </section>
  );
};

export default BucketListSection;
