import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, ArrowUpRight, Sparkles } from "lucide-react";

const FAN_GEOMETRY = [
  { tilt: -7, drop: 26 },
  { tilt: -3.5, drop: 10 },
  { tilt: 0, drop: 0 },
  { tilt: 3.5, drop: 10 },
  { tilt: 7, drop: 26 },
];

/**
 * AnimatedLeadershipDeck — Inspired by 21st.dev interactive Team Fan & spatial
 * editorial showcase: tactile fanned portrait cards with spring-physics lift paired
 * with a live-synced architectural dossier below.
 */
export default function AnimatedLeadershipDeck({
  members = [],
  activeIndex,
  onActiveChange,
}) {
  const [uncontrolledIndex, setUncontrolledIndex] = useState(0);
  const safeLen = Math.max(members.length, 1);
  const active =
    activeIndex !== undefined
      ? ((activeIndex % safeLen) + safeLen) % safeLen
      : uncontrolledIndex % safeLen;

  const selectIndex = (nextIndex) => {
    const wrapped = ((nextIndex % safeLen) + safeLen) % safeLen;
    if (activeIndex === undefined) setUncontrolledIndex(wrapped);
    onActiveChange?.(wrapped);
  };

  if (members.length === 0) return null;

  const current = members[active] || members[0];
  const CurrentIcon = current.icon;

  return (
    <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-12 py-16 sm:py-24 space-y-14">
      {/* Header Band */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <div className="space-y-3 max-w-2xl">
          <span className="inline-flex items-center gap-2.5 text-[11px] font-bold uppercase tracking-[0.26em] text-[#8b6534]">
            <span className="h-px w-7 bg-[#C9A45C]" />
            <span>01–05 · Leadership Sequence</span>
          </span>
          <h2 className="font-serif text-3xl sm:text-5xl font-bold text-[#1A1815] tracking-tight leading-[1.06]">
            The Minds Guiding{" "}
            <span className="italic font-normal text-[#0f3d26]">
              JnanaYogAyu
            </span>
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <span className="rounded-full border border-[#E6DEC8] bg-white px-4 py-1.5 font-mono text-xs font-semibold text-[#8b6534]">
            0{active + 1} / 0{members.length}
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => selectIndex(active - 1)}
              aria-label="Previous leader"
              className="group/btn flex h-11 w-11 items-center justify-center rounded-full border border-[#E6DEC8] bg-white text-[#1A1815] shadow-sm hover:border-[#0f3d26] hover:bg-[#0f3d26] hover:text-white transition-colors"
            >
              <ArrowLeft className="h-4 w-4 transition-transform group-hover/btn:-translate-x-0.5" />
            </button>
            <button
              type="button"
              onClick={() => selectIndex(active + 1)}
              aria-label="Next leader"
              className="group/btn flex h-11 w-11 items-center justify-center rounded-full border border-[#E6DEC8] bg-white text-[#1A1815] shadow-sm hover:border-[#0f3d26] hover:bg-[#0f3d26] hover:text-white transition-colors"
            >
              <ArrowRight className="h-4 w-4 transition-transform group-hover/btn:translate-x-0.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Interactive Tactile Team Fan Stage (Desktop Arch / Mobile Horizontal Scroll) */}
      <div className="relative">
        <div className="flex lg:justify-center items-end gap-4 lg:gap-0 overflow-x-auto lg:overflow-visible pt-10 pb-12 px-2 snap-x snap-mandatory">
          {members.map((member, index) => {
            const isActive = index === active;
            const geo = FAN_GEOMETRY[index % FAN_GEOMETRY.length];
            const distance = Math.abs(index - active);

            return (
              <motion.button
                key={member.id || member.name}
                type="button"
                onMouseEnter={() => selectIndex(index)}
                onFocus={() => selectIndex(index)}
                onClick={() => selectIndex(index)}
                aria-pressed={isActive}
                initial={{ opacity: 0.9, y: 12 }}
                animate={{
                  opacity: 1,
                  rotate: isActive ? 0 : geo.tilt,
                  y: isActive ? -22 : geo.drop,
                  scale: isActive ? 1.06 : distance === 1 ? 0.96 : 0.92,
                }}
                whileHover={{
                  y: -24,
                  rotate: 0,
                  scale: 1.06,
                }}
                transition={{
                  type: "spring",
                  stiffness: 260,
                  damping: 22,
                  mass: 0.8,
                }}
                className={`group relative shrink-0 snap-center w-[240px] sm:w-[255px] lg:w-[240px] xl:w-[260px] lg:-mx-3 first:lg:ml-0 last:lg:mr-0 text-left rounded-[1.85rem] bg-white p-2.5 border transition-[border-color,box-shadow] duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#C9A45C] ${
                  isActive
                    ? "z-40 border-[#C9A45C] shadow-[0_28px_65px_rgba(26,24,21,0.16)]"
                    : distance === 1
                      ? "z-30 border-[#E6DEC8] shadow-[0_14px_35px_rgba(26,24,21,0.08)]"
                      : "z-20 border-[#E6DEC8] shadow-[0_10px_25px_rgba(26,24,21,0.06)]"
                }`}
              >
                <div className="relative aspect-[3/4] w-full overflow-hidden rounded-[1.35rem] bg-[#F5EFE4]">
                  <img
                    src={member.image}
                    alt={member.name}
                    draggable={false}
                    className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                  />

                  {/* Top Index & Monogram */}
                  <div className="absolute inset-x-3 top-3 flex items-center justify-between">
                    <span
                      className={`rounded-full px-2.5 py-0.5 font-mono text-[10px] font-bold tracking-[0.18em] backdrop-blur-md transition-colors ${
                        isActive
                          ? "bg-[#0f3d26] text-white"
                          : "bg-white/90 text-[#1A1815]"
                      }`}
                    >
                      0{index + 1}
                    </span>

                    <span className="flex h-8 w-8 items-center justify-center rounded-full border border-[#E6DEC8] bg-white/95 font-serif text-xs font-bold text-[#0f3d26] shadow-sm">
                      {member.initials}
                    </span>
                  </div>

                  {/* Crisp Warm Alabaster Caption Pill (Zero dark green veil) */}
                  <div
                    className={`absolute inset-x-2.5 bottom-2.5 rounded-2xl border p-3 backdrop-blur-md transition-colors ${
                      isActive
                        ? "border-[#C9A45C]/60 bg-white/95"
                        : "border-[#E6DEC8]/90 bg-white/90"
                    }`}
                  >
                    <p className="text-[9px] font-bold uppercase tracking-[0.16em] text-[#8b6534] truncate">
                      {member.pillarTag}
                    </p>
                    <h3 className="mt-0.5 font-serif text-sm sm:text-base font-bold text-[#1A1815] leading-snug truncate">
                      {member.name}
                    </h3>
                    <p className="text-[11px] font-medium text-[#1A1815]/65 truncate">
                      {member.credentials}
                    </p>
                  </div>
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* Synchronized Architectural Dossier Spotlight Bar */}
      <div className="rounded-[2rem] border border-[#E6DEC8] bg-white p-6 sm:p-10 shadow-[0_20px_55px_rgba(26,24,21,0.05)]">
        {/* Sequence Navigation Track */}
        <div className="flex flex-wrap items-center gap-2 border-b border-[#EFE8D8] pb-5 mb-6">
          {members.map((member, idx) => {
            const selected = idx === active;
            return (
              <button
                key={member.id || member.name}
                type="button"
                onClick={() => selectIndex(idx)}
                className={`relative rounded-full px-4 py-1.5 text-xs font-bold tracking-wide transition-colors ${
                  selected
                    ? "text-white"
                    : "text-[#1A1815]/70 hover:bg-[#FAF7F0] hover:text-[#1A1815]"
                }`}
              >
                {selected && (
                  <motion.span
                    layoutId="leaderFanTabPill"
                    transition={{ type: "spring", stiffness: 360, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-[#0f3d26]"
                  />
                )}
                <span className="relative z-10 flex items-center gap-1.5">
                  <span className="font-mono text-[10px] opacity-80">
                    0{idx + 1}
                  </span>
                  <span>{member.name}</span>
                </span>
              </button>
            );
          })}
        </div>

        {/* Active Leader Editorial Dossier Content */}
        <AnimatePresence mode="wait">
          <motion.div
            key={current.id || current.name}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.24, ease: "easeOut" }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start"
          >
            <div className="lg:col-span-5 space-y-3">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#E6DEC8] bg-[#FAF7F0] px-3.5 py-1 text-[10px] font-bold uppercase tracking-[0.2em] text-[#8b6534]">
                <Sparkles className="h-3 w-3 text-[#C9A45C]" />
                <span>Sequence 0{active + 1} · {current.pillarTag}</span>
              </div>

              <div className="flex items-start gap-3.5 pt-1">
                {CurrentIcon && (
                  <span className="mt-1 flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-[#E6DEC8] bg-[#FAF7F0] text-[#0f3d26]">
                    <CurrentIcon className="h-5 w-5" aria-hidden="true" />
                  </span>
                )}
                <div>
                  <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#1A1815] leading-tight">
                    {current.name}
                  </h3>
                  <p className="mt-1 text-xs sm:text-sm font-semibold text-[#8b6534]">
                    {current.role}
                  </p>
                  <p className="mt-0.5 text-xs font-medium text-[#1A1815]/60">
                    {current.credentials}
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-5">
              <p className="font-serif text-lg sm:text-xl leading-relaxed text-[#1A1815]/90">
                {current.bio}
              </p>

              {current.entities && current.entities.length > 0 && (
                <div className="flex flex-wrap gap-2 pt-2">
                  {current.entities.map((entity) => (
                    <span
                      key={entity}
                      className="inline-flex items-center gap-1.5 rounded-full border border-[#E6DEC8] bg-[#FAF7F0] px-3.5 py-1.5 text-xs font-semibold text-[#1A1815]/80"
                    >
                      <ArrowUpRight
                        className="h-3.5 w-3.5 text-[#0f3d26]"
                        aria-hidden="true"
                      />
                      <span>{entity}</span>
                    </span>
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
