import { useState, useCallback } from "react";
import { PASSWORD } from "@/data/content";

interface Props {
  onUnlock: () => void;
}

const PasswordVault = ({ onUnlock }: Props) => {
  const [input, setInput] = useState("");
  const [error, setError] = useState(false);
  const [fading, setFading] = useState(false);

  const handleKey = useCallback(
    (key: string) => {
      if (key === "del") {
        setInput((prev) => prev.slice(0, -1));
        setError(false);
        return;
      }
      const next = input + key;
      if (next.length <= PASSWORD.length) {
        setInput(next);
        setError(false);
        if (next.length === PASSWORD.length) {
          if (next === PASSWORD) {
            setFading(true);
            setTimeout(onUnlock, 800);
          } else {
            setError(true);
            setTimeout(() => {
              setInput("");
              setError(false);
            }, 600);
          }
        }
      }
    },
    [input, onUnlock]
  );

  const keys = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "", "0", "del"];

  return (
    <div
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-background transition-opacity duration-700 ${fading ? "opacity-0" : "opacity-100"}`}
    >
      {/* Floating hearts background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(6)].map((_, i) => (
          <div
            key={i}
            className="absolute text-2xl opacity-20 animate-float-slow"
            style={{
              left: `${15 + i * 14}%`,
              top: `${10 + (i % 3) * 25}%`,
              animationDelay: `${i * 1.2}s`,
              animationDuration: `${6 + i * 1.5}s`,
            }}
          >
            ❤️
          </div>
        ))}
      </div>

      <div className="relative z-10 flex flex-col items-center gap-8 px-6">
        <div className="text-center">
          <p className="text-sm text-muted-foreground tracking-[0.3em] uppercase mb-2">
            For your eyes only
          </p>
          <h1 className="text-3xl font-display text-gradient-rose">
            Enter the Code
          </h1>
        </div>

        {/* PIN dots */}
        <div className="flex gap-3">
          {[...Array(PASSWORD.length)].map((_, i) => (
            <div
              key={i}
              className={`w-3 h-3 rounded-full transition-all duration-200 ${
                i < input.length
                  ? "bg-primary scale-110 glow-rose"
                  : "bg-muted"
              } ${error ? "animate-[shake_0.3s_ease-in-out]" : ""}`}
            />
          ))}
        </div>

        {error && (
          <p className="text-primary text-sm animate-fade-in">
            Wrong code, try again ❤️
          </p>
        )}

        {/* Keypad */}
        <div className="grid grid-cols-3 gap-3">
          {keys.map((key, i) =>
            key === "" ? (
              <div key={i} />
            ) : (
              <button
                key={i}
                className="keypad-btn"
                onClick={() => handleKey(key)}
              >
                {key === "del" ? "⌫" : key}
              </button>
            )
          )}
        </div>

        <p className="text-xs text-muted-foreground mt-4 opacity-60">
          Hint: A date you'll never forget 💕
        </p>
      </div>
    </div>
  );
};

export default PasswordVault;
