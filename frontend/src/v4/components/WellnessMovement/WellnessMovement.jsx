import AcUnitRoundedIcon from "@mui/icons-material/AcUnitRounded";
import DevicesRoundedIcon from "@mui/icons-material/DevicesRounded";
import EventAvailableRoundedIcon from "@mui/icons-material/EventAvailableRounded";
import ExploreRoundedIcon from "@mui/icons-material/ExploreRounded";
import ExtensionRoundedIcon from "@mui/icons-material/ExtensionRounded";
import FingerprintRoundedIcon from "@mui/icons-material/FingerprintRounded";
import FolderSharedRoundedIcon from "@mui/icons-material/FolderSharedRounded";
import HealthAndSafetyRoundedIcon from "@mui/icons-material/HealthAndSafetyRounded";
import HotelRoundedIcon from "@mui/icons-material/HotelRounded";
import LayersRoundedIcon from "@mui/icons-material/LayersRounded";
import LocalHospitalRoundedIcon from "@mui/icons-material/LocalHospitalRounded";
import MedicalServicesRoundedIcon from "@mui/icons-material/MedicalServicesRounded";
import MonitorHeartRoundedIcon from "@mui/icons-material/MonitorHeartRounded";
import PlayArrowRoundedIcon from "@mui/icons-material/PlayArrowRounded";
import PsychologyRoundedIcon from "@mui/icons-material/PsychologyRounded";
import RouteRoundedIcon from "@mui/icons-material/RouteRounded";
import ScheduleRoundedIcon from "@mui/icons-material/ScheduleRounded";
import TrendingUpRoundedIcon from "@mui/icons-material/TrendingUpRounded";
import VerifiedRoundedIcon from "@mui/icons-material/VerifiedRounded";
import VideoCallRoundedIcon from "@mui/icons-material/VideoCallRounded";
import WaterDropRoundedIcon from "@mui/icons-material/WaterDropRounded";
import WbSunnyRoundedIcon from "@mui/icons-material/WbSunnyRounded";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  BarChart3,
  BookOpen,
  Briefcase,
  Building2,
  Calendar,
  CalendarCheck,
  CheckCircle2,
  ClipboardList,
  Clock,
  FilePlus2,
  Flower2,
  Gamepad2,
  GraduationCap,
  HandHeart,
  Heart,
  HeartHandshake,
  HeartPulse,
  Infinity as InfinityIcon,
  Layers,
  Mic,
  Shield,
  ShieldCheck,
  ShieldPlus,
  Smartphone,
  Sparkles,
  Sprout,
  Stethoscope,
  UserRound,
  Users,
  X,
} from "lucide-react";
import { useEffect, useId, useLayoutEffect, useRef, useState } from "react";
import wellnessDigitalBg from "../../../assets/images/v4-movement/digital-geru-sanctuary-bg.jpg";
import { useLenis } from "../../../components/common/SmoothScroll";
import SeasonalAcademyCard from "../../../components/ui/SeasonalAcademyCard";
import {
  BOOKING_PRESETS,
  HERO_DATA,
  MOVEMENT_AYURMITRA_SECTION_DATA,
  MOVEMENT_DIGITAL_DATA,
  MOVEMENT_EVERYONE_DATA,
  MOVEMENT_FOUNDATIONS_DATA,
  MOVEMENT_JOURNEY_DATA,
  MOVEMENT_MUKTIKHELA_SECTION_DATA,
  MOVEMENT_OFFERINGS_DATA,
  MOVEMENT_REIMAGINE_DATA,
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

const REVEAL_EASING = "cubic-bezier(0.22, 1, 0.36, 1)";
const REVEAL_META = new WeakMap();
const PENDING_REVEAL_ELS = new Set();
let sharedRevealObserver = null;
let scrollSweepListening = false;
let scrollSweepRaf = 0;

function prefersReducedMotionQuery() {
  return (
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

function playRevealAnimation(el, { delayMs, durationMs, kind }, immediateShow) {
  if (!el || el.dataset.revealed === "1") return;
  el.dataset.revealed = "1";
  el.classList.remove("opacity-0");

  if (immediateShow || typeof el.animate !== "function") return;

  const xFrom = kind === "left" ? -12 : kind === "right" ? 12 : 0;
  const yFrom = kind === "left" || kind === "right" ? 4 : 14;
  const scaleFrom = kind === "scale" ? 0.985 : 1;

  el.animate(
    [
      {
        opacity: 0.08,
        transform: `translate3d(${xFrom}px, ${yFrom}px, 0) scale(${scaleFrom})`,
      },
      {
        opacity: 1,
        transform: "translate3d(0, 0, 0) scale(1)",
      },
    ],
    {
      duration: durationMs,
      delay: delayMs,
      easing: REVEAL_EASING,
      fill: "backwards",
    },
  );
}

function unobserveRevealEl(el) {
  if (!el) return;
  PENDING_REVEAL_ELS.delete(el);
  if (sharedRevealObserver) {
    sharedRevealObserver.unobserve(el);
  }
  if (PENDING_REVEAL_ELS.size === 0 && scrollSweepListening) {
    window.removeEventListener("scroll", scheduleRevealSweep);
    scrollSweepListening = false;
  }
}

function runRevealSweep() {
  scrollSweepRaf = 0;
  if (typeof window === "undefined") return;
  const vh = window.innerHeight || 900;

  PENDING_REVEAL_ELS.forEach((el) => {
    const rect = el.getBoundingClientRect();
    if (rect.top <= vh + 90) {
      const meta = REVEAL_META.get(el) || {
        delayMs: 0,
        durationMs: 320,
        kind: "vertical",
      };
      unobserveRevealEl(el);
      playRevealAnimation(el, meta, rect.bottom <= 0);
    }
  });
}

function scheduleRevealSweep() {
  if (scrollSweepRaf) return;
  scrollSweepRaf = requestAnimationFrame(runRevealSweep);
}

function ensureRevealObserver() {
  if (typeof window === "undefined") return null;
  if (!sharedRevealObserver && "IntersectionObserver" in window) {
    sharedRevealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target;
          const meta = REVEAL_META.get(el) || {
            delayMs: 0,
            durationMs: 320,
            kind: "vertical",
          };
          unobserveRevealEl(el);
          playRevealAnimation(el, meta, entry.boundingClientRect.bottom <= 0);
        });
      },
      {
        rootMargin: "140px 0px 90px 0px",
        threshold: 0,
      },
    );
  }
  return sharedRevealObserver;
}

function registerRevealTarget(el, meta) {
  REVEAL_META.set(el, meta);
  PENDING_REVEAL_ELS.add(el);
  const observer = ensureRevealObserver();
  if (observer) {
    observer.observe(el);
  } else {
    playRevealAnimation(el, meta, true);
    return;
  }
  if (!scrollSweepListening && typeof window !== "undefined") {
    window.addEventListener("scroll", scheduleRevealSweep, { passive: true });
    scrollSweepListening = true;
  }
}

function ScrollReveal({
  children,
  className = "",
  delay = 0,
  duration = 0.34,
  kind = "vertical",
}) {
  const elRef = useRef(null);

  useLayoutEffect(() => {
    const el = elRef.current;
    if (!el || el.dataset.revealed === "1") return undefined;

    if (prefersReducedMotionQuery() || typeof window === "undefined") {
      el.dataset.revealed = "1";
      el.classList.remove("opacity-0");
      return undefined;
    }

    const meta = {
      delayMs: Math.round(Math.min(Math.max(delay, 0), 0.14) * 450),
      durationMs: Math.round(Math.min(Math.max(duration, 0.24), 0.38) * 1000),
      kind,
    };

    const rect = el.getBoundingClientRect();
    const vh = window.innerHeight || 900;

    if (rect.top <= vh * 0.96) {
      playRevealAnimation(el, meta, rect.bottom <= 0);
      return undefined;
    }

    el.classList.add("opacity-0");
    registerRevealTarget(el, meta);

    return () => {
      unobserveRevealEl(el);
      if (el.dataset.revealed !== "1") {
        el.classList.remove("opacity-0");
      }
    };
  }, [delay, duration, kind]);

  return (
    <div ref={elRef} className={`transform-gpu ${className}`}>
      {children}
    </div>
  );
}

function ScrollProgressLine() {
  const barRef = useRef(null);

  useEffect(() => {
    if (prefersReducedMotionQuery()) return undefined;
    let rafId = 0;

    const syncBar = () => {
      rafId = 0;
      const el = barRef.current;
      if (!el) return;
      const doc = document.documentElement;
      const scrollable = Math.max(1, doc.scrollHeight - window.innerHeight);
      const progress = Math.max(0, Math.min(1, window.scrollY / scrollable));
      el.style.transform = `scaleX(${progress})`;
    };

    const onScroll = () => {
      if (!rafId) rafId = requestAnimationFrame(syncBar);
    };

    syncBar();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <div
      ref={barRef}
      aria-hidden="true"
      className="pointer-events-none fixed top-0 left-0 right-0 z-50 h-[2.5px] origin-left scale-x-0 bg-gradient-to-r from-[#8B4D1E] via-[#C4933F] to-[#F0D388] will-change-transform"
    />
  );
}

function scrollToSection(id, lenis) {
  const el = document.getElementById(id);
  if (!el) return;
  if (lenis) {
    lenis.resize();
    lenis.scrollTo(el, { offset: -92, duration: 0.75 });
  } else {
    el.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

function AnimatedStatCounter({ value }) {
  const ref = useRef(null);
  const numericTarget = Number(String(value).replace(/[^0-9]/g, "")) || 0;
  const suffix = String(value).replace(/[0-9,]/g, "");
  const [displayCount, setDisplayCount] = useState(numericTarget);

  useEffect(() => {
    const el = ref.current;
    if (!el || numericTarget === 0 || prefersReducedMotionQuery()) return undefined;

    let rafId = 0;
    let started = false;

    const startCount = () => {
      if (started) return;
      started = true;
      const durationMs = 650;
      const startTime = performance.now();

      const step = (now) => {
        const t = Math.min(1, (now - startTime) / durationMs);
        const eased = 1 - Math.pow(1 - t, 3);
        setDisplayCount(Math.round(numericTarget * eased));
        if (t < 1) {
          rafId = requestAnimationFrame(step);
        } else {
          setDisplayCount(numericTarget);
        }
      };
      rafId = requestAnimationFrame(step);
    };

    if ("IntersectionObserver" in window) {
      const obs = new IntersectionObserver(
        (entries) => {
          if (entries.some((e) => e.isIntersecting)) {
            obs.disconnect();
            startCount();
          }
        },
        { rootMargin: "100px 0px 80px 0px", threshold: 0 },
      );
      obs.observe(el);
      return () => {
        obs.disconnect();
        if (rafId) cancelAnimationFrame(rafId);
      };
    }

    return undefined;
  }, [numericTarget]);

  return (
    <span ref={ref} className="tabular-nums">
      <span>{displayCount.toLocaleString("en-IN")}</span>
      {suffix}
    </span>
  );
}

function FoundationLongevityIcon({ className = "h-6 w-6" }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M2.5 12.2h4l2-5.4 3.2 10.6 2.3-6.8 1.8 1.6h5.7" />
    </svg>
  );
}

function FoundationNutritionIcon({ className = "h-6 w-6" }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M7.2 3.2v5.4c0 1.4 1 2.5 2.2 2.8V20.8M5.4 3.2v4.6a2.8 2.8 0 0 0 5.6 0V3.2M8.2 3.2v17.6"
        stroke="currentColor"
        strokeWidth="1.65"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M15.8 3.2v17.6M15.8 3.2c1.8 0 2.8 2.4 2.8 5.2 0 2.1-.8 3.8-2.8 4.2"
        stroke="currentColor"
        strokeWidth="1.65"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function FoundationMentalIcon({ className = "h-6 w-6" }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <circle cx="12" cy="6.2" r="2.2" />
      <path d="M6.8 15.2l1.8-3.4c.7-1.4 1.8-2 3.4-2s2.7.6 3.4 2l1.8 3.4" />
      <path d="M5 17.6c0-1 .9-1.9 2-1.9h10c1.1 0 2 .9 2 1.9 0 1-.8 1.8-1.9 1.8H6.9c-1.1 0-1.9-.8-1.9-1.8Z" />
      <path d="M10.2 17.6h3.6" />
    </svg>
  );
}

function FoundationPreventiveIcon({ className = "h-6 w-6" }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M12 2.8L4.8 5.6v5.7c0 4.6 3.1 8.6 7.2 9.9 4.1-1.3 7.2-5.3 7.2-9.9V5.6L12 2.8ZM10.9 8h2.2v2.7h2.7v2.2h-2.7v2.7h-2.2v-2.7H8.2v-2.2h2.7V8Z"
      />
    </svg>
  );
}

function FoundationNatureIcon({ className = "h-6 w-6" }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <circle cx="12" cy="12" r="8.8" stroke="currentColor" strokeWidth="1.6" />
      <path
        d="M7.2 6.8c1.5-.9 2.9-.4 3.4.8.4.9-.5 1.8-1.2 2.4-.8.7-.6 1.9.3 2.5.9.6 1.5 1.7 1.1 2.8-.4 1-1.4 2.4-2.5 2.7-1.1-.7-2.4-2.4-2.8-4.5-.4-2.3.3-5.1 1.7-6.7Zm7.6.2c1.6.9 2.9 2.6 3.2 4.6.2 1.2-.6 2.5-1.4 3-.9.5-1.9.2-2.4-.5-.6-.9-.1-2 .3-2.9.4-.9-.3-1.8-.9-2.2-.8-.5-.7-1.7.4-2.2l.8.2Z"
        fill="currentColor"
        fillOpacity="0.9"
      />
    </svg>
  );
}

function FoundationSocialIcon({ className = "h-6 w-6" }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.55"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <circle cx="12" cy="7.6" r="2.2" />
      <path d="M7.6 19.2c0-2.5 2-4.3 4.4-4.3s4.4 1.8 4.4 4.3" />
      <circle cx="6.2" cy="9.6" r="1.7" />
      <path d="M2.8 18.8c0-1.9 1.4-3.3 3.4-3.4" />
      <circle cx="17.8" cy="9.6" r="1.7" />
      <path d="M21.2 18.8c0-1.9-1.4-3.3-3.4-3.4" />
    </svg>
  );
}

function FoundationDimensionIcon({ id, className = "h-6 w-6" }) {
  if (id === "longevity") {
    return <FoundationLongevityIcon className={className} />;
  }
  if (id === "nutrition") {
    return <FoundationNutritionIcon className={className} />;
  }
  if (id === "mental") {
    return <FoundationMentalIcon className={className} />;
  }
  if (id === "preventive") {
    return <FoundationPreventiveIcon className={className} />;
  }
  if (id === "nature") {
    return <FoundationNatureIcon className={className} />;
  }
  return <FoundationSocialIcon className={className} />;
}

