import { useState, useCallback } from "react";
import { FOOTER } from "@/data/content";

const ValentineFooter = () => {
  const [clicks, setClicks] = useState(0);

  const handleHeartClick = useCallback(() => {
    const next = clicks + 1;
    setClicks(next);
    if (next >= 5) {
      alert(FOOTER.easterEgg);
      setClicks(0);
    }
  }, [clicks]);

  return (
    <footer className="py-10 text-center">
      <p className="text-sm text-muted-foreground font-body">
        {FOOTER.text}{" "}
        <button
          onClick={handleHeartClick}
          className="inline-block transition-transform duration-200 hover:scale-125 cursor-pointer"
          aria-label="Easter egg heart"
        >
          ❤️
        </button>
      </p>
    </footer>
  );
};

export default ValentineFooter;
