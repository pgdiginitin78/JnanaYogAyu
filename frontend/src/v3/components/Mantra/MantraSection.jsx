import { useRef, useState } from "react";
import { motion, useMotionValueEvent, useScroll } from "framer-motion";
import waveHazeImg from "../../../assets/images/home/section-two/elegant-cream-and-gold-wave-haze.webp";

const MANTRA_STANZAS = [
  "Rooted in the local. Aligned with the seasons. Shaped by the region.",
  "Original in essence. Natural in living. Global in vision.",
  "Enhanced by technology. Celebrating diversity. Rising above inequality.",
];

function MantraSection() {
  const sectionRef = useRef(null);
  const [scrollProgress, setScrollProgress] = useState(0);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start 85%", "center 42%"],
  });

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    const clamped = Math.min(Math.max(latest, 0), 1);
    setScrollProgress((prev) =>
      Math.abs(clamped - prev) >= 0.015 || clamped === 0 || clamped === 1
        ? clamped
        : prev,
    );
  });

  const finaleActive = scrollProgress >= 0.62;

  return (
    <section
      ref={sectionRef}
      aria-label="JYA Mantra"
      className="relative isolate overflow-hidden border-y border-[#EDE5D5] bg-gradient-to-b from-white via-[#FCF6E8] to-[#FDFBF7] py-20 sm:py-28 lg:py-12 px-6 sm:px-10 lg:px-16"
    >
      {/* Delicate Warm Silk Wave Backdrop (no dark/green overlay) */}
      <img
        src={waveHazeImg}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center opacity-25 mix-blend-multiply"
      />

      {/* Soft Sunlit Champagne Halo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-80 w-[min(44rem,92vw)] rounded-full bg-[#C9A45C]/15 blur-3xl"
      />

      {/* Top & Bottom Burnished Gold Hairlines */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-0.5 bg-gradient-to-r from-transparent via-[#C9A45C]/65 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[#C9A45C]/40 to-transparent"
      />

      <div className="relative z-10 mx-auto max-w-5xl text-center">
        {/* Sacred Eyebrow */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{ duration: 0.45, ease: "easeOut" }}
          className="inline-flex items-center gap-3 rounded-full border border-[#C9A45C]/45 bg-white/85 px-5 py-1.5 text-[11px] font-bold uppercase tracking-[0.28em] text-[#8b6534] shadow-sm backdrop-blur-sm"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-[#C9A45C]" />
          <span>JYA Mantra</span>
          <span className="h-1.5 w-1.5 rounded-full bg-[#C9A45C]" />
        </motion.div>

        {/* Scroll-Illuminated Kinetic Editorial Stanzas */}
        <div className="mt-10 sm:mt-12 space-y-6 sm:space-y-8">
          {MANTRA_STANZAS.map((line, index) => {
            const threshold = index * 0.2;
            const isLit = scrollProgress >= threshold;

            return (
              <motion.p
                key={line}
                initial={{ opacity: 0.35, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.25 }}
                transition={{
                  duration: 0.55,
                  delay: index * 0.08,
                  ease: "easeOut",
                }}
                className={`font-serif text-xl sm:text-3xl lg:text-[2.15rem] font-normal leading-[1.45] tracking-tight transition-colors duration-700 ${
                  isLit ? "text-[#0f3d26]" : "text-[#0f3d26]/35"
                }`}
              >
                {line}
              </motion.p>
            );
          })}
        </div>

        {/* Expanding Gold Breath Divider */}
        <div
          aria-hidden="true"
          className={`mx-auto my-10 sm:my-12 h-px transition-all duration-700 bg-gradient-to-r from-transparent via-[#C9A45C] to-transparent ${
            finaleActive ? "w-44 sm:w-64 opacity-100" : "w-16 opacity-40"
          }`}
        />

        {/* Grand Oneness Statement & Attribution */}
        <motion.div
          initial={{ opacity: 0.4, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.25 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <p
            className={`font-serif text-2xl sm:text-4xl lg:text-[2.65rem] font-bold leading-snug tracking-tight bg-gradient-to-r from-[#0f3d26] via-[#8b6534] to-[#C9A45C] bg-clip-text text-transparent transition-opacity duration-700 ${
              finaleActive ? "opacity-100" : "opacity-65"
            }`}
          >
            One Universe One Community One Family One Life.
          </p>

          <p className="mt-6 font-sans text-xs sm:text-sm font-bold uppercase tracking-[0.24em] text-[#8b6534]">
            Vaidya Santosh SuryaWans
          </p>
        </motion.div>
      </div>
    </section>
  );
}

export default MantraSection;