/** Curved solid-to-photo SVG feathered mask panel + non-leaf satin highlights. */
function CurvedPanelBlendOverlay({
  fillHex,
  isDark = false,
  curvePath,
  blurStdDev = 12,
  underlayBlur = 0,
  accentVariant = "none",
}) {
  const uid = useId().replace(/:/g, "");
  if (!curvePath) return null;

  const panelFill = isDark ? `url(#${uid}-darkPanel)` : fillHex;

  return (
    <svg
      viewBox="0 0 600 260"
      preserveAspectRatio="none"
      aria-hidden="true"
      className="hidden sm:block pointer-events-none absolute inset-0 z-[2] h-full w-full isolate transform-gpu"
    >
      <defs>
        <filter
          id={`${uid}-blur`}
          x="-30%"
          y="-30%"
          width="160%"
          height="160%"
          colorInterpolationFilters="sRGB"
        >
          <feGaussianBlur stdDeviation={blurStdDev} />
        </filter>
        {underlayBlur > 0 && (
          <filter
            id={`${uid}-underlay`}
            x="-30%"
            y="-30%"
            width="160%"
            height="160%"
            colorInterpolationFilters="sRGB"
          >
            <feGaussianBlur stdDeviation={underlayBlur} />
          </filter>
        )}
        <filter
          id={`${uid}-soft`}
          x="-20%"
          y="-20%"
          width="140%"
          height="140%"
          colorInterpolationFilters="sRGB"
        >
          <feGaussianBlur stdDeviation="2.2" />
        </filter>
        <linearGradient
          id={`${uid}-darkPanel`}
          x1="0%"
          y1="0%"
          x2="100%"
          y2="100%"
        >
          <stop offset="0%" stopColor="#072716" />
          <stop offset="52%" stopColor="#0A331D" />
          <stop offset="100%" stopColor="#0D3C22" />
        </linearGradient>
        <linearGradient id={`${uid}-wave`} x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#0A2F1C" />
          <stop offset="55%" stopColor="#1B5233" />
          <stop offset="100%" stopColor="#35704E" />
        </linearGradient>
        <linearGradient id={`${uid}-sheen`} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#082817" stopOpacity="0" />
          <stop offset="68%" stopColor="#154D2F" stopOpacity="0.46" />
          <stop offset="100%" stopColor="#2E744B" stopOpacity="0.28" />
        </linearGradient>
        <linearGradient id={`${uid}-rim`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#E6CE90" stopOpacity="0.48" />
          <stop offset="45%" stopColor="#D4B26A" stopOpacity="0.24" />
          <stop offset="100%" stopColor="#C9A45C" stopOpacity="0" />
        </linearGradient>
        <linearGradient id={`${uid}-crest`} x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#E1CB92" stopOpacity="0" />
          <stop offset="48%" stopColor="#E1CB92" stopOpacity="0.48" />
          <stop offset="100%" stopColor="#E1CB92" stopOpacity="0.14" />
        </linearGradient>
      </defs>

      {underlayBlur > 0 && (
        <path
          d={curvePath}
          fill={fillHex}
          opacity="0.48"
          transform="translate(5 0)"
          filter={`url(#${uid}-underlay)`}
        />
      )}

      <path d={curvePath} fill={panelFill} filter={`url(#${uid}-blur)`} />

      {accentVariant === "crescentSatinRight" && (
        <>
          <path
            d="M-60,-60 L195,0 C272,68 272,186 184,260 L165,300 L-60,320 Z"
            fill={`url(#${uid}-sheen)`}
            filter={`url(#${uid}-soft)`}
          />
          <path
            d="M195,0 C272,68 272,186 184,260"
            fill="none"
            stroke={`url(#${uid}-rim)`}
            strokeWidth="1.6"
            filter={`url(#${uid}-soft)`}
          />
        </>
      )}

      {accentVariant === "crescentSatinLeft" && (
        <path
          d="M-60,-60 L312,0 C236,74 232,176 274,260 L-60,320 Z"
          fill={`url(#${uid}-sheen)`}
          opacity="0.45"
        />
      )}

      {accentVariant === "emeraldSatinRight" && (
        <>
          <path
            d="M-60,-60 L272,-40 L256,0 C210,74 198,166 226,260 L234,300 L-60,320 Z"
            fill="#072213"
            opacity="0.45"
            filter={underlayBlur > 0 ? `url(#${uid}-underlay)` : undefined}
          />
          <path
            d="M362,0 C292,22 268,120 280,260"
            fill="none"
            stroke={`url(#${uid}-rim)`}
            strokeWidth="2.4"
            filter={`url(#${uid}-soft)`}
          />
        </>
      )}

      {accentVariant === "emeraldSatinLeft" && (
        <>
          <path
            d="M-60,-60 L260,-40 L246,0 C200,74 176,164 170,260 L166,300 L-60,320 Z"
            fill="#072213"
            opacity="0.48"
            filter={underlayBlur > 0 ? `url(#${uid}-underlay)` : undefined}
          />
          <path
            d="M336,0 C248,26 230,120 224,260"
            fill="none"
            stroke={`url(#${uid}-rim)`}
            strokeWidth="2.2"
            filter={`url(#${uid}-soft)`}
          />
        </>
      )}

      {accentVariant === "bottomSatin" && (
        <>
          <path
            d="M250,260 C354,246 417,191 508,182 C554,177 580,191 600,201 L600,260 Z"
            fill={`url(#${uid}-wave)`}
            fillOpacity="0.92"
          />
          <path
            d="M336,260 C426,248 479,210 546,206 C574,203 589,210 600,217 L600,260 Z"
            fill="#0E3B22"
            fillOpacity="0.9"
          />
          <path
            d="M250,260 C354,246 417,191 508,182 C554,177 580,191 600,201"
            fill="none"
            stroke={`url(#${uid}-crest)`}
            strokeWidth="1.5"
          />
        </>
      )}

      {accentVariant === "lightSatin" && (
        <path
          d="M264,260 C392,253 502,227 600,213 L600,260 Z"
          fill="#EFE6D5"
          fillOpacity="0.72"
        />
      )}
    </svg>
  );
}

/** Shared curved split-photo editorial card shell for Sections 3 and 4. */
function SplitCurveFeatureCard({
  item,
  iconNode,
  footerNode,
  minHeightClass = "min-h-[215px] lg:min-h-[225px]",
  titleClass = "text-[1.2rem] sm:text-[1.32rem]",
}) {
  const isDark = item.variant === "dark";
  return (
    <article
      className={`group relative h-full ${minHeightClass} overflow-hidden rounded-[22px] border transition-[transform,box-shadow,border-color] duration-300 hover:-translate-y-1 flex flex-col justify-between ${
        isDark
          ? "border-[#184C2F] bg-[#092E1B] text-[#FAF5E8] shadow-[0_18px_46px_rgba(7,30,20,0.16)]"
          : "border-[#E6DEC8] bg-[#FAF6EE] text-[#0B331E] shadow-[0_12px_34px_rgba(11,51,30,0.06)] hover:border-[#C9A45C]/70"
      }`}
    >
      <div
        className={`hidden sm:block pointer-events-none absolute inset-y-0 right-0 z-[1] overflow-hidden ${item.desktopImgWidthClass}`}
      >
        <img
          src={item.image}
          alt={item.imageAlt}
          loading="eager"
          decoding="async"
          className={`h-full w-full ${item.imagePos} transition-transform duration-700 group-hover:scale-105`}
        />
      </div>

      <CurvedPanelBlendOverlay
        fillHex={isDark ? "#092E1B" : "#FAF6EE"}
        isDark={isDark}
        curvePath={item.curvePath}
        blurStdDev={item.blurStdDev}
        underlayBlur={item.underlayBlur || 0}
        accentVariant={item.accentVariant}
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/10 to-transparent transition-transform duration-1000 group-hover:translate-x-full z-10"
      />

      <div className="relative z-10 flex-1 flex flex-col justify-between p-5 sm:p-6 sm:pl-7">
        <div className={`w-full ${item.textWidthClass} space-y-3`}>
          <span
            className={`inline-flex h-11 w-11 sm:h-12 sm:w-12 items-center justify-center rounded-[13px] transition-transform duration-300 group-hover:scale-105 ${
              isDark
                ? "border border-[#C9A45C]/80 bg-[#103B23]/90 text-[#E8CD89] ring-1 ring-[#E3C07A]/20 shadow-[0_6px_18px_rgba(0,0,0,0.22)]"
                : "border border-[#C9A45C]/80 bg-[#103822] text-[#F5E4B8] shadow-[0_6px_16px_rgba(11,51,30,0.18)]"
            }`}
          >
            {iconNode}
          </span>

          <div className="space-y-1.5 pt-0.5">
            <h3
              className={`font-serif ${titleClass} font-bold leading-snug ${
                isDark ? "text-[#FAF5E8]" : "text-[#0B331E]"
              }`}
            >
              {item.title}
            </h3>
            <p
              className={`text-[12.5px] sm:text-[13px] leading-[1.48] ${
                isDark ? "text-[#E6EDE6]/88" : "text-[#35463B]"
              }`}
            >
              {item.description}
            </p>
          </div>
        </div>

        <div className="pt-4">{footerNode}</div>
      </div>

      <div className="relative z-10 mx-4 mb-4 overflow-hidden rounded-xl aspect-[16/9] sm:hidden">
        <img
          src={item.image}
          alt={item.imageAlt}
          loading="eager"
          decoding="async"
          className={`h-full w-full ${item.imagePos}`}
        />
      </div>
    </article>
  );
}

/** Uniform staggered foundation card supporting dark emerald and warm cream variants. */
function FoundationDimensionCard({ dim }) {
  return (
    <SplitCurveFeatureCard
      item={dim}
      iconNode={<FoundationDimensionIcon id={dim.id} className="h-6 w-6" />}
      footerNode={
        <span
          aria-hidden="true"
          className="block h-[2px] w-10 rounded-full bg-gradient-to-r from-[#C9A45C] via-[#E3C07A] to-transparent transition-[width] duration-500 group-hover:w-20"
        />
      }
    />
  );
}

/** Staggered role card for the Movement for Everyone section. */
function MovementEveryoneCard({ card, icon: CardIcon, onAction }) {
  const isDark = card.variant === "dark";
  return (
    <SplitCurveFeatureCard
      item={card}
      minHeightClass="min-h-[245px] lg:min-h-[268px]"
      titleClass="text-[1.15rem] sm:text-[1.22rem] lg:text-[1.26rem] tracking-[-0.015em]"
      iconNode={<CardIcon aria-hidden="true" className="h-6 w-6" />}
      footerNode={
        <button
          type="button"
          onClick={() => onAction(card.presetKey, card.presetOption)}
          className={`group/btn inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-[12px] sm:text-[13px] font-semibold transition-[filter,box-shadow] duration-200 cursor-pointer ${
            isDark
              ? "bg-gradient-to-r from-[#F0D388] via-[#DDA94B] to-[#C2862F] text-[#1D1308] shadow-[0_8px_22px_rgba(194,134,47,0.34)] hover:from-[#F6DE9B] hover:to-[#CE9339] hover:brightness-105"
              : "bg-gradient-to-r from-[#8B4D1E] via-[#A05E28] to-[#B57232] text-[#FFF9EC] shadow-[0_8px_22px_rgba(139,77,30,0.28)] hover:from-[#9E5924] hover:via-[#B36C31] hover:to-[#C8823D]"
          }`}
        >
          <span>{card.cta}</span>
          <ArrowRight
            aria-hidden="true"
            className="h-3.5 w-3.5 sm:h-4 sm:w-4 transition-transform duration-300 group-hover/btn:translate-x-1"
          />
        </button>
      }
    />
  );
}

function SignatureFingerprintIcon({ className = "h-[19px] w-[19px]" }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M12 3.6a7.6 7.6 0 0 0-7.6 7.6c0 2.5.6 4.7 1.5 6.6" />
      <path d="M19.6 11.2A7.6 7.6 0 0 0 12 3.6" />
      <path d="M19.2 14c-.2 1.6-.7 3.1-1.5 4.4" />
      <path d="M16 11.3a4 4 0 0 0-8 0c0 2.7.7 5.2 2 7.3" />
      <path d="M15.8 14.3c-.2 1.7-.7 3.3-1.6 4.6" />
      <path d="M12 11.3v3.8c0 1.6.4 3.1 1 4.4" />
    </svg>
  );
}

function SignaturePhaseBulbIcon({ className = "h-[19px] w-[19px]" }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M12 2.2v1.8" />
      <path d="M5.2 5l1.3 1.3" />
      <path d="M18.8 5l-1.3 1.3" />
      <path d="M2.8 10.9h1.8" />
      <path d="M19.4 10.9h1.8" />
      <path d="M9.1 15.1a4.5 4.5 0 1 1 5.8 0c-.6.5-.9 1.2-1 2H10.1c-.1-.8-.4-1.5-1-2Z" />
      <path d="M10.1 19.2h3.8" />
      <path d="M11 21.3h2" />
    </svg>
  );
}

function SignatureMeditationIcon({ className = "h-[20px] w-[20px]" }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <circle cx="12" cy="5.2" r="2.2" />
      <path d="M12 8.4c-2.2 0-3.6 1.1-4.5 2.9l-1.5 3.1c-.3.6.1 1.4.8 1.4h2.2l.4-.8 1.2-2.4v3.3H5.5c-1.1 0-1.9.7-1.9 1.7 0 .9.7 1.6 1.6 1.6h13.6c.9 0 1.6-.7 1.6-1.6 0-1-.8-1.7-1.9-1.7h-5.1v-3.3l1.2 2.4.4.8h2.2c.7 0 1.1-.8.8-1.4l-1.5-3.1c-.9-1.8-2.3-2.9-4.5-2.9Z" />
    </svg>
  );
}

function SignatureCalendarIcon({ className = "h-[18px] w-[18px]" }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <rect x="3.5" y="4.8" width="17" height="15.7" rx="2.4" />
      <path d="M8 2.8v3.2" />
      <path d="M16 2.8v3.2" />
      <path d="M3.5 9.6h17" />
      <rect
        x="6.7"
        y="12.2"
        width="2"
        height="2"
        rx="0.4"
        fill="currentColor"
        stroke="none"
      />
      <rect
        x="11"
        y="12.2"
        width="2"
        height="2"
        rx="0.4"
        fill="currentColor"
        stroke="none"
      />
      <rect
        x="15.3"
        y="12.2"
        width="2"
        height="2"
        rx="0.4"
        fill="currentColor"
        stroke="none"
      />
      <rect
        x="6.7"
        y="15.7"
        width="2"
        height="2"
        rx="0.4"
        fill="currentColor"
        stroke="none"
      />
      <rect
        x="11"
        y="15.7"
        width="2"
        height="2"
        rx="0.4"
        fill="currentColor"
        stroke="none"
      />
      <rect
        x="15.3"
        y="15.7"
        width="2"
        height="2"
        rx="0.4"
        fill="currentColor"
        stroke="none"
      />
    </svg>
  );
}

function SignatureDiningIcon({ className = "h-5 w-5" }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.55"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M7.2 3.2v4.8a2.2 2.2 0 0 0 4.4 0V3.2" />
      <path d="M9.4 3.2v17.6" />
      <ellipse cx="16.2" cy="6.6" rx="2.3" ry="3.4" />
      <path d="M16.2 10v10.8" />
    </svg>
  );
}

function SignatureChairIcon({ className = "h-[22px] w-[22px]" }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.65"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M8 3.6h8" />
      <path d="M8.4 3.6v8.6" />
      <path d="M15.6 3.6v8.6" />
      <path d="M12 3.6v8.6" />
      <rect x="6.8" y="12.2" width="10.4" height="2.2" rx="0.8" />
      <path d="M8 14.4v6.4" />
      <path d="M16 14.4v6.4" />
      <path d="M8 17.5h8" />
    </svg>
  );
}

function SignatureGroupIcon({ className = "h-5 w-5" }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <circle cx="12" cy="7.5" r="2.7" />
      <path d="M12 11.4c-3.1 0-5.4 1.6-5.4 4.2V18h10.8v-2.4c0-2.6-2.3-4.2-5.4-4.2Z" />
      <circle cx="5.6" cy="9.4" r="2.1" />
      <path d="M5.6 12.6c-2.1 0-3.8 1.2-3.8 3.2v1.8h3.7v-2c0-1.1.4-2 1.1-2.8-.3-.1-.7-.2-1-.2Z" />
      <circle cx="18.4" cy="9.4" r="2.1" />
      <path d="M18.4 12.6c-.3 0-.7.1-1 .2.7.8 1.1 1.7 1.1 2.8v2h3.7v-1.8c0-2-1.7-3.2-3.8-3.2Z" />
    </svg>
  );
}

function ReimagineEditorialCard({ card, icon: CardIcon, isLead = false }) {
  return (
    <article
      className={`group relative h-full overflow-hidden rounded-[22px] border transition-[transform,box-shadow,border-color] duration-300 hover:-translate-y-0.5 flex flex-col justify-between ${card.surfaceClass}`}
    >
      <div
        className={`hidden sm:block pointer-events-none absolute inset-y-0 right-0 z-[1] overflow-hidden ${card.desktopImgWidthClass}`}
      >
        <img
          src={card.image}
          alt={card.imageAlt}
          loading="eager"
          decoding="async"
          className={`h-full w-full ${card.imagePos} transition-transform duration-700 group-hover:scale-105`}
        />
      </div>

      <div
        aria-hidden="true"
        className={`hidden sm:block pointer-events-none absolute inset-0 z-[2] ${card.baseFadeClass}`}
      />
      <div
        aria-hidden="true"
        className={`hidden sm:block pointer-events-none absolute inset-0 z-[3] ${card.cloudFadeClass}`}
      />

      <span
        aria-hidden="true"
        className="hidden sm:inline-flex absolute top-3.5 right-3.5 z-20 h-8 w-8 sm:h-9 sm:w-9 items-center justify-center rounded-xl bg-[#0B331E] text-[#FCEBB6] shadow-md transition-transform duration-300 group-hover:scale-105"
      >
        <CardIcon className="h-4 w-4" />
      </span>

      <div
        className={`relative z-10 flex-1 flex flex-col justify-start ${
          isLead ? "gap-3 p-5 sm:p-6" : "gap-2.5 p-4 sm:px-5 sm:py-4"
        }`}
      >
        <div className="flex items-center justify-between gap-3">
          <span
            className={`inline-flex items-center rounded-full bg-[#E7F0E4] text-[10px] font-bold uppercase tracking-[0.15em] text-[#0B331E] whitespace-nowrap ${
              isLead ? "px-3 py-1" : "px-2.5 py-1"
            }`}
          >
            {card.meta}
          </span>
          <span className="inline-flex sm:hidden h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#0B331E] text-[#FCEBB6] shadow-sm">
            <CardIcon aria-hidden="true" className="h-4 w-4" />
          </span>
        </div>

        <p
          className={`w-full ${card.textWidthClass} ${
            isLead
              ? "text-sm sm:text-[14.5px] leading-relaxed"
              : "text-[11.5px] sm:text-[12px] leading-[1.4]"
          } font-medium text-[#1D3B2A]`}
        >
          {card.text}
        </p>
      </div>

      <div className="relative z-10 mx-4 mb-4 overflow-hidden rounded-xl aspect-[16/9] sm:hidden">
        <img
          src={card.image}
          alt={card.imageAlt}
          loading="eager"
          decoding="async"
          className={`h-full w-full ${card.imagePos}`}
        />
      </div>
    </article>
  );
}

/** Hexagonal dark-emerald emblem matching the Patient Camp cards. */
function CampTrackBadgeIcon({ type = "patients" }) {
  return (
    <span className="relative inline-flex h-10 w-10 shrink-0 items-center justify-center">
      <svg
        viewBox="0 0 40 44"
        fill="none"
        aria-hidden="true"
        className="h-full w-full drop-shadow-[0_4px_10px_rgba(11,51,30,0.18)]"
      >
        <path
          d="M17.2 2.1a5.6 5.6 0 0 1 5.6 0l11.6 6.7a5.6 5.6 0 0 1 2.8 4.85v13.4a5.6 5.6 0 0 1-2.8 4.85l-11.6 6.7a5.6 5.6 0 0 1-5.6 0L5.6 31.9a5.6 5.6 0 0 1-2.8-4.85v-13.4A5.6 5.6 0 0 1 5.6 8.8L17.2 2.1Z"
          fill="#0B351E"
          stroke="#C9A45C"
          strokeWidth="1"
        />
      </svg>
      {type === "patients" ? (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="#FCEBB6"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
          className="absolute h-[18px] w-[18px]"
        >
          <path d="M5.5 11.5h13a6.5 6.5 0 0 1-13 0Z" />
          <path d="M8.5 19h7" />
          <path d="M12 18v1" />
          <path d="M15.5 11.5 18.5 6" />
          <path d="M10.5 11.5c0-2.2-1.4-4-3.5-4.5 1.8.2 3.5 1.6 4.2 3.4" />
          <path d="M12 11.5c.3-2.5 1.6-4.4 3.6-5.2-1.5 1.3-2.3 3-2.4 5.2" />
        </svg>
      ) : (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="#FCEBB6"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
          className="absolute h-[18px] w-[18px]"
        >
          <path d="M3.5 6.5A2.5 2.5 0 0 1 6 4h4.5A2.5 2.5 0 0 1 13 6.5v13a2 2 0 0 0-2-2H6a2.5 2.5 0 0 0-2.5 2.5V6.5Z" />
          <path d="M20.5 6.5A2.5 2.5 0 0 0 18 4h-4.5A2.5 2.5 0 0 0 11 6.5v13a2 2 0 0 1 2-2h5a2.5 2.5 0 0 1 2.5 2.5V6.5Z" />
          <path d="M6.5 8.5h2.5M6.5 11.5h2.5M15 8.5h2.5M15 11.5h2.5" />
        </svg>
      )}
    </span>
  );
}

