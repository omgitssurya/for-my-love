import { useState, useRef, useEffect } from "react";

const MusicButton = () => {
  const [playing, setPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    // Create audio element - user should place their audio at /assets/music.mp3
    audioRef.current = new Audio("/assets/music.mp3");
    audioRef.current.loop = true;
    audioRef.current.volume = 0.4;

    return () => {
      audioRef.current?.pause();
    };
  }, []);

  const toggle = () => {
    if (!audioRef.current) return;
    if (playing) {
      audioRef.current.pause();
    } else {
      audioRef.current.play().catch(() => {});
    }
    setPlaying(!playing);
  };

  return (
    <button
      onClick={toggle}
      className="music-btn"
      aria-label={playing ? "Pause music" : "Play music"}
    >
      <span className={`text-lg ${playing ? "animate-pulse" : ""}`}>
        {playing ? "🎵" : "🎶"}
      </span>
    </button>
  );
};

export default MusicButton;
