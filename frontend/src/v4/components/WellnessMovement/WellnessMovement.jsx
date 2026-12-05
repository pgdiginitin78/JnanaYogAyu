import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  BarChart3,
  Briefcase,
  Calendar,
  CalendarCheck,
  Check,
  CheckCircle2,
  ClipboardList,
  Clock,
  FilePlus2,
  Flower2,
  Gamepad2,
  GraduationCap,
  HandHeart,
  Heart,
  HeartPulse,
  Infinity as InfinityIcon,
  Layers,
  Shield,
  ShieldCheck,
  ShieldPlus,
  Smartphone,
  Sprout,
  Stethoscope,
  UserRound,
  Users,
  X,
} from "lucide-react";
import { useEffect, useState } from "react";
import {
  AYURMITRA_DATA,
  BOOKING_PRESETS,
  HERO_DATA,
  MOVEMENT_JOURNEY_DATA,
  MUKTIKHELA_DATA,
} from "./wellnessMovementData";

const PATH_ICONS = [UserRound, Flower2, HeartPulse, InfinityIcon];

const MUKTIKHELA_STEP_ICONS = [
  UserRound,
  Sprout,
  ShieldPlus,
  BarChart3,
  FilePlus2,
  Stethoscope,
  Heart,
];
const MUKTIKHELA_FILLED_STEPS = [2, 5];
const MUKTIKHELA_BAR_ICONS = [
  Flower2,
  Layers,
  HandHeart,
  CalendarCheck,
  InfinityIcon,
];

const FLOW_ICONS = [
  Smartphone,
  Gamepad2,
  ClipboardList,
  Calendar,
  CheckCircle2,
];
const SCOPE_ICONS = [BarChart3, Shield, Layers, HeartPulse];
const ACCESS_ICONS = [
  Stethoscope,
  Layers,
  GraduationCap,
  Flower2,
  Briefcase,
  Users,
];

const PHASE_CARD_THEMES = [
  {
    heightClass:
      "lg:h-[23.25rem] z-10 lg:drop-shadow-[0_14px_24px_rgba(7,30,20,0.22)]",
    mobileSurface: "bg-[#F4EBDD] text-[#113B22]",
    cardPath: "M0,38 Q2,2 36,2 C185,2 325,74 400,192 L400,600 L0,600 Z",
    fill: "#F4EBDD",
    photoHeightClass: "h-44 sm:h-48 lg:h-[10.5rem]",
    curvePath: "M0,14 C140,26 275,10 400,4 L400,0 L0,0 Z",
    padClass: "pt-6 sm:pt-7 lg:pt-9",
    numberClass: "text-[#8B4419]",
    eyebrowClass: "text-[#113B22]",
    titleClass: "text-[#113B22] max-w-[12rem]",
    badgeClass: "bg-[#0B331E] text-[#FAF5E8]",
    imgPosClass: "object-[center_18%]",
  },
  {
    heightClass:
      "lg:h-[26.5rem] z-20 lg:-ml-px lg:drop-shadow-[-12px_10px_22px_rgba(7,30,20,0.26)]",
    mobileSurface: "bg-[#0B331E] text-[#FAF5E8]",
    cardPath: "M0,56 Q2,18 46,14 L400,0 L400,600 L0,600 Z",
    fill: "#0B331E",
    photoHeightClass: "h-44 sm:h-48 lg:h-[11.25rem]",
    curvePath: "M0,40 C145,28 275,10 400,3 L400,0 L0,0 Z",
    padClass: "pt-6 sm:pt-7 lg:pt-9",
    numberClass: "text-[#FAF5E8]",
    eyebrowClass: "text-[#DFC48C]",
    titleClass: "text-[#FAF5E8] max-w-[11rem]",
    badgeClass: "bg-[#EFE1C6] text-[#113B22]",
    imgPosClass: "object-[center_18%]",
  },
  {
    heightClass:
      "lg:h-[29.75rem] z-30 lg:-ml-px lg:drop-shadow-[-14px_10px_24px_rgba(7,30,20,0.24)]",
    mobileSurface: "bg-[#F4EBDD] text-[#113B22]",
    cardPath: "M0,38 Q2,10 42,8 L400,0 L400,600 L0,600 Z",
    fill: "#EFE4D1",
    photoHeightClass: "h-44 sm:h-48 lg:h-[12.25rem]",
    curvePath: "M0,38 C150,26 280,10 400,3 L400,0 L0,0 Z",
    padClass: "pt-6 sm:pt-7 lg:pt-9",
    numberClass: "text-[#8B4419]",
    eyebrowClass: "text-[#113B22]",
    titleClass: "text-[#113B22] max-w-[11rem]",
    badgeClass: "bg-[#E5CEAE]/85 text-[#113B22] max-w-[13.5rem]",
    imgPosClass: "object-[center_12%]",
  },
  {
    heightClass:
      "lg:h-[34.25rem] z-40 lg:-ml-px lg:drop-shadow-[-18px_12px_28px_rgba(7,30,20,0.34)]",
    mobileSurface:
      "bg-gradient-to-b from-[#944B1E] via-[#823F16] to-[#793A13] text-[#FAF5E8]",
    cardPath: "M0,116 C6,34 62,16 175,8 L400,0 L400,600 L0,600 Z",
    fill: "#793A13",
    useGrad: true,
    photoHeightClass: "h-48 sm:h-52 lg:h-[13.25rem]",
    curvePath: "M0,48 C155,34 285,14 400,3 L400,0 L0,0 Z",
    padClass: "pt-7 lg:pt-12 lg:px-8",
    numberClass: "text-[#FAF5E8]",
    eyebrowClass: "text-[#F3DCAE]",
    titleClass: "text-[#FAF5E8] max-w-[17rem]",
    badgeClass: "bg-[#F1DEC0] text-[#5B2A0C]",
    imgPosClass: "object-[center_35%]",
  },
];

const PROGRESS_SEGMENT_CLASSES = [
  "bg-[#0F3822]",
  "bg-[#16462C]",
  "bg-[#1E5637]",
  "bg-[#296744]",
  "bg-[#387953]",
  "bg-[#508B67]",
  "bg-[#6D9F80]",
  "bg-[#8EB59D]",
  "bg-[#B6CDBF]",
];

const PHASE_VISUAL_THEMES = [
  {
    medallionClass: "from-[#4F6B35] via-[#354E20] to-[#1D3210]",
    lineClass: "bg-[#526E38]",
    ringBorderClass: "border-[#526E38]",
    timelineIconClass: "from-[#4F6B35] via-[#354E20] to-[#1D3210]",
    cardClass: "from-[#F9FBF3] via-[#F2F6E7] to-[#EBF0DA] border-[#DAE3C6]",
    photoFadeClass: "from-[#EFF4E1] via-[#EFF4E1]/25 to-transparent",
    badgeClass: "bg-[#3E5827] text-[#FAF5E8]",
  },
  {
    medallionClass: "from-[#BA7F3B] via-[#925C20] to-[#6B3E10]",
    lineClass: "bg-[#A97134]",
    ringBorderClass: "border-[#A97134]",
    timelineIconClass: "from-[#BA7F3B] via-[#925C20] to-[#6B3E10]",
    cardClass: "from-[#FCF9F3] via-[#F8EFE2] to-[#F3E6D4] border-[#E7D4BA]",
    photoFadeClass: "from-[#F5E9D7] via-[#F5E9D7]/25 to-transparent",
    badgeClass: "bg-[#986026] text-[#FAF5E8]",
  },
  {
    medallionClass: "from-[#1D5338] via-[#113D27] to-[#082416]",
    lineClass: "bg-[#15482E]",
    ringBorderClass: "border-[#15482E]",
    timelineIconClass: "from-[#1D5338] via-[#113D27] to-[#082416]",
    cardClass: "from-[#F7FAF8] via-[#ECF2EE] to-[#E3ECE6] border-[#CBD8CE]",
    photoFadeClass: "from-[#E7EFE9] via-[#E7EFE9]/25 to-transparent",
    badgeClass: "bg-[#0F3D26] text-[#FAF5E8]",
  },
];

