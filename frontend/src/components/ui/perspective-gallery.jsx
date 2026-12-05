import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { cn } from "../../lib/utils";

const PIXELS_PER_CARD = 68;

/**
 * PerspectiveGallery — Adapted from the 21st.dev Perspective Gallery component
 * (`perspective-gallery.jsx`) for pure React JS + Tailwind CSS, with smooth
 * hover-delta index scrolling (proportional mouse travel + gentle edge glide)
 * and frame-rate-independent damped 3D transitions.
 */
export function PerspectiveGallery({
  title = "One disease. One camp.",
  accentTitle = "One package. Complete guidance.",
  description = "Move pointer smoothly across the cards, click any card, or use the arrows to explore all clinical packages.",
  items = [],
  onEnquire,
  className,
}) {
  const [active, setActive] = useState(() =>
    items.length > 2 ? Math.min(2, Math.floor(items.length / 2)) : 0
  );
  const stageRef = useRef(null);
  const posRef = useRef(active);
  const targetRef = useRef(active);
  const cardsRef = useRef([]);
  const touchStartX = useRef(null);
  const lastMouseXRef = useRef(null);
  const accumDxRef = useRef(0);
  const edgeIntervalRef = useRef(null);
  const edgeDelayRef = useRef(null);
  const edgeDirectionRef = useRef(0);

  const clampIndex = useCallback(
    (n) => Math.max(0, Math.min(Math.max(0, items.length - 1), n)),
    [items.length]
  );

  const stopEdgeGlide = useCallback(() => {
    edgeDirectionRef.current = 0;
    if (edgeDelayRef.current) {
      clearTimeout(edgeDelayRef.current);
      edgeDelayRef.current = null;
    }
    if (edgeIntervalRef.current) {
      clearInterval(edgeIntervalRef.current);
      edgeIntervalRef.current = null;
    }
  }, []);

  const startEdgeGlide = useCallback(
    (direction) => {
      if (edgeDirectionRef.current === direction) return;
      stopEdgeGlide();
      edgeDirectionRef.current = direction;

      const stepOnce = () => {
        setActive((prev) => clampIndex(prev + direction));
      };

      edgeDelayRef.current = setTimeout(() => {
        if (edgeDirectionRef.current !== direction) return;
        stepOnce();
        edgeIntervalRef.current = setInterval(stepOnce, 460);
      }, 140);
    },
    [clampIndex, stopEdgeGlide]
  );

  useEffect(() => {
    targetRef.current = active;
  }, [active]);

  useEffect(() => {
    return () => {
      stopEdgeGlide();
    };
  }, [stopEdgeGlide]);

  useEffect(() => {
    const reduce =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    let lastTime = performance.now();

    const loop = (now) => {
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;

      const diff = targetRef.current - posRef.current;
      const factor = reduce ? 1 : 1 - Math.exp(-6.5 * dt);
      let step = diff * factor;

      // Cap peak slew speed so fast cursor sweeps still glide serenely card-by-card
      if (!reduce) {
        const maxStep = 8 * dt;
        step = Math.max(-maxStep, Math.min(maxStep, step));
      }

      posRef.current += step;

      const w = Math.min(
        290,
        (stageRef.current?.clientWidth ?? 900) * 0.44
      );

      cardsRef.current.forEach((el, i) => {
        if (!el) return;
        const d = i - posRef.current;
        const a = Math.min(Math.abs(d), 3.4);
        const rotateDeg =
          Math.max(-1, Math.min(1, -d)) * Math.min(a, 1.45) * 34;

        el.style.transform = `translate3d(${d * w * 0.72}px, 0, ${-a * 110}px) rotateY(${rotateDeg}deg) scale(${1 - a * 0.045})`;
        el.style.opacity = String(Math.max(0.08, 1 - Math.min(a / 3.2, 0.92)));
        el.style.zIndex = String(100 - Math.round(a * 10));
      });

      raf = requestAnimationFrame(loop);
    };

    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [items.length]);

  if (!items || items.length === 0) return null;

  const currentItem = items[active] || items[0];

  return (
    <section
      id="camps"
      aria-roledescription="carousel"
      aria-label="23 Patient Camp Packages"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") setActive((a) => clampIndex(a + 1));
        if (e.key === "ArrowLeft") setActive((a) => clampIndex(a - 1));
      }}
      className={cn(
        "relative flex w-full flex-col items-center justify-center overflow-hidden border-t border-[#EDE5D5] bg-[#FAF5E8] px-4 py-5 text-[#0f3d26] outline-none sm:px-6 lg:px-12 lg:py-6 focus-visible:ring-2 focus-visible:ring-[#C9A45C] focus-visible:ring-inset",
        className
      )}
    >
      {/* Top Editorial Header matching JYA V3 Home */}
      <div className="mx-auto w-full  grid gap-6  lg:items-end">
        <div className="lg:col-span-8">
        
          <h2 className="mt-4 font-serif text-3xl lg:text-4xl  font-bold leading-[1.04]">
            {title}
            <br />
            <span className="italic font-normal text-[#8b6534]">
              {accentTitle}
            </span>
          </h2>
          <p className="mt-3  text-xs sm:text-sm text-[#0f3d26]/75">
            {description}
          </p>
        </div>

  
      </div>

      {/* 3D Perspective Gallery Stage */}
      <div
        ref={stageRef}
        onPointerEnter={(e) => {
          if (e.pointerType !== "mouse") return;
          lastMouseXRef.current = e.clientX;
          accumDxRef.current = 0;
        }}
        onPointerMove={(e) => {
          if (e.pointerType !== "mouse" || items.length < 2) return;
          const r = e.currentTarget.getBoundingClientRect();
          const ratio = (e.clientX - r.left) / r.width;

          if (ratio < 0.09) {
            startEdgeGlide(-1);
          } else if (ratio > 0.91) {
            startEdgeGlide(1);
          } else {
            stopEdgeGlide();
          }

          if (lastMouseXRef.current === null) {
            lastMouseXRef.current = e.clientX;
            accumDxRef.current = 0;
            return;
          }

          const dx = e.clientX - lastMouseXRef.current;
          lastMouseXRef.current = e.clientX;
          accumDxRef.current += dx;

          if (Math.abs(accumDxRef.current) >= PIXELS_PER_CARD) {
            const steps = Math.trunc(accumDxRef.current / PIXELS_PER_CARD);
            accumDxRef.current -= steps * PIXELS_PER_CARD;
            setActive((prev) => clampIndex(prev + steps));
          }
        }}
        onPointerLeave={() => {
          stopEdgeGlide();
          lastMouseXRef.current = null;
          accumDxRef.current = 0;
        }}
        onTouchStart={(e) => {
          touchStartX.current = e.touches[0]?.clientX ?? null;
        }}
        onTouchEnd={(e) => {
          if (touchStartX.current === null) return;
          const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
          const delta = touchStartX.current - endX;
          if (Math.abs(delta) > 36) {
            setActive((a) => clampIndex(delta > 0 ? a + 1 : a - 1));
          }
          touchStartX.current = null;
        }}
        className="relative mt-12 h-[350px] sm:h-[400px] w-full max-w-6xl touch-pan-y [perspective:1400px] [transform-style:preserve-3d]"
      >
        {items.map((it, i) => {
          const isCurrent = i === active;
          return (
            <div
              key={it.num || it.title}
              ref={(el) => {
                cardsRef.current[i] = el;
              }}
              className="group absolute left-1/2 top-0 h-full w-[min(17rem,62vw)] -ml-[min(8.5rem,31vw)] will-change-transform"
            >
              <button
                type="button"
                aria-label={`Camp ${it.num}: ${it.title}, ${it.focus}`}
                aria-current={isCurrent}
                onClick={() => {
                  stopEdgeGlide();
                  accumDxRef.current = 0;
                  setActive(i);
                }}
                className={cn(
                  "relative block size-full overflow-hidden rounded-[1.5rem] border text-left transition-shadow duration-300 outline-none focus-visible:ring-2 focus-visible:ring-[#C9A45C]",
                  isCurrent
                    ? "border-[#C9A45C] shadow-[0_28px_70px_rgba(7,30,20,0.38)]"
                    : "border-[#EDE5D5] shadow-xl shadow-[#071E14]/20"
                )}
              >
                {it.image && (
                  <img
                    src={it.image}
                    alt={`${it.title} - ${it.focus}`}
                    draggable={false}
                    className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                )}

                {/* Botanical Emerald Scrim for Crisp Text Contrast */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#071E14] via-[#071E14]/55 to-transparent"
                />

         

                {/* Bottom Card Title & Focus */}
                <span
                  className={cn(
                    "absolute inset-x-0 bottom-0 p-5 pt-12 text-white transition-all duration-300",
                    isCurrent && "pb-16"
                  )}
                >
                  <span className="block font-serif text-xl sm:text-2xl font-bold leading-snug tracking-tight">
                    {it.title}
                  </span>
                  <span className="mt-1 block text-xs font-medium text-[#E7D7B5]">
                    {it.focus}
                  </span>
                </span>
              </button>

       
            </div>
          );
        })}
      </div>

      {/* Controls & Synchronized Active Package Enquiry Bar */}
      <div className="mt-10 mx-auto w-full max-w-4xl flex flex-col sm:flex-row items-center justify-between gap-5 rounded-3xl border border-[#EDE5D5] bg-white px-6 py-4 shadow-sm">
        <div className="flex items-center gap-3">
          <button
            type="button"
            aria-label="Previous camp package"
            onClick={() => setActive((a) => clampIndex(a - 1))}
            disabled={active === 0}
            className="grid h-10 w-10 place-items-center rounded-full border border-[#EDE5D5] text-[#0f3d26] transition-colors hover:bg-[#0f3d26] hover:text-[#FAF5E8] disabled:opacity-35"
          >
            <ArrowLeft className="h-4 w-4" />
          </button>

          <p
            className="min-w-[4.5rem] text-center font-mono text-xs font-bold tabular-nums text-[#8b6534]"
            aria-live="polite"
          >
            {String(active + 1).padStart(2, "0")} /{" "}
            {String(items.length).padStart(2, "0")}
          </p>

          <button
            type="button"
            aria-label="Next camp package"
            onClick={() => setActive((a) => clampIndex(a + 1))}
            disabled={active === items.length - 1}
            className="grid h-10 w-10 place-items-center rounded-full border border-[#EDE5D5] text-[#0f3d26] transition-colors hover:bg-[#0f3d26] hover:text-[#FAF5E8] disabled:opacity-35"
          >
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>

        <div className="text-center sm:text-left">
       
          <p className="font-serif text-lg sm:text-xl font-bold text-[#0f3d26]">
            {currentItem.title}{" "}
            <span className="font-sans text-xs font-semibold text-[#0f3d26]/70">
              — {currentItem.focus}
            </span>
          </p>
        </div>

        <button
          type="button"
          onClick={() =>
            onEnquire?.(`Patient Camp No.${currentItem.num}: ${currentItem.title}`)
          }
          className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#0f3d26] px-6 py-3 text-xs font-bold uppercase tracking-wider text-[#FAF5E8] transition-colors hover:bg-[#1a5c3a]"
        >
          <span>Enquire package</span>
          <ArrowRight className="h-3.5 w-3.5 text-[#C9A45C]" />
        </button>
      </div>

    </section>
  );
}
