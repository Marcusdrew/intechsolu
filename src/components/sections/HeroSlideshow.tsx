import { useEffect, useState } from "react";
import { Pause, Play } from "lucide-react";

type Slide = { src: string; alt: string };

export function HeroSlideshow({ images, interval = 5000 }: { images: Slide[]; interval?: number }) {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    setPlaying(!window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  useEffect(() => {
    if (!playing) return;
    const id = setInterval(() => setIndex((i) => (i + 1) % images.length), interval);
    return () => clearInterval(id);
  }, [playing, images.length, interval]);

  return (
    <>
      {images.map((img, i) => (
        <img
          key={img.src}
          src={img.src}
          alt={i === index ? img.alt : ""}
          aria-hidden={i !== index}
          loading={i === 0 ? "eager" : "lazy"}
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-[1500ms] ${
            i === index ? "opacity-100" : "opacity-0"
          }`}
          style={{ transition: "opacity 1.5s ease" }}
        />
      ))}
      <div className="absolute bottom-8 right-6 z-20 flex items-center gap-3 md:right-10">
        <div className="flex gap-1.5">
          {images.map((img, i) => (
            <button
              key={img.src}
              type="button"
              aria-label={`Afficher la photo ${i + 1}`}
              onClick={() => {
                setIndex(i);
                setPlaying(false);
              }}
              className={`h-1.5 rounded-full transition-all ${i === index ? "w-6 bg-gold" : "w-1.5 bg-background/40"}`}
            />
          ))}
        </div>
        <button
          type="button"
          onClick={() => setPlaying((p) => !p)}
          aria-label={playing ? "Mettre les photos en pause" : "Relancer les photos"}
          className="flex h-8 w-8 items-center justify-center rounded-full border border-background/30 text-background/80 hover:bg-background/10"
        >
          {playing ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
        </button>
      </div>
    </>
  );
}
