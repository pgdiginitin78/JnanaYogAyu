import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";

/**
 * 21st.dev ImagesBadge — Stacked avatar/visual thumbnails pill that fans
 * apart gracefully with spring physics on hover.
 */
function ImagesBadge({ images = [], label = "" }) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="inline-flex cursor-pointer items-center gap-3 rounded-full border border-[#E6DEC8] bg-white/95 px-3.5 py-1.5 shadow-sm backdrop-blur-md transition-colors hover:border-[#C9A45C]"
    >
      <div className="relative flex items-center -space-x-2.5 pr-1">
        {images.map((item, index) => (
          <motion.div
            key={item.id || item.alt || index}
            animate={{
              x: isHovered ? index * 4 : 0,
              rotate: isHovered ? (index - (images.length - 1) / 2) * 5 : 0,
              scale: isHovered ? 1.06 : 1,
            }}
            transition={{ type: "spring", stiffness: 320, damping: 22 }}
            className="relative h-7 w-7 overflow-hidden rounded-full border-2 border-white bg-[#F5EFE4] shadow-sm"
          >
            <img
              src={item.src}
              alt={item.alt || ""}
              className="h-full w-full object-cover object-center"
            />
          </motion.div>
        ))}
      </div>
      <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#8b6534]">
        {label}
      </span>
    </div>
  );
}

/**
 * EditorialCollageHero — Adapted from 21st.dev Editorial Collage Hero (`hero-04`
 * by @felipemenezes098) combined with 21st.dev ImagesBadge, tailored in light
 * architectural tones for the JYA About Us landing section.
 */