/** Curved split-photo card matching the Patient Camp blueprint (For Patients & For Students). */
function PatientCampShowcaseCard({ track, isStudents = false, onAction }) {
  const uid = useId().replace(/:/g, "");
  return (
    <article
      className={`group relative h-full min-h-[250px] lg:min-h-[268px] overflow-hidden rounded-[24px] border transition-[transform,box-shadow,border-color] duration-300 hover:-translate-y-1 flex flex-col justify-between ${
        isStudents
          ? "border-[#D6E2D1] bg-gradient-to-br from-[#F7FAF4] via-[#EFF5EB] to-[#E6EFE2] shadow-[0_14px_38px_rgba(11,51,30,0.07)] hover:border-[#B9CBB5]"
          : "border-[#E4D5B7] bg-gradient-to-br from-[#FCF9F2] via-[#FAF6EC] to-[#F4ECDA] shadow-[0_14px_38px_rgba(11,51,30,0.07)] hover:border-[#C9A45C]"
      }`}
    >
      <div className="hidden sm:block pointer-events-none absolute inset-y-0 right-0 z-[1] w-[60%] overflow-hidden">
        <img
          src={track.image}
          alt={track.imageAlt}
          loading="lazy"
          decoding="async"
          className={`h-full w-full ${track.imagePos} transition-transform duration-700 group-hover:scale-105`}
        />
      </div>

      <svg
        viewBox="0 0 600 260"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="hidden sm:block pointer-events-none absolute inset-0 z-[2] h-full w-full isolate transform-gpu"
      >
        <defs>
          <linearGradient
            id={`${uid}-panel`}
            x1="0%"
            y1="0%"
            x2="100%"
            y2="100%"
          >
            <stop offset="0%" stopColor={isStudents ? "#F8FBF6" : "#FDFBF5"} />
            <stop offset="65%" stopColor={isStudents ? "#EFF5EB" : "#FAF5E8"} />
            <stop
              offset="100%"
              stopColor={isStudents ? "#E6EFE2" : "#F4ECD8"}
            />
          </linearGradient>
          <linearGradient id={`${uid}-rim`} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#C9A45C" stopOpacity="0.6" />
            <stop offset="50%" stopColor="#D9BE82" stopOpacity="0.82" />
            <stop offset="100%" stopColor="#B89049" stopOpacity="0.48" />
          </linearGradient>
          <filter
            id={`${uid}-drop`}
            x="-15%"
            y="-15%"
            width="130%"
            height="130%"
            colorInterpolationFilters="sRGB"
          >
            <feGaussianBlur stdDeviation="3.2" />
          </filter>
        </defs>

        <path
          d="M408,0 C290,32 260,125 250,260"
          fill="none"
          stroke="#082415"
          strokeOpacity="0.16"
          strokeWidth="9"
          filter={`url(#${uid}-drop)`}
        />

        <path
          d="M0,0 L404,0 C286,32 256,125 246,260 L0,260 Z"
          fill={`url(#${uid}-panel)`}
        />

        <path
          d="M404,0 C286,32 256,125 246,260"
          fill="none"
          stroke={`url(#${uid}-rim)`}
          strokeWidth="2"
        />

        {isStudents ? (
          <path
            d="M600,204 C584,234 564,250 534,260 L600,260 Z"
            fill="#0B351E"
          />
        ) : (
          <path d="M0,204 C16,234 36,250 66,260 L0,260 Z" fill="#0B351E" />
        )}
      </svg>

      <div className="relative z-10 flex-1 flex flex-col justify-between p-6 sm:p-7">
        <div className="w-full sm:w-[46%] space-y-3">
          <div className="flex items-center gap-3">
            <CampTrackBadgeIcon type={track.id} />
            <div className="min-w-0 space-y-1">
              <span className="block text-[10.5px] font-bold uppercase tracking-[0.16em] text-[#8B6534] leading-tight">
                {track.eyebrow}
              </span>
              <span
                aria-hidden="true"
                className="block h-px w-24 bg-gradient-to-r from-[#C9A45C]/65 to-transparent"
              />
            </div>
          </div>

          <h5 className="font-serif text-2xl sm:text-[1.85rem] font-bold leading-tight text-[#092E1B]">
            {track.who}
          </h5>

          <p className="text-xs sm:text-[13.5px] leading-[1.52] text-[#2F4537]">
            {track.summary}
          </p>
        </div>

        <div className="pt-5">
          <button
            type="button"
            onClick={onAction}
            className="group/btn inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-[#8B4D1E] via-[#A05E28] to-[#B57232] px-5 py-2.5 text-xs sm:text-[13px] font-semibold text-[#FFF9EC] shadow-[0_10px_24px_rgba(139,77,30,0.28)] transition-[filter,box-shadow] duration-200 hover:from-[#9E5924] hover:via-[#B36C31] hover:to-[#C8823D] cursor-pointer"
          >
            <span>{track.ctaLabel}</span>
            <ArrowRight
              aria-hidden="true"
              className="h-3.5 w-3.5 transition-transform duration-300 group-hover/btn:translate-x-1"
            />
          </button>
        </div>
      </div>

      <div className="relative z-10 mx-5 mb-5 overflow-hidden rounded-2xl aspect-[16/9] sm:hidden">
        <img
          src={track.image}
          alt={track.imageAlt}
          loading="lazy"
          decoding="async"
          className={`h-full w-full ${track.imagePos}`}
        />
      </div>
    </article>
  );
}

function OfferingsFilterDock({ activeTab, onChange }) {
  const tabs = [
    {
      key: "all",
      label: "All Offerings",
      caption: "Complete Ecosystem",
      count: "08",
      icon: Sparkles,
    },
    {
      key: "services",
      label: "Services",
      caption: "OPD, IPD & Camps",
      count: "04",
      icon: Stethoscope,
    },
    {
      key: "events",
      label: "Events & Programmes",
      caption: "Meets & Academies",
      count: "03",
      icon: CalendarCheck,
    },
    {
      key: "membership",
      label: "Life Membership",
      caption: "One-Time ₹500",
      count: "01",
      icon: VerifiedRoundedIcon,
    },
  ];

  return (
    <div
      role="tablist"
      aria-label="Filter offerings"
      className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 rounded-[24px] border border-[#E2D4B7] bg-[#FDFBF7]/95 p-2 shadow-[0_16px_42px_rgba(11,51,30,0.07)]"
    >
      {tabs.map((tab) => {
        const isActive = activeTab === tab.key;
        const TabIcon = tab.icon;
        return (
          <button
            key={tab.key}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => onChange(tab.key)}
            className={`group relative flex items-center gap-3 rounded-[18px] px-3.5 py-3 text-left transition-colors duration-200 cursor-pointer ${
              isActive
                ? "text-[#FFF9EC]"
                : "text-[#2C180B] hover:bg-[#FAF1E0]"
            }`}
          >
            {isActive && (
              <span
                aria-hidden="true"
                className="absolute inset-0 rounded-[18px] border border-[#F0D388]/60 bg-gradient-to-br from-[#7A4018] via-[#8F4E20] to-[#A9622B] shadow-[0_12px_28px_rgba(122,64,24,0.28)]"
              />
            )}

            <span
              className={`relative z-10 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-colors duration-200 ${
                isActive
                  ? "border border-[#F0D388]/55 bg-[#5E3011]/85 text-[#FCE8B2]"
                  : "border border-[#E4D7BC] bg-[#FAF5E8] text-[#8B4D1E] group-hover:border-[#C2862F]"
              }`}
            >
              <TabIcon aria-hidden="true" className="!h-4 !w-4" />
            </span>

            <span className="relative z-10 min-w-0 flex-1">
              <span className="flex items-center justify-between gap-2">
                <span className="truncate text-xs sm:text-[13px] font-bold">
                  {tab.label}
                </span>
              </span>
              <span
                className={`block truncate text-[10.5px] font-medium ${
                  isActive ? "text-[#FBE9B0]" : "text-[#6E563E]"
                }`}
              >
                {tab.caption}
              </span>
            </span>
          </button>
        );
      })}
    </div>
  );
}