function scrollToSection(id) {
  const el = document.getElementById(id);
  if (el) {
    el.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

export default function WellnessMovement() {
  const [modalItem, setModalItem] = useState(null);
  const [modalName, setModalName] = useState("");
  const [modalContact, setModalContact] = useState("");
  const [modalPreference, setModalPreference] = useState("");
  const [modalNotes, setModalNotes] = useState("");
  const [modalSubmitted, setModalSubmitted] = useState(false);

  const openActionModal = (presetKey, defaultOption) => {
    const base = BOOKING_PRESETS[presetKey];
    if (!base) return;
    const initialOption = defaultOption || base.options?.[0] || "";
    setModalName("");
    setModalContact("");
    setModalPreference(initialOption);
    setModalNotes("");
    setModalSubmitted(false);
    setModalItem({
      ...base,
      defaultOption: initialOption,
    });
  };

  useEffect(() => {
    if (!modalItem) return undefined;
    const handleKey = (e) => {
      if (e.key === "Escape") setModalItem(null);
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [modalItem]);

  const handleModalSubmit = (e) => {
    e.preventDefault();
    if (!modalName.trim() || !modalContact.trim()) return;
    setModalSubmitted(true);
  };

  const heroHighlightLines = HERO_DATA.highlight
    ? HERO_DATA.highlight.split(/(?<=\.)\s+/).filter(Boolean)
    : [];
  const heroTitleLines = [HERO_DATA.title, ...heroHighlightLines].filter(
    Boolean,
  );
  const heroActions = [
    {
      label: "Begin Your Journey",
      onClick: () => scrollToSection("muktikhela"),
    },
    {
      label: "Join AyurMitra",
      onClick: () => openActionModal("ayurmitra"),
    },
    {
      label: "Book Appointment",
      onClick: () => openActionModal("appointment"),
    },
  ];
  const [heroPrimaryAction, ...heroSecondaryActions] = heroActions;

  const [muktiTitleMain, muktiTitleSub] = MUKTIKHELA_DATA.title
    .split("|")
    .map((part) => part.trim());
  const [muktiLeadMain, muktiLeadSub] = MUKTIKHELA_DATA.foundationLead
    .split("|")
    .map((part) => part.trim());

  const totalRoadmapSteps = MOVEMENT_JOURNEY_DATA.journeySteps.length;

  return (
    <main
      aria-label="Wellness Movement"
      className="w-full bg-[#FDFBF7] text-[#0f3d26]"
    >
      <section
        id={HERO_DATA.id}
        className="relative w-full overflow-hidden bg-[#071E14] scroll-mt-32"
      >
        <img
          src={HERO_DATA.heroImage}
          alt={HERO_DATA.heroAlt || HERO_DATA.title}
          className="absolute inset-0 h-full w-full object-cover object-[70%_center]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#071E14]/80 via-[#071E14]/35 to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#071E14]/70 via-transparent to-[#071E14]/20"
        />

        <div className="relative z-10 w-full px-5 sm:px-8 lg:px-12 2xl:px-16 pt-6 sm:pt-10 lg:pt-10 pb-10 sm:pb-10 flex flex-col gap-10 lg:min-h-[48rem]">
          <div className="max-w-xl">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="flex items-center gap-4"
            >
              <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-[#FAF5E8]">
                The Wellness Journey
              </p>
              <span className="h-px w-16 bg-[#FAF5E8]/50" />
            </motion.div>

            <div className="mt-4">
              {heroTitleLines.map((line, idx) => (
                <motion.span
                  key={line}
                  initial={{ opacity: 0, x: -24 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{
                    duration: 0.65,
                    delay: 0.1 + idx * 0.12,
                    ease: "easeOut",
                  }}
                  className={`block font-serif text-3xl sm:text-4xl leading-[1.12] ${
                    idx === heroTitleLines.length - 1
                      ? "text-[#E3C07A]"
                      : "text-[#FAF5E8]"
                  }`}
                >
                  {line}
                </motion.span>
              ))}
            </div>

            {HERO_DATA.description && (
              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.35 }}
                className="mt-5 text-sm sm:text-base text-[#FAF5E8]/90 leading-relaxed"
              >
                {HERO_DATA.description}
              </motion.p>
            )}

            <div className="mt-6 flex flex-wrap items-center gap-3">
              {heroPrimaryAction && (
                <button
                  type="button"
                  onClick={heroPrimaryAction.onClick}
                  className="inline-flex items-center gap-2 rounded-xl border border-[#EBDDB3]/60 bg-gradient-to-b from-[#EBDDB3] to-[#C9A45C] px-6 py-3 text-xs sm:text-sm font-semibold text-[#071E14] shadow-lg hover:brightness-105 transition"
                >
                  <span>{heroPrimaryAction.label}</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              )}
              {heroSecondaryActions.map((action) => (
                <button
                  key={action.label}
                  type="button"
                  onClick={action.onClick}
                  className="rounded-xl border border-white/25 bg-white/10 px-6 py-3 text-xs sm:text-sm font-medium text-[#FAF5E8] backdrop-blur-md hover:bg-white/20 transition-colors"
                >
                  {action.label}
                </button>
              ))}
            </div>

            {HERO_DATA.horizonNotes.length > 0 && (
              <div className="mt-8">
                <div className="flex items-center gap-4">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#E3C07A]">
                    Explore Your Path
                  </p>
                  <span className="h-px w-16 bg-[#E3C07A]/50" />
                </div>
                <div className="mt-3 grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {HERO_DATA.horizonNotes.map((node, idx) => {
                    const NodeIcon = PATH_ICONS[idx % PATH_ICONS.length];
                    return (
                      <span
                        key={node}
                        className="flex h-16 flex-col items-center justify-center gap-1.5 rounded-xl border border-white/25 bg-white/10 px-2 text-center text-[11px] font-medium text-[#FAF5E8] backdrop-blur-md"
                      >
                        <NodeIcon className="h-5 w-5 text-[#E3C07A]" />
                        <span>{node}</span>
                      </span>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          {HERO_DATA.cardTargets.length > 0 && (
            <div className="mt-auto grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5 lg:px-2">
              {HERO_DATA.cardTargets.map((card, idx) => (
                <motion.button
                  key={card.title}
                  type="button"
                  onClick={() => scrollToSection(card.target)}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.55, delay: 0.5 + idx * 0.1 }}
                  className="group relative h-44 sm:h-48 overflow-hidden rounded-3xl border border-white/30 bg-[#071E14]/40 text-left shadow-xl backdrop-blur-sm"
                >
                  <img
                    src={card.image}
                    alt={card.title}
                    className="absolute inset-0 h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#071E14]/80 via-[#071E14]/10 to-transparent"
                  />
                  <span className="absolute inset-x-5 bottom-4 flex items-end justify-between gap-3">
                    <span className="min-w-0">
                      <span className="block font-serif text-xl text-[#FAF5E8] leading-snug">
                        {card.title}
                      </span>
                      {card.description && (
                        <span className="mt-0.5 block text-xs text-[#FAF5E8]/85 leading-snug">
                          {card.description}
                        </span>
                      )}
                    </span>
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#EBDDB3] text-[#071E14] transition-transform duration-300 group-hover:translate-x-0.5">
                      <ArrowRight className="h-4 w-4" />
                    </span>
                  </span>
                </motion.button>
              ))}
            </div>
          )}
        </div>
      </section>

      <section
        id={MUKTIKHELA_DATA.id}
        className="relative w-full overflow-hidden bg-gradient-to-br from-[#FAF5E8] via-[#F6EFE0] to-[#EDE5D5] text-[#0f3d26] scroll-mt-32"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 right-0 h-96 w-96 rounded-full bg-[#C9A45C]/25 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 left-1/3 h-80 w-80 rounded-full bg-[#E7D7B5]/45 blur-3xl"
        />

        <div className="relative grid grid-cols-1 lg:grid-cols-[290px_minmax(0,1fr)] xl:grid-cols-[360px_minmax(0,1fr)] 2xl:grid-cols-[430px_minmax(0,1fr)]">
          <div className="relative h-[22rem] sm:h-[26rem] lg:h-auto overflow-hidden rounded-b-[2.5rem] lg:rounded-b-none lg:rounded-tr-[12rem] lg:rounded-br-[2.5rem] lg:shadow-[18px_0_48px_rgba(201,164,92,0.55)]">
            <img
              src={MUKTIKHELA_DATA.portraitImage}
              alt={MUKTIKHELA_DATA.portraitAlt}
              className="h-full w-full object-cover object-[24%_76%] lg:object-[25%_bottom]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none hidden lg:block absolute inset-y-0 right-0 w-1.5 bg-gradient-to-b from-[#FAF5E8] via-[#E7D7B5]/85 to-transparent"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none hidden lg:block absolute inset-y-0 right-0 w-10 bg-gradient-to-l from-[#FAF5E8]/35 to-transparent"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none hidden lg:block absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-[#EDE5D5]/45 to-transparent"
            />
          </div>

          <div className="relative px-4 sm:px-8 lg:px-10 xl:px-14 py-10 sm:py-12 flex flex-col items-center justify-center gap-6 lg:gap-7">
            <div className="text-center w-full max-w-4xl">
              <div className="flex items-center justify-center gap-3 sm:gap-4">
                <span className="h-px w-12 sm:w-28 md:w-36 bg-[#8b6534]/40" />
                <p className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.28em] text-[#8b6534] shrink-0">
                  {MUKTIKHELA_DATA.eyebrow}
                </p>
                <span className="h-px w-12 sm:w-28 md:w-36 bg-[#8b6534]/40" />
              </div>
              <motion.h2
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="mt-3 font-serif text-3xl sm:text-4xl font-bold leading-tight tracking-tight"
              >
                <span className="text-[#0f3d26]">{muktiTitleMain}</span>
                {muktiTitleSub && (
                  <>
                    <span className="mx-2.5 font-normal text-[#0f3d26]/60">
                      |
                    </span>
                    <span className="text-[#8b6534]">{muktiTitleSub}</span>
                  </>
                )}
              </motion.h2>
              <p className="mt-3 text-sm sm:text-[15px] text-[#0f3d26]/85 leading-relaxed max-w-2xl mx-auto">
                {MUKTIKHELA_DATA.intro}
              </p>
            </div>

            <div className="w-full max-w-[68rem] rounded-[1.75rem] border border-white/85 bg-gradient-to-br from-[#FFFDF9]/80 via-[#FAF5E8]/70 to-[#EDE5D5]/60 px-5 sm:px-8 py-5 shadow-[0_18px_45px_rgba(7,30,20,0.08)] backdrop-blur-md grid grid-cols-1 md:grid-cols-[1.08fr_1.12fr] items-center gap-5 sm:gap-6">
              <div className="flex flex-col sm:flex-row items-center justify-center sm:justify-around gap-4 sm:gap-5">
                {MUKTIKHELA_DATA.orbImage && (
                  <img
                    src={MUKTIKHELA_DATA.orbImage}
                    alt={MUKTIKHELA_DATA.orbAlt || "Crystal meditation sphere"}
                    className="h-36 w-36 sm:h-40 sm:w-40 lg:h-44 lg:w-44 shrink-0 object-contain [mask-image:radial-gradient(circle_closest-side,black_66%,transparent_98%)]"
                  />
                )}
                <div className="text-center">
                  <p className="font-serif text-3xl sm:text-4xl italic font-bold text-[#0f3d26] tracking-tight whitespace-nowrap">
                    Who Am I?
                  </p>
                  <span className="mt-2.5 block h-[1.5px] w-28 mx-auto bg-gradient-to-r from-transparent via-[#C9A45C] to-transparent" />
                </div>
              </div>
              <ul className="space-y-2 sm:space-y-2.5">
                {MUKTIKHELA_DATA.questions.map((q) => (
                  <li
                    key={q}
                    className="flex items-start gap-2.5 text-xs sm:text-[13.5px] font-medium text-[#0f3d26]/85 leading-snug"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#8b6534] stroke-[1.6]" />
                    <span>{q}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="relative w-full max-w-[68rem]">
              <div
                aria-hidden="true"
                className="hidden sm:block pointer-events-none absolute left-10 right-10 top-7 h-[2px] bg-gradient-to-r from-[#E7D7B5]/25 via-[#C9A45C]/70 to-[#E7D7B5]/25 shadow-[0_0_16px_rgba(201,164,92,0.75)]"
              />
              <div className="relative flex flex-wrap justify-center gap-x-4 gap-y-5 sm:flex-nowrap sm:items-start sm:justify-between sm:gap-0">
                {MUKTIKHELA_DATA.journeySteps.map((step, idx) => {
                  const StepIcon =
                    MUKTIKHELA_STEP_ICONS[idx % MUKTIKHELA_STEP_ICONS.length];
                  const filled = MUKTIKHELA_FILLED_STEPS.includes(idx);
                  return (
                    <div
                      key={step}
                      className="flex items-start sm:flex-1 sm:min-w-0"
                    >
                      <div className="flex flex-1 flex-col items-center text-center px-1">
                        <span
                          className={`flex h-12 w-12 sm:h-14 sm:w-14 items-center justify-center rounded-full border ${
                            filled
                              ? "border-[#C9A45C] bg-gradient-to-b from-[#1a5c3a] to-[#071E14] text-[#E7D7B5] shadow-[0_0_22px_rgba(201,164,92,0.55)]"
                              : "border-[#E7D7B5] bg-gradient-to-b from-[#FFFDF9] to-[#FAF5E8] text-[#0f3d26] shadow-[0_0_22px_rgba(201,164,92,0.45)] ring-2 ring-[#E7D7B5]/60"
                          }`}
                        >
                          <StepIcon className="h-5 w-5 sm:h-6 sm:w-6 stroke-[1.5]" />
                        </span>
                        <span className="mt-2 text-[11px] sm:text-xs font-medium text-[#0f3d26] leading-tight max-w-[5.25rem]">
                          {step}
                        </span>
                      </div>
                      {idx < MUKTIKHELA_DATA.journeySteps.length - 1 && (
                        <span
                          aria-hidden="true"
                          className="hidden sm:flex h-14 items-center justify-center px-0.5 text-base font-bold text-[#0f3d26]/75"
                        >
                          »
                        </span>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="text-center max-w-4xl">
              <p className="font-serif text-xl sm:text-2xl font-bold leading-snug">
                <span className="text-[#0f3d26]">{muktiLeadMain}</span>
                {muktiLeadSub && (
                  <>
                    <span className="mx-2 font-normal text-[#8b6534]">|</span>
                    <span className="text-[#8b6534]">{muktiLeadSub}</span>
                  </>
                )}
              </p>
              <p className="mt-2 text-xs sm:text-[13.5px] text-[#0f3d26]/85 leading-relaxed">
                {MUKTIKHELA_DATA.synthesis}
              </p>
            </div>

            <div className="w-full max-w-[68rem] rounded-2xl border border-[#C9A45C]/45 bg-gradient-to-r from-[#071E14] via-[#0f3d26] to-[#071E14] px-3 sm:px-5 py-3.5 sm:py-4 shadow-[0_14px_34px_rgba(7,30,20,0.28)] grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-y-4 lg:divide-x lg:divide-[#C9A45C]/25">
              {MUKTIKHELA_DATA.progression.map((item, idx) => {
                const BarIcon =
                  MUKTIKHELA_BAR_ICONS[idx % MUKTIKHELA_BAR_ICONS.length];
                return (
                  <div
                    key={item}
                    className="flex items-center justify-center gap-2.5 sm:gap-3 px-2.5 sm:px-3 text-left"
                  >
                    <BarIcon className="h-6 w-6 shrink-0 text-[#C9A45C]" />
                    <span className="text-xs font-medium text-[#FAF5E8] leading-snug">
                      {item}
                    </span>
                  </div>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => openActionModal("muktikhela")}
              className="inline-flex items-center gap-4 rounded-full border border-[#C9A45C]/70 bg-gradient-to-r from-[#071E14] via-[#0f3d26] to-[#071E14] pl-9 pr-2.5 py-2.5 text-base sm:text-lg font-medium text-[#FAF5E8] shadow-[0_10px_28px_rgba(201,164,92,0.38)] hover:brightness-110 transition-all cursor-pointer"
            >
              <span>{MUKTIKHELA_DATA.ctaLabel}</span>
              <span className="flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-full bg-gradient-to-b from-[#E7D7B5] to-[#C9A45C] text-[#071E14]">
                <ArrowRight className="h-4 w-4 stroke-[2.2]" />
              </span>
            </button>
          </div>
        </div>
      </section>

      <section
        id={AYURMITRA_DATA.id}
        className="bg-[#FDFBF7] text-[#0f3d26] scroll-mt-32"
      >
        <div className="w-full px-4 sm:px-6 lg:px-8 2xl:px-14 pt-5 sm:pt-2 pb-12">
          <div className="relative overflow-hidden rounded-[2rem] bg-[#071E14]">
            <div className="aspect-[16/9] lg:aspect-[21/9] w-full overflow-hidden">
              <img
                src={AYURMITRA_DATA.landscapeImage}
                alt={AYURMITRA_DATA.landscapeAlt || AYURMITRA_DATA.title}
                className="h-full w-full object-cover object-center opacity-85"
              />
            </div>
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#071E14]/90 via-[#071E14]/60 to-transparent"
            />

            <div className="p-6 sm:p-10 lg:p-14 sm:absolute sm:inset-y-0 sm:left-0 flex flex-col justify-end sm:max-w-xl space-y-3 text-[#FAF5E8]">
              {AYURMITRA_DATA.eyebrow && (
                <p className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.26em] text-[#C9A45C]">
                  {AYURMITRA_DATA.eyebrow}
                </p>
              )}
              <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-normal text-[#FAF5E8] leading-tight">
                {AYURMITRA_DATA.title}
              </h2>
              {AYURMITRA_DATA.subtitle && (
                <p className="text-xs sm:text-sm lg:text-base text-[#FAF5E8]/85 leading-relaxed">
                  {AYURMITRA_DATA.subtitle}
                </p>
              )}
              <div className="pt-2 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => openActionModal("ayurmitra")}
                  className="inline-flex items-center gap-2 rounded-full bg-[#C9A45C] px-5 py-2.5 text-xs sm:text-sm font-medium text-[#071E14] hover:bg-[#E7D7B5] transition-colors"
                >
                  <span>Join AyurMitra</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => openActionModal("muktikhela")}
                  className="inline-flex items-center gap-1.5 border-b border-[#E7D7B5]/50 pb-1 text-xs sm:text-sm font-medium text-[#FAF5E8] hover:border-[#C9A45C] hover:text-[#E7D7B5] transition-colors"
                >
                  <span>Play Muktikhela</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="relative overflow-hidden w-full py-14 sm:py-10 bg-gradient-to-br from-[#FAF5E8] via-[#F6EFE0] to-[#EDE5D5] text-[#0f3d26]">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -right-24 h-96 w-96 rounded-full bg-[#C9A45C]/25 blur-3xl"
          />

          <div className="relative w-full px-4 sm:px-6 lg:px-8 2xl:px-14">
            <div className="grid grid-cols-1 lg:grid-cols-[9fr_11fr] gap-10 lg:gap-0 items-start">
              <div className="flex flex-col gap-6 lg:pr-10">
                <div className="space-y-2">
                  <div className="flex items-center gap-3">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#8b6534] shrink-0">
                      Daily Rhythm
                    </p>
                    <span className="h-px w-16 bg-[#C9A45C]/55" />
                  </div>
                  <h3 className="font-serif text-3xl sm:text-4xl text-[#0f3d26] font-normal leading-[1.1] pt-3">
                    A Continuous
                    <span className="block font-normal text-[#8b6534]">
                      Companion Flow
                    </span>
                  </h3>
                  <p className="text-sm sm:text-base text-[#0f3d26]/80 leading-relaxed max-w-sm pt-3">
                    Your everyday guide for self-awareness, care, and natural
                    living with JYA.
                  </p>
                </div>

                <div className="space-y-1.5 pt-1">
                  {AYURMITRA_DATA.flowMoments.map((moment, idx) => {
                    const isFeatured = idx === 0;
                    const IconComp = FLOW_ICONS[idx % FLOW_ICONS.length];
                    return (
                      <motion.div
                        key={moment.title}
                        whileHover={{ y: -1 }}
                        className={`relative rounded-2xl border px-4 sm:px-5 flex items-center justify-between gap-3 transition-all ${
                          isFeatured
                            ? "py-7 mb-3 rounded-3xl border-[#C9A45C]/30 bg-gradient-to-br from-[#071E14] via-[#0f3d26] to-[#1a5c3a] text-[#FAF5E8] shadow-lg shadow-[#071E14]/25"
                            : "py-2.5 border-white/80 bg-gradient-to-b from-[#FFFDF9]/85 to-[#FAF5E8]/80 text-[#0f3d26] shadow-lg shadow-[#071E14]/5 hover:border-[#C9A45C]"
                        }`}
                      >
                        <div className="flex items-center gap-5 min-w-0">
                          {isFeatured ? (
                            <>
                              <div className="relative shrink-0 w-[74px] h-[136px] -mt-9 -mb-3 -rotate-6 rounded-[1.15rem] bg-gradient-to-b from-[#E7D7B5] via-[#C9A45C] to-[#E7D7B5] p-[3px] shadow-2xl shadow-black/40">
                                <div className="h-full w-full rounded-[1rem] bg-[#071E14] p-[2px]">
                                  <div className="relative h-full w-full rounded-[0.9rem] bg-gradient-to-b from-[#0D3323] via-[#1a5c3a] to-[#071E14] flex flex-col items-center justify-center">
                                    <span className="absolute top-1.5 h-1.5 w-6 rounded-full bg-[#071E14]" />
                                    <span className="h-5 w-5 rounded-full border border-[#C9A45C]/75 mb-2" />
                                    <span className="text-[10px] font-semibold text-[#FAF5E8]">
                                      AyurMitra
                                    </span>
                                  </div>
                                </div>
                              </div>
                              <span className="hidden sm:block h-16 w-px shrink-0 bg-[#C9A45C]/35" />
                            </>
                          ) : (
                            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#EDE5D5] bg-[#FAF5E8] text-[#0f3d26]">
                              <IconComp className="h-5 w-5" />
                            </span>
                          )}

                          <div className="min-w-0">
                            <h4
                              className={`font-serif text-base sm:text-lg leading-snug ${
                                isFeatured
                                  ? "text-[#FAF5E8] font-medium"
                                  : "text-[#0f3d26] font-medium"
                              }`}
                            >
                              {moment.title}
                            </h4>
                            <p
                              className={`mt-0.5 text-xs leading-relaxed ${
                                isFeatured
                                  ? "text-[#FAF5E8]/85 text-sm"
                                  : "text-[#0f3d26]/75"
                              }`}
                            >
                              {moment.detail}
                            </p>
                          </div>
                        </div>

                        <button
                          type="button"
                          onClick={() =>
                            moment.href
                              ? window.open(
                                  moment.href,
                                  "_blank",
                                  "noopener,noreferrer",
                                )
                              : openActionModal(
                                  moment.presetKey || "ayurmitra",
                                  moment.title,
                                )
                          }
                          className={`shrink-0 inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
                            isFeatured
                              ? "bg-[#FAF5E8] text-[#071E14] hover:bg-[#E7D7B5] shadow-md px-5 py-3 text-sm"
                              : "border border-[#0f3d26]/45 bg-transparent text-[#0f3d26] hover:bg-[#0f3d26] hover:text-[#FAF5E8]"
                          }`}
                        >
                          <span>{moment.actionLabel || "Explore"}</span>
                          <ArrowRight className="h-3.5 w-3.5" />
                        </button>
                      </motion.div>
                    );
                  })}
                </div>
              </div>

              <div className="flex flex-col gap-8 lg:pl-10 lg:border-l lg:border-[#EDE5D5]">
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#8b6534] shrink-0">
                      Your SelfJourney Scope
                    </p>
                    <span className="flex-1 h-px bg-[#C9A45C]/45" />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {AYURMITRA_DATA.dimensions.map((item, idx) => {
                      const ScopeIcon = SCOPE_ICONS[idx % SCOPE_ICONS.length];
                      return (
                        <div
                          key={item.name}
                          className="rounded-2xl border border-white/80 bg-gradient-to-b from-[#FFFDF9]/85 to-[#FAF5E8]/80 p-5 flex items-center justify-between gap-3 shadow-lg shadow-[#071E14]/5 hover:border-[#C9A45C] transition-colors"
                        >
                          <div className="flex items-start gap-3.5 min-w-0">
                            <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#EDE5D5] bg-[#FAF5E8] text-[#0f3d26]">
                              <ScopeIcon className="h-4 w-4" />
                            </span>
                            <div className="space-y-1.5 min-w-0">
                              <h4 className="font-serif text-base sm:text-lg text-[#0f3d26] leading-snug">
                                {item.name}
                              </h4>
                              <p className="text-xs text-[#0f3d26]/75 leading-relaxed">
                                {item.note}
                              </p>
                            </div>
                          </div>

                          {idx === 0 && (
                            <div className="shrink-0 w-24 h-16 flex items-center justify-end">
                              <svg
                                viewBox="0 0 96 56"
                                className="w-24 h-14 overflow-visible"
                                aria-hidden="true"
                              >
                                <defs>
                                  <linearGradient
                                    id="v4WellnessArea"
                                    x1="0"
                                    y1="0"
                                    x2="0"
                                    y2="1"
                                  >
                                    <stop
                                      offset="0%"
                                      stopColor="#1a5c3a"
                                      stopOpacity="0.24"
                                    />
                                    <stop
                                      offset="100%"
                                      stopColor="#1a5c3a"
                                      stopOpacity="0"
                                    />
                                  </linearGradient>
                                </defs>
                                <path
                                  d="M4 46 C18 44, 24 24, 38 24 C50 24, 54 34, 68 28 C78 24, 86 14, 92 8 L92 52 L4 52 Z"
                                  fill="url(#v4WellnessArea)"
                                />
                                <path
                                  d="M4 46 C18 44, 24 24, 38 24 C50 24, 54 34, 68 28 C78 24, 86 14, 92 8"
                                  fill="none"
                                  stroke="#1a5c3a"
                                  strokeWidth="2.2"
                                  strokeLinecap="round"
                                />
                                <circle
                                  cx="38"
                                  cy="24"
                                  r="2.2"
                                  fill="#1a5c3a"
                                />
                                <circle
                                  cx="68"
                                  cy="28"
                                  r="2.2"
                                  fill="#1a5c3a"
                                />
                                <circle cx="92" cy="8" r="2.8" fill="#0f3d26" />
                              </svg>
                            </div>
                          )}

                          {idx === 1 && (
                            <div className="relative shrink-0 h-20 w-20 flex items-center justify-center">
                              <svg
                                viewBox="0 0 80 80"
                                className="h-20 w-20 -rotate-90"
                                aria-hidden="true"
                              >
                                <circle
                                  cx="40"
                                  cy="40"
                                  r="34"
                                  fill="none"
                                  stroke="#EDE5D5"
                                  strokeWidth="6.5"
                                />
                                <circle
                                  cx="40"
                                  cy="40"
                                  r="34"
                                  fill="none"
                                  stroke="#0f3d26"
                                  strokeWidth="6.5"
                                  strokeLinecap="round"
                                  strokeDasharray="213.63"
                                  strokeDashoffset="17.1"
                                />
                              </svg>
                              <div className="absolute inset-0 flex flex-col items-center justify-center leading-none">
                                <span className="text-xs font-bold text-[#0f3d26]">
                                  92%
                                </span>
                                <span className="text-[9px] text-[#8b6534] font-medium mt-0.5">
                                  Balance
                                </span>
                              </div>
                            </div>
                          )}

                          {idx === 2 && (
                            <div
                              className="relative shrink-0 w-16 h-16 flex items-center justify-center"
                              aria-hidden="true"
                            >
                              <div className="absolute right-1.5 top-1.5 h-12 w-10 rounded-lg border border-[#EDE5D5] bg-[#FAF5E8] rotate-6" />
                              <div className="relative h-12 w-10 rounded-lg border border-[#EDE5D5] bg-[#FFFDF9] p-2 flex flex-col justify-center gap-1.5 shadow-sm">
                                <span className="h-1 w-full rounded-full bg-[#C9A45C]" />
                                <span className="h-1 w-4/5 rounded-full bg-[#0f3d26]/25" />
                                <span className="h-1 w-3/5 rounded-full bg-[#0f3d26]/20" />
                                <span className="h-1 w-4/5 rounded-full bg-[#0f3d26]/15" />
                              </div>
                            </div>
                          )}

                          {idx > 2 && (
                            <div
                              className="relative shrink-0 w-16 h-16 flex items-center justify-center"
                              aria-hidden="true"
                            >
                              <div className="relative w-12 h-12 rounded-xl border border-[#EDE5D5] bg-[#FAF5E8] overflow-visible shadow-sm">
                                <div className="h-3.5 bg-[#EDE5D5] rounded-t-xl border-b border-[#C9A45C]/30 flex items-center justify-around px-2">
                                  <span className="h-1 w-1 rounded-full bg-[#8b6534]" />
                                  <span className="h-1 w-1 rounded-full bg-[#8b6534]" />
                                </div>
                                <div className="p-2 flex flex-col gap-1">
                                  <span className="h-1 w-6 rounded-full bg-[#C9A45C]/50" />
                                  <span className="h-1 w-4 rounded-full bg-[#C9A45C]/40" />
                                </div>
                                <span className="absolute -bottom-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-[#FAF5E8] border border-[#C9A45C] text-[#0f3d26]">
                                  <Check className="h-3 w-3" />
                                </span>
                              </div>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>

                <div className="relative min-h-[190px] flex flex-col justify-center overflow-hidden rounded-2xl bg-gradient-to-br from-[#071E14] via-[#0D3323] to-[#071E14] p-6 sm:p-8 text-[#FAF5E8] shadow-xl space-y-7 mt-2 border border-[#C9A45C]/25">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_38%_18%,rgba(201,164,92,0.32),transparent_58%),radial-gradient(ellipse_at_90%_90%,rgba(26,92,58,0.45),transparent_50%)]"
                  />

                  <div className="relative flex items-center gap-3">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#E7D7B5] shrink-0">
                      Living Sanctuary Access
                    </p>
                    <span className="h-px w-16 bg-[#C9A45C]/35" />
                  </div>

                  <div className="relative grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-6 gap-y-5 sm:gap-y-0 sm:divide-x divide-[#C9A45C]/25">
                    {AYURMITRA_DATA.ecosystemReach.map((line, idx) => {
                      const AccessIcon =
                        ACCESS_ICONS[idx % ACCESS_ICONS.length];
                      return (
                        <div
                          key={line}
                          className="flex flex-col items-center text-center px-2.5 gap-2.5"
                        >
                          <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#C9A45C]/30 bg-white/5 text-[#E7D7B5]">
                            <AccessIcon className="h-5 w-5" />
                          </span>
                          <p className="text-[11px] sm:text-xs font-medium text-[#FAF5E8]/95 leading-snug">
                            {line}
                          </p>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        id={MOVEMENT_JOURNEY_DATA.id}
        className="relative w-full overflow-hidden bg-gradient-to-b from-[#FAF5EA] via-[#F4ECDC] to-[#EDE1C8] text-[#113B22] scroll-mt-32"
      >
        <svg
          viewBox="0 0 1440 460"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 inset-x-0 h-[56%] sm:h-[54%] lg:h-[56%] w-full"
        >
          <path
            d="M0,95 C150,-8 290,45 435,185 C590,335 765,305 975,215 C1185,120 1320,82 1440,36 L1440,460 L0,460 Z"
            fill="#0B331E"
          />
        </svg>

        <div className="relative z-10 w-full px-4 sm:px-8 lg:px-12 2xl:px-16 pt-12 sm:pt-14 pb-10 sm:pb-12">
          <div className="grid gap-8 items-start">
            <div className="lg:col-span-8 space-y-3">
              <div className="flex items-center gap-4">
                <p className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.26em] text-[#113B22] shrink-0">
                  {MOVEMENT_JOURNEY_DATA.eyebrow}
                </p>
                <span className="h-px w-28 sm:w-52 bg-[#113B22]/25" />
              </div>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold leading-[1.1]">
                <span className="block text-[#113B22]">
                  {MOVEMENT_JOURNEY_DATA.titleLineOne}
                </span>
                <span className="block text-[#8B4419]">
                  {MOVEMENT_JOURNEY_DATA.titleLineTwo}
                </span>
              </h2>
            </div>

            <div className="lg:col-span-4 lg:border-l lg:border-[#113B22]/20 lg:pl-7 space-y-2.5">
              <p className="text-xs sm:text-sm text-[#1E2720] leading-relaxed">
                {MOVEMENT_JOURNEY_DATA.subtitle}
              </p>
            </div>
          </div>

          <div className="relative mt-8 lg:mt-2 xl:-mt-5 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[1fr_1fr_1fr_1.56fr] gap-6 lg:gap-0 items-stretch lg:items-end">
            <div
              aria-hidden="true"
              className="hidden lg:block pointer-events-none absolute bottom-0 inset-x-0 h-px bg-gradient-to-r from-[#DFB977]/20 via-[#DFB977]/65 to-[#DFB977]/20 z-40"
            />
            {MOVEMENT_JOURNEY_DATA.phases.map((item, idx) => {
              const cfg = PHASE_CARD_THEMES[idx % PHASE_CARD_THEMES.length];
              return (
                <motion.div
                  key={item.number}
                  className={`group relative w-full text-left transition-transform duration-300 hover:-translate-y-1 ${cfg.heightClass}`}
                >
                  <div
                    className={`relative h-full w-full flex flex-col justify-between overflow-hidden rounded-2xl lg:rounded-none lg:bg-none lg:bg-transparent ${cfg.mobileSurface}`}
                  >
                    <svg
                      viewBox="0 0 400 600"
                      preserveAspectRatio="none"
                      aria-hidden="true"
                      className="pointer-events-none hidden lg:block absolute inset-0 h-full w-full z-0"
                    >
                      {cfg.useGrad && (
                        <defs>
                          <linearGradient
                            id="phase4CardGrad"
                            x1="0"
                            y1="0"
                            x2="0"
                            y2="1"
                          >
                            <stop offset="0%" stopColor="#944B1E" />
                            <stop offset="55%" stopColor="#823F16" />
                            <stop offset="100%" stopColor="#793A13" />
                          </linearGradient>
                        </defs>
                      )}
                      <path
                        d={cfg.cardPath}
                        fill={cfg.useGrad ? "url(#phase4CardGrad)" : cfg.fill}
                      />
                    </svg>

                    <div
                      className={`relative z-10 px-5 sm:px-6 pb-2 ${cfg.padClass}`}
                    >
                      <p
                        className={`font-serif text-3xl sm:text-4xl font-bold leading-none ${cfg.numberClass}`}
                      >
                        {item.number}
                      </p>
                      <p
                        className={`mt-2 text-[10px] font-semibold uppercase tracking-[0.22em] ${cfg.eyebrowClass}`}
                      >
                        {item.phaseLabel}
                      </p>
                      <span className="mt-1.5 block h-px w-4 bg-current opacity-55" />
                      <h3
                        className={`mt-2.5 font-serif text-2xl sm:text-[1.68rem] font-bold leading-[1.12] ${cfg.titleClass}`}
                      >
                        {item.question}
                      </h3>
                      <span
                        className={`mt-3 inline-block rounded-[3px] px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.13em] leading-snug ${cfg.badgeClass}`}
                      >
                        {item.reflection}
                      </span>
                      {item.keywords && (
                        <p className="mt-3.5 text-xs font-medium text-[#FAF1E0] leading-relaxed max-w-[21rem]">
                          {item.keywords}
                        </p>
                      )}
                      {item.quote && (
                        <p className="mt-2.5 text-xs italic text-[#F4E3C6]/90 leading-relaxed max-w-[19rem]">
                          {item.quote}
                        </p>
                      )}
                    </div>

                    <div
                      className={`relative z-10 mt-auto w-full shrink-0 overflow-hidden ${cfg.photoHeightClass}`}
                    >
                      <svg
                        viewBox="0 0 400 52"
                        preserveAspectRatio="none"
                        aria-hidden="true"
                        className="pointer-events-none absolute -top-px inset-x-0 z-10 h-12 w-full"
                      >
                        <path d={cfg.curvePath} fill={cfg.fill} />
                      </svg>
                      <img
                        src={item.image}
                        alt={item.imageAlt}
                        className={`h-full w-full object-cover ${cfg.imgPosClass} transition-transform duration-700 group-hover:scale-105`}
                      />
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* <div className="pt-8 sm:pt-9 flex flex-col lg:flex-row lg:items-center justify-center gap-7">
            <button
              type="button"
              onClick={() => openActionModal("muktikhela")}
              className="self-center lg:self-auto shrink-0 inline-flex items-center gap-3 rounded-full bg-[#FAF3E4] px-7 py-3.5 text-sm font-semibold text-[#113B22] shadow-xl hover:bg-[#EDE0C4] transition-colors cursor-pointer"
            >
              <span>{MOVEMENT_JOURNEY_DATA.ctaLabel}</span>
              <ArrowRight className="h-4 w-4 text-[#113B22]" />
            </button>
          </div> */}
        </div>
      </section>

      <section className="relative w-full py-10 sm:py-12 lg:py-14 bg-gradient-to-br from-[#FBFBF8] via-[#F7F6F0] to-[#F1F0E7] border-t border-[#E6E4DA] text-[#0F3D26]">
        <div className="w-full px-4 sm:px-8 lg:px-10 xl:px-14">
          <div className="grid grid-cols-1 lg:grid-cols-[minmax(310px,0.92fr)_minmax(0,2.08fr)] lg:grid-rows-[auto_1fr] gap-x-8 xl:gap-x-12 gap-y-5 items-stretch">
            <div className="lg:col-start-1 lg:row-start-1 flex flex-col gap-5">
              <div className="space-y-2.5">
                <div className="flex items-center gap-3">
                  <p className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.24em] text-[#113B22] shrink-0">
                    {MOVEMENT_JOURNEY_DATA.roadmapHeading}
                  </p>
                  <span className="h-px flex-1 max-w-[5rem] bg-[#C9A45C]" />
                </div>
                <h2 className="font-serif text-3xl sm:text-4xl font-bold leading-[1.08] tracking-tight">
                  <span className="block text-[#0F3D26]">
                    {MOVEMENT_JOURNEY_DATA.roadmapTitleStart}
                  </span>
                  <span className="block text-[#78491C] mt-0.5">
                    {MOVEMENT_JOURNEY_DATA.roadmapTitleEnd}
                  </span>
                </h2>
                <p className="text-[13px] sm:text-sm text-[#243429] leading-relaxed">
                  {MOVEMENT_JOURNEY_DATA.roadmapSubheading}
                </p>
              </div>

              <div className="rounded-2xl bg-gradient-to-br from-[#FBFBF7] via-[#F5F7EF] to-[#EBF0E2] border border-[#DCE2D2] shadow-[0_10px_26px_rgba(7,30,20,0.06)] overflow-hidden p-4 sm:p-5 flex flex-col gap-4">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-start gap-3 min-w-0">
                    <span className="h-11 w-11 rounded-xl bg-gradient-to-br from-[#B5823F] via-[#905E20] to-[#6E4212] text-[#FAF5E8] flex items-center justify-center shadow-md ring-1 ring-[#D7B983]/50 shrink-0">
                      <Layers className="h-5 w-5 stroke-[1.7]" />
                    </span>
                    <h3 className="font-serif font-bold text-base sm:text-[17px] leading-[1.18] text-[#0F3D26]">
                      {MOVEMENT_JOURNEY_DATA.roadmapPathTitle}
                    </h3>
                  </div>

                  <div className="relative -mt-4 -mr-4 sm:-mt-5 sm:-mr-5 w-[53%] h-28 sm:h-32 shrink-0 overflow-hidden rounded-bl-[2.25rem]">
                    <img
                      src={MOVEMENT_JOURNEY_DATA.roadmapPathImage}
                      alt={MOVEMENT_JOURNEY_DATA.roadmapPathAlt}
                      loading="lazy"
                      className="h-full w-full object-cover object-center"
                    />
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-y-0 left-0 w-9 bg-gradient-to-r from-[#F6F8F1] via-[#F6F8F1]/40 to-transparent"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <p className="text-xs font-bold text-[#0E2417]">
                    {MOVEMENT_JOURNEY_DATA.roadmapProgressLabel}
                  </p>
                  <div className="flex items-center gap-3">
                    <div
                      aria-hidden="true"
                      className="flex-1 grid grid-cols-9 gap-[2px] rounded-full bg-[#DCE4D5]/70 p-0.5"
                    >
                      {PROGRESS_SEGMENT_CLASSES.slice(0, totalRoadmapSteps).map(
                        (segClass, segIdx) => (
                          <span
                            key={segIdx}
                            className={`h-2.5 first:rounded-l-full last:rounded-r-full ${segClass}`}
                          />
                        ),
                      )}
                    </div>
                    <span className="text-xs font-bold text-[#0E2417] shrink-0">
                      {totalRoadmapSteps} Steps
                    </span>
                  </div>
                </div>
              </div>
              <div className="lg:col-start-1 lg:row-start-2 flex flex-col justify-end gap-4">
                <button
                  type="button"
                  onClick={() =>
                    openActionModal("appointment", "Health Follow-Up")
                  }
                  className="group w-full rounded-2xl bg-gradient-to-r from-[#EBF1E4] via-[#F2F6EC] to-[#E9EFE1] border border-[#D4DFCA] shadow-[0_8px_20px_rgba(7,30,20,0.05)] hover:shadow-[0_12px_26px_rgba(7,30,20,0.1)] p-4 sm:p-5 flex items-center gap-3.5 text-left transition-all duration-200 cursor-pointer"
                >
                  <span className="h-11 w-11 rounded-full bg-gradient-to-br from-[#3C6A3F] to-[#1D4728] text-[#FAF5E8] flex items-center justify-center shadow-md shrink-0">
                    <CalendarCheck className="h-5 w-5 stroke-[1.7]" />
                  </span>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-serif font-bold text-sm sm:text-[15px] text-[#0F3D26] leading-tight">
                      {MOVEMENT_JOURNEY_DATA.roadmapSeasonalCta.title}
                    </h3>
                    <p className="text-xs text-[#2C3A30] leading-snug mt-0.5">
                      {MOVEMENT_JOURNEY_DATA.roadmapSeasonalCta.subtitle}
                    </p>
                  </div>
                  <span className="h-8 w-8 rounded-full bg-[#FFFDF9] border border-[#CBD6C0] text-[#0F3D26] group-hover:bg-[#0F3D26] group-hover:text-[#FAF5E8] flex items-center justify-center transition-colors shrink-0">
                    <ArrowRight className="h-3.5 w-3.5 stroke-[2]" />
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => openActionModal("ayurmitra")}
                  className="w-full flex items-center justify-between gap-3 rounded-full bg-gradient-to-r from-[#0B301E] via-[#13462C] to-[#0E3923] hover:from-[#144C30] hover:to-[#0F3E26] text-[#FAF5E8] px-5 py-3 shadow-[0_10px_24px_rgba(7,30,20,0.18)] transition-all duration-200 cursor-pointer"
                >
                  <span className="text-xs sm:text-[13px] font-semibold tracking-tight">
                    {MOVEMENT_JOURNEY_DATA.roadmapCtaLabel}
                  </span>
                  <span className="h-7 w-7 rounded-full bg-[#F1DEC0] text-[#0E3923] flex items-center justify-center shrink-0">
                    <ArrowRight className="h-3.5 w-3.5 stroke-[2.2]" />
                  </span>
                </button>
              </div>
            </div>

            <div className="lg:col-start-2 lg:row-start-1 lg:row-span-2 flex flex-col justify-center">
              <div className="flex flex-col gap-3.5">
                {MOVEMENT_JOURNEY_DATA.roadmapPhases.map((phase, phaseIdx) => {
                  const phaseTheme = PHASE_VISUAL_THEMES[phaseIdx];
                  const phaseSteps = MOVEMENT_JOURNEY_DATA.journeySteps.filter(
                    (item) => item.phaseIndex === phaseIdx,
                  );
                  return (
                    <div key={phase.number} className="space-y-2 md:space-y-0">
                      <div className="flex md:hidden items-center gap-2.5 px-1">
                        <span
                          className={`h-7 w-7 rounded-full bg-gradient-to-br text-[#FAF5E8] text-xs font-bold flex items-center justify-center shadow-sm ${phaseTheme.medallionClass}`}
                        >
                          {phase.number}
                        </span>
                        <span className="font-serif font-bold text-sm text-[#0F3D26]">
                          {phase.title}
                        </span>
                      </div>

                      <div className="flex flex-col gap-2">
                        {phaseSteps.map((step, stepIdx) => {
                          const isFirstOverall =
                            phaseIdx === 0 && stepIdx === 0;
                          const isLastOverall =
                            phaseIdx ===
                              MOVEMENT_JOURNEY_DATA.roadmapPhases.length - 1 &&
                            stepIdx === phaseSteps.length - 1;
                          const topOffsetClass = isFirstOverall
                            ? "top-1/2"
                            : stepIdx === 0
                              ? "-top-3.5"
                              : "-top-2";
                          const bottomOffsetClass = isLastOverall
                            ? "bottom-1/2"
                            : stepIdx === phaseSteps.length - 1
                              ? "bottom-0"
                              : "-bottom-2";

                          return (
                            <div
                              key={step.number}
                              className="relative flex items-stretch"
                            >
                              <div className="hidden md:block relative w-28 xl:w-32 shrink-0">
                                <span
                                  aria-hidden="true"
                                  className={`absolute left-1/2 -translate-x-1/2 w-[1.5px] ${topOffsetClass} ${bottomOffsetClass} ${phaseTheme.lineClass}`}
                                />
                                <span
                                  aria-hidden="true"
                                  className={`absolute left-1/2 right-0 top-1/2 -translate-y-1/2 h-[1.5px] ${phaseTheme.lineClass}`}
                                />
                                {stepIdx === 1 ? (
                                  <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-20 p-1 rounded-full bg-[#FAF6EC] shadow-[0_8px_18px_rgba(7,30,20,0.15)] ring-1 ring-[#D9CEB7]">
                                    <div
                                      className={`h-20 w-20 xl:h-[5.5rem] xl:w-[5.5rem] rounded-full bg-gradient-to-br border-2 border-[#E6D5B3]/65 flex flex-col items-center justify-center text-center px-1.5 shadow-inner ${phaseTheme.medallionClass}`}
                                    >
                                      <span className="font-sans font-bold text-base xl:text-lg text-[#FAF5E8] leading-none">
                                        {phase.number}
                                      </span>
                                      <span className="text-[9.5px] xl:text-[10px] font-semibold text-[#F6EFE0] leading-tight mt-0.5">
                                        {phase.title}
                                      </span>
                                    </div>
                                  </div>
                                ) : (
                                  <span
                                    aria-hidden="true"
                                    className={`absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10 h-2.5 w-2.5 rounded-full bg-[#F7F6F0] border-2 ${phaseTheme.ringBorderClass}`}
                                  />
                                )}
                              </div>

                              <button
                                type="button"
                                onClick={() =>
                                  openActionModal(
                                    step.presetKey,
                                    step.presetOption,
                                  )
                                }
                                className={`group relative flex-1 min-w-0 text-left rounded-xl border bg-gradient-to-r shadow-[0_4px_12px_rgba(7,30,20,0.04)] hover:shadow-[0_8px_20px_rgba(7,30,20,0.1)] transition-all duration-200 overflow-hidden flex items-stretch min-h-[58px] cursor-pointer ${phaseTheme.cardClass}`}
                              >
                                <div className="pl-3.5 sm:pl-4 pr-2.5 flex items-center shrink-0">
                                  <span
                                    className={`inline-flex h-5 min-w-[1.95rem] items-center justify-center rounded-full px-1.5 text-[10.5px] font-bold tracking-wider shadow-sm ${phaseTheme.badgeClass}`}
                                  >
                                    {step.number}
                                  </span>
                                </div>
                                <div className="py-1.5 pr-2.5 flex-1 min-w-0 flex flex-col justify-center">
                                  <h3 className="font-sans text-[13px] sm:text-sm font-bold text-[#0E2417] leading-tight">
                                    {step.title}
                                  </h3>
                                  <p className="text-[11px] sm:text-xs text-[#37463C] leading-snug mt-0.5 line-clamp-1">
                                    {step.detail}
                                  </p>
                                </div>
                                <div className="relative w-[28%] sm:w-[30%] lg:w-[190px] xl:w-[225px] shrink-0 overflow-hidden">
                                  <img
                                    src={step.image}
                                    alt={step.imageAlt}
                                    loading="lazy"
                                    className={`h-full w-full object-cover transition-transform duration-500 group-hover:scale-105 ${step.imagePosClass || "object-center"}`}
                                  />
                                  <span
                                    aria-hidden="true"
                                    className={`pointer-events-none absolute inset-y-0 left-0 w-9 bg-gradient-to-r ${phaseTheme.photoFadeClass}`}
                                  />
                                </div>
                              </button>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      <AnimatePresence>
        {modalItem && (
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="v4-movement-modal-title"
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setModalItem(null)}
              className="fixed inset-0 bg-[#071E14]/75 backdrop-blur-sm"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ type: "spring", stiffness: 360, damping: 28 }}
              className="relative z-10 w-full max-w-lg rounded-3xl border border-[#C9A45C]/45 bg-[#FDFBF7] text-[#0f3d26] shadow-2xl overflow-hidden"
            >
              <div className="bg-[#071E14] text-[#FAF5E8] px-6 py-5 flex items-start justify-between gap-4 border-b border-[#C9A45C]/25">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#C9A45C]">
                    {modalItem.category || "Shatayush World"}
                  </p>
                  <h3
                    id="v4-movement-modal-title"
                    className="mt-1 font-serif text-xl sm:text-2xl text-[#FAF5E8]"
                  >
                    {modalItem.title}
                  </h3>
                  {modalItem.fee && (
                    <p className="mt-1 text-xs font-medium text-[#E7D7B5]">
                      {modalItem.fee}
                    </p>
                  )}
                </div>
                <button
                  type="button"
                  aria-label="Close modal"
                  onClick={() => setModalItem(null)}
                  className="rounded-full border border-[#C9A45C]/30 p-2 text-[#FAF5E8]/80 hover:text-[#FAF5E8] hover:border-[#C9A45C] transition-colors"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="p-6">
                {modalSubmitted ? (
                  <div className="py-6 text-center space-y-4">
                    <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#E6EFEA] text-[#0f3d26]">
                      <CheckCircle2 className="h-6 w-6 text-[#0f3d26]" />
                    </div>
                    <div className="space-y-1.5">
                      <h4 className="font-serif text-xl sm:text-2xl text-[#0f3d26]">
                        Request Recorded
                      </h4>
                      <p className="text-xs sm:text-sm text-[#0f3d26]/80 leading-relaxed max-w-sm mx-auto">
                        Thank you, {modalName}. Your registration request for{" "}
                        <span className="font-semibold text-[#0f3d26]">
                          {modalItem.title}
                        </span>
                        {modalPreference ? ` (${modalPreference})` : ""} is
                        prepared for our coordination desk.
                      </p>
                    </div>
                    <div className="rounded-2xl border border-[#EDE5D5] bg-[#FAF5E8] p-3.5 text-xs text-[#0f3d26]/80 space-y-1">
                      {modalItem.schedule && (
                        <p className="flex items-center justify-center gap-1.5">
                          <Calendar className="h-3.5 w-3.5 text-[#8b6534]" />
                          <span>{modalItem.schedule}</span>
                        </p>
                      )}
                      {modalItem.timing && (
                        <p className="flex items-center justify-center gap-1.5">
                          <Clock className="h-3.5 w-3.5 text-[#8b6534]" />
                          <span>{modalItem.timing}</span>
                        </p>
                      )}
                    </div>
                    <button
                      type="button"
                      onClick={() => setModalItem(null)}
                      className="inline-flex items-center justify-center rounded-full bg-[#0f3d26] px-6 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#FAF5E8] hover:bg-[#1a5c3a] transition-colors"
                    >
                      Done
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleModalSubmit} className="space-y-4">
                    {modalItem.summary && (
                      <p className="text-xs sm:text-sm text-[#0f3d26]/80 leading-relaxed rounded-2xl border border-[#EDE5D5] bg-[#FAF5E8] p-3.5">
                        {modalItem.summary}
                      </p>
                    )}

                    {modalItem.options && modalItem.options.length > 0 && (
                      <div className="space-y-1.5">
                        <label
                          htmlFor="v4-pref-select"
                          className="block text-xs font-bold uppercase tracking-wider text-[#8b6534]"
                        >
                          Select Track / Option
                        </label>
                        <select
                          id="v4-pref-select"
                          value={modalPreference}
                          onChange={(e) => setModalPreference(e.target.value)}
                          className="w-full rounded-xl border border-[#EDE5D5] bg-[#FFFDF9] px-3.5 py-2.5 text-sm text-[#0f3d26] focus:border-[#C9A45C] focus:outline-none"
                        >
                          {modalItem.options.map((opt) => (
                            <option key={opt} value={opt}>
                              {opt}
                            </option>
                          ))}
                        </select>
                      </div>
                    )}

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div className="space-y-1.5">
                        <label
                          htmlFor="v4-participant-name"
                          className="block text-xs font-bold uppercase tracking-wider text-[#8b6534]"
                        >
                          Full Name
                        </label>
                        <input
                          id="v4-participant-name"
                          type="text"
                          required
                          value={modalName}
                          onChange={(e) => setModalName(e.target.value)}
                          placeholder="Enter your name"
                          className="w-full rounded-xl border border-[#EDE5D5] bg-[#FFFDF9] px-3.5 py-2.5 text-sm text-[#0f3d26] focus:border-[#C9A45C] focus:outline-none"
                        />
                      </div>
                      <div className="space-y-1.5">
                        <label
                          htmlFor="v4-participant-contact"
                          className="block text-xs font-bold uppercase tracking-wider text-[#8b6534]"
                        >
                          Phone or Email
                        </label>
                        <input
                          id="v4-participant-contact"
                          type="text"
                          required
                          value={modalContact}
                          onChange={(e) => setModalContact(e.target.value)}
                          placeholder="Phone number or email"
                          className="w-full rounded-xl border border-[#EDE5D5] bg-[#FFFDF9] px-3.5 py-2.5 text-sm text-[#0f3d26] focus:border-[#C9A45C] focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <label
                        htmlFor="v4-participant-notes"
                        className="block text-xs font-bold uppercase tracking-wider text-[#8b6534]"
                      >
                        Health Goal or Note
                      </label>
                      <textarea
                        id="v4-participant-notes"
                        rows={2}
                        value={modalNotes}
                        onChange={(e) => setModalNotes(e.target.value)}
                        placeholder="Optional wellness context or preferred date"
                        className="w-full rounded-xl border border-[#EDE5D5] bg-[#FFFDF9] px-3.5 py-2 text-sm text-[#0f3d26] focus:border-[#C9A45C] focus:outline-none"
                      />
                    </div>

                    <div className="flex items-center justify-between gap-3 pt-2">
                      <span className="inline-flex items-center gap-1.5 text-xs text-[#0f3d26]/70">
                        <ShieldCheck className="h-4 w-4 text-[#0f3d26]" />
                        <span>Case History ready</span>
                      </span>
                      <button
                        type="submit"
                        className="rounded-full bg-[#0f3d26] px-6 py-2.5 text-xs sm:text-sm font-semibold text-[#FAF5E8] hover:bg-[#1a5c3a] transition-colors"
                      >
                        Confirm Request
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </main>
  );
}
