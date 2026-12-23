import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Calendar, UserRound } from "lucide-react";
import { Link } from "react-router-dom";
import {
  ABOUT_BOTTOM_CTA_DATA,
  ABOUT_HERO_DATA,
  FOUNDERS_SECTION_DATA,
  VISION_MISSION_DATA,
  WHAT_DRIVES_US_DATA,
  WHO_WE_ARE_DATA,
} from "./aboutData";

function VisionTargetIcon({ className = "h-12 w-12 sm:h-14 sm:w-14" }) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M36.5 19.2A14.5 14.5 0 1 1 28.8 11.5" />
      <path d="M31.6 21.8A9.2 9.2 0 1 1 26.2 16.4" />
      <path d="M27 24.5A4.2 4.2 0 1 1 23.5 21" />
      <path d="M23.5 24.5L37.5 10.5" />
      <path d="M34.5 9.5L39 5L40 9L44 10L39.5 14.5L34.5 9.5Z" />
    </svg>
  );
}

function MissionSummitIcon({ className = "h-12 w-12 sm:h-14 sm:w-14" }) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M4 39L13.5 23L19.5 32.5" />
      <path d="M10.5 28L13.5 29.5L16.5 28" />
      <path d="M14.5 39L28 17L42 39H14.5Z" />
      <path d="M22.5 26L26.2 28.2L28 26.5L30.2 28.2L33.5 26" />
      <path d="M28 17V7" />
      <path d="M28 7H39.5L36.2 10.5L39.5 14H28" />
    </svg>
  );
}

function PeopleFirstIcon({ className = "h-10 w-10 sm:h-11 sm:w-11" }) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <circle cx="24" cy="17" r="5" />
      <path d="M13 37C13 30.8 17.9 26.5 24 26.5C30.1 26.5 35 30.8 35 37H13Z" />
      <circle cx="11.5" cy="21" r="3.5" />
      <path d="M5 36.5C5 31.8 7.8 28.5 12 28.5" />
      <path d="M5 36.5H10.5" />
      <circle cx="36.5" cy="21" r="3.5" />
      <path d="M43 36.5C43 31.8 40.2 28.5 36 28.5" />
      <path d="M37.5 36.5H43" />
    </svg>
  );
}

function MortarOutlineIcon({ className = "h-10 w-10 sm:h-11 sm:w-11" }) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M8 21H40" />
      <path d="M10 21C10 30.5 15.8 36 24 36C32.2 36 38 30.5 38 21" />
      <path d="M13 25.5H23" />
      <path d="M17.5 36L16 40.5H32L30.5 36" />
      <path d="M27.5 21L34.5 12.5" />
      <path d="M32 21L38 13.8" />
      <circle cx="36.5" cy="11" r="3" />
    </svg>
  );
}

function ConnectedNodesIcon({ className = "h-10 w-10 sm:h-11 sm:w-11" }) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <circle cx="24" cy="12" r="5" />
      <circle cx="24" cy="12" r="1.4" fill="currentColor" />
      <circle cx="12" cy="34" r="5" />
      <circle cx="12" cy="34" r="1.4" fill="currentColor" />
      <circle cx="36" cy="34" r="5" />
      <circle cx="36" cy="34" r="1.4" fill="currentColor" />
      <path d="M21.4 16.5L14.6 29.5" />
      <path d="M26.6 16.5L33.4 29.5" />
      <path d="M17 34H31" />
    </svg>
  );
}

function ContinuousGrowthIcon({ className = "h-10 w-10 sm:h-11 sm:w-11" }) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >

      <rect x="8" y="32" width="5" height="8" rx="1" />
      <rect x="16.5" y="28" width="5" height="12" rx="1" />
      <rect x="25" y="23.5" width="5" height="16.5" rx="1" />
      <rect x="33.5" y="18.5" width="5" height="21.5" rx="1" />

      <path d="M8 25C18 23.5 28.5 18 37.5 9.5" />
      <path d="M31 9H38V16" />
    </svg>
  );
}

