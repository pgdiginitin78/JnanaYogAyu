import { motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { cn } from "../../lib/utils";

const GLOW_COLOR_MAP = {
  gold: "from-white via-[#FCEBB6] to-[#C9A45C]",
  green: "from-white via-[#6EE7B7] to-[#10B981]",
  blue: "from-white via-[#93C5FD] to-[#3B82F6]",
  purple: "from-white via-[#E9D5FF] to-[#A855F7]",
  orange: "from-white via-[#FDE68A] to-[#F59E0B]",
};

const INNER_GLOW_MAP = {
  gold: "from-[#FCEBB6]/30 via-[#E3C07A]/18 to-transparent",
  green: "from-[#6EE7B7]/30 via-[#10B981]/18 to-transparent",
  blue: "from-[#93C5FD]/30 via-[#3B82F6]/18 to-transparent",
  purple: "from-[#E9D5FF]/30 via-[#A855F7]/18 to-transparent",
  orange: "from-[#FDE68A]/30 via-[#F59E0B]/18 to-transparent",
};

const SIZE_MAP = {
  sm: "w-48 h-64",
  md: "w-64 h-80",
  lg: "w-80 h-96",
};

/**
 * GlowCard (JSX + Tailwind CSS + Framer Motion)
 *
 * Interactive spotlight card with global pointer-tracking border illumination
 * and surface glow, built purely with Tailwind CSS utilities.
 */
export function GlowCard({
  children,
  className = "",
  innerClassName = "",
  glowColor = "gold",
  size = "md",
  customSize = false,
}) {
  const cardRef = useRef(null);
  const [pointer, setPointer] = useState({
    x: 0,
    y: 0,
    near: false,
    inside: false,
  });

  useEffect(() => {
    const syncPointer = (e) => {
      if (!cardRef.current) return;
      const rect = cardRef.current.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      const inside = x >= 0 && x <= rect.width && y >= 0 && y <= rect.height;
      const margin = 180;
      const near =
        x >= -margin &&
        x <= rect.width + margin &&
        y >= -margin &&
        y <= rect.height + margin;

      setPointer({ x, y, near, inside });
    };

    document.addEventListener("pointermove", syncPointer, { passive: true });
    return () => document.removeEventListener("pointermove", syncPointer);
  }, []);

  const borderGradient = GLOW_COLOR_MAP[glowColor] || GLOW_COLOR_MAP.gold;
  const innerSpot = INNER_GLOW_MAP[glowColor] || INNER_GLOW_MAP.gold;

  return (
    <div
      ref={cardRef}
      className={cn(
        "group relative overflow-hidden rounded-[26px] p-[2.5px] bg-gradient-to-br from-[#C9A45C]/45 via-white/15 to-[#34D399]/35 shadow-[0_20px_50px_rgba(7,30,20,0.24)] transition-transform duration-300 hover:-translate-y-1",
        !customSize && `${SIZE_MAP[size] || SIZE_MAP.md} aspect-[3/4]`,
        className,
      )}
    >
      {/* Pointer-tracking border spotlight (illuminates when cursor is near or over the card) */}
      <motion.div
        aria-hidden="true"
        animate={{
          x: pointer.x - 104,
          y: pointer.y - 104,
          opacity: pointer.near ? 1 : 0,
        }}
        transition={{ type: "tween", duration: 0.08, ease: "linear" }}
        className={cn(
          "pointer-events-none absolute top-0 left-0 h-52 w-52 rounded-full bg-gradient-to-br blur-md",
          borderGradient,
        )}
      />

      {/* Inner card surface */}
      <div
        className={cn(
          "relative z-10 flex h-full w-full flex-col justify-between overflow-hidden rounded-[23.5px] bg-gradient-to-br from-[#082417] via-[#0B331E] to-[#061A10] p-6 text-[#FAF5E8] backdrop-blur-md",
          innerClassName,
        )}
      >
        {/* Subtle static top-right ambient sheen */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-16 -right-16 h-40 w-40 rounded-full bg-[#E3C07A]/15 blur-2xl"
        />

        {/* Pointer-tracking inner surface spotlight */}
        <motion.div
          aria-hidden="true"
          animate={{
            x: pointer.x - 128,
            y: pointer.y - 128,
            opacity: pointer.inside ? 1 : 0,
          }}
          transition={{ type: "tween", duration: 0.08, ease: "linear" }}
          className={cn(
            "pointer-events-none absolute top-0 left-0 h-64 w-64 rounded-full bg-gradient-to-br blur-xl",
            innerSpot,
          )}
        />

        <div className="relative z-10 flex h-full flex-col justify-between">
          {children}
        </div>
      </div>
    </div>
  );
}

export default GlowCard;
