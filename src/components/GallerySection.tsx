import { useState } from "react";
import { GALLERY_IMAGES } from "@/data/content";
import { useScrollRevealAll } from "@/hooks/useScrollReveal";

const GallerySection = () => {
  const [selected, setSelected] = useState<string | null>(null);
  const containerRef = useScrollRevealAll();

  return (
    <section className="py-20 px-4 sm:px-6" ref={containerRef}>
      <h2 className="text-3xl sm:text-4xl font-display text-center text-gradient-gold mb-12 reveal">
        Us ✨
      </h2>

      <div className="max-w-4xl mx-auto grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4">
        {GALLERY_IMAGES.map((src, i) => (
          <div
            key={i}
            className="reveal aspect-square rounded-xl overflow-hidden cursor-pointer transition-transform duration-300 hover:scale-105 shadow-romantic"
            style={{ transitionDelay: `${i * 0.08}s` }}
            onClick={() => setSelected(src)}
          >
            <img
              src={src}
              alt={`Memory ${i + 1}`}
              className="w-full h-full object-cover"
              loading="lazy"
            />
          </div>
        ))}
      </div>

      {/* Lightbox */}
      {selected && (
        <div
          className="fixed inset-0 z-[90] flex items-center justify-center bg-background/90 backdrop-blur-sm animate-fade-in"
          onClick={() => setSelected(null)}
        >
          <img
            src={selected}
            alt="Memory"
            className="max-w-[90vw] max-h-[85vh] rounded-2xl object-contain animate-scale-pop shadow-romantic"
          />
        </div>
      )}
    </section>
  );
};

export default GallerySection;
