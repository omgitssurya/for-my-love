import { LETTER } from "@/data/content";
import { useScrollReveal } from "@/hooks/useScrollReveal";

const LetterSection = () => {
  const ref = useScrollReveal();

  return (
    <section id="letter" className="py-20 px-4 sm:px-6">
      <div className="max-w-2xl mx-auto">
        <h2 className="text-3xl sm:text-4xl font-display text-center text-gradient-gold mb-12 reveal" ref={ref}>
          {LETTER.title}
        </h2>

        <div className="paper rounded-xl p-8 sm:p-12 shadow-romantic reveal" ref={useScrollReveal()}>
          <div className="relative z-10 font-body text-base sm:text-lg leading-[2] whitespace-pre-line">
            {LETTER.body}
          </div>

          <p className="relative z-10 mt-8 text-right font-display text-xl italic"
             style={{ color: 'hsl(345 72% 55%)' }}>
            {LETTER.signature}
          </p>
        </div>
      </div>
    </section>
  );
};

export default LetterSection;