function ClinicalFacultyStage({ services, onAction }) {
  const [activeDocIdx, setActiveDocIdx] = useState(0);
  const clinic = services.clinics[0];
  const activeTimings = clinic.timings.filter(
    (slot) => !slot.toLowerCase().includes("off"),
  );
  const offTiming =
    clinic.timings.find((slot) => slot.toLowerCase().includes("off")) ||
    "Friday: Off";

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
      <ScrollReveal kind="left" className="lg:col-span-5 h-full">
        <div className="relative flex h-full flex-col justify-between gap-7 overflow-hidden rounded-[28px] border border-[#184C2F] bg-gradient-to-br from-[#062013] via-[#0A2E1B] to-[#114228] p-6 sm:p-8 text-[#FAF5E8] shadow-[0_22px_58px_rgba(7,30,20,0.22)]">
          <div className="relative z-10 space-y-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#E3C07A]/40 bg-[#E3C07A]/12 px-3.5 py-1 text-[10.5px] font-bold uppercase tracking-[0.22em] text-[#FCEBB6]">
              <LocalHospitalRoundedIcon className="!h-3.5 !w-3.5 text-[#E3C07A]" />
              <span>Clinical Care</span>
            </span>

            <h3 className="font-serif text-2xl sm:text-3xl lg:text-[2.1rem] font-bold leading-tight text-white">
              {services.heading}
            </h3>

            <p className="text-xs sm:text-[13.5px] text-[#C6D8CD] leading-relaxed">
              {services.lead}
            </p>
          </div>

          <div className="relative z-10 space-y-3 rounded-2xl border border-[#E3C07A]/25 bg-[#04150C]/92 p-4 sm:p-5">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-2.5">
              <span className="inline-flex items-center gap-2 text-[10.5px] font-bold uppercase tracking-[0.2em] text-[#E3C07A]">
                <ScheduleRoundedIcon className="!h-4 !w-4 text-[#FCEBB6]" />
                <span>Master OPD Timings</span>
              </span>
              <span className="inline-flex items-center gap-1.5 text-[10.5px] font-semibold text-emerald-300">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.9)]" />
                6 Days Active
              </span>
            </div>

            <div className="space-y-2">
              {activeTimings.map((slot, sIdx) => {
                const [days, hours] = slot.split(/:(.+)/).map((v) => v?.trim());
                return (
                  <div
                    key={slot}
                    className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-2.5"
                  >
                    <span className="inline-flex items-center gap-2 text-xs font-semibold text-[#D6E5DC]">
                      <span
                        className={`h-2 w-2 rounded-full ${
                          sIdx === 0 ? "bg-[#FCEBB6]" : "bg-emerald-400"
                        }`}
                      />
                      {days}
                    </span>
                    <span className="text-xs font-bold text-white">
                      {hours}
                    </span>
                  </div>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/25 bg-amber-500/12 px-3 py-1 text-[10.5px] font-semibold text-amber-200">
                <span className="h-1.5 w-1.5 rounded-full bg-amber-400" />
                {offTiming}
              </span>
              <span className="rounded-full border border-[#E3C07A]/35 bg-[#E3C07A]/15 px-3 py-1 text-[10.5px] font-bold text-[#FCEBB6]">
                {clinic.fee} • {clinic.feeLabel}
              </span>
            </div>
          </div>
        </div>
      </ScrollReveal>

      <div className="lg:col-span-7 flex flex-col justify-between gap-4">
        <div className="flex flex-wrap items-center justify-end gap-2 px-1">
          <button
            type="button"
            onClick={() => onAction(clinic.presetKey, clinic.presetOption)}
            className="group/link inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#8B4D1E] via-[#A05E28] to-[#B57232] px-4 py-2 text-xs font-bold text-[#FFF9EC] shadow-[0_8px_20px_rgba(139,77,30,0.26)] transition-[filter,box-shadow] duration-200 hover:from-[#9E5924] hover:via-[#B36C31] hover:to-[#C8823D] cursor-pointer"
          >
            <span>Book OPD Appointment</span>
            <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover/link:translate-x-1" />
          </button>
        </div>

        <div className="flex-1 flex flex-col justify-between gap-3.5">
          {clinic.consultants.map((doc, idx) => {
            const isSelected = activeDocIdx === idx;
            const initials = doc.name
              .replace(/^(Vd\.|Dr\.)\s*/, "")
              .split(" ")
              .map((part) => part[0])
              .slice(0, 2)
              .join("");

            return (
              <ScrollReveal
                key={doc.name}
                delay={idx * 0.07}
                className="flex-1"
              >
                <div
                  role="button"
                  tabIndex={0}
                  onMouseEnter={() => setActiveDocIdx(idx)}
                  onFocus={() => setActiveDocIdx(idx)}
                  onClick={() => {
                    setActiveDocIdx(idx);
                    onAction(clinic.presetKey, clinic.presetOption);
                  }}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setActiveDocIdx(idx);
                      onAction(clinic.presetKey, clinic.presetOption);
                    }
                  }}
                  className={`group/doc relative flex h-full items-center justify-between gap-4 rounded-[22px] border p-4 sm:p-5 transition-all duration-300 cursor-pointer ${
                    isSelected
                      ? "border-[#184C2F] bg-gradient-to-r from-[#072415] via-[#0B331E] to-[#13462B] text-[#FAF5E8] shadow-[0_18px_44px_rgba(7,30,20,0.22)] -translate-y-0.5"
                      : "border-[#E4D7BC] bg-gradient-to-r from-[#FFFDF9] via-[#FAF5E8] to-[#F3E9D4] text-[#0B331E] shadow-[0_8px_24px_rgba(11,51,30,0.05)] hover:border-[#C9A45C]"
                  }`}
                >
                  <div className="flex min-w-0 items-center gap-4">
                    <div
                      className={`flex h-12 w-12 sm:h-14 sm:w-14 shrink-0 items-center justify-center rounded-2xl font-serif text-lg font-bold shadow-sm transition-transform duration-300 group-hover/doc:scale-105 ${
                        isSelected
                          ? "border border-[#E3C07A]/55 bg-gradient-to-br from-[#175132] to-[#082616] text-[#FCEBB6] ring-4 ring-[#E3C07A]/12"
                          : "bg-gradient-to-br from-[#0B331E] to-[#1A5C3A] text-[#FCEBB6]"
                      }`}
                    >
                      {initials}
                    </div>

                    <div className="min-w-0 space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <h4
                          className={`font-serif text-base sm:text-[1.12rem] font-bold leading-snug ${
                            isSelected ? "text-white" : "text-[#092E1B]"
                          }`}
                        >
                          {doc.name}
                        </h4>
                        <span
                          className={`rounded-full px-2.5 py-0.5 text-[10px] font-semibold ${
                            isSelected
                              ? "border border-white/15 bg-white/12 text-[#EBF4EE]"
                              : "bg-[#E6EFE4] text-[#0B331E]"
                          }`}
                        >
                          {doc.discipline}
                        </span>
                      </div>
                      <p
                        className={`text-xs font-medium ${
                          isSelected ? "text-[#C6D8CD]" : "text-[#526358]"
                        }`}
                      >
                        {doc.credential}
                      </p>
                    </div>
                  </div>

                  <div className="flex shrink-0 items-center gap-3">
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-bold ${
                        isSelected
                          ? "border-[#E3C07A]/45 bg-[#E3C07A]/18 text-[#FCEBB6]"
                          : "border-[#D9C7A3] bg-white/90 text-[#8B6534]"
                      }`}
                    >
                      <Clock aria-hidden="true" className="h-3 w-3" />
                      {doc.slot}
                    </span>

                    <span
                      aria-hidden="true"
                      className={`inline-flex h-9 w-9 items-center justify-center rounded-full transition-all duration-300 ${
                        isSelected
                          ? "bg-gradient-to-r from-[#F0D388] to-[#C2862F] text-[#1D1308] translate-x-0.5"
                          : "border border-[#D8C9AA] bg-white text-[#8B4D1E] group-hover/doc:bg-[#8B4D1E] group-hover/doc:text-[#FFF9EC]"
                      }`}
                    >
                      <ArrowRight className="h-4 w-4" />
                    </span>
                  </div>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </div>
  );
}

/** Interactive Signature Day connected timeline + visual auditorium pass selector with live CTA. */
function SignatureScheduleAndSeating({ sig, onBookSeat }) {
  const tierOrder = [
    "First 20 Seats",
    "Middle 20 Seats",
    "Final 30 Seats",
    "Live Online",
  ];
  const tierMeta = {
    "First 20 Seats": {
      zoneBadge: "Front 20 • Closest to Stage",
      benefit: "Front-row seating closest to the speaker with full day access",
      dotClass: "bg-[#FCEBB6]",
    },
    "Middle 20 Seats": {
      zoneBadge: "Center 20 • Balanced View",
      benefit: "Prime central hall seating for the talk, Agnihotra & Bhojan",
      dotClass: "bg-emerald-400",
    },
    "Final 30 Seats": {
      zoneBadge: "Rear 30 • Value Offline Pass",
      benefit: "Complete in-person day experience at the most accessible fee",
      dotClass: "bg-[#9EC4AD]",
    },
    "Live Online": {
      zoneBadge: "Digital Access • Join Anywhere",
      benefit: "Live online stream access to the 2½-hour transformation talk",
      dotClass: "bg-[#E3C07A]",
    },
  };
  const stepRoles = [
    "Arrival & Check-In",
    "Keynote Live Talk",
    "Sacred Evening",
  ];

  const orderedSeats = [...sig.seating].sort(
    (a, b) => tierOrder.indexOf(a.tier) - tierOrder.indexOf(b.tier),
  );
  const [selectedTier, setSelectedTier] = useState(
    orderedSeats[0]?.tier || sig.seating[0]?.tier || "First 20 Seats",
  );
  const activeSeat =
    orderedSeats.find((s) => s.tier === selectedTier) || orderedSeats[0];
  const isOnlineSelected = activeSeat?.type === "Digital Access";

  return (
    <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6 items-stretch">
      <ScrollReveal kind="left" className="lg:col-span-5 h-full">
        <div className="relative flex h-full flex-col justify-between gap-6 overflow-hidden rounded-[26px] border border-[#184C2F] bg-gradient-to-br from-[#062013] via-[#0A2E1B] to-[#0D3A22] p-6 sm:p-7 text-[#FAF5E8] shadow-[0_22px_54px_rgba(7,30,20,0.22)]">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-16 -right-16 h-52 w-52 rounded-full bg-[radial-gradient(circle,rgba(227,192,122,0.16)_0%,transparent_70%)]"
          />

          <div className="relative z-10 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
              <div className="flex items-center gap-3">
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#E3C07A]/45 bg-[#124228] text-[#FCEBB6] shadow-sm">
                  <SignatureCalendarIcon className="h-[18px] w-[18px]" />
                </span>
                <div>
                  <span className="block text-[10px] font-bold uppercase tracking-[0.2em] text-[#E3C07A]">
                    Full Day Itinerary
                  </span>
                  <h5 className="font-serif text-[20px] sm:text-[22px] font-bold text-white leading-tight">
                    Signature Day Schedule
                  </h5>
                </div>
              </div>
              <span className="rounded-full border border-white/15 bg-white/[0.07] px-3 py-1 text-[10.5px] font-semibold text-[#DCEAE1]">
                5.5 Hours
              </span>
            </div>

            <div className="relative space-y-4 pl-7">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute left-[11px] top-3 bottom-3 w-px bg-gradient-to-b from-[#FCEBB6] via-[#C9A45C]/65 to-emerald-400/25"
              />

              {sig.schedule.map((slot, idx) => {
                const isKeynote = idx === 1;
                return (
                  <div key={slot.time} className="relative">
                    <span
                      aria-hidden="true"
                      className={`absolute -left-7 top-4 flex h-6 w-6 items-center justify-center rounded-full text-[10px] font-bold shadow-sm ${
                        isKeynote
                          ? "bg-gradient-to-br from-[#FCEBB6] to-[#C9A45C] text-[#061F12] ring-4 ring-[#E3C07A]/20"
                          : "border border-[#E3C07A]/45 bg-[#0C3520] text-[#FCEBB6]"
                      }`}
                    >
                      0{idx + 1}
                    </span>

                    <div
                      className={`rounded-2xl border px-4 py-3.5 transition-colors ${
                        isKeynote
                          ? "border-[#E3C07A]/40 bg-[#113D25]/90 shadow-[0_10px_26px_rgba(0,0,0,0.2)]"
                          : "border-white/10 bg-white/[0.04] hover:border-white/20"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 pb-1.5">
                        <div className="flex flex-wrap items-center gap-2">
                          <span
                            className={`rounded-full px-2.5 py-0.5 text-[10.5px] font-bold tracking-wide ${
                              isKeynote
                                ? "bg-[#FCEBB6] text-[#061F12]"
                                : "bg-white/12 text-[#FCEBB6]"
                            }`}
                          >
                            {slot.time}
                          </span>
                          <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#A8C1B1]">
                            {stepRoles[idx] || "Session"}
                          </span>
                        </div>

                        <span className="shrink-0 text-[#E3C07A]">
                          {idx === 0 ? (
                            <Clock className="h-4 w-4" strokeWidth={1.7} />
                          ) : idx === 1 ? (
                            <Mic className="h-4 w-4" strokeWidth={1.7} />
                          ) : (
                            <SignatureDiningIcon className="h-4 w-4" />
                          )}
                        </span>
                      </div>

                      <p className="text-[13px] sm:text-[13.5px] font-medium text-[#F4F8F5] leading-snug">
                        {slot.label}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="relative z-10 flex items-center gap-2.5 rounded-xl border border-white/10 bg-[#04150C]/75 px-4 py-3 text-[11.5px] text-[#C8DACF]">
            <CheckCircle2
              aria-hidden="true"
              className="h-4 w-4 shrink-0 text-[#FCEBB6]"
            />
            <span>
              Offline passes include the 2½-hour talk, evening Agnihotra, Satvik
              Bhojan &amp; Samvad.
            </span>
          </div>
        </div>
      </ScrollReveal>

      <ScrollReveal kind="right" delay={0.08} className="lg:col-span-7 h-full">
        <div className="relative flex h-full flex-col justify-between overflow-hidden rounded-[26px] border border-[#E2D4B7] bg-gradient-to-b from-[#FFFDF9] via-[#FAF6EC] to-[#F3ECDA] shadow-[0_20px_54px_rgba(11,51,30,0.10)]">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E5DAC2] px-6 sm:px-7 pt-5 pb-4">
            <div className="flex items-center gap-3">
              <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#0B331E] text-[#FCEBB6] shadow-sm">
                <SignatureChairIcon className="h-[22px] w-[22px]" />
              </span>
              <div>
                <span className="block text-[10px] font-bold uppercase tracking-[0.2em] text-[#8B6534]">
                  Choose Your Seating Zone
                </span>
                <h5 className="font-serif text-[21px] sm:text-[23px] font-bold text-[#092E1B] leading-tight">
                  Seating &amp; Fees
                </h5>
              </div>
            </div>

            <div className="inline-flex items-center gap-2 rounded-full border border-[#184C2F]/25 bg-[#0B331E] px-3.5 py-1.5 text-[11px] font-semibold text-[#FCEBB6] shadow-sm">
              <SignatureGroupIcon className="h-4 w-4 shrink-0 text-[#E3C07A]" />
              <span>{sig.note}</span>
            </div>
          </div>

          <div className="flex-1 space-y-4 px-5 sm:px-7 py-5">
            <div
              role="radiogroup"
              aria-label="Select Signature Day seating tier"
              className="grid grid-cols-1 sm:grid-cols-2 gap-3.5"
            >
              {orderedSeats.map((seat) => {
                const isSelected = activeSeat?.tier === seat.tier;
                const isOnline = seat.type === "Digital Access";
                const meta = tierMeta[seat.tier] || {
                  zoneBadge: seat.type,
                  benefit: "Reserve your Signature Programme pass",
                  dotClass: "bg-[#E3C07A]",
                };

                return (
                  <button
                    key={seat.tier}
                    type="button"
                    role="radio"
                    aria-checked={isSelected}
                    onClick={() => setSelectedTier(seat.tier)}
                    className={`group relative flex flex-col justify-between gap-3 rounded-[18px] border p-4 sm:p-[18px] text-left transition-all duration-200 cursor-pointer ${
                      isSelected
                        ? "border-[#C4883E] bg-gradient-to-br from-[#7A4018] via-[#925122] to-[#AC652C] text-[#FFF9EC] shadow-[0_14px_32px_rgba(122,64,24,0.26)] -translate-y-0.5"
                        : isOnline
                          ? "border-[#DFBE7B] bg-[#FBF2DD]/95 text-[#2C180B] hover:border-[#9E6A25]"
                          : "border-[#E3D9C4] bg-white/95 text-[#2C180B] hover:border-[#A05E28]/70 hover:shadow-[0_8px_20px_rgba(122,64,24,0.08)]"
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-[0.1em] ${
                          isSelected
                            ? "border border-[#F0D388]/45 bg-[#5E3011]/60 text-[#FCEBB6]"
                            : isOnline
                              ? "bg-[#EED39C] text-[#7D5016]"
                              : "bg-[#F4EBDD] text-[#7A4018]"
                        }`}
                      >
                        <span
                          className={`h-1.5 w-1.5 rounded-full ${meta.dotClass}`}
                        />
                        {meta.zoneBadge}
                      </span>

                      <span
                        aria-hidden="true"
                        className={`inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full border transition-colors ${
                          isSelected
                            ? "border-[#FCEBB6] bg-[#FCEBB6] text-[#4E280B]"
                            : "border-[#CBBFA6] bg-white"
                        }`}
                      >
                        {isSelected && (
                          <CheckCircle2 className="h-4 w-4" strokeWidth={2.5} />
                        )}
                      </span>
                    </div>

                    <div className="flex items-baseline justify-between gap-3">
                      <span
                        className={`font-serif text-[17px] sm:text-[18px] font-bold leading-snug ${
                          isSelected ? "text-white" : "text-[#2C180B]"
                        }`}
                      >
                        {seat.tier}
                      </span>
                      <span
                        className={`font-serif text-[26px] sm:text-[28px] font-bold leading-none tabular-nums ${
                          isSelected ? "text-[#FCEBB6]" : "text-[#7A4018]"
                        }`}
                      >
                        {seat.fee}
                      </span>
                    </div>

                    <p
                      className={`text-[11.5px] leading-snug ${
                        isSelected ? "text-[#FBE8CE]" : "text-[#5E4A3A]"
                      }`}
                    >
                      {meta.benefit}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-[#E4D9C1] bg-gradient-to-r from-[#062013] via-[#0A2E1B] to-[#114228] px-6 sm:px-7 py-4 text-[#FAF5E8]">
            <div className="space-y-0.5">
              <span className="block text-[10px] font-bold uppercase tracking-[0.2em] text-[#E3C07A]">
                Step 2 • Selected Pass
              </span>
              <div className="flex flex-wrap items-baseline gap-2">
                <span className="font-serif text-base sm:text-lg font-bold text-white">
                  {activeSeat?.tier}
                </span>
                <span className="text-[#E3C07A]">•</span>
                <span className="font-serif text-xl font-bold text-[#FCEBB6] tabular-nums">
                  {activeSeat?.fee}
                </span>
                <span className="text-[11px] text-[#B8CBBF]">
                  ({activeSeat?.type})
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={() =>
                onBookSeat(`${activeSeat.tier} — ${activeSeat.fee}`)
              }
              className="group/cta inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#F0D388] via-[#DDA94B] to-[#C2862F] px-6 py-3 text-xs sm:text-[13px] font-bold uppercase tracking-wider text-[#1D1308] shadow-[0_12px_28px_rgba(194,134,47,0.34)] transition-[transform,filter] duration-200 hover:from-[#F6DE9B] hover:to-[#CE9339] hover:-translate-y-0.5 cursor-pointer shrink-0"
            >
              <span>
                {isOnlineSelected
                  ? "Book Live Online Pass"
                  : "Reserve Selected Seat"}
              </span>
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover/cta:translate-x-1" />
            </button>
          </div>
        </div>
      </ScrollReveal>
    </div>
  );
}

/** Connected 4-stage editorial transformation progression (no buttons) for Shatayus: Journey Within. */
function ShatayusJourneyPhases({ title, phases }) {
  const stageLabels = ["Identity", "Root Cause", "Healing", "Centenarian Life"];
  const progressWidths = ["w-1/4", "w-2/4", "w-3/4", "w-full"];
  const renderIcon = (idx) => {
    if (idx === 0) return <SignatureFingerprintIcon className="h-5 w-5" />;
    if (idx === 1) return <SignaturePhaseBulbIcon className="h-5 w-5" />;
    if (idx === 2) return <SignatureMeditationIcon className="h-5 w-5" />;
    return <InfinityIcon aria-hidden="true" className="h-5 w-5" />;
  };

  return (
    <div className="relative z-10 space-y-6">
      <ScrollReveal className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#DED4BD] pb-4">
        <div className="space-y-1.5">
          <div className="inline-flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-[#0B331E] ring-4 ring-[#C9A45C]/30" />
            <span className="text-[10.5px] font-bold uppercase tracking-[0.22em] text-[#8B6534]">
              Four-Stage Transformation Arc
            </span>
          </div>
          <h5 className="font-serif text-2xl sm:text-[1.75rem] font-bold text-[#092E1B] leading-tight">
            {title}
          </h5>
        </div>

   
      </ScrollReveal>

      <div className="relative">

        <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 items-stretch">
          {phases.map((p, idx) => {
            const focusTokens = p.focus.split(" • ");
            const isDark = idx % 2 === 1;
            const stageTag = stageLabels[idx] || `Phase ${idx + 1}`;

            return (
              <ScrollReveal key={p.phase} delay={idx * 0.08} className="h-full">
                <div
                  className={`group relative flex h-full flex-col justify-between overflow-hidden rounded-[24px] border p-5 sm:p-6 transition-[transform,border-color,box-shadow] duration-300 hover:-translate-y-1 ${
                    isDark
                      ? "border-[#184C2F] bg-gradient-to-br from-[#062013] via-[#0B331E] to-[#12452A] text-[#FAF5E8] shadow-[0_20px_48px_rgba(7,30,20,0.22)] hover:border-[#E3C07A]/60"
                      : "border-[#E3D7BD] bg-gradient-to-b from-[#FFFDF9] via-[#FAF6EC] to-[#F2E9D5] text-[#092E1B] shadow-[0_14px_34px_rgba(11,51,30,0.07)] hover:border-[#C9A45C]"
                  }`}
                >
                  <div className="relative z-10 space-y-4">
                    <div className="flex items-center justify-between gap-3">
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[10px] font-bold uppercase tracking-[0.16em] ${
                          isDark
                            ? "border border-[#E3C07A]/40 bg-[#E3C07A]/15 text-[#FCEBB6]"
                            : "border border-[#DFCFAF] bg-white/90 text-[#8B6534]"
                        }`}
                      >
                        <span>{stageTag}</span>
                      </span>

                      <span
                        className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-transform duration-300 group-hover:scale-105 ${
                          isDark
                            ? "border border-[#E3C07A]/45 bg-[#13472B] text-[#FCEBB6] shadow-md"
                            : "bg-[#0B331E] text-[#FCEBB6] shadow-sm"
                        }`}
                      >
                        {renderIcon(idx)}
                      </span>
                    </div>

                    <div className="space-y-1.5 pt-0.5">
                      <h6
                        className={`font-serif text-[1.22rem] font-bold leading-[1.22] tracking-tight ${
                          isDark ? "text-white" : "text-[#092E1B]"
                        }`}
                      >
                        {p.phase.trim()}
                      </h6>
                      <p
                        className={`text-[12px] font-semibold leading-snug ${
                          isDark ? "text-[#E3C07A]" : "text-[#9A652A]"
                        }`}
                      >
                        {p.marathi}
                      </p>
                      <span
                        aria-hidden="true"
                        className="mt-2 block h-px w-12 bg-gradient-to-r from-[#C9A45C] to-transparent"
                      />
                    </div>
                  </div>

                  <div className="relative z-10 mt-5 space-y-4">
                    <div className="flex flex-wrap gap-1.5">
                      {focusTokens.map((token) => (
                        <span
                          key={token}
                          className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[10.5px] font-medium leading-tight ${
                            isDark
                              ? "border-white/15 bg-white/[0.07] text-[#EBF3EE]"
                              : "border-[#DFD2B8] bg-white/90 text-[#1D3526]"
                          }`}
                        >
                          <span
                            aria-hidden="true"
                            className={`h-1.5 w-1.5 rounded-full ${
                              isDark ? "bg-[#FCEBB6]" : "bg-[#C9A45C]"
                            }`}
                          />
                          {token}
                        </span>
                      ))}
                    </div>

                    <div
                      aria-hidden="true"
                      className={`h-1 w-full overflow-hidden rounded-full ${
                        isDark ? "bg-white/10" : "bg-[#E2D6BE]"
                      }`}
                    >
                      <span
                        className={`block h-full rounded-full ${progressWidths[idx] || "w-full"} ${
                          isDark
                            ? "bg-gradient-to-r from-[#FCEBB6] to-[#C9A45C]"
                            : "bg-gradient-to-r from-[#0B331E] to-[#C9A45C]"
                        }`}
                      />
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default function WellnessMovement() {
  const lenis = useLenis();
  const [modalItem, setModalItem] = useState(null);
  const [modalName, setModalName] = useState("");
  const [modalContact, setModalContact] = useState("");
  const [modalPreference, setModalPreference] = useState("");
  const [modalNotes, setModalNotes] = useState("");
  const [modalSubmitted, setModalSubmitted] = useState(false);
  const [activeDigitalExp] = useState("muktikhela");
  const [activeOfferingTab, setActiveOfferingTab] = useState("all");

  useEffect(() => {
    if (!lenis) return undefined;
    const rafId = requestAnimationFrame(() => lenis.resize());
    return () => cancelAnimationFrame(rafId);
  }, [lenis, activeOfferingTab]);

  useEffect(() => {
    if (!lenis) return;
    if (modalItem) lenis.stop();
    else lenis.start();
  }, [lenis, modalItem]);

  const selectedDigitalExp =
    MOVEMENT_DIGITAL_DATA.experiences.find(
      (exp) => exp.id === activeDigitalExp,
    ) || MOVEMENT_DIGITAL_DATA.experiences[0];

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
      onClick: () => scrollToSection("muktikhela", lenis),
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
      <ScrollProgressLine />

      <section
        id={HERO_DATA.id}
        className="relative w-full overflow-hidden bg-[#04140D] scroll-mt-32 min-h-[32rem] sm:min-h-[38rem] lg:min-h-[45rem] xl:min-h-[49rem] flex items-center"
      >
        <div className="pointer-events-none absolute inset-0">
          <img
            src={HERO_DATA.heroImage}
            alt={HERO_DATA.heroAlt || HERO_DATA.title}
            loading="eager"
            decoding="async"
            fetchPriority="high"
            className="h-full w-full object-cover object-[72%_24%] md:object-[center_32%]"
          />
        </div>

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_24%_50%,rgba(4,20,13,0.85)_0%,rgba(4,20,13,0.48)_45%,rgba(4,20,13,0.14)_78%,transparent_100%)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#04140D]/75 via-[#04140D]/25 to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#04140D]/90 via-transparent to-[#04140D]/35"
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 right-[10%] h-[135%] w-72 sm:w-96 -rotate-[24deg] bg-gradient-to-r from-transparent via-[#F6DFA4]/10 to-transparent opacity-45"
        />

        <div className="relative z-10 w-full  mx-auto px-5 sm:px-8 lg:px-14 2xl:px-20 py-8 md:py-10 ">
          <div className="relative max-w-2xl overflow-hidden rounded-3xl border border-white/15 bg-gradient-to-br from-[#061C12]/90 via-[#071E14]/82 to-[#0B2A1B]/72 p-6 sm:p-8 lg:p-10 shadow-[inset_0_1px_1px_rgba(255,255,255,0.22),0_24px_64px_rgba(4,20,13,0.5)]">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-transparent via-white/[0.05] to-transparent"
            />
            <div className="relative border-l border-[#E3C07A]/50 pl-5 sm:pl-6">
              <span
                aria-hidden="true"
                className="absolute -left-[3.5px] top-0 h-1.5 w-1.5 rounded-full bg-[#F6DFA4] shadow-[0_0_10px_#E3C07A]"
              />
              <span
                aria-hidden="true"
                className="absolute -left-[3.5px] bottom-0 h-1.5 w-1.5 rounded-full bg-[#E3C07A]/60"
              />

              <div className="inline-flex items-center gap-3 rounded-full border border-[#E3C07A]/35 bg-[#04140D]/60 px-3.5 py-1">
                <span className="h-1.5 w-1.5 rounded-full bg-[#F6DFA4]" />
                <p className="text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.28em] text-[#F6DFA4]">
                  The Wellness Journey
                </p>
              </div>

              <h1 className="mt-5 sm:mt-6 font-serif text-3xl sm:text-5xl lg:text-[3.35rem] xl:text-[3.75rem] font-normal leading-[1.08] tracking-tight drop-shadow-[0_4px_24px_rgba(0,0,0,0.65)]">
                {heroTitleLines.map((line, idx) => (
                  <span
                    key={line}
                    className={`block lg:whitespace-nowrap ${
                      idx === heroTitleLines.length - 1
                        ? "bg-gradient-to-r from-[#F9E7B2] via-[#E3C07A] to-[#C89B4B] bg-clip-text text-transparent font-medium italic pr-2"
                        : idx === 1
                          ? "text-[#FAF5E8]/95 font-light"
                          : "text-[#FAF5E8]"
                    }`}
                  >
                    {line}
                  </span>
                ))}
              </h1>

              {HERO_DATA.description && (
                <p className="mt-5 sm:mt-6 max-w-lg text-sm sm:text-base lg:text-[17px] text-white/70 leading-relaxed font-light drop-shadow-[0_2px_12px_rgba(0,0,0,0.7)]">
                  {HERO_DATA.description}
                </p>
              )}
            </div>
          </div>
        </div>

        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-5 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-1"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-[#F6DFA4] shadow-[0_0_8px_#E3C07A]" />
          <span className="h-8 w-px bg-gradient-to-b from-[#E3C07A] to-transparent" />
        </div>
      </section>

      <section
        id={MOVEMENT_REIMAGINE_DATA.id}
        className="relative w-full overflow-hidden bg-gradient-to-b from-[#FAF5E8] via-[#FDFBF7] to-[#F5EFE2] text-[#0B331E] py-10 sm:py-12 lg:py-14 scroll-mt-32"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-28 -right-24 h-96 w-96 rounded-full bg-[radial-gradient(circle,rgba(201,164,92,0.16)_0%,transparent_70%)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 -left-20 h-80 w-80 rounded-full bg-[radial-gradient(circle,rgba(11,51,30,0.06)_0%,transparent_70%)]"
        />

        <div className="relative z-10 mx-auto px-5 sm:px-8 lg:px-14 2xl:px-20">
          {(() => {
            const [leadCard, ...secondaryCards] = MOVEMENT_REIMAGINE_DATA.cards;
            const secondaryIcons = [HeartPulse, ShieldCheck];
            return (
              <div className="space-y-5 lg:space-y-6">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6 items-stretch">
                  <div className="lg:col-span-7 flex flex-col justify-between gap-5">
                    <ScrollReveal className="space-y-4">
                      <div className="inline-flex items-center gap-2.5 rounded-full border border-[#DFD4BC] bg-white px-4 py-1.5 shadow-sm">
                        <Sparkles className="h-3.5 w-3.5 text-[#8B6534]" />
                        <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#8B6534]">
                          {MOVEMENT_REIMAGINE_DATA.eyebrow}
                        </p>
                      </div>

                      <h2 className="font-serif text-3xl sm:text-4xl lg:text-[42px] font-bold leading-[1.12] tracking-tight text-[#0B331E]">
                        <span className="block">A Movement to Reimagine</span>
                        <span className="mt-0.5 flex items-center gap-4">
                          <span className="bg-gradient-to-r pb-1 from-[#8B6534] via-[#B4843E] to-[#9A6D30] bg-clip-text text-transparent italic">
                            the Way We Live
                          </span>
                          <span
                            aria-hidden="true"
                            className="hidden sm:inline-block h-px w-20 md:w-28 shrink-0 bg-gradient-to-r from-[#C9A45C] via-[#C9A45C]/55 to-transparent"
                          />
                        </span>
                      </h2>

                      <blockquote className="rounded-2xl border-l-[3px] border-[#0B331E] bg-[#E8F1E4]/95 px-5 py-4 font-serif italic text-[15px] sm:text-[17px] font-medium text-[#0B331E] leading-relaxed shadow-[0_6px_20px_rgba(11,51,30,0.04)]">
                        {MOVEMENT_REIMAGINE_DATA.leadQuestion}
                      </blockquote>
                    </ScrollReveal>

                    <ScrollReveal delay={0.05}>
                      <ReimagineEditorialCard
                        card={leadCard}
                        icon={Users}
                        isLead
                      />
                    </ScrollReveal>
                  </div>

                  <ScrollReveal
                    kind="scale"
                    delay={0.08}
                    className="lg:col-span-5 h-full"
                  >
                    <div className="group relative h-full min-h-[260px] sm:min-h-[340px] lg:min-h-0 overflow-hidden rounded-[26px] border border-[#C9A45C]/45 bg-[#0B331E] shadow-[0_22px_54px_rgba(7,30,20,0.14)]">
                      <img
                        src={MOVEMENT_REIMAGINE_DATA.image}
                        alt={MOVEMENT_REIMAGINE_DATA.imageAlt}
                        loading="eager"
                        decoding="async"
                        className="h-full w-full object-cover object-[50%_22%] transition-transform duration-700 group-hover:scale-105"
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#04140D]/45 via-transparent to-[#04140D]/15"
                      />
                      <span className="absolute top-4 left-4 rounded-full border border-white/25 bg-[#0B331E]/95 px-4 py-1.5 text-[11px] font-semibold tracking-wide text-[#FAF5E8]">
                        Conscious Longevity
                      </span>
                    </div>
                  </ScrollReveal>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6 items-stretch">
                  <div className="lg:col-span-7 grid grid-cols-1 md:grid-cols-[minmax(0,11.5fr)_minmax(0,12.5fr)] gap-4 lg:gap-5 items-stretch">
                    {secondaryCards.map((card, idx) => (
                      <ScrollReveal
                        key={card.id}
                        delay={0.08 + idx * 0.06}
                        className="h-full"
                      >
                        <ReimagineEditorialCard
                          card={card}
                          icon={secondaryIcons[idx]}
                        />
                      </ScrollReveal>
                    ))}
                  </div>

                  <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-12 gap-4 lg:gap-5 items-stretch">
                    <ScrollReveal delay={0.12} className="sm:col-span-5 h-full">
                      <div className="group relative h-full min-h-[205px] sm:min-h-[218px] overflow-hidden rounded-[22px] border border-[#DFD2B8] shadow-[0_14px_34px_rgba(7,30,20,0.10)]">
                        <img
                          src={MOVEMENT_REIMAGINE_DATA.secondaryImage}
                          alt={MOVEMENT_REIMAGINE_DATA.secondaryImageAlt}
                          loading="eager"
                          decoding="async"
                          className="h-full w-full object-cover object-[50%_18%] transition-transform duration-700 group-hover:scale-105"
                        />
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#061A10]/85 via-[#061A10]/20 to-transparent"
                        />
                        <span className="absolute bottom-3.5 left-4 right-4 text-xs sm:text-[13px] font-semibold text-[#FAF5E8] drop-shadow-sm">
                          Daily Holistic Habits
                        </span>
                      </div>
                    </ScrollReveal>

                    <ScrollReveal delay={0.18} className="sm:col-span-7 h-full">
                      <div className="relative h-full min-h-[205px] sm:min-h-[218px] overflow-hidden rounded-[22px] border border-[#0E3A23] bg-gradient-to-br from-[#062315] via-[#082C1B] to-[#041A0F] p-5 sm:p-6 text-[#FAF5E8] shadow-[0_18px_44px_rgba(7,30,20,0.2)] flex flex-col justify-between gap-4">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.22em] text-[#E3C07A]">
                            Shared Awakening
                          </span>
                          <span className="h-2 w-2 rounded-full bg-[#E3C07A]" />
                        </div>

                        <div className="space-y-1">
                          <p className="font-serif text-[19px] sm:text-[21px] font-bold leading-snug text-white">
                            {MOVEMENT_REIMAGINE_DATA.closingLead}
                          </p>
                          <p className="font-serif text-[19px] sm:text-[21px] font-semibold italic leading-snug text-[#FCEBB6]">
                            {MOVEMENT_REIMAGINE_DATA.closingHighlight}
                          </p>
                        </div>

                        <div className="h-[2px] w-14 rounded-full bg-[#DFC384]" />
                      </div>
                    </ScrollReveal>
                  </div>
                </div>
              </div>
            );
          })()}

          <div className="mt-8 sm:mt-10 grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
            {MOVEMENT_REIMAGINE_DATA.stats.map((stat, idx) => {
              const StatIcon =
                stat.id === "members"
                  ? Users
                  : stat.id === "practitioners"
                    ? Stethoscope
                    : GraduationCap;
              const isDark = idx !== 1;
              return (
                <ScrollReveal key={stat.id} delay={0.06 + idx * 0.08}>
                  <div
                    className={`group relative h-full overflow-hidden rounded-3xl p-6 sm:p-7 transition-[transform,box-shadow] duration-300 hover:-translate-y-1.5 ${
                      isDark
                        ? "border border-[#E3C07A]/25 bg-gradient-to-br from-[#0B331E] via-[#0F3D26] to-[#061D11] text-[#FAF5E8] shadow-[0_20px_50px_rgba(7,30,20,0.18)]"
                        : "border border-[#C9A45C]/45 bg-gradient-to-br from-white via-[#FAF5E8] to-[#F2E9D5] text-[#0B331E] shadow-[inset_0_1px_1px_rgba(255,255,255,0.9),0_18px_44px_rgba(11,51,30,0.08)]"
                    }`}
                  >
                    <div
                      aria-hidden="true"
                      className={`pointer-events-none absolute -right-10 -top-10 h-36 w-36 rounded-full transition-opacity duration-500 group-hover:opacity-90 ${
                        isDark
                          ? "bg-[radial-gradient(circle,rgba(227,192,122,0.22)_0%,transparent_70%)] opacity-60"
                          : "bg-[radial-gradient(circle,rgba(201,164,92,0.32)_0%,transparent_70%)] opacity-50"
                      }`}
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/10 to-transparent transition-transform duration-1000 group-hover:translate-x-full"
                    />
                    <StatIcon
                      aria-hidden="true"
                      className={`pointer-events-none absolute -bottom-4 -right-3 h-24 w-24 transition-transform duration-500 group-hover:scale-110 group-hover:-rotate-6 ${
                        isDark
                          ? "text-[#E3C07A]/[0.07]"
                          : "text-[#0B331E]/[0.05]"
                      }`}
                    />

                    <div className="relative z-10 flex items-center justify-between gap-3">
                      <span
                        className={`inline-flex h-12 w-12 items-center justify-center rounded-2xl transition-transform duration-300 group-hover:scale-105 ${
                          isDark
                            ? "border border-[#E3C07A]/35 bg-white/10 text-[#F0CF85] shadow-[0_0_20px_rgba(227,192,122,0.15)]"
                            : "bg-[#0B331E] text-[#E3C07A] shadow-md group-hover:shadow-[0_0_20px_rgba(11,51,30,0.25)]"
                        }`}
                      >
                        <StatIcon aria-hidden="true" className="h-5 w-5" />
                      </span>

                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] ${
                          isDark
                            ? "border border-white/15 bg-white/5 text-[#E3C07A]"
                            : "border border-[#C9A45C]/40 bg-white/80 text-[#8B6534]"
                        }`}
                      >
                        <span
                          className={`h-1.5 w-1.5 rounded-full ${
                            isDark ? "bg-[#E3C07A]" : "bg-[#155E37]"
                          }`}
                        />
                        <span>{stat.label}</span>
                      </span>
                    </div>

                    <p
                      className={`relative z-10 mt-6 font-serif text-4xl sm:text-[2.75rem] font-bold leading-none tracking-tight tabular-nums ${
                        isDark
                          ? "bg-gradient-to-r from-[#FFF6DC] via-[#F0CF85] to-[#C9A45C] bg-clip-text text-transparent"
                          : "text-[#0B331E]"
                      }`}
                    >
                      <AnimatedStatCounter value={stat.value} />
                    </p>

                    <p
                      className={`relative z-10 mt-2.5 text-sm font-medium leading-relaxed ${
                        isDark ? "text-[#FAF5E8]/80" : "text-[#4E5C52]"
                      }`}
                    >
                      {stat.subtext}
                    </p>

                    <div
                      aria-hidden="true"
                      className={`relative z-10 mt-5 h-[2px] w-12 rounded-full transition-[width] duration-500 group-hover:w-full ${
                        isDark
                          ? "bg-gradient-to-r from-[#E3C07A] to-transparent"
                          : "bg-gradient-to-r from-[#0B331E] via-[#8B6534] to-transparent"
                      }`}
                    />
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>
      <section
        id={MOVEMENT_FOUNDATIONS_DATA.id}
        className="relative w-full overflow-hidden bg-gradient-to-b from-[#FAF7EE] via-[#FDFBF7] to-[#F3EDE0] text-[#0B331E] py-12 lg:py-16 scroll-mt-32"
      >
        <div className="relative z-10 mx-auto px-5 sm:px-8 lg:px-14 2xl:px-20 space-y-9 sm:space-y-11">
          <ScrollReveal className="text-center  mx-auto space-y-3.5">
            <div className="inline-flex items-center gap-2.5 rounded-full border border-[#D8C59B] bg-[#FDFBF7]/95 px-4 py-1 shadow-xs">
              <span className="h-1.5 w-1.5 rounded-full bg-[#8B6534]" />
              <p className="text-[11px] font-semibold uppercase tracking-[0.25em] text-[#6E5631]">
                {MOVEMENT_FOUNDATIONS_DATA.eyebrow}
              </p>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.85rem] font-bold leading-[1.12] tracking-tight text-[#0B331E]">
              {MOVEMENT_FOUNDATIONS_DATA.title}
            </h2>
            <p className="text-sm sm:text-base lg:text-[17px] text-[#35463B] leading-relaxed max-w-2xl mx-auto">
              {MOVEMENT_FOUNDATIONS_DATA.subtitle}
            </p>
          </ScrollReveal>

          {(() => {
            const dims = MOVEMENT_FOUNDATIONS_DATA.dimensions;
            const foundationRows = [
              {
                key: "top",
                items: dims.slice(0, 3),
                gridClass:
                  "lg:grid-cols-[minmax(0,19fr)_minmax(0,14fr)_minmax(0,15fr)]",
              },
              {
                key: "bottom",
                items: dims.slice(3, 6),
                gridClass:
                  "lg:grid-cols-[minmax(0,13.5fr)_minmax(0,19fr)_minmax(0,15.5fr)]",
              },
            ];
            return (
              <div className="space-y-5">
                {foundationRows.map((row) => (
                  <div
                    key={row.key}
                    className={`grid grid-cols-1 md:grid-cols-2 ${row.gridClass} gap-5 items-stretch`}
                  >
                    {row.items.map((dim, idx) => (
                      <ScrollReveal
                        key={dim.id}
                        delay={idx * 0.08}
                        className="h-full"
                      >
                        <FoundationDimensionCard dim={dim} />
                      </ScrollReveal>
                    ))}
                  </div>
                ))}
              </div>
            );
          })()}
        </div>
      </section>
      <section
        id={MOVEMENT_EVERYONE_DATA.id}
        className="relative w-full overflow-hidden bg-gradient-to-b from-[#F9F5EA] via-[#FDFBF7] to-[#F6EFE0] text-[#0B331E] pt-10 pb-14 md:pt-12 md:pb-16 scroll-mt-32"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 h-80 w-[42rem] rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.85)_0%,transparent_72%)]"
        />

        <svg
          viewBox="0 0 1440 52"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 z-[1] h-8 sm:h-11 w-full"
        >
          <defs>
            <linearGradient
              id="everyoneHorizonDark"
              x1="0%"
              y1="0%"
              x2="100%"
              y2="0%"
            >
              <stop offset="0%" stopColor="#092E1B" />
              <stop offset="65%" stopColor="#124428" />
              <stop offset="100%" stopColor="#1F5B38" />
            </linearGradient>
            <linearGradient
              id="everyoneHorizonGold"
              x1="0%"
              y1="0%"
              x2="100%"
              y2="0%"
            >
              <stop offset="0%" stopColor="#C9A45C" stopOpacity="0.35" />
              <stop offset="50%" stopColor="#E6CC8C" stopOpacity="0.85" />
              <stop offset="100%" stopColor="#B88E46" stopOpacity="0.95" />
            </linearGradient>
          </defs>
          <path
            d="M0,18 C160,12 290,38 430,52 L0,52 Z"
            fill="url(#everyoneHorizonDark)"
          />
          <path
            d="M1010,52 C1165,36 1300,14 1440,6 L1440,52 Z"
            fill="url(#everyoneHorizonGold)"
          />
        </svg>

        <div className="relative z-10 mx-auto  px-5 sm:px-8 lg:px-14 2xl:px-20 space-y-8 sm:space-y-10">
          <ScrollReveal className="flex flex-col items-center text-center space-y-3">
            <div className="inline-flex items-center gap-2.5 rounded-full border border-[#D9C8A9]/80 bg-white/95 px-4 py-1.5 shadow-[0_2px_10px_rgba(139,101,52,0.06)]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#0B331E]" />
              <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#7D5A2D]">
                {MOVEMENT_EVERYONE_DATA.eyebrow}
              </p>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.65rem] font-bold leading-[1.12] tracking-tight text-[#092E1B]">
              {MOVEMENT_EVERYONE_DATA.title}
            </h2>
            <svg
              viewBox="0 0 240 12"
              fill="none"
              aria-hidden="true"
              className="-mt-1 h-2.5 w-44 sm:w-52"
            >
              <defs>
                <linearGradient
                  id="everyoneTitleSwoosh"
                  x1="0%"
                  y1="0%"
                  x2="100%"
                  y2="0%"
                >
                  <stop offset="0%" stopColor="#C9A45C" stopOpacity="0.18" />
                  <stop offset="45%" stopColor="#B89049" stopOpacity="0.88" />
                  <stop offset="100%" stopColor="#DFC78B" stopOpacity="0.22" />
                </linearGradient>
              </defs>
              <path
                d="M6,9 Q118,1 234,5"
                stroke="url(#everyoneTitleSwoosh)"
                strokeWidth="2.4"
                strokeLinecap="round"
              />
            </svg>
          </ScrollReveal>

          {(() => {
            const everyoneIcons = {
              individuals: HeartHandshake,
              practitioners: Stethoscope,
              learners: BookOpen,
              organisations: Building2,
            };
            const everyoneRows = [
              {
                key: "row-1",
                gridClass: "lg:grid-cols-[minmax(0,14fr)_minmax(0,10fr)]",
                items: MOVEMENT_EVERYONE_DATA.cards.slice(0, 2),
              },
              {
                key: "row-2",
                gridClass: "lg:grid-cols-[minmax(0,10.5fr)_minmax(0,13.5fr)]",
                items: MOVEMENT_EVERYONE_DATA.cards.slice(2, 4),
              },
            ];
            return (
              <div className="space-y-5">
                {everyoneRows.map((row) => (
                  <div
                    key={row.key}
                    className={`grid grid-cols-1 ${row.gridClass} gap-5 items-stretch`}
                  >
                    {row.items.map((card, idx) => (
                      <ScrollReveal
                        key={card.id}
                        delay={idx * 0.08}
                        className="h-full"
                      >
                        <MovementEveryoneCard
                          card={card}
                          icon={everyoneIcons[card.id] || HeartHandshake}
                          onAction={openActionModal}
                        />
                      </ScrollReveal>
                    ))}
                  </div>
                ))}
              </div>
            );
          })()}
        </div>
      </section>

      <section
        id={MOVEMENT_DIGITAL_DATA.id}
        className="relative isolate w-full overflow-hidden bg-[#2A1105] text-[#FFF8F0] py-12 sm:py-16 lg:py-24 xl:py-28 scroll-mt-32"
      >
        <img
          src={wellnessDigitalBg}
          alt=""
          aria-hidden="true"
          loading="lazy"
          decoding="async"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover object-[center_62%] sm:object-center opacity-100"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#361507]/80 via-[#4A1F0A]/55 to-[#361507]/35 lg:bg-none"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none hidden lg:block absolute inset-0 bg-gradient-to-r from-[#361507]/90 via-[#4A1F0A]/60 to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none hidden lg:block absolute inset-0 bg-gradient-to-b from-[#2A1105]/20 via-transparent to-[#2A1105]/20"
        />

        <div className="relative z-10  mx-auto px-5 sm:px-8 lg:px-14 2xl:px-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-12 items-center">
            <ScrollReveal kind="left" className="lg:col-span-5 space-y-5">
              <h2 className="font-serif text-3xl lg:text-4xl font-bold leading-[1.08] tracking-tight text-white drop-shadow-[0_2px_14px_rgba(24,8,2,0.45)]">
                <span className="block">Your Health. Your Journey.</span>
                <span className="mt-1.5 block pb-1 bg-gradient-to-r from-[#FAEAAB] via-[#E9C573] to-[#D4A64F] bg-clip-text text-transparent italic">
                  Your Transformation.
                </span>
              </h2>

              <p className="text-sm sm:text-base text-[#F7EBDD] leading-relaxed drop-shadow-[0_1px_6px_rgba(24,8,2,0.35)]">
                {MOVEMENT_DIGITAL_DATA.intro}
              </p>

              <div className="rounded-2xl border border-[#E5C18A]/25 bg-[#3A1909]/60 backdrop-blur-md p-4 shadow-[inset_0_1px_0_rgba(255,235,200,0.14),0_12px_28px_rgba(24,8,2,0.28)] flex items-start gap-3.5">
                <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#F4D996] to-[#DDA952] text-[#3B1808] shadow-sm">
                  <DevicesRoundedIcon className="!h-4 !w-4" />
                </span>
                <p className="text-xs sm:text-sm font-medium text-[#FFF8F0] leading-relaxed">
                  {MOVEMENT_DIGITAL_DATA.subIntro}
                </p>
              </div>

              <div className="rounded-2xl border border-[#E5C18A]/25 bg-[#2A1105]/65 backdrop-blur-md px-4 py-3.5 shadow-[inset_0_1px_0_rgba(255,235,200,0.12),0_10px_24px_rgba(20,6,1,0.30)] flex items-center gap-3">
                <RouteRoundedIcon className="!h-4 !w-4 shrink-0 text-[#E9C982]" />
                <p className="font-serif italic text-xs sm:text-sm text-[#F9EBD8] leading-snug">
                  {MOVEMENT_DIGITAL_DATA.closingNote}
                </p>
              </div>
            </ScrollReveal>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5 lg:gap-6 items-stretch">
              {MOVEMENT_DIGITAL_DATA.experiences.map((exp, idx) => {
                return (
                  <ScrollReveal
                    key={exp.id}
                    delay={idx * 0.1}
                    className="h-full"
                  >
                    <div className="group h-full rounded-[24px] border border-white/60 bg-white overflow-hidden shadow-[0_24px_56px_rgba(26,9,3,0.42)] flex flex-col justify-between transition-[transform,border-color,box-shadow] duration-300 hover:-translate-y-1.5 hover:border-[#F4D996]">
                      <div className="relative aspect-[16/10] overflow-hidden">
                        <img
                          src={exp.image}
                          alt={exp.imageAlt}
                          loading="lazy"
                          decoding="async"
                          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                        <div
                          aria-hidden="true"
                          className="absolute inset-0 bg-gradient-to-t from-[#3D1A08]/90 via-[#4F230C]/30 to-transparent"
                        />

                        <h3 className="absolute bottom-3.5 left-5 right-5 font-serif text-2xl sm:text-[26px] font-bold tracking-tight text-white drop-shadow-[0_2px_8px_rgba(24,8,2,0.5)]">
                          {exp.title}
                        </h3>
                      </div>

                      <div className="flex-1 bg-white p-5 sm:p-6 flex flex-col justify-between gap-5">
                        <div className="space-y-3">
                          <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#8B4D1E]">
                            {idx === 0
                              ? "Inner Awareness Game"
                              : "Digital Health Companion"}
                          </span>
                          <p className="text-sm sm:text-[15px] font-semibold text-[#23140B] leading-relaxed">
                            {exp.tagline}
                          </p>
                          <div className="inline-flex items-center rounded-lg border border-[#EADBC8] bg-[#FAF1E4] px-3 py-1 text-[11px] font-semibold text-[#7A3F16]">
                            {exp.presetOption}
                          </div>
                        </div>

                        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#EFE5D6] pt-4">
                          <button
                            type="button"
                            onClick={() =>
                              openActionModal(exp.presetKey, exp.presetOption)
                            }
                            className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#8B4D1E] via-[#A05E28] to-[#B57232] px-4 py-2 text-xs font-bold text-[#FFF9EC] shadow-[0_8px_20px_rgba(139,77,30,0.28)] transition-[filter,box-shadow] duration-200 hover:from-[#9E5924] hover:via-[#B36C31] hover:to-[#C8823D] cursor-pointer"
                          >
                            <span>
                              {idx === 0
                                ? "Explore MuktiKhela"
                                : "Connect AyurMitra"}
                            </span>
                            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                          </button>

                          <a
                            href={`#${exp.id}`}
                            onClick={(e) => {
                              e.preventDefault();
                              scrollToSection(exp.id, lenis);
                            }}
                            className="text-xs font-bold text-[#8B4D1E] hover:text-[#5B2A0C] transition-colors whitespace-nowrap"
                          >
                            Learn More ↓
                          </a>
                        </div>
                      </div>
                    </div>
                  </ScrollReveal>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <section
        id={MOVEMENT_MUKTIKHELA_SECTION_DATA.id}
        className="relative w-full overflow-hidden bg-gradient-to-b from-[#FAF5E8] via-[#F2E9D4] to-[#FAF5E8] text-[#0B331E] py-8 lg:py-10 scroll-mt-32"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -right-24 h-80 w-80 rounded-full bg-[radial-gradient(circle,rgba(227,192,122,0.22)_0%,transparent_70%)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 -left-24 h-80 w-80 rounded-full bg-[radial-gradient(circle,rgba(11,51,30,0.08)_0%,transparent_70%)]"
        />

        <div className="relative z-10  mx-auto px-5 sm:px-8 lg:px-14 2xl:px-20 space-y-10 sm:space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <ScrollReveal kind="left" className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2.5 rounded-full border border-[#C9A45C]/45 bg-white/90 px-4 py-1.5 shadow-sm">
                <span className="h-2 w-2 rounded-full bg-[#0B331E] ring-4 ring-[#C9A45C]/25" />
                <span className="text-xs sm:text-sm font-semibold italic text-[#8B6534]">
                  {MOVEMENT_MUKTIKHELA_SECTION_DATA.question}
                </span>
              </div>

              <h2 className="font-serif text-3xl lg:text-4xl  font-bold leading-[1.08] tracking-tight text-[#0B331E]">
                <span>The Most Meaningful Journey </span>
                <br />
                <span className="bg-gradient-to-r from-[#8B6534] via-[#B4843E] to-[#0B331E] bg-clip-text text-transparent italic">
                  Is the One Within.
                </span>
              </h2>

              <div className="space-y-4 max-w-2xl text-sm sm:text-base lg:text-[17px] text-[#1D3B2A] leading-relaxed">
                <p>{MOVEMENT_MUKTIKHELA_SECTION_DATA.description1}</p>
                <p className="text-[#425247]">
                  {MOVEMENT_MUKTIKHELA_SECTION_DATA.description2}
                </p>
              </div>

              <div className="pt-2">
                <button
                  type="button"
                  onClick={() =>
                    openActionModal("muktikhela", "Guided Self-Inquiry")
                  }
                  className="group inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-[#8B4D1E] via-[#A05E28] to-[#B57232] pl-6 pr-2.5 py-2.5 text-sm sm:text-base font-semibold text-[#FFF9EC] shadow-[0_14px_34px_rgba(139,77,30,0.28)] transition-[transform,filter,box-shadow] duration-200 hover:from-[#9E5924] hover:via-[#B36C31] hover:to-[#C8823D] hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C2862F] focus-visible:ring-offset-4 cursor-pointer"
                >
                  <span>{MOVEMENT_MUKTIKHELA_SECTION_DATA.ctaLabel}</span>
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-[#F0D388] to-[#C2862F] text-[#1D1308] transition-transform duration-200 group-hover:scale-105 group-hover:translate-x-0.5">
                    <PlayArrowRoundedIcon className="!h-5 !w-5" />
                  </span>
                </button>
              </div>
            </ScrollReveal>

            <ScrollReveal kind="scale" delay={0.08} className="lg:col-span-5">
              <div className="relative aspect-[4/3] lg:aspect-[5/4] overflow-hidden rounded-[32px] border border-[#C9A45C]/40 shadow-[0_24px_60px_rgba(11,51,30,0.14)]">
                <img
                  src={MOVEMENT_MUKTIKHELA_SECTION_DATA.image}
                  alt={MOVEMENT_MUKTIKHELA_SECTION_DATA.imageAlt}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#071E14]/45 via-transparent to-transparent"
                />
              </div>
            </ScrollReveal>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
            {MOVEMENT_MUKTIKHELA_SECTION_DATA.pillars.map((pillar, idx) => {
              const PillarIcon = [
                FingerprintRoundedIcon,
                PsychologyRoundedIcon,
                ExtensionRoundedIcon,
                TrendingUpRoundedIcon,
              ][idx % 4];

              return (
                <ScrollReveal
                  key={pillar.id}
                  delay={idx * 0.05}
                  className="h-full"
                >
                  <div
                    className={`group relative h-full w-full overflow-hidden rounded-[26px] p-[2.5px] shadow-[0_20px_50px_rgba(7,30,20,0.24)] transition-[transform,box-shadow] duration-300 hover:-translate-y-1 ${
                      idx % 2 === 0
                        ? "bg-gradient-to-br from-[#E5C16C]/60 via-white/20 to-[#C4933F]/40 hover:shadow-[0_24px_56px_rgba(196,147,63,0.24)]"
                        : "bg-gradient-to-br from-[#6EE7B7]/45 via-white/15 to-[#1E6B43]/50 hover:shadow-[0_24px_56px_rgba(20,83,52,0.32)]"
                    }`}
                  >
                    <div className="relative z-10 flex h-full w-full flex-col justify-between overflow-hidden rounded-[23.5px] bg-gradient-to-br from-[#082417] via-[#0B331E] to-[#061A10] p-6 text-[#FAF5E8]">
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute -top-16 -right-16 h-40 w-40 rounded-full bg-[#E5C16C]/15 blur-2xl"
                      />

                      <div className="relative z-10 space-y-4">
                        <div className="flex items-center justify-between">
                          <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#E5C16C]/40 bg-[#E5C16C]/15 text-[#FCEBB6] shadow-sm transition-transform duration-300 group-hover:scale-105 group-hover:bg-[#E5C16C]/25">
                            <PillarIcon className="!h-5 !w-5" />
                          </span>
                        </div>

                        <div className="space-y-2">
                          <h3 className="font-serif text-lg sm:text-xl font-bold text-[#FAF5E8]">
                            {pillar.title}
                          </h3>
                          <p className="text-sm text-[#D6E3DA] leading-relaxed">
                            {pillar.description}
                          </p>
                        </div>
                      </div>

                      <div className="relative z-10 pt-5">
                        <div className="h-0.5 w-8 rounded-full bg-gradient-to-r from-[#E5C16C] to-[#34D399]/70 transition-[width] duration-300 group-hover:w-16" />
                      </div>
                    </div>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      <section
        id={MOVEMENT_AYURMITRA_SECTION_DATA.id}
        className="relative w-full overflow-hidden  text-[#0B331E] py-8 lg:py-10 scroll-mt-32"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -right-24 h-80 w-80 rounded-full bg-[radial-gradient(circle,rgba(201,164,92,0.16)_0%,transparent_70%)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 -left-24 h-80 w-80 rounded-full bg-[radial-gradient(circle,rgba(11,51,30,0.10)_0%,transparent_70%)]"
        />

        <div className="relative z-10  mx-auto px-5 sm:px-8 lg:px-14 2xl:px-14">
          <div className="p-5 sm:p-8 lg:p-10">
            <ScrollReveal className="flex flex-wrap items-center justify-between gap-3 border-b border-[#DFD2B8] pb-4 mb-7 lg:mb-9">
              <div className="inline-flex items-center gap-2 text-xs font-bold tracking-wide text-[#0B331E]">
                <HealthAndSafetyRoundedIcon className="!h-4 !w-4 text-[#8B6534]" />
                <span>{MOVEMENT_AYURMITRA_SECTION_DATA.eyebrow}</span>
              </div>

              <div className="flex flex-wrap items-center gap-3 text-[11px] font-medium text-[#52655A]">
                {MOVEMENT_AYURMITRA_SECTION_DATA.highlights.map((item, idx) => (
                  <span key={item.id}>
                    {item.label}
                    {idx <
                      MOVEMENT_AYURMITRA_SECTION_DATA.highlights.length - 1 && (
                      <span className="ml-3 text-[#C9A45C]">•</span>
                    )}
                  </span>
                ))}
              </div>

              <div className="hidden sm:flex items-center gap-2.5 text-[#52655A]">
                <EventAvailableRoundedIcon className="!h-4 !w-4" />
                <FolderSharedRoundedIcon className="!h-4 !w-4" />
                <MonitorHeartRoundedIcon className="!h-4 !w-4" />
                <MedicalServicesRoundedIcon className="!h-4 !w-4" />
              </div>
            </ScrollReveal>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
              <ScrollReveal kind="left" className="lg:col-span-5 space-y-5">
                <div className="space-y-3">
                  <h2 className="font-serif text-3xl lg:text-4xl  font-bold leading-[1.08] tracking-tight text-[#0B331E]">
                    <span>Take Charge of Your Health. </span>
                    <span className="bg-gradient-to-r from-[#8B6534] via-[#B4843E] to-[#0B331E] bg-clip-text text-transparent italic">
                      Stay Connected to Your Care.
                    </span>
                  </h2>

                  <p className="border-l-2 border-[#C9A45C] pl-3.5 font-serif italic text-sm sm:text-base text-[#8B6534] leading-relaxed">
                    {MOVEMENT_AYURMITRA_SECTION_DATA.lead}
                  </p>

                  <div className="space-y-2.5 text-xs sm:text-sm text-[#425247] leading-relaxed">
                    <p>{MOVEMENT_AYURMITRA_SECTION_DATA.description1}</p>
                    <p>{MOVEMENT_AYURMITRA_SECTION_DATA.description2}</p>
                  </div>
                </div>

                <div className="space-y-3 pt-1">
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs font-medium text-[#425247]">
                    <div className="flex justify-center mt-10 w-full">
                      <button
                        type="button"
                        onClick={() =>
                          openActionModal("ayurmitra", "Companion Onboarding")
                        }
                        className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#8B4D1E] via-[#A05E28] to-[#B57232] px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#FFF9EC] shadow-[0_10px_26px_rgba(139,77,30,0.28)] transition-[transform,filter] duration-200 hover:from-[#9E5924] hover:via-[#B36C31] hover:to-[#C8823D] hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C2862F] focus-visible:ring-offset-2 cursor-pointer"
                      >
                        <span>Discover More</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              </ScrollReveal>

              <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-4 items-start">
                <ScrollReveal delay={0.04} className="space-y-4 sm:pt-8">
                  <div
                    onClick={() =>
                      openActionModal("ayurmitra", "Companion Onboarding")
                    }
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        openActionModal("ayurmitra", "Companion Onboarding");
                      }
                    }}
                    className="group relative aspect-[3/4] cursor-pointer overflow-hidden rounded-2xl shadow-[0_16px_36px_rgba(11,51,30,0.16)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A45C]"
                  >
                    <img
                      src={MOVEMENT_AYURMITRA_SECTION_DATA.image}
                      alt={MOVEMENT_AYURMITRA_SECTION_DATA.imageAlt}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-[#061A10]/90 via-[#061A10]/25 to-transparent"
                    />
                    <div className="absolute inset-x-4 bottom-4 space-y-2 text-white">
                      <span className="block text-[9px] font-semibold uppercase tracking-[0.2em] text-[#FCEBB6]">
                        Featured • {MOVEMENT_AYURMITRA_SECTION_DATA.eyebrow}
                      </span>
                      <p className="font-serif text-base font-bold leading-tight">
                        Connected Wellbeing
                      </p>
                      <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/80 bg-white/20 text-white transition-colors duration-300 group-hover:bg-[#E3C07A] group-hover:border-[#E3C07A] group-hover:text-[#071E14]">
                        <PlayArrowRoundedIcon className="!h-4 !w-4" />
                      </span>
                    </div>
                  </div>

                  <div
                    onClick={() =>
                      openActionModal(
                        "ayurmitra",
                        "Appointments & Care Booking",
                      )
                    }
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        openActionModal(
                          "ayurmitra",
                          "Appointments & Care Booking",
                        );
                      }
                    }}
                    className="group relative cursor-pointer overflow-visible rounded-2xl border border-[#C9A45C]/35 bg-gradient-to-br from-[#0B331E] via-[#104027] to-[#072114] p-5 text-[#FAF5E8] shadow-[0_18px_38px_rgba(11,51,30,0.24)] transition-transform duration-300 hover:-translate-y-1 min-h-[145px] flex flex-col justify-center"
                  >
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute bottom-3 left-3 grid grid-cols-5 gap-1 opacity-30"
                    >
                      {Array.from({ length: 20 }).map((_, i) => (
                        <span
                          key={i}
                          className="h-1 w-1 rounded-full bg-[#E3C07A]"
                        />
                      ))}
                    </div>

                    <div className="space-y-1">
                      <p className="font-serif text-base font-bold leading-snug text-[#FCEBB6]">
                        {
                          MOVEMENT_AYURMITRA_SECTION_DATA.careFinder
                            .topAccentCard.title
                        }
                      </p>
                      <p className="text-[11px] text-[#D6E3DA]">
                        {
                          MOVEMENT_AYURMITRA_SECTION_DATA.careFinder
                            .topAccentCard.subtitle
                        }
                      </p>
                    </div>

                    <span className="absolute -bottom-2.5 -right-2.5 inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#C9A45C]/45 bg-[#FAF5E8] text-[#0B331E] shadow-lg transition-transform duration-300 group-hover:scale-105">
                      <LayersRoundedIcon className="!h-5 !w-5" />
                    </span>
                  </div>
                </ScrollReveal>

                <ScrollReveal delay={0.1} className="space-y-4 sm:pt-3">
                  <div className="group relative aspect-[4/3] overflow-hidden rounded-2xl shadow-[0_14px_32px_rgba(11,51,30,0.12)]">
                    <img
                      src={
                        MOVEMENT_AYURMITRA_SECTION_DATA.careFinder.mosaicPhotos
                          .consult.image
                      }
                      alt={
                        MOVEMENT_AYURMITRA_SECTION_DATA.careFinder.mosaicPhotos
                          .consult.alt
                      }
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-[#061A10]/85 via-transparent to-transparent"
                    />
                    <span className="absolute bottom-3 left-3 right-3 text-xs font-semibold text-white">
                      {
                        MOVEMENT_AYURMITRA_SECTION_DATA.careFinder.mosaicPhotos
                          .consult.label
                      }
                    </span>
                  </div>

                  <div className="group relative aspect-square overflow-hidden rounded-2xl shadow-[0_14px_32px_rgba(11,51,30,0.12)]">
                    <img
                      src={
                        MOVEMENT_AYURMITRA_SECTION_DATA.careFinder.mosaicPhotos
                          .pulse.image
                      }
                      alt={
                        MOVEMENT_AYURMITRA_SECTION_DATA.careFinder.mosaicPhotos
                          .pulse.alt
                      }
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-[#061A10]/85 via-transparent to-transparent"
                    />
                    <span className="absolute bottom-3 left-3 right-3 text-xs font-semibold text-white">
                      MuktiKhela •{" "}
                      {
                        MOVEMENT_AYURMITRA_SECTION_DATA.careFinder.mosaicPhotos
                          .pulse.label
                      }
                    </span>
                  </div>

                  <div className="group relative aspect-[4/3] overflow-hidden rounded-2xl shadow-[0_14px_32px_rgba(11,51,30,0.12)]">
                    <img
                      src={
                        MOVEMENT_AYURMITRA_SECTION_DATA.careFinder.mosaicPhotos
                          .herbs.image
                      }
                      alt={
                        MOVEMENT_AYURMITRA_SECTION_DATA.careFinder.mosaicPhotos
                          .herbs.alt
                      }
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-[#061A10]/85 via-transparent to-transparent"
                    />
                    <span className="absolute bottom-3 left-3 right-3 text-xs font-semibold text-white">
                      {
                        MOVEMENT_AYURMITRA_SECTION_DATA.careFinder.mosaicPhotos
                          .herbs.label
                      }
                    </span>
                  </div>
                </ScrollReveal>

                <ScrollReveal delay={0.16} className="space-y-4">
                  <div
                    onClick={() =>
                      openActionModal("ayurmitra", "Companion Onboarding")
                    }
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        openActionModal("ayurmitra", "Companion Onboarding");
                      }
                    }}
                    className="group relative cursor-pointer overflow-visible rounded-2xl border border-[#FCEBB6]/40 bg-gradient-to-br from-[#8B6534] via-[#A97C3E] to-[#745125] p-5 text-[#FAF5E8] shadow-[0_18px_38px_rgba(139,101,52,0.28)] transition-transform duration-300 hover:-translate-y-1 min-h-[135px] flex flex-col justify-end"
                  >
                    <span className="absolute -top-2.5 -left-2.5 inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#C9A45C]/45 bg-[#FAF5E8] font-serif text-xs font-bold text-[#0B331E] shadow-lg transition-transform duration-300 group-hover:scale-105">
                      {
                        MOVEMENT_AYURMITRA_SECTION_DATA.careFinder.topAccentCard
                          .badge
                      }
                    </span>

                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute top-3 right-3 grid grid-cols-5 gap-1 opacity-30"
                    >
                      {Array.from({ length: 20 }).map((_, i) => (
                        <span
                          key={i}
                          className="h-1 w-1 rounded-full bg-[#FCEBB6]"
                        />
                      ))}
                    </div>

                    <div className="space-y-1">
                      <p className="font-serif text-base font-bold leading-snug text-white">
                        {
                          MOVEMENT_AYURMITRA_SECTION_DATA.careFinder
                            .bottomAccentCard.title
                        }
                      </p>
                      <p className="text-[11px] text-[#FCEBB6]/90">
                        {
                          MOVEMENT_AYURMITRA_SECTION_DATA.careFinder
                            .bottomAccentCard.subtitle
                        }
                      </p>
                    </div>
                  </div>

                  <div className="group relative aspect-[4/3] overflow-hidden rounded-2xl shadow-[0_14px_32px_rgba(11,51,30,0.12)]">
                    <img
                      src={
                        MOVEMENT_AYURMITRA_SECTION_DATA.careFinder.mosaicPhotos
                          .therapy.image
                      }
                      alt={
                        MOVEMENT_AYURMITRA_SECTION_DATA.careFinder.mosaicPhotos
                          .therapy.alt
                      }
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-[#061A10]/85 via-transparent to-transparent"
                    />
                    <span className="absolute bottom-3 left-3 right-3 text-xs font-semibold text-white">
                      {
                        MOVEMENT_AYURMITRA_SECTION_DATA.careFinder.mosaicPhotos
                          .therapy.label
                      }
                    </span>
                  </div>

                  <div className="group relative aspect-[4/3] overflow-hidden rounded-2xl shadow-[0_14px_32px_rgba(11,51,30,0.12)]">
                    <img
                      src={
                        MOVEMENT_AYURMITRA_SECTION_DATA.careFinder.mosaicPhotos
                          .followup.image
                      }
                      alt={
                        MOVEMENT_AYURMITRA_SECTION_DATA.careFinder.mosaicPhotos
                          .followup.alt
                      }
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-[#061A10]/85 via-transparent to-transparent"
                    />
                    <span className="absolute bottom-3 left-3 right-3 text-xs font-semibold text-white">
                      {
                        MOVEMENT_AYURMITRA_SECTION_DATA.careFinder.mosaicPhotos
                          .followup.label
                      }
                    </span>
                  </div>
                </ScrollReveal>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        id={MOVEMENT_OFFERINGS_DATA.id}
        className="relative w-full overflow-hidden bg-gradient-to-b from-[#FAF5E8] via-[#FDFBF7] to-[#F5EFE2] text-[#0B331E] py-8 lg:py-10 scroll-mt-32"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 right-1/4 h-96 w-96 rounded-full bg-[radial-gradient(circle,rgba(201,164,92,0.14)_0%,transparent_70%)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 left-1/4 h-80 w-80 rounded-full bg-[radial-gradient(circle,rgba(11,51,30,0.06)_0%,transparent_70%)]"
        />

        <div className="relative z-10 mx-auto  px-5 sm:px-8 lg:px-14 2xl:px-20 space-y-12 lg:space-y-16">
          <ScrollReveal className="space-y-7">
            <div className="grid grid-cols-1  gap-5 lg:gap-8 items-end">
              <div className="lg:col-span-7 space-y-3">
                <div className="inline-flex items-center gap-2.5">
                  <span className="h-2 w-2 rounded-full bg-[#0B331E] ring-4 ring-[#C9A45C]/30" />
                  <span className="text-[11px] font-bold uppercase tracking-[0.24em] text-[#8B6534]">
                    {MOVEMENT_OFFERINGS_DATA.eyebrow}
                  </span>
                  <span
                    aria-hidden="true"
                    className="hidden sm:inline-block h-px w-20 bg-gradient-to-r from-[#C9A45C]/70 to-transparent"
                  />
                </div>

                <h2 className="font-serif text-3xl sm:text-4xl  font-bold leading-[1.06] tracking-tight text-[#092E1B]">
                  <span>{MOVEMENT_OFFERINGS_DATA.titleStart} </span>
                  <br />
                  <span className="bg-gradient-to-r from-[#8B6534] via-[#B4843E] to-[#0B331E] bg-clip-text text-transparent italic">
                    {MOVEMENT_OFFERINGS_DATA.titleEnd}
                  </span>
                </h2>
              </div>

              <div className="lg:col-span-5">
                <p className="border-l-2 border-[#C9A45C]/60 pl-5 text-sm sm:text-[15px] text-[#3E5245] leading-relaxed">
                  {MOVEMENT_OFFERINGS_DATA.subtitle}
                </p>
              </div>
            </div>

            <OfferingsFilterDock
              activeTab={activeOfferingTab}
              onChange={setActiveOfferingTab}
            />
          </ScrollReveal>

          {(activeOfferingTab === "all" ||
            activeOfferingTab === "services") && (
            <div
              id={MOVEMENT_OFFERINGS_DATA.services.id}
              className="space-y-10 scroll-mt-32"
            >
              <ClinicalFacultyStage
                services={MOVEMENT_OFFERINGS_DATA.services}
                onAction={openActionModal}
              />

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {(() => {
                  const clinic = MOVEMENT_OFFERINGS_DATA.services.clinics[0];
                  return (
                    <ScrollReveal delay={0} className="h-full">
                      <div className="group h-full rounded-2xl border border-[#184C2F] bg-gradient-to-br from-[#062214] via-[#0B331E] to-[#12452A] p-4 shadow-[0_18px_44px_rgba(7,30,20,0.22)] flex flex-col justify-between transition-[transform,box-shadow] duration-300 hover:-translate-y-1">
                        <div className="space-y-4">
                          <div className="relative aspect-[16/10] overflow-hidden rounded-xl">
                            <img
                              src={clinic.image}
                              alt={clinic.imageAlt}
                              loading="lazy"
                              decoding="async"
                              className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                            />
                          </div>

                          <div className="flex items-center justify-between gap-2">
                            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#D4E4DA]">
                              <span className="h-2 w-2 rounded-full bg-[#E3C07A]" />
                              Clinical OPD
                            </span>
                            <span className="rounded-lg border border-white/15 bg-white/12 px-3 py-1 text-[11px] font-semibold text-[#FCEBB6]">
                              {clinic.badge}
                            </span>
                          </div>

                          <h4 className="font-serif text-lg sm:text-xl font-bold text-[#FAF5E8] leading-snug">
                            {clinic.title}
                          </h4>

                          <div className="flex items-center justify-between text-xs text-[#C2D6C9]">
                            <span>Ayurveda • Yoga • Homoeopathy</span>
                            <span>6 Days / Week</span>
                          </div>
                        </div>

                        <div className="mt-5 rounded-xl border border-white/12 bg-[#051B10]/85 px-4 py-2.5 flex flex-wrap items-center justify-between gap-2.5">
                          <div>
                            <span className="font-serif text-lg font-bold text-[#FCEBB6]">
                              {clinic.fee}
                            </span>
                            <span className="ml-1.5 text-[11px] text-[#B8CBBF]">
                              {clinic.feeLabel}
                            </span>
                          </div>
                          <button
                            type="button"
                            onClick={() =>
                              openActionModal(
                                clinic.presetKey,
                                clinic.presetOption,
                              )
                            }
                            className="inline-flex items-center gap-1 rounded-full bg-gradient-to-r from-[#F0D388] via-[#DDA94B] to-[#C2862F] px-3.5 py-1.5 text-[11px] font-bold text-[#1D1308] shadow-sm transition-[filter] duration-200 hover:from-[#F6DE9B] hover:to-[#CE9339] whitespace-nowrap shrink-0 cursor-pointer"
                          >
                            <span>{clinic.ctaLabel}</span>
                            <ArrowRight className="h-3 w-3" />
                          </button>
                        </div>
                      </div>
                    </ScrollReveal>
                  );
                })()}

                {(() => {
                  const campus = MOVEMENT_OFFERINGS_DATA.services.clinics[1];
                  return (
                    <ScrollReveal delay={0.08} className="h-full">
                      <div className="group h-full rounded-2xl border border-[#E2D5BA] bg-gradient-to-br from-[#FFFDF9] via-[#FAF5E8] to-[#EFE5CE] p-4 shadow-[0_14px_34px_rgba(11,51,30,0.07)] flex flex-col justify-between transition-[transform,box-shadow] duration-300 hover:-translate-y-1">
                        <div className="space-y-4">
                          <div className="relative aspect-[16/10] overflow-hidden rounded-xl">
                            <img
                              src={campus.image}
                              alt={campus.imageAlt}
                              loading="lazy"
                              decoding="async"
                              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                            />
                          </div>

                          <div className="flex items-center justify-between gap-2">
                            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#526358]">
                              <span className="h-2 w-2 rounded-full bg-[#8B6534]" />
                              Campus Consultations
                            </span>
                            <span className="rounded-lg bg-[#E6EFE4] px-3 py-1 text-[11px] font-semibold text-[#0B331E]">
                              {campus.badge}
                            </span>
                          </div>

                          <h4 className="font-serif text-lg sm:text-xl font-bold text-[#0B331E] leading-snug">
                            {campus.title}
                          </h4>

                          <div className="space-y-1.5 text-[11px] text-[#3A4B40]">
                            {campus.departments.map((dept) => (
                              <p key={dept.name} className="leading-snug">
                                <span className="font-bold text-[#0B331E]">
                                  {dept.name} ({dept.slot}):
                                </span>{" "}
                                {dept.detail}
                              </p>
                            ))}
                          </div>
                        </div>

                        <div className="mt-5 rounded-xl border border-[#DCE6D8] bg-gradient-to-r from-[#EBF2E8] to-[#F5EFE0] px-4 py-2.5 flex flex-wrap items-center justify-between gap-2.5">
                          <div>
                            <span className="font-serif text-lg font-bold text-[#0B331E]">
                              {campus.fee}
                            </span>
                            <span className="ml-1.5 text-[11px] text-[#526358]">
                              {campus.feeLabel}
                            </span>
                          </div>
                          <button
                            type="button"
                            onClick={() =>
                              openActionModal(
                                campus.presetKey,
                                campus.presetOption,
                              )
                            }
                            className="inline-flex items-center gap-1 rounded-full bg-gradient-to-r from-[#8B4D1E] via-[#A05E28] to-[#B57232] px-3.5 py-1.5 text-[11px] font-bold text-[#FFF9EC] shadow-sm transition-[filter] duration-200 hover:from-[#9E5924] hover:via-[#B36C31] hover:to-[#C8823D] whitespace-nowrap shrink-0 cursor-pointer"
                          >
                            <span>{campus.ctaLabel}</span>
                            <ArrowRight className="h-3 w-3" />
                          </button>
                        </div>
                      </div>
                    </ScrollReveal>
                  );
                })()}

                {(() => {
                  const ipd = MOVEMENT_OFFERINGS_DATA.services.programs[0];
                  return (
                    <ScrollReveal delay={0.16} className="h-full">
                      <div className="group h-full rounded-2xl border border-[#184C2F] bg-gradient-to-br from-[#062214] via-[#0B331E] to-[#12452A] p-4 shadow-[0_18px_44px_rgba(7,30,20,0.22)] flex flex-col justify-between transition-[transform,box-shadow] duration-300 hover:-translate-y-1">
                        <div className="space-y-4">
                          <div className="relative aspect-[16/10] overflow-hidden rounded-xl">
                            <img
                              src={ipd.image}
                              alt={ipd.imageAlt}
                              loading="lazy"
                              decoding="async"
                              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                            />
                          </div>

                          <div className="flex items-center justify-between gap-2">
                            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#D4E4DA]">
                              <HotelRoundedIcon className="!h-3.5 !w-3.5 text-[#FCEBB6]" />
                              Residential Care
                            </span>
                            <span className="rounded-lg bg-[#E3C07A]/18 border border-[#E3C07A]/45 px-3 py-1 text-[11px] font-semibold text-[#FCEBB6]">
                              {ipd.eyebrow}
                            </span>
                          </div>

                          <h4 className="font-serif text-lg sm:text-xl font-bold text-[#FAF5E8] leading-snug">
                            {ipd.title}
                          </h4>

                          <p className="text-xs text-[#CFE0D5] leading-relaxed">
                            {ipd.description}
                          </p>

                          <div className="flex flex-wrap gap-1">
                            {ipd.pills.map((pill) => (
                              <span
                                key={pill}
                                className="rounded-full border border-white/15 bg-white/10 px-2.5 py-0.5 text-[10px] font-semibold text-[#EAF3ED]"
                              >
                                {pill}
                              </span>
                            ))}
                          </div>
                        </div>

                        <div className="mt-5 rounded-xl border border-white/12 bg-[#051B10]/85 px-4 py-2.5 flex flex-wrap items-center justify-between gap-2">
                          <button
                            type="button"
                            onClick={() =>
                              openActionModal(
                                ipd.presetKey,
                                ipd.actions[0].option,
                              )
                            }
                            className="rounded-full border border-[#E5C16C]/55 bg-[#7A4A1F]/65 px-3 py-1.5 text-[11px] font-semibold text-[#FFF9EC] transition-colors duration-200 hover:bg-[#945A26]/85 hover:border-[#F2D58B] whitespace-nowrap shrink-0 cursor-pointer"
                          >
                            {ipd.actions[0].label}
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              openActionModal(
                                ipd.presetKey,
                                ipd.actions[1].option,
                              )
                            }
                            className="inline-flex items-center gap-1 rounded-full bg-gradient-to-r from-[#F0D388] via-[#DDA94B] to-[#C2862F] px-3.5 py-1.5 text-[11px] font-bold text-[#1D1308] shadow-sm transition-[filter] duration-200 hover:from-[#F6DE9B] hover:to-[#CE9339] whitespace-nowrap shrink-0 cursor-pointer"
                          >
                            <span>{ipd.actions[1].label}</span>
                            <ArrowRight className="h-3 w-3" />
                          </button>
                        </div>
                      </div>
                    </ScrollReveal>
                  );
                })()}
              </div>

              {(() => {
                const camp = MOVEMENT_OFFERINGS_DATA.services.programs[1];
                return (
                  <div className="space-y-5">
                    <ScrollReveal className="space-y-1.5">
                      <div className="flex items-center gap-3">
                        <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#8B6534]">
                          {camp.eyebrow}
                        </span>
                        <span
                          aria-hidden="true"
                          className="h-px w-24 bg-gradient-to-r from-[#C9A45C]/65 to-transparent"
                        />
                      </div>
                      <h4 className="font-serif text-2xl sm:text-[1.95rem] font-bold leading-snug text-[#092E1B]">
                        {camp.title} —{" "}
                        <span className="font-normal italic text-[#8B6534]">
                          {camp.tagline}
                        </span>
                      </h4>
                    </ScrollReveal>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
                      {camp.tracks.map((tr, i) => (
                        <ScrollReveal
                          key={tr.who}
                          delay={i * 0.09}
                          kind={i === 0 ? "left" : "right"}
                          className="h-full"
                        >
                          <PatientCampShowcaseCard
                            track={tr}
                            isStudents={i === 1}
                            onAction={() =>
                              openActionModal(camp.presetKey, tr.presetOption)
                            }
                          />
                        </ScrollReveal>
                      ))}
                    </div>
                  </div>
                );
              })()}
            </div>
          )}

          {(activeOfferingTab === "all" || activeOfferingTab === "events") && (
            <div
              id={MOVEMENT_OFFERINGS_DATA.events.id}
              className="space-y-10 scroll-mt-32"
            >
              <ScrollReveal className="flex flex-col  gap-3 border-b border-[#EAE0CC] pb-5">
                <div className="space-y-1">
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.2em] text-[#8B6534]">
                    <EventAvailableRoundedIcon className="!h-3.5 !w-3.5 text-[#0B331E]" />
                    <span>{MOVEMENT_OFFERINGS_DATA.events.label}</span>
                  </span>
                  <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#0B331E]">
                    {MOVEMENT_OFFERINGS_DATA.events.heading}
                  </h3>
                </div>
                <p className="text-xs sm:text-sm text-[#425247]">
                  {MOVEMENT_OFFERINGS_DATA.events.lead}
                </p>
              </ScrollReveal>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {MOVEMENT_OFFERINGS_DATA.events.recurring.map((ev, idx) => {
                  const isDark = idx % 2 === 0;
                  return (
                    <ScrollReveal
                      key={ev.id}
                      delay={idx * 0.08}
                      className="h-full"
                    >
                      <div
                        className={`group h-full rounded-2xl border p-4 flex flex-col justify-between transition-[transform,box-shadow] duration-300 hover:-translate-y-1 ${
                          isDark
                            ? "border-[#184C2F] bg-gradient-to-br from-[#062214] via-[#0B331E] to-[#12452A] shadow-[0_18px_44px_rgba(7,30,20,0.22)]"
                            : "border-[#E2D5BA] bg-gradient-to-br from-[#FFFDF9] via-[#FAF5E8] to-[#EFE5CE] shadow-[0_14px_34px_rgba(11,51,30,0.07)]"
                        }`}
                      >
                        <div className="space-y-4">
                          <div className="relative aspect-[16/10] overflow-hidden rounded-xl">
                            <img
                              src={ev.image}
                              alt={ev.imageAlt}
                              loading="lazy"
                              decoding="async"
                              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                            />
                          </div>

                          <div className="flex items-center justify-between gap-2">
                            <span
                              className={`text-xs font-medium ${
                                isDark ? "text-[#C8DACF]" : "text-[#526358]"
                              }`}
                            >
                              {ev.timing}
                            </span>
                            <span
                              className={`rounded-lg px-3 py-1 text-[11px] font-semibold ${
                                isDark
                                  ? "border border-white/15 bg-white/12 text-[#FCEBB6]"
                                  : "bg-[#E6EFE4] text-[#0B331E]"
                              }`}
                            >
                              {ev.schedule}
                            </span>
                          </div>

                          <div>
                            <h4
                              className={`font-serif text-lg font-bold leading-snug ${
                                isDark ? "text-[#FAF5E8]" : "text-[#0B331E]"
                              }`}
                            >
                              {ev.title}
                            </h4>
                            {ev.subtitle && (
                              <p
                                className={`mt-0.5 text-xs font-medium ${
                                  isDark ? "text-[#E3C07A]" : "text-[#8B6534]"
                                }`}
                              >
                                {ev.subtitle}
                              </p>
                            )}
                          </div>

                          <div className="flex flex-wrap gap-1.5">
                            {ev.topics.map((topic) => (
                              <span
                                key={topic}
                                className={`rounded-full border px-2.5 py-0.5 text-[10.5px] font-medium ${
                                  isDark
                                    ? "border-white/15 bg-white/10 text-[#EAF3ED]"
                                    : "border-[#D9C7A3] bg-white/85 text-[#1D3B2A]"
                                }`}
                              >
                                {topic}
                              </span>
                            ))}
                          </div>
                        </div>

                        <div
                          className={`mt-5 rounded-xl px-4 py-2.5 flex flex-wrap lg:flex-nowrap items-center justify-between gap-2.5 ${
                            isDark
                              ? "border border-white/12 bg-[#051B10]/85"
                              : "border border-[#DCE6D8] bg-gradient-to-r from-[#EBF2E8] to-[#F5EFE0]"
                          }`}
                        >
                          <span
                            className={`font-serif text-sm sm:text-base font-bold ${
                              isDark ? "text-[#FCEBB6]" : "text-[#0B331E]"
                            }`}
                          >
                            {ev.fee}
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              openActionModal(ev.presetKey, ev.presetOption)
                            }
                            className={`inline-flex items-center gap-1 rounded-full px-3.5 py-1.5 text-[11px] font-bold shadow-sm transition-[filter] duration-200 whitespace-nowrap shrink-0 cursor-pointer ${
                              isDark
                                ? "bg-gradient-to-r from-[#F0D388] via-[#DDA94B] to-[#C2862F] text-[#1D1308] hover:from-[#F6DE9B] hover:to-[#CE9339]"
                                : "bg-gradient-to-r from-[#8B4D1E] via-[#A05E28] to-[#B57232] text-[#FFF9EC] hover:from-[#9E5924] hover:via-[#B36C31] hover:to-[#C8823D]"
                            }`}
                          >
                            <span>{ev.ctaLabel}</span>
                            <ArrowRight className="h-3 w-3" />
                          </button>
                        </div>
                      </div>
                    </ScrollReveal>
                  );
                })}
              </div>

              {(() => {
                const sig = MOVEMENT_OFFERINGS_DATA.events.signature;
                return (
                  <div className="overflow-hidden rounded-[28px] border border-[#C9A45C]/45 bg-white shadow-[0_24px_64px_rgba(7,30,20,0.10)]">
                    <div className="relative bg-gradient-to-br from-[#071E14] via-[#0B331E] to-[#061A10] p-6 sm:p-8 lg:p-10 text-[#FAF5E8]">
                      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
                        <ScrollReveal
                          kind="left"
                          className="lg:col-span-7 space-y-5"
                        >
                          <div className="flex flex-wrap items-center gap-2.5">
                            <span className="rounded-full border border-[#E3C07A]/45 bg-[#E3C07A]/15 px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.2em] text-[#FCEBB6]">
                              {sig.eyebrow}
                            </span>
                            <span className="rounded-full border border-white/15 bg-white/10 px-3.5 py-1 text-[11px] font-semibold text-[#DCEADE]">
                              {sig.note}
                            </span>
                          </div>

                          <div className="space-y-2">
                            <h4 className="font-serif text-3xl sm:text-4xl lg:text-[42px] font-bold leading-tight text-white">
                              {sig.title}
                            </h4>
                            <p className="text-base sm:text-lg font-medium text-[#FCEBB6] leading-snug">
                              {sig.subtitle}
                            </p>
                          </div>

                          <div className="inline-flex items-center gap-2.5 rounded-xl border border-white/15 bg-white/[0.07] px-4 py-2.5 text-xs sm:text-sm font-medium text-[#FAF5E8]">
                            <RouteRoundedIcon className="!h-4 !w-4 shrink-0 text-[#E3C07A]" />
                            <span>{sig.journeyTag}</span>
                          </div>

                          <div className="flex flex-wrap items-center gap-3 pt-1">
                            <button
                              type="button"
                              onClick={() =>
                                openActionModal(
                                  "signatureDay",
                                  "Final 30 Seats — ₹750",
                                )
                              }
                              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#F0D388] via-[#DDA94B] to-[#C2862F] px-6 py-3 text-xs sm:text-sm font-bold uppercase tracking-wider text-[#1D1308] shadow-[0_12px_30px_rgba(194,134,47,0.34)] transition-[transform,filter] duration-200 hover:from-[#F6DE9B] hover:to-[#CE9339] hover:brightness-105 hover:-translate-y-0.5 cursor-pointer"
                            >
                              <span>Book Signature Day</span>
                              <ArrowRight className="h-4 w-4" />
                            </button>
                            <button
                              type="button"
                              onClick={() =>
                                openActionModal(
                                  "signatureDay",
                                  "Live Online — ₹250",
                                )
                              }
                              className="inline-flex items-center gap-2 rounded-full border border-[#E5C16C]/55 bg-[#7A4A1F]/65 px-5 py-3 text-xs sm:text-sm font-semibold text-[#FFF9EC] transition-[background-color,border-color] duration-200 hover:bg-[#945A26]/85 hover:border-[#F2D58B] cursor-pointer"
                            >
                              <VideoCallRoundedIcon className="!h-4 !w-4 text-[#F2D58B]" />
                              <span>Join Live Online</span>
                            </button>
                          </div>
                        </ScrollReveal>

                        <ScrollReveal
                          kind="scale"
                          delay={0.08}
                          className="lg:col-span-5"
                        >
                          <div className="relative aspect-[16/10] lg:aspect-[4/3] overflow-hidden rounded-2xl border border-[#E3C07A]/40 shadow-[0_20px_50px_rgba(0,0,0,0.35)]">
                            <img
                              src={sig.image}
                              alt={sig.imageAlt}
                              loading="lazy"
                              decoding="async"
                              className="h-full w-full object-cover"
                            />
                            <div
                              aria-hidden="true"
                              className="absolute inset-0 bg-gradient-to-t from-[#061A10]/85 via-[#061A10]/15 to-transparent"
                            />
                            <div className="absolute inset-x-3 bottom-3 rounded-xl border border-white/15 bg-[#071E14]/92 px-3.5 py-2 flex items-center justify-between gap-2 text-[11px]">
                              <span className="font-bold text-[#FCEBB6]">
                                1:45 PM – 7:15 PM
                              </span>
                              <span className="font-medium text-[#DCEADE]">
                                Offline + Live Online
                              </span>
                            </div>
                          </div>
                        </ScrollReveal>
                      </div>
                    </div>

                    <div className="relative overflow-hidden bg-[#F7F3E6] px-5 py-7 sm:px-8 sm:py-9 lg:px-10 lg:py-10 space-y-7 sm:space-y-8">
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_78%_70%_at_50%_54%,rgba(251,248,240,0.68)_0%,rgba(249,245,235,0.34)_60%,transparent_90%)]"
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-[radial-gradient(440px_110px_at_15%_6%,rgba(250,247,238,0.88)_0%,rgba(250,247,238,0.45)_55%,transparent_95%)]"
                      />

                      <ShatayusJourneyPhases
                        title={sig.phasesTitle}
                        phases={sig.phases}
                      />

                      <SignatureScheduleAndSeating
                        sig={sig}
                        onBookSeat={(option) =>
                          openActionModal("signatureDay", option)
                        }
                      />
                    </div>
                  </div>
                );
              })()}

              {(() => {
                const seasonal = MOVEMENT_OFFERINGS_DATA.events.seasonal;
                return (
                  <div className="space-y-6">
                    <ScrollReveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-t border-[#EAE0CC] pt-8">
                      <div className="space-y-1.5">
                        <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#8B6534]">
                          {seasonal.eyebrow}
                        </span>
                        <h4 className="font-serif text-2xl sm:text-3xl font-bold text-[#0B331E]">
                          {seasonal.title}
                        </h4>
                        <p className="text-xs sm:text-sm text-[#425247]">
                          {seasonal.tagline}
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={() =>
                          openActionModal(
                            "seasonal",
                            "स्वहैमन्तजाविहार | Winter Academy",
                          )
                        }
                        className="shrink-0 self-start sm:self-end inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#8B4D1E] via-[#A05E28] to-[#B57232] px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#FFF9EC] shadow-[0_10px_24px_rgba(139,77,30,0.26)] transition-[filter,box-shadow] duration-200 hover:from-[#9E5924] hover:via-[#B36C31] hover:to-[#C8823D] cursor-pointer"
                      >
                        <span>Explore Academies</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </button>
                    </ScrollReveal>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                      {seasonal.academies.map((ac, idx) => {
                        const SeasonIcon = [
                          AcUnitRoundedIcon,
                          WbSunnyRoundedIcon,
                          WaterDropRoundedIcon,
                        ][idx % 3];

                        return (
                          <ScrollReveal
                            key={ac.label}
                            delay={idx * 0.08}
                            className="h-full"
                          >
                            <SeasonalAcademyCard
                              index={ac.index}
                              season={ac.season}
                              sanskrit={ac.sanskrit}
                              title={ac.label}
                              dates={ac.dates}
                              subtitle={ac.subtitle}
                              image={ac.image}
                              imageAlt={ac.imageAlt}
                              icon={SeasonIcon}
                              className="h-full"
                              onSelect={() =>
                                openActionModal("seasonal", ac.presetOption)
                              }
                            />
                          </ScrollReveal>
                        );
                      })}
                    </div>
                  </div>
                );
              })()}
            </div>
          )}

          {(activeOfferingTab === "all" ||
            activeOfferingTab === "membership") && (
            <div
              id={MOVEMENT_OFFERINGS_DATA.membership.id}
              className="scroll-mt-32"
            >
              {(() => {
                const mem = MOVEMENT_OFFERINGS_DATA.membership;
                const benefitIcons = [
                  VideoCallRoundedIcon,
                  ScheduleRoundedIcon,
                  ExploreRoundedIcon,
                  HotelRoundedIcon,
                  LayersRoundedIcon,
                  VerifiedRoundedIcon,
                ];
                return (
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
                    <ScrollReveal kind="left" className="lg:col-span-5 h-full">
                      <div className="relative h-full overflow-hidden rounded-[28px] border border-[#C9A45C]/50 bg-gradient-to-b from-[#071E14] via-[#0B331E] to-[#061A10] text-[#FAF5E8] shadow-[0_24px_60px_rgba(7,30,20,0.24)] flex flex-col justify-between">
                        <div className="relative h-44 lg:h-56 overflow-hidden">
                          <img
                            src={mem.image}
                            alt={mem.imageAlt}
                            loading="lazy"
                            decoding="async"
                            className="h-full w-full object-cover object-center"
                          />
                          <div
                            aria-hidden="true"
                            className="absolute inset-0 bg-gradient-to-t from-[#071E14] via-[#071E14]/45 to-[#061A10]/20"
                          />
                        </div>

                        <div className="relative z-10 flex-1 p-6 sm:p-7 pt-2 flex flex-col justify-between gap-6">
                          <div className="space-y-4">
                            <h3 className="font-serif text-2xl  font-bold leading-tight text-white">
                              {mem.title}
                            </h3>

                            <div className="grid grid-cols-2 gap-3">
                              <div className="rounded-2xl border border-white/15 bg-white/[0.08] p-4">
                                <p className="text-[10px] font-semibold uppercase tracking-wider text-[#B7CBBE]">
                                  {mem.registrationLabel}
                                </p>
                                <p className="mt-1 font-serif text-2xl sm:text-3xl font-bold text-[#FCEBB6]">
                                  {mem.registrationFee}
                                </p>
                              </div>
                              <div className="rounded-2xl border border-[#E3C07A]/45 bg-[#E3C07A]/15 p-4">
                                <p className="text-[10px] font-semibold uppercase tracking-wider text-[#FCEBB6]">
                                  {mem.discountBadge}
                                </p>
                                <p className="mt-1 text-xs font-semibold text-white leading-snug">
                                  {mem.discountLabel}
                                </p>
                              </div>
                            </div>
                          </div>

                          <button
                            type="button"
                            onClick={() =>
                              openActionModal(mem.presetKey, mem.presetOption)
                            }
                            className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#F0D388] via-[#DDA94B] to-[#C2862F] px-6 py-3.5 text-xs sm:text-sm font-bold uppercase tracking-wider text-[#1D1308] shadow-[0_12px_30px_rgba(194,134,47,0.34)] transition-[transform,filter] duration-200 hover:from-[#F6DE9B] hover:to-[#CE9339] hover:brightness-105 hover:-translate-y-0.5 cursor-pointer"
                          >
                            <span>{mem.ctaLabel}</span>
                            <ArrowRight className="h-4 w-4" />
                          </button>
                        </div>
                      </div>
                    </ScrollReveal>

                    <ScrollReveal
                      kind="right"
                      delay={0.08}
                      className="lg:col-span-7 h-full"
                    >
                      <div className="h-full rounded-[28px] border border-[#EAE0CC] bg-white p-6 sm:p-8 lg:p-9 shadow-[0_18px_48px_rgba(11,51,30,0.07)] flex flex-col justify-between gap-6">
                        <div className="space-y-2 border-b border-[#EAE0CC] pb-5">
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#8B6534]">
                              Life Membership Inclusions
                            </span>
                            <span className="rounded-full bg-[#EEF4EC] px-3 py-1 text-[11px] font-bold text-[#0B331E]">
                              One-Time • Lifetime Access
                            </span>
                          </div>
                          <h4 className="font-serif text-2xl  font-bold text-[#0B331E]">
                            Connected Programmes, Visits &amp; Care Benefits
                          </h4>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                          {mem.benefits.map((benefit, idx) => {
                            const BenefitIcon =
                              benefitIcons[idx % benefitIcons.length];
                            return (
                              <div
                                key={benefit}
                                className="group flex items-center gap-3.5 rounded-2xl border border-[#EAE0CC] bg-[#FDFBF7] p-4 transition-[border-color,background-color] duration-200 hover:border-[#C9A45C] hover:bg-[#FAF5E8]"
                              >
                                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#0B331E] text-[#FCEBB6] shadow-sm transition-transform duration-200 group-hover:scale-105">
                                  <BenefitIcon className="!h-4 !w-4" />
                                </span>
                                <span className="text-xs sm:text-sm font-semibold text-[#0B331E] leading-snug">
                                  {benefit}
                                </span>
                              </div>
                            );
                          })}
                        </div>

                        <div className="rounded-2xl border border-[#DCE6D8] bg-[#EEF4EC] px-4 py-3 flex flex-wrap items-center justify-between gap-2 text-xs text-[#1D3B2A]">
                          <span className="font-medium">
                            For individuals and families joining the Shatayush
                            movement
                          </span>
                          <span className="inline-flex items-center gap-1.5 font-bold text-[#0B331E]">
                            <CheckCircle2 className="h-4 w-4 text-[#0B331E]" />
                            <span>Eligible 5% Benefit Active</span>
                          </span>
                        </div>
                      </div>
                    </ScrollReveal>
                  </div>
                );
              })()}
            </div>
          )}
        </div>
      </section>

      <section
        id="next-100-years"
        className="relative w-full overflow-hidden bg-gradient-to-b from-[#F5EFE2] via-[#FAF5E8] to-[#F3EAD8] py-8 lg:py-10 scroll-mt-32"
      >
        <div className="relative z-10 mx-auto  px-5 sm:px-8 lg:px-14 2xl:px-20">
          <ScrollReveal kind="scale">
            <div className="relative overflow-hidden rounded-[32px] border border-[#C9A45C]/45 bg-gradient-to-br from-[#062013] via-[#0A2E1B] to-[#04150C] px-6 py-12 sm:px-12 sm:py-16 lg:px-16 lg:py-20 text-center text-[#FAF5E8] shadow-[0_30px_80px_rgba(7,30,20,0.28)]">
             

              <div className="relative z-10 mx-auto max-w-3xl space-y-6">
                <div className="inline-flex items-center gap-2.5 rounded-full border border-[#E3C07A]/40 bg-[#0D3821]/95 px-4 py-1.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#FCEBB6] shadow-[0_0_10px_rgba(252,235,182,0.9)]" />
                  <span className="text-[11px] font-bold uppercase tracking-[0.24em] text-[#E3C07A]">
                    Shatayush World • Centenarian Living
                  </span>
                </div>

                <h2 className="font-serif text-3xl lg:text-5xl  font-bold leading-[1.08] tracking-tight text-white">
                  <span>Let The Next </span>
                  <span className="bg-gradient-to-r from-[#FCEBB6] via-[#E5C57B] to-[#C9A45C] bg-clip-text text-transparent italic">
                    100 Years
                  </span>
                  <span className="block sm:inline"> Begin With You.</span>
                </h2>

                <div
                  aria-hidden="true"
                  className="mx-auto h-[2px] w-24 rounded-full bg-gradient-to-r from-transparent via-[#E3C07A] to-transparent"
                />

                <p className="mx-auto max-w-2xl text-sm sm:text-base text-[#C6D8CD] leading-relaxed">
                  A healthy, purposeful centenarian life is built through daily
                  awareness, mindful nourishment, natural living, and a
                  supportive community walking beside you.
                </p>

                <div className="flex flex-wrap items-center justify-center gap-2 pt-1">
                  {[
                    "Self-Awareness",
                    "Preventive Care",
                    "Natural Living",
                    "Collective Wellbeing",
                  ].map((pillar) => (
                    <span
                      key={pillar}
                      className="rounded-full border border-white/15 bg-white/[0.06] px-3.5 py-1 text-[11px] font-semibold text-[#E8F1EB]"
                    >
                      {pillar}
                    </span>
                  ))}
                </div>

                <div className="flex flex-wrap items-center justify-center gap-3.5 pt-3">
                  <button
                    type="button"
                    onClick={() =>
                      openActionModal(
                        MOVEMENT_OFFERINGS_DATA.membership.presetKey,
                        MOVEMENT_OFFERINGS_DATA.membership.presetOption,
                      )
                    }
                    className="group/btn inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-[#F0D388] via-[#DDA94B] to-[#C2862F] px-7 py-3.5 text-xs sm:text-sm font-bold uppercase tracking-wider text-[#1D1308] shadow-[0_14px_34px_rgba(194,134,47,0.34)] transition-[transform,filter] duration-200 hover:from-[#F6DE9B] hover:to-[#CE9339] hover:brightness-105 hover:-translate-y-0.5 cursor-pointer"
                  >
                    <span>Join the Movement</span>
                    <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover/btn:translate-x-1" />
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      openActionModal("appointment", "New Case Consultation")
                    }
                    className="inline-flex items-center gap-2 rounded-full border border-[#E5C16C]/55 bg-[#7A4A1F]/65 px-6 py-3.5 text-xs sm:text-sm font-semibold text-[#FFF9EC] transition-[background-color,border-color] duration-200 hover:bg-[#945A26]/85 hover:border-[#F2D58B] cursor-pointer"
                  >
                    <Stethoscope
                      aria-hidden="true"
                      className="h-4 w-4 text-[#F2D58B]"
                    />
                    <span>Book Consultation</span>
                  </button>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

   

      {/* <section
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
      </section> */}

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
              data-lenis-prevent="true"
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
                  className="rounded-full border border-[#E5C16C]/45 bg-[#7A4A1F]/55 p-2 text-[#FFF9EC]/90 hover:bg-[#945A26]/80 hover:text-white hover:border-[#F2D58B] transition-colors cursor-pointer"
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
                      className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-[#8B4D1E] via-[#A05E28] to-[#B57232] px-6 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#FFF9EC] shadow-[0_8px_20px_rgba(139,77,30,0.24)] transition-[filter] duration-200 hover:from-[#9E5924] hover:via-[#B36C31] hover:to-[#C8823D] cursor-pointer"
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
                        className="rounded-full bg-gradient-to-r from-[#8B4D1E] via-[#A05E28] to-[#B57232] px-6 py-2.5 text-xs sm:text-sm font-semibold text-[#FFF9EC] shadow-[0_8px_20px_rgba(139,77,30,0.24)] transition-[filter] duration-200 hover:from-[#9E5924] hover:via-[#B36C31] hover:to-[#C8823D] cursor-pointer"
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
