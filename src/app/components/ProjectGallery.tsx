import { useRef, useState, useEffect } from "react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

export type GalleryItem =
  | { type: "image"; src: string; caption?: string }
  | { type: "video"; src: string; caption?: string };

export default function ProjectGallery({ items }: { items: GalleryItem[] }) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  if (!items || items.length === 0) return null;

  const scroll = (direction: "left" | "right") => {
    if (!scrollRef.current) return;
    const amount = scrollRef.current.clientWidth * 0.8;
    scrollRef.current.scrollBy({ left: direction === "left" ? -amount : amount, behavior: "smooth" });
  };

  const closeLightbox = () => setActiveIndex(null);
  const showPrev = () => setActiveIndex((i) => (i === null ? null : (i - 1 + items.length) % items.length));
  const showNext = () => setActiveIndex((i) => (i === null ? null : (i + 1) % items.length));

  useEffect(() => {
    if (activeIndex === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") showPrev();
      if (e.key === "ArrowRight") showNext();
    };
    window.addEventListener("keydown", handleKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", handleKey);
      document.body.style.overflow = "";
    };
  }, [activeIndex]);

  const activeItem = activeIndex !== null ? items[activeIndex] : null;

  return (
    <section style={{ borderTop: "1px solid var(--pg-border)" }}>
      <div className="max-w-7xl mx-auto px-6 md:px-10 py-16">
        <div className="flex items-center justify-between mb-10">
          <p className="text-xs uppercase tracking-widest" style={{ color: "var(--pg-subtle)" }}>
            Gallery
          </p>
          <div className="flex gap-2">
            <button
              onClick={() => scroll("left")}
              className="w-9 h-9 rounded-full flex items-center justify-center transition-colors"
              style={{ border: "1px solid var(--pg-border-md)", color: "var(--pg-subtle)" }}
              aria-label="Scroll left"
            >
              ←
            </button>
            <button
              onClick={() => scroll("right")}
              className="w-9 h-9 rounded-full flex items-center justify-center transition-colors"
              style={{ border: "1px solid var(--pg-border-md)", color: "var(--pg-subtle)" }}
              aria-label="Scroll right"
            >
              →
            </button>
          </div>
        </div>

        <div
          ref={scrollRef}
          className="flex gap-4 overflow-x-auto scroll-smooth snap-x snap-mandatory pb-2"
          style={{ scrollbarWidth: "none" }}
        >
          {items.map((item, i) => (
            <button
              key={i}
              onClick={() => setActiveIndex(i)}
              className="shrink-0 w-[80%] sm:w-[60%] md:w-[45%] lg:w-[38%] snap-start rounded-xl overflow-hidden text-left cursor-zoom-in group"
              style={{ border: "1px solid var(--pg-border)", background: "var(--pg-surface)" }}
            >
              <div className="aspect-video relative">
                {item.type === "image" ? (
                  <ImageWithFallback
                    src={item.src}
                    alt={item.caption || `Gallery item ${i + 1}`}
                    className="size-full object-cover group-hover:opacity-80 transition-opacity"
                  />
                ) : (
                  <video
                    src={item.src}
                    className="size-full object-cover pointer-events-none group-hover:opacity-80 transition-opacity"
                    preload="metadata"
                    muted
                  />
                )}
              </div>
              {item.caption && (
                <p className="text-sm px-4 py-3" style={{ color: "var(--pg-subtle)" }}>
                  {item.caption}
                </p>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {activeItem && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-10"
          style={{ background: "rgba(0,0,0,0.96)" }}
          onClick={closeLightbox}
        >
          <button
            onClick={closeLightbox}
            className="absolute top-5 right-5 w-10 h-10 rounded-full border border-white/20 text-white hover:bg-white hover:text-black transition-all flex items-center justify-center text-lg"
            aria-label="Close"
          >
            ✕
          </button>

          {items.length > 1 && (
            <>
              <button
                onClick={(e) => { e.stopPropagation(); showPrev(); }}
                className="absolute left-3 md:left-8 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full border border-white/20 text-white hover:bg-white hover:text-black transition-all flex items-center justify-center text-xl"
              >←</button>
              <button
                onClick={(e) => { e.stopPropagation(); showNext(); }}
                className="absolute right-3 md:right-8 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full border border-white/20 text-white hover:bg-white hover:text-black transition-all flex items-center justify-center text-xl"
              >→</button>
            </>
          )}

          <div
            className="max-w-6xl w-full max-h-[85vh] flex flex-col items-center gap-4"
            onClick={(e) => e.stopPropagation()}
          >
            {activeItem.type === "image" ? (
              <ImageWithFallback
                src={activeItem.src}
                alt={activeItem.caption || "Gallery image"}
                className="max-w-full max-h-[75vh] object-contain rounded-lg"
              />
            ) : (
              <video
                src={activeItem.src}
                controls
                autoPlay
                className="max-w-full max-h-[75vh] object-contain rounded-lg"
              />
            )}
            {activeItem.caption && (
              <p className="text-zinc-400 text-sm text-center">{activeItem.caption}</p>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