export default function EditorialCollageHero({
  badgeImages = [],
  badgeLabel = "05 Core Stewards · JYA Leadership",
  titleLine1 = "Timeless Ayurveda,",
  titleLine2 = "Architected for a Century.",
  description = "",
  washImage,
  primaryImage,
  secondaryImage,
  primaryAlt = "JnanaYogAyu Sanctuary Architecture",
  secondaryAlt = "Ayurvedic Heritage & Practice",
  primaryCta = { label: "Meet Leadership", href: "#jya-leadership-fan" },
  secondaryCta = { label: "Explore Story", href: "#jya-story-track" },
  metrics = [],
  floatingLabel = "Pune & Lavale Sanctuary",
  floatingTitle = "100-Year Living Framework™",
}) {
  return (
    <section
      aria-label="About JnanaYogAyu Hero"
      className="relative isolate overflow-hidden bg-[#FAF8F4] text-[#1A1815]"
    >
      {/* Subtle 21st.dev Hero-04 Ambient Wash Layer */}
      {washImage && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden"
        >
          <img
            src={washImage}
            alt=""
            className="h-full w-full object-cover object-center opacity-15"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-white/95 via-[#FAF8F4]/90 to-[#FAF8F4]" />
        </div>
      )}

      <div className="pointer-events-none absolute -top-32 right-0 h-96 w-96 rounded-full bg-[#C9A45C]/15 blur-3xl" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-12 pt-12 sm:pt-16 lg:pt-20 pb-16 sm:pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Editorial Typographic Column */}
          <div className="lg:col-span-6 space-y-7">
            <motion.div
              initial={{ opacity: 0.4, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: "easeOut" }}
            >
              <ImagesBadge images={badgeImages} label={badgeLabel} />
            </motion.div>

            <motion.div
              initial={{ opacity: 0.35, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.6,
                delay: 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="space-y-2"
            >
              <h1 className="font-serif text-4xl sm:text-5xl xl:text-[4.1rem] font-bold leading-[1.06] tracking-tight text-[#1A1815]">
                <span className="block">{titleLine1}</span>
                <span className="mt-1 block italic font-normal text-[#0f3d26]">
                  {titleLine2}
                </span>
              </h1>
            </motion.div>

            {description && (
              <motion.p
                initial={{ opacity: 0.35, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.16, ease: "easeOut" }}
                className="max-w-xl font-sans text-sm sm:text-base lg:text-lg leading-relaxed text-[#1A1815]/75"
              >
                {description}
              </motion.p>
            )}

            <motion.div
              initial={{ opacity: 0.4, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.24, ease: "easeOut" }}
              className="flex flex-wrap items-center gap-3.5 pt-1"
            >
              {primaryCta?.href && (
                <a
                  href={primaryCta.href}
                  className="group inline-flex min-h-[46px] items-center gap-2.5 rounded-full bg-[#0f3d26] px-7 py-3 text-xs sm:text-sm font-bold tracking-wide text-white shadow-lg hover:bg-[#195335] transition-colors"
                >
                  <span>{primaryCta.label}</span>
                  <ArrowRight className="h-4 w-4 text-[#E7D7B5] transition-transform group-hover:translate-x-1" />
                </a>
              )}

              {secondaryCta?.to ? (
                <Link
                  to={secondaryCta.to}
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-full border border-[#E6DEC8] bg-white px-6 py-3 text-xs sm:text-sm font-semibold text-[#1A1815] shadow-sm hover:border-[#C9A45C] transition-colors"
                >
                  <span>{secondaryCta.label}</span>
                </Link>
              ) : (
                secondaryCta?.href && (
                  <a
                    href={secondaryCta.href}
                    className="inline-flex min-h-[46px] items-center gap-2 rounded-full border border-[#E6DEC8] bg-white px-6 py-3 text-xs sm:text-sm font-semibold text-[#1A1815] shadow-sm hover:border-[#C9A45C] transition-colors"
                  >
                    <span>{secondaryCta.label}</span>
                  </a>
                )
              )}
            </motion.div>

            {/* Hairline Editorial Metrics Row */}
            {metrics.length > 0 && (
              <motion.div
                initial={{ opacity: 0.4, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3, ease: "easeOut" }}
                className="grid grid-cols-3 gap-4 border-t border-[#E6DEC8] pt-6"
              >
                {metrics.map((metric) => (
                  <div key={metric.label}>
                    <p className="font-serif text-2xl sm:text-3xl font-bold text-[#1A1815]">
                      {metric.value}
                    </p>
                    <p className="mt-0.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#8b6534]">
                      {metric.label}
                    </p>
                  </div>
                ))}
              </motion.div>
            )}
          </div>

          {/* Right Overlapping Dual-Image Spatial Collage */}
          <div className="lg:col-span-6 relative">
            <div className="relative mx-auto max-w-xl pl-5 sm:pl-12 pb-10 sm:pb-12">
              {/* Primary Sanctuary Architecture Frame */}
              <motion.div
                initial={{ opacity: 0.45, scale: 0.97, y: 18 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{
                  duration: 0.75,
                  delay: 0.1,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="group relative overflow-hidden rounded-[2.25rem] border border-[#E6DEC8] bg-white p-2.5 shadow-[0_28px_70px_rgba(26,24,21,0.1)]"
              >
                <div className="overflow-hidden rounded-[1.75rem] bg-[#F5EFE4]">
                  <img
                    src={primaryImage}
                    alt={primaryAlt}
                    className="aspect-[4/4.3] w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                </div>

                {/* Top-Right Floating Glass Certification Plaque */}
                <motion.div
                  animate={{ y: [0, -5, 0] }}
                  transition={{
                    duration: 5,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="hidden sm:flex items-center gap-2.5 rounded-2xl border border-[#E6DEC8]/90 bg-white/95 px-4 py-2.5 shadow-lg backdrop-blur-md absolute top-6 right-6"
                >
                  <Sparkles
                    className="h-4 w-4 text-[#C9A45C] shrink-0"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-[9px] font-bold uppercase tracking-[0.18em] text-[#8b6534]">
                      {floatingLabel}
                    </p>
                    <p className="font-serif text-xs font-bold text-[#1A1815]">
                      {floatingTitle}
                    </p>
                  </div>
                </motion.div>
              </motion.div>

              {/* Overlapping Secondary Portrait Inset Frame */}
              {secondaryImage && (
                <motion.div
                  initial={{ opacity: 0.4, y: 28, x: -12 }}
                  animate={{ opacity: 1, y: 0, x: 0 }}
                  transition={{
                    duration: 0.75,
                    delay: 0.24,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="group absolute bottom-0 left-0 w-44 sm:w-60 overflow-hidden rounded-[1.75rem] border-[6px] border-[#FAF8F4] bg-white shadow-[0_22px_50px_rgba(26,24,21,0.16)]"
                >
                  <div className="overflow-hidden rounded-[1.35rem]">
                    <img
                      src={secondaryImage}
                      alt={secondaryAlt}
                      className="aspect-[4/4.6] w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                  </div>
                </motion.div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
