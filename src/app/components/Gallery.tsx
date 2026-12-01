import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { ResponsiveImg } from "./ResponsiveImg";

export type GalleryImage = { src: string; alt?: string; position?: string };

const FADE_X = "linear-gradient(to right, transparent 0, rgba(0,0,0,0.55) 2.2%, #000 5.5%, #000 94.5%, rgba(0,0,0,0.55) 97.8%, transparent 100%)";
const FADE_Y = "linear-gradient(to bottom, transparent 0, rgba(0,0,0,0.55) 2.6%, #000 6.5%, #000 93.5%, rgba(0,0,0,0.55) 97.4%, transparent 100%)";
const FADE_MASK = `${FADE_X}, ${FADE_Y}`;

/**
 * Photo gallery for the Business page: one large photo with a soft faded edge, prev/next arrows,
 * a thumbnail strip underneath (click to switch), swipe, keyboard arrows and a gentle autoplay
 * that pauses on hover / focus / touch and is off for "reduce motion".
 */
export function Gallery({ images, aspect = "16 / 11", interval = 5200 }: { images: GalleryImage[]; aspect?: string; interval?: number }) {
  const list = images.filter((i) => i.src);
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduced = useReducedMotion();
  const thumbs = useRef<HTMLDivElement>(null);
  const startX = useRef<number | null>(null);
  const n = list.length;

  const go = useCallback((to: number) => setIndex(((to % n) + n) % n), [n]);

  // autoplay (restarts after every change, so a manual switch gets a full interval)
  useEffect(() => {
    if (n < 2 || paused || reduced) return;
    const t = window.setTimeout(() => go(index + 1), interval);
    return () => window.clearTimeout(t);
  }, [index, n, paused, reduced, interval, go]);

  // keep the active thumbnail centred inside the strip (without scrolling the page)
  useEffect(() => {
    const box = thumbs.current;
    const el = box?.children[index] as HTMLElement | undefined;
    if (box && el) box.scrollTo({ left: el.offsetLeft - (box.clientWidth - el.clientWidth) / 2, behavior: "smooth" });
  }, [index]);

  // warm the next photo so the cross-fade never shows a blank frame
  useEffect(() => {
    if (n > 1) new Image().src = list[(index + 1) % n].src;
  }, [index, n, list]);

  if (!n) return null;
  const cur = list[index];

  return (
    <motion.div
      className="ng-bz-img ng-gal"
      data-fixed="1"
      initial={{ opacity: 0, scale: 0.97 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7 }}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={(e) => { if ((e.target as HTMLElement).matches(":focus-visible")) setPaused(true); }}
      onBlurCapture={() => setPaused(false)}
    >
      <div
        className="ng-gal-main"
        style={{ aspectRatio: aspect }}
        tabIndex={0}
        role="group"
        aria-roledescription="галерея"
        aria-label={`Фото ${index + 1} из ${n}`}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") { e.preventDefault(); go(index + 1); }
          if (e.key === "ArrowLeft") { e.preventDefault(); go(index - 1); }
        }}
        onPointerDown={(e) => { startX.current = e.clientX; if (e.pointerType !== "mouse") setPaused(true); }}
        onPointerUp={(e) => {
          if (startX.current !== null) {
            const dx = e.clientX - startX.current;
            if (Math.abs(dx) > 45) go(index + (dx < 0 ? 1 : -1));
          }
          startX.current = null;
          if (e.pointerType !== "mouse") window.setTimeout(() => setPaused(false), 4000);
        }}
      >
        <div aria-hidden className="ng-gal-glow" />
        <div className="ng-gal-clip" style={{ WebkitMaskImage: FADE_MASK, maskImage: FADE_MASK, WebkitMaskComposite: "source-in", maskComposite: "intersect" }}>
          <AnimatePresence initial={false}>
            <motion.div
              key={index}
              className="ng-gal-slide"
              initial={{ opacity: 0, scale: 1.05 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: reduced ? 0 : 0.7, ease: [0.22, 1, 0.36, 1] }}
            >
              <ResponsiveImg src={cur.src} alt={cur.alt ?? ""} sizes="(max-width: 1024px) 100vw, 56vw" draggable={false} style={{ objectPosition: cur.position ?? "center" }} />
            </motion.div>
          </AnimatePresence>
          <div className="ng-gal-shade" />
        </div>

        {n > 1 && (
          <>
            <button type="button" className="ng-gal-arrow ng-gal-prev" aria-label="Предыдущее фото" onClick={() => go(index - 1)}><ChevronLeft size={22} /></button>
            <button type="button" className="ng-gal-arrow ng-gal-next" aria-label="Следующее фото" onClick={() => go(index + 1)}><ChevronRight size={22} /></button>
            <div className="ng-gal-count" aria-hidden>{index + 1} / {n}</div>
          </>
        )}
      </div>

      {n > 1 && (
        <div ref={thumbs} className="ng-gal-thumbs" role="tablist" aria-label="Миниатюры">
          {list.map((img, i) => (
            <button
              key={img.src + i}
              type="button"
              role="tab"
              aria-selected={i === index}
              aria-label={`Фото ${i + 1}`}
              className={`ng-gal-thumb ${i === index ? "is-active" : ""}`}
              onClick={() => go(i)}
            >
              <ResponsiveImg src={img.src} alt="" sizes="120px" draggable={false} style={{ objectPosition: img.position ?? "center" }} />
            </button>
          ))}
        </div>
      )}
    </motion.div>
  );
}