const DRIVE_ICON_MAP = {
  users: PeopleFirstIcon,
  mortar: MortarOutlineIcon,
  network: ConnectedNodesIcon,
  growth: ContinuousGrowthIcon,
};

export default function About() {
  const shouldReduceMotion = useReducedMotion();

  const scrollToSection = (sectionId) => {
    const el = document.getElementById(sectionId);
    if (!el) return;
    el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const revealMotion = (delay = 0) =>
    shouldReduceMotion
      ? {}
      : {
          initial: { opacity: 0, y: 14 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true, amount: 0.12 },
          transition: { duration: 0.45, delay },
        };

  const { founders } = FOUNDERS_SECTION_DATA;

  return (
    <main
      aria-label="About Us — AYURMITRA JYA HEALOS"
      className="w-full bg-[#FAF7F0] text-[#0F3D26] font-sans antialiased selection:bg-[#C9A45C] selection:text-[#071E14]"
    >
      <section className="relative w-full min-h-[calc(100vh-4rem)] sm:min-h-[calc(100vh-4.5rem)] flex flex-col justify-center overflow-hidden bg-[#061810] text-[#FAF5E8] scroll-mt-20">
        <div className="pointer-events-none absolute inset-0">
          <img
            src={ABOUT_HERO_DATA.heroImage}
            alt={ABOUT_HERO_DATA.heroAlt}
            className="h-full w-full object-cover object-[center_35%] lg:object-[72%_50%]"
          />
        </div>
        <div
          aria-hidden="true"
          className="lg:hidden pointer-events-none absolute inset-0 bg-gradient-to-b from-[#061810]/70 via-[#061810]/62 to-[#061810]/90"
        />
        <div
          aria-hidden="true"
          className="hidden lg:block pointer-events-none absolute inset-y-0 left-0 lg:w-[58%] bg-gradient-to-r from-[#061810]/92 via-[#061810]/65 to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#061810]/65 via-[#061810]/15 to-transparent"
        />

        <div className="relative z-10 mx-auto w-full flex-1 flex flex-col justify-center lg:items-start px-4 sm:px-8 lg:px-20 py-6 sm:py-8 lg:py-12 gap-5 sm:gap-6">
          <div className="lg:hidden w-full relative overflow-hidden rounded-2xl border border-[#C9A45C]/45 bg-[#061810] shadow-xl h-52 sm:h-64 md:h-72">
            <img
              src={ABOUT_HERO_DATA.heroImage}
              alt={ABOUT_HERO_DATA.heroAlt}
              className="h-full w-full object-cover object-center"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#061810]/80 to-transparent"
            />
          </div>

          <div className="w-full lg:max-w-[45.5rem] rounded-2xl bg-[#061810]/60 p-5 sm:p-6 backdrop-blur-sm lg:bg-transparent lg:border-0 lg:p-0 lg:backdrop-blur-none lg:rounded-none text-left space-y-3 sm:space-y-4">
            <div className="inline-flex items-center gap-3">
              <span className="text-[10px] sm:text-xs font-bold uppercase tracking-[0.22em] text-[#E8C581]">
                {ABOUT_HERO_DATA.eyebrow}
              </span>
              <span aria-hidden="true" className="h-px w-10 bg-[#C9A45C]/80" />
            </div>

            <motion.h1
              initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.05 }}
              className="font-serif text-2xl sm:text-3xl md:text-[2.25rem] lg:text-[2.6rem] xl:text-[3rem] 2xl:text-[3.25rem] font-bold leading-[1.08] 2xl:leading-[1.06] tracking-tight"
            >
              <span className="block text-[#FAF5E8]">
                {ABOUT_HERO_DATA.headlinePrimary}
              </span>
              <span className="block mt-1 bg-gradient-to-r from-[#FAF0D7] via-[#E8C581] to-[#C9A45C] bg-clip-text text-transparent italic pr-2">
                {ABOUT_HERO_DATA.headlineSecondaryLine1}{" "}
                {ABOUT_HERO_DATA.headlineSecondaryLine2}
              </span>
            </motion.h1>

            <p className="lg:max-w-md xl:max-w-lg text-[11px] sm:text-xs lg:text-[13px] 2xl:text-sm text-[#FAF5E8]/85 leading-relaxed">
              {ABOUT_HERO_DATA.description}
            </p>

            <div className="flex flex-wrap items-center gap-2.5 sm:gap-3 pt-1.5 sm:pt-2">
              <button
                type="button"
                onClick={() => scrollToSection("founders")}
                className="min-h-[40px] sm:min-h-[42px] whitespace-nowrap inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#F0D59A] via-[#DFB96E] to-[#C9A45C] px-4 sm:px-5 py-2 sm:py-2.5 text-[11px] sm:text-xs 2xl:text-sm font-bold tracking-wide text-[#061810] shadow-[0_10px_28px_rgba(201,164,92,0.35)] hover:brightness-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white transition cursor-pointer"
              >
                <span>Meet Our Founders</span>
                <ArrowRight
                  aria-hidden="true"
                  className="h-3.5 w-3.5 2xl:h-4 2xl:w-4"
                />
              </button>
              <button
                type="button"
                onClick={() => scrollToSection("who-we-are")}
                className="min-h-[40px] sm:min-h-[42px] whitespace-nowrap inline-flex items-center justify-center gap-2 rounded-xl border border-white/30 bg-white/10 backdrop-blur-md px-3.5 sm:px-4 py-2 sm:py-2.5 text-[11px] sm:text-xs 2xl:text-sm font-semibold text-[#FAF5E8] hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A45C] transition cursor-pointer"
              >
                <span>Explore Who We Are</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto px-4 sm:px-8 lg:px-20 py-12 sm:py-16 space-y-12 sm:space-y-16">
        <motion.section
          id="who-we-are"
          {...revealMotion()}
          aria-label="Who We Are"
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center scroll-mt-20"
        >
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-2xl border border-[#E2D6BE] bg-white shadow-md">
              <img
                src={WHO_WE_ARE_DATA.image}
                alt={WHO_WE_ARE_DATA.imageAlt}
                className="aspect-[16/10] w-full object-cover object-center"
              />
            </div>
          </div>

          <div className="lg:col-span-7 space-y-3.5 sm:space-y-4">
            <div className="flex items-center gap-3">
              <span className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.22em] text-[#8B6534]">
                {WHO_WE_ARE_DATA.eyebrow}
              </span>
              <span aria-hidden="true" className="h-px w-12 bg-[#C9A45C]" />
            </div>

            <h2 className="font-serif text-2xl sm:text-3xl lg:text-[2.5rem] font-bold text-[#0F3D26] leading-[1.14]">
              <span className="block">{WHO_WE_ARE_DATA.titleLine1}</span>
              <span className="block">{WHO_WE_ARE_DATA.titleLine2}</span>
            </h2>

            <p className="text-sm sm:text-base lg:text-[17px] text-[#0F3D26]/85 leading-relaxed">
              {WHO_WE_ARE_DATA.description}
            </p>
          </div>
        </motion.section>

        <motion.section
          {...revealMotion(0.05)}
          aria-label="Our Vision and Our Mission"
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          <article className="rounded-2xl bg-[#0D3422] text-[#FAF5E8] px-6 sm:px-8 py-6 sm:py-7 shadow-md flex items-center gap-5 sm:gap-6">
            <div className="shrink-0">
              <VisionTargetIcon className="h-12 w-12 sm:h-14 sm:w-14 text-[#C9A45C]" />
            </div>
            <div className="space-y-1.5">
              <h2 className="font-serif text-xl sm:text-2xl font-bold text-[#E8C581]">
                {VISION_MISSION_DATA.vision.title}
              </h2>
              <p className="text-xs sm:text-sm lg:text-[15px] text-[#FAF5E8]/85 leading-relaxed">
                {VISION_MISSION_DATA.vision.description}
              </p>
            </div>
          </article>

          <article className="rounded-2xl bg-[#EFE8D8] text-[#0F3D26] px-6 sm:px-8 py-6 sm:py-7 shadow-sm flex items-center gap-5 sm:gap-6">
            <div className="shrink-0">
              <MissionSummitIcon className="h-12 w-12 sm:h-14 sm:w-14 text-[#9E7838]" />
            </div>
            <div className="space-y-1.5">
              <h2 className="font-serif text-xl sm:text-2xl font-bold text-[#0F3D26]">
                {VISION_MISSION_DATA.mission.title}
              </h2>
              <p className="text-xs sm:text-sm lg:text-[15px] text-[#0F3D26]/85 leading-relaxed">
                {VISION_MISSION_DATA.mission.description}
              </p>
            </div>
          </article>
        </motion.section>

        <motion.section
          id="founders"
          {...revealMotion(0.05)}
          aria-label="Meet Our Founders"
          className="space-y-8 sm:space-y-10 pt-2 scroll-mt-20"
        >
          <div className="text-center  mx-auto space-y-3">
            <div className="inline-flex items-center justify-center gap-3">
              <span
                aria-hidden="true"
                className="h-px w-10 sm:w-14 bg-[#C9A45C]"
              />
              <span className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.22em] text-[#8B6534]">
                {FOUNDERS_SECTION_DATA.eyebrow}
              </span>
              <span
                aria-hidden="true"
                className="h-px w-10 sm:w-14 bg-[#C9A45C]"
              />
            </div>

            <h2 className="font-serif text-2xl sm:text-3xl lg:text-[2.45rem] font-bold text-[#0F3D26] leading-tight">
              {FOUNDERS_SECTION_DATA.title}
            </h2>

            <p className="max-w-2xl mx-auto text-xs sm:text-sm lg:text-[15px] text-[#0F3D26]/80 leading-relaxed">
              {FOUNDERS_SECTION_DATA.subtitle}
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-6 lg:gap-7">
            {founders.map((founder) => (
              <article
                key={founder.id}
                className="group relative w-full sm:w-[calc(50%-0.75rem)] lg:w-[calc(33.333%-1.25rem)] overflow-hidden rounded-[1.5rem] border border-[#C9A45C]/45 bg-[#071E14] shadow-[0_14px_34px_rgba(7,30,20,0.14)] transition-all duration-500 hover:-translate-y-1.5 hover:border-[#C9A45C] hover:shadow-[0_22px_48px_rgba(7,30,20,0.24)] flex flex-col"
              >
                <div className="relative h-72 sm:h-96 w-full shrink-0 overflow-hidden bg-[#0A2619]">
                  {founder.image ? (
                    <img
                      src={founder.image}
                      alt={founder.name}
                      loading="lazy"
                      className={`h-full w-full object-cover ${founder.objectPos || "object-center"} transition-transform duration-700 ease-out group-hover:scale-[1.04]`}
                    />
                  ) : (
                    <div
                      aria-label={`${founder.name} portrait placeholder`}
                      className="h-full w-full bg-gradient-to-br from-[#0F3D26] via-[#0A291A] to-[#061810] flex flex-col items-center justify-center gap-3 text-[#E8C581]"
                    >
                      <div className="relative flex h-20 w-20 items-center justify-center rounded-full border border-[#C9A45C]/45 bg-[#061810]/60 shadow-[0_0_24px_rgba(201,164,92,0.18)]">
                        <span className="absolute inset-1.5 rounded-full border border-[#C9A45C]/25" />
                        <UserRound
                          aria-hidden="true"
                          className="h-8 w-8 text-[#E8C581]"
                          strokeWidth={1.4}
                        />
                      </div>
                      <div className="text-center space-y-0.5">
                        <span className="block font-serif text-sm font-bold tracking-[0.24em] text-[#F0D59A]">
                          {founder.initials}
                        </span>
                        <span className="block text-[9px] font-semibold uppercase tracking-[0.2em] text-[#FAF5E8]/55">
                          Founder Portrait
                        </span>
                      </div>
                    </div>
                  )}

                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#071E14] via-[#071E14]/35 to-transparent"
                  />
                </div>

                <div className="relative flex-1 bg-gradient-to-b from-[#071E14] to-[#0B2E1E] p-6 pt-2.5 flex flex-col justify-between gap-4 text-[#FAF5E8]">
                  <div className="space-y-2">
                    <span
                      aria-hidden="true"
                      className="block h-[1.5px] w-10 bg-gradient-to-r from-[#E8C581] to-[#C9A45C]/30 transition-all duration-500 group-hover:w-16"
                    />
                    <h3 className="font-serif text-xl font-bold text-[#FAF5E8] leading-snug">
                      {founder.name}
                    </h3>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.15em] text-[#E8C581] leading-snug">
                      {founder.role}
                    </p>
                  </div>

                  <p className="text-xs sm:text-[13px] text-[#FAF5E8]/80 leading-relaxed pt-3 border-t border-white/10">
                    {founder.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </motion.section>

        <motion.section
          {...revealMotion(0.05)}
          aria-label="What Drives Us"
          className="space-y-8 pt-2"
        >
          <div className="text-center">
            <div className="inline-flex items-center justify-center gap-3">
              <span
                aria-hidden="true"
                className="h-px w-10 sm:w-14 bg-[#C9A45C]"
              />
              <span className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.22em] text-[#8B6534]">
                {WHAT_DRIVES_US_DATA.eyebrow}
              </span>
              <span
                aria-hidden="true"
                className="h-px w-10 sm:w-14 bg-[#C9A45C]"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-0 lg:divide-x lg:divide-[#DDD2BC]">
            {WHAT_DRIVES_US_DATA.items.map((item) => {
              const ItemIcon = DRIVE_ICON_MAP[item.iconKey] || PeopleFirstIcon;
              return (
                <div
                  key={item.id}
                  className="flex flex-col items-center text-center px-4 sm:px-6 space-y-2.5"
                >
                  <ItemIcon className="h-10 w-10 sm:h-11 sm:w-11 text-[#9E7838]" />
                  <h3 className="font-serif text-lg sm:text-xl font-bold text-[#0F3D26]">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#0F3D26]/80 leading-relaxed max-w-[16rem]">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </motion.section>

        <motion.section
          {...revealMotion(0.05)}
          aria-label="Get Started with AyurMitra"
          className="rounded-2xl bg-[#0B2E1E] text-[#FAF5E8] px-6 sm:px-10 lg:px-12 py-7 sm:py-9 shadow-lg flex flex-col md:flex-row md:items-center justify-between gap-6"
        >
          <div className="border-l-2 border-[#C9A45C] pl-4 sm:pl-5 space-y-0.5">
            <p className="font-serif text-xl sm:text-2xl lg:text-[1.85rem] font-bold leading-snug text-[#FAF5E8]">
              {ABOUT_BOTTOM_CTA_DATA.line1}
            </p>
            <p className="font-serif text-xl sm:text-2xl lg:text-[1.85rem] font-bold leading-snug text-[#FAF5E8]">
              {ABOUT_BOTTOM_CTA_DATA.line2}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3.5 shrink-0">
            <Link
              to={ABOUT_BOTTOM_CTA_DATA.primaryAction.to}
              className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-lg border border-[#C9A45C]/75 bg-transparent px-6 py-2.5 text-xs sm:text-sm font-semibold text-[#FAF5E8] hover:bg-white/10 transition-colors"
            >
              <Calendar aria-hidden="true" className="h-4 w-4 text-[#E8C581]" />
              <span>{ABOUT_BOTTOM_CTA_DATA.primaryAction.label}</span>
            </Link>
            <Link
              to={ABOUT_BOTTOM_CTA_DATA.secondaryAction.to}
              className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-lg bg-[#E8C581] px-6 py-2.5 text-xs sm:text-sm font-bold text-[#061810] hover:bg-[#F0D59A] transition-colors"
            >
              <span>{ABOUT_BOTTOM_CTA_DATA.secondaryAction.label}</span>
              <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </Link>
          </div>
        </motion.section>
      </div>
    </main>
  );
}
