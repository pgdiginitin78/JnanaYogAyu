import { motion, useReducedMotion } from "framer-motion";
import {
  Activity,
  ArrowRight,
  Award,
  BadgeIndianRupee,
  BadgePercent,
  BedDouble,
  BellRing,
  Building2,
  Calendar,
  CalendarCheck,
  CheckCircle2,
  ClipboardCheck,
  ClipboardList,
  ClipboardPlus,
  ClipboardSignature,
  Clock,
  Compass,
  CreditCard,
  FileCheck,
  FileOutput,
  FileText,
  Flame,
  FlaskConical,
  FolderHeart,
  Gamepad2,
  Globe2,
  GraduationCap,
  HandHeart,
  HeartHandshake,
  HeartPulse,
  Hospital,
  KeyRound,
  Layers,
  Leaf,
  LineChart,
  ListChecks,
  Lock,
  Minus,
  Network,
  Pill,
  Plus,
  Receipt,
  RefreshCw,
  Route,
  ShieldCheck,
  ShieldPlus,
  Smartphone,
  Sprout,
  Stethoscope,
  Sun,
  Trees,
  TrendingUp,
  UserCheck,
  UserPlus,
  Users,
  Utensils,
  Video,
  Wallet,
} from "lucide-react";
import {
  AyurvedaMortarIcon,
  HomeoDropIcon,
  PranayamaBreathIcon,
  PrescriptionRxIcon,
  ShirodharaIcon,
  YogaLotusIcon,
} from "./HealersIcons";
import { useEffect, useState } from "react";
import imgHospitalCampusAlt from "../../../assets/images/about/about-hero-sanctuary.jpg";
import imgFrontDeskIntake from "../../../assets/images/about/about-pillar-digital.jpg";
import imgLearnCircle from "../../../assets/images/community/community-learning-circle-under-the-tree.webp";
import imgCommunityPlant from "../../../assets/images/community/community-tree-planting-together.webp";
import imgGoldenGathering from "../../../assets/images/community/golden-gathering-under-the-tree.webp";
import imgGurukulCircle from "../../../assets/images/community/traditional-gurukul-learning-circle.webp";
import imgClinicTechDesk from "../../../assets/images/home/section-two/card1-clinic-tech.webp";
import imgCollabBoardroom from "../../../assets/images/home/services/service-consultancy.webp";
import imgMuktikhelaWelcome from "../../../assets/images/muktikhela/muktikhela-step1-welcome.webp";
import imgMuktikhelaOptions from "../../../assets/images/muktikhela/muktikhela-step4-options.webp";
import imgScorecardApp from "../../../assets/images/muktikhela/muktikhela-step5-scorecard.webp";
import imgClinicAtrium from "../../../assets/images/v2/ayurx-healthcare-hero.jpg";
import imgCampusAerial from "../../../assets/images/v2/ecosphere-gurukul-campus.jpg";
import imgInsightCircle from "../../../assets/images/v2/insight-events-gathering.jpg";
import imgMembershipPavilion from "../../../assets/images/v2/membership-sanctuary-hero.jpg";
import imgWellnessCompanion from "../../../assets/images/v2/user-dashboard-wellness.jpg";
import imgStep01OnlineMeet from "../../../assets/images/v4-healers/healers-journey-step-01.jpg";
import imgStep02CaseSheet from "../../../assets/images/v4-healers/healers-journey-step-02.jpg";
import imgStep03ClinicalTrain from "../../../assets/images/v4-healers/healers-journey-step-03.jpg";
import imgStep04PatientCamp from "../../../assets/images/v4-healers/healers-journey-step-04.jpg";
import imgLivingTable from "../../../assets/images/v4-movement/ayurmitra-living-table.jpg";
import imgDarshanWalk from "../../../assets/images/v4-movement/darshan-village-gather.jpg";
import imgFounderLounge from "../../../assets/images/v4-movement/hero-card-veranda-lounge.jpg";
import imgSanctuaryDawn from "../../../assets/images/v4-movement/hero-sanctuary-dawn.jpg";
import imgVaidyaDoorway from "../../../assets/images/v4-movement/opd-vaidya-sanctuary.jpg";
import imgAyurvedaDispensary from "../../../assets/images/v4-movement/phase-1-self-discovery.jpg";
import imgPanchakarmaSession from "../../../assets/images/v4-movement/phase-3-healing.jpg";
import imgCommunityFamily from "../../../assets/images/v4-movement/phase-4-centenarian-living.jpg";
import imgMountainHorizon from "../../../assets/images/v4-movement/roadmap-mountain-meditation.jpg";
import imgDoctorConsultModern from "../../../assets/images/v4-movement/roadmap-step-04-care.jpg";
import imgTherapyRoomWarm from "../../../assets/images/v4-movement/roadmap-step-05-therapy-suite.jpg";
import imgCasePaperChecklist from "../../../assets/images/v4-movement/roadmap-step-06-followup.jpg";
import imgStep06NaturalLiving from "../../../assets/images/v4-movement/roadmap-step-07-natural-living.jpg";
import imgStep07GurukulAcademy from "../../../assets/images/v4-movement/roadmap-step-09-academy.jpg";
import { useLenis } from "../../../components/common/SmoothScroll";
import {
  ADDITIONAL_USER_RATE,
  ALL_PLANS_VALUE_PILLARS,
  AYURMITRA_PATIENT_APP,
  CONNECTED_JOURNEY_SEQUENCE,
  EARLY_BIRD_CONTINUATION_RATES,
  ECOSYSTEM_VALUE_CHAIN,
  FEATURES_SHOWCASE_MEDIA,
  FOUNDER_ADVANTAGES,
  FOUNDERS_PLANS,
  GLOBALAYURX_JOURNEY_STEPS,
  GLOBALAYURX_LIFE_MEMBERSHIP,
  GLOBALAYURX_PILLARS,
  HEALER_COCKPIT_FLOW,
  HEALERS_EVENTS,
  HEALOS_CONNECT_PILLARS,
  HEALOS_INTRO_HIGHLIGHT,
  HERO_DATA,
  HOSPITAL_WORKFLOW_DATA,
  MEDICAL_SYSTEMS,
  OPERATIONAL_ROLES,
  PATIENT_DESK_FLOW,
  PLATFORM_MODULES,
  SOFTWARE_REQUIREMENT_GROUPS,
  STANDARD_PACKAGE_INCLUDED,
} from "./healersData";
import {
  GlobalAyurXGatheringModal,
  GlobalAyurXMembershipModal,
  HealOSOnboardingModal,
  SwagramaImmersionModal,
} from "./modals";

const SCROLL_OFFSET_CLASS = "scroll-mt-24";

const HERO_GUIDE_ICON_MAP = {
  features: Stethoscope,
  pricing: BadgeIndianRupee,
  events: Calendar,
};

const SYSTEM_ICON_MAP = {
  ayurveda: AyurvedaMortarIcon,
  allopathy: Stethoscope,
  homoeopathy: HomeoDropIcon,
  unani: Leaf,
  yoga: YogaLotusIcon,
  naturopathy: Sun,
  wellness: HeartPulse,
  therapy: ShirodharaIcon,
  multidisciplinary: Network,
};

const SOFTWARE_GROUP_ICON_MAP = {
  "clinical-core": Stethoscope,
  "services-growth": Sprout,
  "enterprise-hms": Hospital,
};

const PLATFORM_MODULE_ICON_MAP = {
  "Patient tracking & appointments": CalendarCheck,
  "Self-analysis, case paper & EHR": Gamepad2,
  "Examination, diagnosis, medicines & prescription": Pill,
  "Bookings, OPD, therapies & wellness/illness stays": BedDouble,
  "Programmes, tourism & medical tourism": Globe2,
  "Hospital management & home healthcare": Hospital,
  "Panchakarma, pharmacy & manufacturing": ShirodharaIcon,
  "Wellness, research & e-commerce": FlaskConical,
  "Gurukul, LMS & membership": GraduationCap,
  "Brand, website, app, digital marketing, CRM, sales, IVR, HR & analytics":
    Network,
};

const HEALOS_CONNECT_ICON_MAP = {
  "patient-management": UserCheck,
  "game-case-paper": Gamepad2,
  "clinical-records": FileText,
  "reports-ehr": FolderHeart,
};

const PATIENT_DESK_ICON_MAP = {
  "Patient registration and management (UHID & Referral)": UserPlus,
  "Enquiries, online/offline consultations & appointments": CalendarCheck,
  "Patient tracking & reception / payment / insurance workflow": Wallet,
  "Self-Analysis & Wellness Game prior to consultation": Gamepad2,
  "Self-History / Case History & digital Case Paper": FileText,
  "Reports, longitudinal records & structured Follow-Up": FolderHeart,
};

const PATIENT_APP_FEATURE_ICON_MAP = {
  "Wellness Graph": Activity,
  "Self-Nature & Constitution": Leaf,
  "Self-Nature Examination": ClipboardList,
  "Constitution Examination": ListChecks,
  "Self-Mind": YogaLotusIcon,
  Immunity: ShieldCheck,
  "Self-Report Bank": FolderHeart,
  "Self-Healing": HeartPulse,
  "Self-Wholesome": Sun,
  "Self-Treat": Pill,
  "Self-Examination": UserCheck,
  "Self-Follow-Up": Calendar,
  "Treatment Ratings": Award,
  "More Help": HandHeart,
};

const COCKPIT_STEP_ICON_MAP = {
  "Access to patient Self-Analysis game results before arrival": Gamepad2,
  "EHR / Case Paper unified across medical disciplines": FileText,
  "Examination findings, clinical notes & advice notes": Stethoscope,
  "Diagnosis, Panchakarma notes, IPD & nursing notes": ClipboardCheck,
  "Treatment-related records, medicines & pharmacy dispensing": Pill,
  "Instant prescription, reports, research logs & follow-up":
    PrescriptionRxIcon,
};

const HMS_MODULE_ICON_MAP = {
  "Patient Registration": UserPlus,
  "IPD Admission": Hospital,
  "Rooms & Beds Management": BedDouble,
  "Insurance · CGHS · ECHS · CSMA": ShieldPlus,
  "Clinical Assessment": ClipboardList,
  "Doctor Assessment": Stethoscope,
  "Nursing Notes & Care": HeartPulse,
  Panchakarma: ShirodharaIcon,
  "Therapeutic Diet": Utensils,
  Investigations: FlaskConical,
  "Digital Consent": ClipboardSignature,
  "Billing & Settlement": Receipt,
  "Discharge & Summaries": FileOutput,
  "Notifications, Reminders & Role Dashboards": BellRing,
};

const THERAPY_FEATURE_ICON_MAP = {
  "Panchakarma therapy schedules & therapist assignment": CalendarCheck,
  "Therapy types, medicines, herbal oils & session duration": ShirodharaIcon,
  "Patient therapy response & doctor verification sign-off": FileCheck,
  "Yoga Assessment, daily attendance & instructor notes": YogaLotusIcon,
  "Meditation Attendance & Pranayama Attendance": PranayamaBreathIcon,
  "Lifestyle Counselling & longitudinal Wellness Score": LineChart,
};

const ENVIRONMENT_ICON_MAP = {
  "Independent Practices": Stethoscope,
  "OPD Clinics": ClipboardPlus,
  "Multi-Speciality Clinics": Building2,
  "Hospitals & IPD": Hospital,
  "Panchakarma Centres": ShirodharaIcon,
  "Yoga & Wellness Centres": YogaLotusIcon,
  "Therapy Centres": HandHeart,
  "Wellness & Healing Stays": BedDouble,
  "Multi-Branch Healthcare Organisations": Network,
};

const PLAN_ICON_MAP = {
  "start-intro": Sprout,
  "flexible-quarterly": RefreshCw,
  "growth-halfyear": TrendingUp,
  "annual-smart": Award,
  "founder-3year": Lock,
};

const FOUNDER_ADVANTAGE_ICON_MAP = {
  "Start from only ₹3,000": BadgeIndianRupee,
  "Special Early Bird continuation rates": BadgePercent,
  "6-Year Early Bird Price Protection": Lock,
  "Short- and long-term choices": Calendar,
  "Scale as your organisation grows": TrendingUp,
};

const PACKAGE_INCLUDED_ICON_MAP = {
  "1 Clinic / Hospital / Healthcare / Wellness Setup": Hospital,
  "Up to 2 Doctors / Vaidyas / Healers": Stethoscope,
  "Up to 5 Reception / Front-Desk Users": Users,
  "Up to 10 Therapists / Nursing Staff": HandHeart,
};

const MEMBERSHIP_BENEFIT_ICON_MAP = {
  "Designated special-area access": KeyRound,
  "Regular / Weekly / Monthly Programmes": Calendar,
  "Online & Offline Learning": Video,
  "Clinical Learning access": Stethoscope,
  "Residential Experiences": BedDouble,
  "Non-Residential Experiences": Sun,
  "120+ Days Online & Offline Academy ecosystem": GraduationCap,
  "Choice among available programmes based on need": Compass,
  "Eligible programme, service and product benefits (10%)": BadgePercent,
};

const PILLAR_ICON_MAP = {
  "root-healer": AyurvedaMortarIcon,
  "clinical-learning": GraduationCap,
  "patient-camp": Hospital,
  collaboration: Network,
  "community-health": Trees,
};

const PILLAR_GROUP_ICON_MAP = {
  "For Practitioners": Stethoscope,
  "For Students": GraduationCap,
  "For Patients": HeartPulse,
  "For Students & Root Healers": Sprout,
};

const PILLAR_DISCIPLINE_ICON_MAP = {
  Ayurveda: AyurvedaMortarIcon,
  "Yoga & Lifestyle": YogaLotusIcon,
  "Homoeopathy & Other Systems": HomeoDropIcon,
  "Modern Medicine & Institutional Care": Hospital,
};

const EVENT_CATEGORY_ICON_MAP = {
  "online-meet": Video,
  "clinical-training": Stethoscope,
  "darshan-visit": Trees,
  "residential-gurukul": Flame,
};

const JOURNEY_STEP_ICON_MAP = {
  "01": Video,
  "02": Gamepad2,
  "03": Stethoscope,
  "04": Hospital,
  "05": Smartphone,
  "06": Trees,
  "07": GraduationCap,
  "08": Users,
  "09": HeartHandshake,
};

const ROADMAP_PHASES = [
  {
    id: "journey-phase-01",
    index: "01",
    code: "Phase 01",
    stepSpan: "Steps 01 – 03",
    title: "Connect & Observe Care",
    summary:
      "Enter GlobalAyurX, see the digital patient workflow, and join Sunday clinical practice.",
    range: [0, 3],
  },
  {
    id: "journey-phase-02",
    index: "02",
    code: "Phase 02",
    stepSpan: "Steps 04 – 06",
    title: "Digitise & Field Practice",
    summary:
      "Apply clinical frameworks in patient camps, onboard HealOS, and explore living ecosystems.",
    range: [3, 6],
  },
  {
    id: "journey-phase-03",
    index: "03",
    stepSpan: "Steps 07 – 09",
    title: "Live, Collaborate & Scale",
    summary:
      "Immerse in Residential Gurukul, collaborate across medical disciplines, and grow community health.",
    range: [6, 9],
  },
];

const JOURNEY_STEP_MEDIA = {
  "01": {
    image: imgStep01OnlineMeet,
    alt: "Senior Ayurveda Vaidya hosting GlobalAyurX Online Awareness Meet on laptop",
    objectPos: "object-[center_18%]",
  },
  "02": {
    image: imgStep02CaseSheet,
    alt: "Tablet displaying Ayurvedic case sheet and Dosha balance beside handwritten notes",
    objectPos: "object-center",
  },
  "03": {
    image: imgStep03ClinicalTrain,
    alt: "Master Vaidya demonstrating pulse Nadi Pariksha examination to medical trainees",
    objectPos: "object-[center_20%]",
  },
  "04": {
    image: imgStep04PatientCamp,
    alt: "Doctors and Vaidyas consulting community families at sunlit garden pavilion camp",
    objectPos: "object-[center_22%]",
  },
  "05": {
    image: imgClinicTechDesk,
    alt: "Clinician reviewing patient analytics on AyurMitra HealOS workstation",
    objectPos: "object-top",
  },
  "06": {
    image: imgStep06NaturalLiving,
    alt: "SwaGrama eco sanctuary cottage and medicinal garden trail",
    objectPos: "object-center",
  },
  "07": {
    image: imgStep07GurukulAcademy,
    alt: "Residential Gurukul open-air teaching circle beneath grand banyan tree",
    objectPos: "object-[center_25%]",
  },
  "08": {
    image: imgGoldenGathering,
    alt: "Multidisciplinary fellowship circle conversing under garden tree canopy",
    objectPos: "object-[center_22%]",
  },
  "09": {
    image: imgCommunityPlant,
    alt: "Community generations planting a healing sapling together in sunlit soil",
    objectPos: "object-[center_18%]",
  },
};

const SYSTEM_VISUALS = {
  ayurveda: {
    image: imgAyurvedaDispensary,
    alt: "Senior Ayurveda Vaidya consulting beside traditional herbal apothecary",
    objectPos: "object-[center_12%]",
  },
  allopathy: {
    image: imgDoctorConsultModern,
    alt: "Modern physician consulting warmly with a patient at desk",
    objectPos: "object-top",
  },
  homoeopathy: {
    image: imgVaidyaDoorway,
    alt: "Sunlit sanctuary consultation doorway opening to tropical courtyard",
    objectPos: "object-[center_35%]",
  },
  unani: {
    image: imgLivingTable,
    alt: "Herbal infusions, spices, and brass vessels on sanctuary wood table",
    objectPos: "object-center",
  },
  yoga: {
    image: imgSanctuaryDawn,
    alt: "Open wooden yoga and wellness pavilion facing misty hills",
    objectPos: "object-center",
  },
  naturopathy: {
    image: imgDarshanWalk,
    alt: "Natural stone pathway framed by healing herbs and banyan roots",
    objectPos: "object-center",
  },
  wellness: {
    image: imgWellnessCompanion,
    alt: "Still dawn reflection pond with brass singing bowl and tulsi",
    objectPos: "object-[center_65%]",
  },
  therapy: {
    image: imgPanchakarmaSession,
    alt: "Therapist performing traditional restorative oil therapy",
    objectPos: "object-[center_18%]",
  },
  multidisciplinary: {
    image: imgCollabBoardroom,
    alt: "Multidisciplinary healthcare leaders collaborating at round table",
    objectPos: "object-[center_18%]",
  },
};

const PILLAR_VISUALS = {
  "root-healer": {
    image: imgAyurvedaDispensary,
    alt: "Root Healer Vaidya engaging deeply with a patient case record",
    objectPos: "object-[center_12%]",
  },
  "clinical-learning": {
    image: imgLearnCircle,
    alt: "Medical practitioners and students seated under courtyard canopy",
    objectPos: "object-[center_20%]",
  },
  "patient-camp": {
    image: imgGurukulCircle,
    alt: "Community healthcare mentorship and structured case discussion",
    objectPos: "object-[center_20%]",
  },
  collaboration: {
    image: imgCollabBoardroom,
    alt: "Collaborative dialogue among Ayurveda, modern medicine, and wellness leaders",
    objectPos: "object-[center_18%]",
  },
  "community-health": {
    image: imgCommunityFamily,
    alt: "Multi-generational family sharing nourishing sattvic meal in courtyard",
    objectPos: "object-[center_25%]",
  },
};

const MUKTIKHELA_APP_STEPS = [
  {
    id: "welcome",
    step: "01",
    title: "Guided Pre-Visit Intake",
    detail: "Patient completes confidential self-check before arrival",
    image: imgMuktikhelaWelcome,
    alt: "AyurMitra Muktikhela welcome and confidential pre-visit intake screen",
  },
  {
    id: "options",
    step: "02",
    title: "Interactive Health Prompts",
    detail: "Simple tap-based vitals & daily habit check-ins",
    image: imgMuktikhelaOptions,
    alt: "AyurMitra Muktikhela guided health assessment options screen",
  },
  {
    id: "scorecard",
    step: "03",
    title: "Live Wellness Scorecard",
    detail: "Instant Wellness Zone breakdown synced to clinician desk",
    image: imgScorecardApp,
    alt: "AyurMitra Muktikhela self-analysis scorecard with Wellness Zone totals",
  },
];

function SectionHeading({
  eyebrow,
  titlePrefix,
  titleHighlight,
  subtitle,
  dark = false,
  align = "left",
  icon: IconComp = null,
}) {
  const isCentered = align === "center";
  return (
    <div className={isCentered ? "mx-auto  text-center" : " text-left"}>
      <div
        className={`inline-flex items-center gap-1.5 sm:gap-2 rounded-full border px-3 py-1 text-[9px] sm:text-[10px] 2xl:text-[11px] font-bold uppercase tracking-[0.18em] sm:tracking-[0.22em] ${
          dark
            ? "border-[#C9A45C]/55 bg-[#C9A45C]/15 text-[#E8C581]"
            : "border-[#C9A45C]/50 bg-[#FAF5E8] text-[#7A5628]"
        }`}
      >
        {IconComp && (
          <IconComp
            aria-hidden="true"
            className={`h-3 w-3 sm:h-3.5 sm:w-3.5 ${dark ? "text-[#E8C581]" : "text-[#0F3D26]"}`}
          />
        )}
        <span>{eyebrow}</span>
      </div>

      <h2
        className={`mt-3 sm:mt-3.5 font-serif text-lg sm:text-xl md:text-2xl lg:text-3xl xl:text-[2rem] 2xl:text-4xl font-bold leading-[1.16] tracking-tight text-balance ${
          dark ? "text-[#FAF5E8]" : "text-[#0F3D26]"
        }`}
      >
        <span>{titlePrefix}</span>
        {titleHighlight && (
          <>
            {" "}
            <span
              className={
                dark
                  ? "gradient-heading-dark italic pr-1"
                  : "gradient-heading italic pr-1"
              }
            >
              {titleHighlight}
            </span>
          </>
        )}
      </h2>

      {subtitle && (
        <p
          className={`mt-2.5 sm:mt-3 text-xs sm:text-[13px] lg:text-sm 2xl:text-base leading-relaxed  ${
            isCentered ? "mx-auto" : ""
          } ${dark ? "text-[#FAF5E8]/85" : "text-[#0F3D26]/85"}`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}

export default function Healers() {
  const shouldReduceMotion = useReducedMotion();
  const lenis = useLenis();
  const [selectedSystemId, setSelectedSystemId] = useState(
    MEDICAL_SYSTEMS[0].id,
  );
  const [activeAppStepId, setActiveAppStepId] = useState(
    MUKTIKHELA_APP_STEPS[0].id,
  );
  const [selectedPlanId, setSelectedPlanId] = useState("annual-smart");
  const [extraUserCount, setExtraUserCount] = useState(0);
  const [activeModal, setActiveModal] = useState({
    kind: null,
    planId: "annual-smart",
    extraUsers: 0,
    discipline: MEDICAL_SYSTEMS[0].name,
    setupFormat: "OPD Clinics",
    focusTrack: null,
    eventId: "clinical-training",
    contextTag: null,
  });

  useEffect(() => {
    if (!lenis) return;
    if (activeModal.kind) lenis.stop();
    else lenis.start();
  }, [lenis, activeModal.kind]);

  const scrollToSection = (sectionId) => {
    const el = document.getElementById(sectionId);
    if (!el) return;
    if (lenis) {
      lenis.resize();
      lenis.scrollTo(el, { offset: -88, duration: 1.0 });
    } else {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const activeSystem =
    MEDICAL_SYSTEMS.find((item) => item.id === selectedSystemId) ||
    MEDICAL_SYSTEMS[0];
  const activeSystemVisual =
    SYSTEM_VISUALS[activeSystem.id] || SYSTEM_VISUALS.ayurveda;

  const activeAppStep =
    MUKTIKHELA_APP_STEPS.find((step) => step.id === activeAppStepId) ||
    MUKTIKHELA_APP_STEPS[2];

  const selectedPlan =
    FOUNDERS_PLANS.find((plan) => plan.id === selectedPlanId) ||
    FOUNDERS_PLANS[3];

  const starterPlans = FOUNDERS_PLANS.slice(0, 3);
  const flagshipPlans = FOUNDERS_PLANS.slice(3);

  const extraUsersCost = extraUserCount * ADDITIONAL_USER_RATE;
  const combinedPackageTotal = selectedPlan.totalAmount + extraUsersCost;

  const closeActiveModal = () => {
    setActiveModal((prev) => ({
      ...prev,
      kind: null,
    }));
  };

  const openHealOSCheckout = (
    planOverride = null,
    includeAddOns = true,
    formatOverride = "OPD Clinics",
  ) => {
    const chosenPlan = planOverride || selectedPlan;
    if (planOverride) {
      setSelectedPlanId(planOverride.id);
    }
    const addOnUsers = includeAddOns ? extraUserCount : 0;
    setActiveModal({
      kind: "healos",
      planId: chosenPlan.id,
      extraUsers: addOnUsers,
      discipline: activeSystem.name,
      setupFormat: formatOverride || "OPD Clinics",
      focusTrack: null,
      eventId: "clinical-training",
      contextTag: null,
    });
  };

  const openMembershipCheckout = (focusTrack = null) => {
    setActiveModal({
      kind: "membership",
      planId: selectedPlan.id,
      extraUsers: 0,
      discipline: activeSystem.name,
      focusTrack,
      eventId: "clinical-training",
      contextTag: null,
    });
  };

  const openEventCheckout = (eventItem, contextTag = null) => {
    const isPaidCampusImmersion =
      eventItem.id === "darshan-visit" ||
      eventItem.id === "residential-gurukul";
    setActiveModal({
      kind: isPaidCampusImmersion ? "immersion" : "gathering",
      planId: selectedPlan.id,
      extraUsers: 0,
      discipline: activeSystem.name,
      focusTrack: null,
      eventId: eventItem.id,
      contextTag,
    });
  };

  const handlePillarAction = (actionKey, pillarTitle = null) => {
    if (actionKey === "membership") {
      openMembershipCheckout(pillarTitle ? "Root Healer" : null);
      return;
    }
    const matchedEvent = HEALERS_EVENTS.find((ev) => ev.id === actionKey);
    if (matchedEvent) {
      openEventCheckout(matchedEvent, pillarTitle);
      return;
    }
    scrollToSection("events");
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

  return (
    <main
      aria-label="Healers — AyurMitra JYA HealOS & GlobalAyurX"
      className="w-full bg-[#FDFBF7] text-[#0F3D26] font-sans antialiased selection:bg-[#C9A45C] selection:text-[#071E14]"
    >
      <section
        id={HERO_DATA.id}
        className={`relative w-full min-h-[calc(100vh-4.5rem)] flex flex-col justify-between overflow-hidden bg-[#061810] text-[#FAF5E8] ${SCROLL_OFFSET_CLASS}`}
      >
        <picture className="pointer-events-none absolute inset-0">
          <source media="(min-width: 1024px)" srcSet={HERO_DATA.heroImage} />
          <img
            src={HERO_DATA.heroMobileImage}
            alt={HERO_DATA.heroAlt}
            className="h-full w-full object-cover object-[center_26%] lg:object-[70%_28%]"
          />
        </picture>
        <div
          aria-hidden="true"
          className="lg:hidden pointer-events-none absolute inset-0 bg-gradient-to-b from-[#061810]/70 via-[#061810]/62 to-[#061810]/90"
        />
        <div
          aria-hidden="true"
          className="hidden lg:block pointer-events-none absolute inset-y-0 left-0 lg:w-[50%] bg-gradient-to-r from-[#061810]/88 via-[#061810]/52 lg:via-[#061810]/30 to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#061810]/60 via-[#061810]/15 to-transparent"
        />

        <div className="relative z-10 pt-4 sm:pt-6 lg:pt-14 2xl:pt-20 mx-auto w-full flex-1 flex flex-col justify-between px-4 sm:px-8 lg:px-20 pb-4 lg:pb-5 gap-4">
          <div className="lg:hidden relative overflow-hidden rounded-2xl border border-[#C9A45C]/45 bg-[#061810] shadow-xl h-52 sm:h-64 md:h-72">
            <img
              src={HERO_DATA.heroMobileImage}
              alt={HERO_DATA.heroAlt}
              className="h-full w-full object-cover object-[center_28%]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#061810]/80 to-transparent"
            />
            <span className="absolute bottom-2.5 left-3 rounded-full border border-[#C9A45C]/65 bg-[#061810]/85 backdrop-blur-sm px-2.5 py-0.5 text-[9px] font-bold uppercase tracking-[0.18em] text-[#E8C581]">
              {HERO_DATA.eyebrow}
            </span>
          </div>

          <div className="lg:max-w-[35.5rem] rounded-2xl bg-[#061810]/60 border border-[#C9A45C]/25 p-4 backdrop-blur-sm lg:bg-transparent lg:border-0 lg:p-0 lg:backdrop-blur-none lg:rounded-none space-y-2.5 sm:space-y-3.5">
            <motion.h1
              initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.05 }}
              className="font-serif text-2xl sm:text-3xl md:text-[2.25rem] lg:text-[2.6rem] xl:text-[3rem] 2xl:text-[3.35rem] font-bold leading-[1.08] 2xl:leading-[1.06] tracking-tight"
            >
              <span className="block text-[#FAF5E8]">
                {HERO_DATA.headlinePrimary}
              </span>
              <span className="block mt-1 bg-gradient-to-r from-[#FAF0D7] via-[#E8C581] to-[#C9A45C] bg-clip-text text-transparent italic pr-2">
                {HERO_DATA.headlineSecondary}
              </span>
            </motion.h1>

            <p className="font-serif text-xs sm:text-sm md:text-base lg:text-[17px] 2xl:text-lg font-medium text-[#E8C581]/95 leading-snug">
              {HERO_DATA.subheadline}
            </p>

            <p className="lg:max-w-lg text-[11px] sm:text-xs lg:text-[13px] 2xl:text-sm text-[#FAF5E8]/85 leading-relaxed">
              {HERO_DATA.description}
            </p>

            <div className="border-l-2 border-[#C9A45C] pl-3.5 py-0.5 space-y-1 lg:max-w-xl">
              <p className="text-[11px] sm:text-xs 2xl:text-[13px] font-medium text-[#FAF5E8]/95">
                {HERO_DATA.tagline}
              </p>
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-0.5 text-[10px] sm:text-[11px] 2xl:text-xs">
                <span className="font-bold uppercase tracking-[0.14em] sm:tracking-[0.16em] text-[#E8C581]">
                  {HERO_DATA.triad.join(" · ")}
                </span>
                <span aria-hidden="true" className="text-[#C9A45C]/60">
                  |
                </span>
                <span className="font-serif italic text-[#FAF5E8]/85">
                  {HERO_DATA.closingLine}
                </span>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 sm:gap-3 pt-1">
              <button
                type="button"
                onClick={() => openHealOSCheckout(FOUNDERS_PLANS[0], false)}
                className="min-h-[40px] sm:min-h-[42px] whitespace-nowrap inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#F0D59A] via-[#DFB96E] to-[#C9A45C] px-4 sm:px-5 py-2 sm:py-2.5 text-[11px] sm:text-xs 2xl:text-sm font-bold tracking-wide text-[#061810] shadow-[0_10px_28px_rgba(201,164,92,0.35)] hover:brightness-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white transition cursor-pointer"
              >
                <span>Start With AyurMitra HealOS</span>
                <ArrowRight
                  aria-hidden="true"
                  className="h-3.5 w-3.5 2xl:h-4 2xl:w-4"
                />
              </button>
              <button
                type="button"
                onClick={() => scrollToSection("features")}
                className="min-h-[40px] sm:min-h-[42px] whitespace-nowrap inline-flex items-center justify-center gap-2 rounded-xl border border-white/30 bg-white/10 backdrop-blur-md px-3.5 sm:px-4 py-2 sm:py-2.5 text-[11px] sm:text-xs 2xl:text-sm font-semibold text-[#FAF5E8] hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A45C] transition cursor-pointer"
              >
                <span>Explore Platform Features</span>
              </button>
            </div>
          </div>

          <div className="rounded-2xl border border-[#C9A45C]/35 bg-[#061810]/68 backdrop-blur-xl px-4 sm:px-6 py-3.5 shadow-[0_24px_60px_rgba(0,0,0,0.4)] space-y-3">
            <div className="flex flex-col   gap-1.5 border-b border-white/10 pb-2.5">
              <span className="text-[9px] 2xl:text-[10px] font-bold uppercase tracking-[0.16em] sm:tracking-[0.2em] text-[#E8C581] shrink-0">
                Universal Architecture For 11 Clinical &amp; Healing Roles
              </span>
              <p className="text-[10px] sm:text-[11px] 2xl:text-xs text-[#FAF5E8]/85 leading-snug">
                {HERO_DATA.audiences.join(" · ")}
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
              <div className="lg:col-span-5 flex flex-col sm:flex-row lg:flex-col xl:flex-row xl:items-center justify-between gap-3">
                <div className="space-y-0.5 min-w-0">
                  <p className="text-[11px] 2xl:text-xs font-semibold text-[#FAF5E8]/95 leading-snug">
                    Unified Clinical Workspace for Vaidyas, Doctors &amp;
                    Institutions
                  </p>
                </div>

                <div className="grid grid-cols-3 divide-x divide-white/15 shrink-0">
                  <div className="pr-3">
                    <p className="font-serif text-xs sm:text-sm 2xl:text-base font-bold text-[#E8C581] whitespace-nowrap">
                      100 Setups
                    </p>
                    <p className="text-[9px] 2xl:text-[10px] text-[#FAF5E8]/80 whitespace-nowrap">
                      Founder Early Bird
                    </p>
                  </div>
                  <div className="px-3">
                    <p className="font-serif text-xs sm:text-sm 2xl:text-base font-bold text-[#E8C581] whitespace-nowrap">
                      6 Years
                    </p>
                    <p className="text-[9px] 2xl:text-[10px] text-[#FAF5E8]/80 whitespace-nowrap">
                      Rate Protection
                    </p>
                  </div>
                  <div className="pl-3">
                    <p className="font-serif text-xs sm:text-sm 2xl:text-base font-bold text-[#E8C581] whitespace-nowrap">
                      17 Seats
                    </p>
                    <p className="text-[9px] 2xl:text-[10px] text-[#FAF5E8]/80 whitespace-nowrap">
                      Doctors to Staff
                    </p>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                {HERO_DATA.stepGuides.map((guide) => {
                  const GuideIcon =
                    HERO_GUIDE_ICON_MAP[guide.target] || Stethoscope;
                  return (
                    <button
                      key={guide.title}
                      type="button"
                      onClick={() => scrollToSection(guide.target)}
                      className="group rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-2.5 text-left transition-all hover:border-[#C9A45C]/70 hover:bg-[#C9A45C]/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A45C] cursor-pointer"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 font-mono text-[9px] 2xl:text-[10px] font-bold text-[#E8C581]">
                          <GuideIcon
                            aria-hidden="true"
                            className="h-3 w-3 text-[#C9A45C]"
                          />
                          <span>
                            {guide.step} · {guide.tag}
                          </span>
                        </span>
                        <ArrowRight
                          aria-hidden="true"
                          className="h-3 w-3 text-[#C9A45C] transition-transform group-hover:translate-x-0.5"
                        />
                      </div>
                      <p className="mt-0.5 font-serif text-xs lg:text-[13px] 2xl:text-sm font-bold text-[#FAF5E8] group-hover:text-[#E8C581] transition-colors truncate">
                        {guide.title}
                      </p>
                      <p className="mt-0.5 text-[10px] 2xl:text-[11px] text-[#FAF5E8]/75 leading-snug line-clamp-1">
                        {guide.subtitle}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        id="features"
        className={`relative overflow-hidden border-b border-[#C9A45C]/30 bg-[#FAF5E8] py-7 lg:py-10  ${SCROLL_OFFSET_CLASS}`}
      >
        <div className=" mx-auto px-4 sm:px-8 lg:px-20 space-y-12">
          <motion.div
            {...revealMotion()}
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
          >
            <div className="lg:col-span-6 space-y-5">
              <SectionHeading
                eyebrow="FEATURES & ECOSYSTEM ARCHITECTURE"
                titlePrefix="Total Digital Ecosystem &"
                titleHighlight="Clinical Architecture"
                subtitle="Everything needed to connect patient discovery, self-analysis, EHR consultations, therapies, hospital IPD, e-commerce, Gurukul LMS and marketing in one system."
                icon={Layers}
              />

              <div className="rounded-2xl border border-[#C9A45C]/50 bg-[#071E14] p-4 sm:p-5 text-[#FAF5E8] space-y-2 shadow-lg">
                <p className="text-[9px] sm:text-[10px] 2xl:text-[11px] font-bold uppercase tracking-[0.18em] sm:tracking-[0.22em] text-[#E8C581]">
                  AyurMitra HealOS Operating Principle
                </p>
                <p className="font-serif text-base sm:text-lg lg:text-xl 2xl:text-2xl font-bold text-[#FAF5E8]">
                  {HEALER_COCKPIT_FLOW.tagline}
                </p>
                <p className="text-[11px] sm:text-xs 2xl:text-sm text-[#FAF5E8]/85 leading-relaxed">
                  {HEALER_COCKPIT_FLOW.subtitle}
                </p>
              </div>
            </div>

            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-12 gap-4 items-stretch">
              <div className="sm:col-span-7 overflow-hidden rounded-3xl border border-[#C9A45C]/55 bg-[#071E14] shadow-xl h-64 sm:h-80">
                <img
                  src={FEATURES_SHOWCASE_MEDIA.image}
                  alt={FEATURES_SHOWCASE_MEDIA.imageAlt}
                  loading="lazy"
                  className="h-full w-full object-cover object-center"
                />
              </div>
              <div className="sm:col-span-5 flex flex-col gap-4">
                <div className="overflow-hidden rounded-2xl border border-[#C9A45C]/45 h-40 sm:h-[9.5rem]">
                  <img
                    src={imgFrontDeskIntake}
                    alt="Minimal sunlit reception counter equipped with HealOS clinical tablet"
                    loading="lazy"
                    className="h-full w-full object-cover object-center"
                  />
                </div>
                <div className="overflow-hidden rounded-2xl border border-[#C9A45C]/45 h-40 sm:h-[9.5rem]">
                  <img
                    src={imgLivingTable}
                    alt="Traditional herbal apothecary preparations integrated with modern practice"
                    loading="lazy"
                    className="h-full w-full object-cover object-center"
                  />
                </div>
              </div>
            </div>
          </motion.div>

          <div className="rounded-3xl border border-[#C9A45C]/55 bg-[#071E14] p-5 sm:p-8 text-[#FAF5E8] shadow-2xl space-y-6">
            <div className="flex flex-col  gap-3 border-b border-white/10 pb-5">
              <div>
                <p className="text-[9px] sm:text-[10px] 2xl:text-[11px] font-bold uppercase tracking-[0.2em] sm:tracking-[0.24em] text-[#E8C581]">
                  DIFFERENT SYSTEMS. ONE DIGITAL PLATFORM.
                </p>
                <h3 className="mt-1.5 font-serif text-lg sm:text-xl md:text-2xl lg:text-[1.65rem] 2xl:text-3xl font-bold leading-tight text-[#FAF5E8]">
                  System-Flexible{" "}
                  <span className="gradient-heading-dark italic">
                    Healthcare Vision
                  </span>
                </h3>
              </div>
              <p className=" text-[11px] sm:text-xs 2xl:text-sm text-[#FAF5E8]/85 leading-relaxed">
                Different Systems. Different Workflows. One Connected Digital
                Vision. Select any medical or wellness discipline below:
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
              <div
                role="tablist"
                aria-label="Medical and wellness systems"
                className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2"
              >
                {MEDICAL_SYSTEMS.map((sys, idx) => {
                  const selected = sys.id === activeSystem.id;
                  const SysIcon = SYSTEM_ICON_MAP[sys.id] || Stethoscope;
                  return (
                    <button
                      key={sys.id}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      onClick={() => setSelectedSystemId(sys.id)}
                      className={`w-full rounded-xl px-3.5 sm:px-4 py-2 sm:py-2.5 text-left text-[11px] sm:text-xs 2xl:text-sm font-semibold transition-all cursor-pointer flex items-center justify-between gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A45C] ${
                        selected
                          ? "bg-[#C9A45C] text-[#071E14] font-bold shadow-md"
                          : "border border-white/10 bg-white/5 text-[#FAF5E8]/90 hover:border-[#C9A45C]/50 hover:bg-white/10"
                      }`}
                    >
                      <span className="flex items-center gap-2 sm:gap-2.5">
                        <SysIcon
                          aria-hidden="true"
                          className={`h-3.5 w-3.5 sm:h-4 sm:w-4 shrink-0 ${
                            selected ? "text-[#071E14]" : "text-[#C9A45C]"
                          }`}
                        />
                        <span
                          className={`font-mono text-[9px] 2xl:text-[10px] ${
                            selected ? "text-[#071E14]/75" : "text-[#E8C581]"
                          }`}
                        >
                          0{idx + 1}
                        </span>
                        <span>{sys.name}</span>
                      </span>
                      <ArrowRight
                        aria-hidden="true"
                        className={`h-3.5 w-3.5 ${
                          selected ? "text-[#071E14]" : "text-[#C9A45C]/60"
                        }`}
                      />
                    </button>
                  );
                })}
              </div>

              <div className="lg:col-span-7 overflow-hidden rounded-2xl border border-[#C9A45C]/45 bg-[#0B3326] flex flex-col justify-between">
                <div className="relative h-64 sm:h-80 lg:h-[22rem] overflow-hidden border-b border-[#C9A45C]/30 bg-[#071E14]">
                  <img
                    src={activeSystemVisual.image}
                    alt={activeSystemVisual.alt}
                    loading="lazy"
                    className={`h-full w-full object-cover ${
                      activeSystemVisual.objectPos || "object-center"
                    } transition-opacity duration-300`}
                  />
                  <span className="absolute top-4 left-4 rounded-full border border-[#C9A45C]/70 bg-[#071E14]/90 backdrop-blur-sm px-3 py-1 text-[9px] sm:text-[10px] 2xl:text-[11px] font-bold uppercase tracking-wider text-[#E8C581] shadow-md">
                    {activeSystem.name}
                  </span>
                </div>
                <div className="p-5 sm:p-6 space-y-2.5 sm:space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <h4 className="font-serif text-base sm:text-lg lg:text-xl 2xl:text-2xl font-bold text-[#FAF5E8]">
                      {activeSystem.focus}
                    </h4>
                    {(() => {
                      const ActiveSysIcon =
                        SYSTEM_ICON_MAP[activeSystem.id] || Stethoscope;
                      return (
                        <ActiveSysIcon
                          aria-hidden="true"
                          className="h-4 w-4 sm:h-5 sm:w-5 shrink-0 text-[#C9A45C]"
                        />
                      );
                    })()}
                  </div>
                  <p className="text-xs sm:text-[13px] lg:text-sm 2xl:text-base text-[#FAF5E8]/85 leading-relaxed">
                    {activeSystem.summary}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 lg:grid-rows-2 gap-5 items-stretch">
            {SOFTWARE_REQUIREMENT_GROUPS.map((group, idx) => {
              const GroupIcon =
                SOFTWARE_GROUP_ICON_MAP[group.id] || ClipboardCheck;
              const isFirst = idx === 0;
              return (
                <div
                  key={group.id}
                  className={
                    isFirst
                      ? "lg:col-span-5 lg:row-span-2 rounded-3xl border border-[#C9A45C]/55 bg-[#0F3D26] p-5 sm:p-6 lg:p-7 text-[#FAF5E8] shadow-xl flex flex-col justify-between space-y-4 sm:space-y-5"
                      : "lg:col-span-7 rounded-3xl border border-[#C9A45C]/45 bg-white p-5 sm:p-6 shadow-sm flex flex-col justify-between space-y-4"
                  }
                >
                  <div className="space-y-2.5 sm:space-y-3">
                    <div className="flex items-center justify-between gap-3">
                      <span
                        className={`inline-flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-xl ${
                          isFirst
                            ? "bg-[#C9A45C] text-[#071E14]"
                            : "bg-[#0F3D26] text-[#E8C581]"
                        }`}
                      >
                        <GroupIcon
                          aria-hidden="true"
                          className="h-4 w-4 sm:h-5 sm:w-5"
                        />
                      </span>
                      <span
                        className={`font-mono text-[10px] sm:text-[11px] 2xl:text-xs font-bold ${
                          isFirst ? "text-[#E8C581]" : "text-[#7A5628]"
                        }`}
                      >
                        LAYER {group.code}
                      </span>
                    </div>
                    <h3
                      className={`font-serif text-base sm:text-lg lg:text-xl 2xl:text-2xl font-bold ${
                        isFirst ? "text-[#FAF5E8]" : "text-[#0F3D26]"
                      }`}
                    >
                      {group.title}
                    </h3>
                    <p
                      className={`text-[11px] sm:text-xs 2xl:text-sm leading-relaxed ${
                        isFirst ? "text-[#FAF5E8]/85" : "text-[#0F3D26]/80"
                      }`}
                    >
                      {group.subtitle}
                    </p>
                  </div>

                  {isFirst && (
                    <div className="overflow-hidden rounded-2xl border border-[#C9A45C]/40 aspect-[16/9]">
                      <img
                        src={imgCasePaperChecklist}
                        alt="Structured clinical case history and checklist capture"
                        loading="lazy"
                        className="h-full w-full object-cover object-center"
                      />
                    </div>
                  )}

                  <div className="flex flex-wrap gap-1.5">
                    {group.items.map((item) => (
                      <span
                        key={item}
                        className={`rounded-lg border px-2 sm:px-2.5 py-1 text-[10px] sm:text-[11px] 2xl:text-xs font-semibold ${
                          isFirst
                            ? "border-white/15 bg-white/10 text-[#FAF5E8]"
                            : "border-[#EDE5D5] bg-[#FAF5E8] text-[#0F3D26]"
                        }`}
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>

          <div className="rounded-3xl border border-[#C9A45C]/45 bg-white p-5 sm:p-6 lg:p-8 shadow-sm space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#EDE5D5] pb-4">
              <p className="text-[10px] sm:text-[11px] 2xl:text-xs font-bold uppercase tracking-[0.18em] sm:tracking-[0.22em] text-[#7A5628]">
                End-to-End HealOS Digital Ecosystem Pipeline
              </p>
              <span className="text-[11px] 2xl:text-xs font-medium text-[#0F3D26]/80">
                How every practice grows step-by-step
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
              {ECOSYSTEM_VALUE_CHAIN.map((node, index) => {
                const isBookend =
                  index === 0 || index === ECOSYSTEM_VALUE_CHAIN.length - 1;
                return (
                  <div
                    key={node}
                    className={`relative rounded-2xl p-4 flex flex-col justify-between gap-3 ${
                      isBookend
                        ? "bg-[#071E14] text-[#FAF5E8] border border-[#C9A45C]/70 shadow-md"
                        : "bg-[#FAF5E8] text-[#0F3D26] border border-[#C9A45C]/40"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`inline-flex h-6 sm:h-7 items-center rounded-full px-2.5 font-mono text-[9px] 2xl:text-[10px] font-bold ${
                          isBookend
                            ? "bg-[#C9A45C] text-[#071E14]"
                            : "bg-[#0F3D26] text-[#E8C581]"
                        }`}
                      >
                        STAGE 0{index + 1}
                      </span>
                      {index < ECOSYSTEM_VALUE_CHAIN.length - 1 && (
                        <ArrowRight
                          aria-hidden="true"
                          className={`h-4 w-4 hidden lg:block ${
                            isBookend ? "text-[#E8C581]" : "text-[#7A5628]"
                          }`}
                        />
                      )}
                    </div>
                    <span className="text-[11px] sm:text-xs 2xl:text-sm font-semibold leading-snug">
                      {node}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-5 rounded-3xl border border-[#C9A45C]/45 bg-white p-5 sm:p-6 space-y-4 shadow-sm">
              <div className="flex items-center justify-between gap-2 border-b border-[#EDE5D5] pb-3">
                <p className="text-[10px] sm:text-[11px] 2xl:text-xs font-bold uppercase tracking-[0.18em] sm:tracking-[0.2em] text-[#7A5628]">
                  All Integrated Ecosystem Modules
                </p>
                <Layers aria-hidden="true" className="h-4 w-4 text-[#0F3D26]" />
              </div>
              <div className="space-y-2">
                {PLATFORM_MODULES.map((mod, mIdx) => {
                  const ModRowIcon =
                    PLATFORM_MODULE_ICON_MAP[mod] || CheckCircle2;
                  return (
                    <div
                      key={mod}
                      className="flex items-start gap-2.5 sm:gap-3 rounded-xl border border-[#EDE5D5] bg-[#FDFBF7] px-3 sm:px-3.5 py-2 sm:py-2.5 text-[11px] sm:text-xs 2xl:text-sm font-medium text-[#0F3D26]"
                    >
                      <span className="font-mono text-[10px] 2xl:text-[11px] font-bold text-[#7A5628] mt-0.5">
                        {String(mIdx + 1).padStart(2, "0")}
                      </span>
                      <span className="flex-1">{mod}</span>
                      <ModRowIcon
                        aria-hidden="true"
                        className="h-3.5 w-3.5 sm:h-4 sm:w-4 shrink-0 text-[#0F3D26] mt-0.5"
                      />
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {HEALOS_CONNECT_PILLARS.map((mod) => {
                const ModIcon = HEALOS_CONNECT_ICON_MAP[mod.id] || FileText;
                return (
                  <div
                    key={mod.id}
                    className="rounded-3xl border border-[#C9A45C]/45 bg-white p-5 sm:p-6 shadow-sm flex flex-col justify-between gap-4 hover:border-[#0F3D26] transition-colors"
                  >
                    <div className="space-y-2.5">
                      <div className="flex items-center justify-between gap-2">
                        <span className="rounded-full bg-[#FAF5E8] border border-[#C9A45C]/40 px-2.5 sm:px-3 py-0.5 text-[9px] sm:text-[10px] 2xl:text-[11px] font-bold uppercase tracking-[0.16em] sm:tracking-[0.18em] text-[#7A5628]">
                          {mod.badge}
                        </span>
                        <span className="inline-flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center rounded-xl bg-[#E6EFEA] text-[#0F3D26]">
                          <ModIcon aria-hidden="true" className="h-4 w-4" />
                        </span>
                      </div>
                      <h4 className="font-serif text-sm sm:text-base lg:text-lg 2xl:text-xl font-bold text-[#0F3D26]">
                        {mod.title}
                      </h4>
                      <p className="text-[11px] sm:text-xs 2xl:text-sm text-[#0F3D26]/85 leading-relaxed">
                        {mod.summary}
                      </p>
                    </div>
                    <p className="text-[11px] 2xl:text-xs text-[#7A5628] leading-relaxed pt-3 border-t border-[#EDE5D5]">
                      {mod.detail}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <section
        id="clinical-flow"
        className={`relative bg-[#FDFBF7] border-b border-[#C9A45C]/30 py-8 sm:py-10 ${SCROLL_OFFSET_CLASS}`}
      >
        <div className=" mx-auto px-4 sm:px-8 lg:px-20 space-y-10">
          <div className="grid grid-cols-1 gap-6 items-end">
            <div className="lg:col-span-7">
              <SectionHeading
                eyebrow="FROM PATIENT TO HEALER · CLEAR 3-STAGE WORKFLOW"
                titlePrefix="One Connected Patient &"
                titleHighlight="Clinical Journey"
                subtitle="See what happens at Front Desk intake, inside the AyurMitra Patient App between visits, and inside the Doctor's consultation room."
                icon={Route}
              />
            </div>

            <div className="lg:col-span-5 rounded-2xl border border-[#C9A45C]/45 bg-[#FAF5E8] p-3.5 sm:p-4">
              <div className="flex flex-wrap items-center gap-2">
                {CONNECTED_JOURNEY_SEQUENCE.map((step, idx) => (
                  <div key={step} className="flex items-center gap-1.5">
                    <span className="inline-flex items-center gap-1.5 rounded-lg bg-white border border-[#EDE5D5] px-2.5 py-1 text-[10px] sm:text-[11px] 2xl:text-xs font-semibold text-[#0F3D26]">
                      <span className="font-mono text-[9px] 2xl:text-[10px] font-bold text-[#7A5628]">
                        0{idx + 1}
                      </span>
                      <span>{step}</span>
                    </span>
                    {idx < CONNECTED_JOURNEY_SEQUENCE.length - 1 && (
                      <ArrowRight
                        aria-hidden="true"
                        className="h-3 w-3 text-[#C9A45C]"
                      />
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>

          <article className="overflow-hidden rounded-3xl border border-[#C9A45C]/50 bg-white shadow-lg grid grid-cols-1 lg:grid-cols-12 items-stretch">
            <div className="lg:col-span-5 flex flex-col gap-3 p-4 bg-[#FAF5E8]">
              <div className="relative overflow-hidden rounded-2xl border border-[#C9A45C]/45 h-56 lg:h-64 bg-[#071E14]">
                <img
                  src={imgFrontDeskIntake}
                  alt="Sunlit clinic reception counter for streamlined patient registration and UHID intake"
                  loading="lazy"
                  className="h-full w-full object-cover object-center"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#071E14]/70 to-transparent"
                />
                <span className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 sm:gap-2 rounded-full border border-[#C9A45C]/60 bg-[#071E14]/90 px-3 py-1 text-[9px] sm:text-[10px] 2xl:text-[11px] font-bold uppercase tracking-[0.16em] sm:tracking-[0.2em] text-[#E8C581]">
                  <ClipboardPlus
                    aria-hidden="true"
                    className="h-3 w-3 sm:h-3.5 sm:w-3.5"
                  />
                  <span>Step 01 · Before Visit</span>
                </span>
              </div>
              <div className="overflow-hidden rounded-2xl border border-[#C9A45C]/45 h-40 sm:h-44">
                <img
                  src={imgCasePaperChecklist}
                  alt="Digital checklist case paper prepared before consultation"
                  loading="lazy"
                  className="h-full w-full object-cover object-center"
                />
              </div>
            </div>

            <div className="lg:col-span-7 p-5 sm:p-6 lg:p-8 flex flex-col justify-between gap-5">
              <div>
                <h3 className="font-serif text-lg sm:text-xl md:text-2xl lg:text-[1.65rem] 2xl:text-3xl font-bold text-[#0F3D26]">
                  {PATIENT_DESK_FLOW.title}
                </h3>
                <p className="mt-1.5 text-xs 2xl:text-sm text-[#0F3D26]/80">
                  {PATIENT_DESK_FLOW.subtitle}
                </p>

                <ul className="mt-4 sm:mt-5 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {PATIENT_DESK_FLOW.items.map((item) => {
                    const DeskIcon = PATIENT_DESK_ICON_MAP[item] || UserCheck;
                    return (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 rounded-xl border border-[#EDE5D5] bg-[#FAF5E8] p-2.5 sm:p-3 text-[11px] sm:text-xs 2xl:text-sm text-[#0F3D26]"
                      >
                        <DeskIcon
                          aria-hidden="true"
                          className="mt-0.5 h-3.5 w-3.5 sm:h-4 sm:w-4 shrink-0 text-[#7A5628]"
                        />
                        <span>{item}</span>
                      </li>
                    );
                  })}
                </ul>
              </div>

              <div className="rounded-xl border border-[#C9A45C]/40 bg-[#FDFBF7] px-3.5 sm:px-4 py-2.5 sm:py-3 text-[11px] sm:text-xs 2xl:text-sm font-medium text-[#7A5628]">
                Patient enquiry, referral, doctor selection &amp; Case History
                complete before the consultation starts.
              </div>
            </div>
          </article>

          <article className="overflow-hidden rounded-3xl border-2 border-[#C9A45C]/65 bg-gradient-to-br from-[#071E14] via-[#0B3326] to-[#071E14] text-[#FAF5E8] shadow-2xl grid grid-cols-1 lg:grid-cols-12 items-stretch">
            <div className="lg:col-span-4 bg-[#04120B]/70 p-5 sm:p-6 border-b lg:border-b-0 lg:border-r border-[#C9A45C]/25 flex flex-col items-center justify-between gap-4">
              <div className="w-[168px] sm:w-[184px] overflow-hidden rounded-[1.75rem] border-[3px] border-[#C9A45C]/80 bg-white p-1.5 shadow-[0_20px_50px_rgba(0,0,0,0.5)]">
                <img
                  src={activeAppStep.image}
                  alt={activeAppStep.alt}
                  loading="lazy"
                  className="aspect-[9/19] w-full rounded-[1.35rem] object-contain bg-[#F7F6F2]"
                />
              </div>

              <div className="w-full space-y-2">
                <div className="grid grid-cols-3 gap-1.5">
                  {MUKTIKHELA_APP_STEPS.map((step) => {
                    const isSelected = step.id === activeAppStep.id;
                    return (
                      <button
                        key={step.id}
                        type="button"
                        onClick={() => setActiveAppStepId(step.id)}
                        className={`rounded-xl border px-2 py-2 text-center transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A45C] ${
                          isSelected
                            ? "border-[#C9A45C] bg-[#C9A45C] text-[#071E14] shadow-md"
                            : "border-white/15 bg-white/5 text-[#FAF5E8]/85 hover:border-[#C9A45C]/60"
                        }`}
                      >
                        <span className="block font-mono text-[9px] 2xl:text-[10px] font-bold">
                          Step {step.step}
                        </span>
                      </button>
                    );
                  })}
                </div>
                <p className="text-center text-[10px] 2xl:text-[11px] text-[#FAF5E8]/75 leading-snug">
                  {activeAppStep.detail}
                </p>
              </div>
            </div>

            <div className="lg:col-span-8 p-5 sm:p-7 flex flex-col justify-between gap-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 pb-3.5">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-[#C9A45C]/55 bg-[#C9A45C]/15 px-3 py-0.5 text-[9px] 2xl:text-[10px] font-bold uppercase tracking-[0.16em] sm:tracking-[0.2em] text-[#E8C581]">
                      <Smartphone aria-hidden="true" className="h-3 w-3" />
                      <span>Step 02 · Companion App</span>
                    </span>
                    <span className="font-serif text-[11px] 2xl:text-xs italic text-[#E8C581]">
                      Muktikhela
                    </span>
                  </div>
                  <h3 className="mt-1.5 font-serif text-lg sm:text-xl lg:text-2xl 2xl:text-[1.7rem] font-bold text-[#FAF5E8]">
                    {AYURMITRA_PATIENT_APP.title}
                  </h3>
                  <p className="mt-0.5 text-[11px] sm:text-xs 2xl:text-sm text-[#FAF5E8]/80">
                    {AYURMITRA_PATIENT_APP.subtitle} —{" "}
                    {AYURMITRA_PATIENT_APP.tagline}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {AYURMITRA_PATIENT_APP.tabs.map((group) => (
                  <div
                    key={group.id}
                    className="rounded-2xl border border-[#C9A45C]/35 bg-black/25 p-4 space-y-2"
                  >
                    <h4 className="font-serif text-xs sm:text-sm 2xl:text-base font-bold text-[#E8C581] border-b border-white/10 pb-2">
                      {group.label}
                    </h4>
                    <ul className="space-y-1.5">
                      {group.items.map((feature, fIdx) => {
                        const FeatureIcon =
                          PATIENT_APP_FEATURE_ICON_MAP[feature] || Activity;
                        return (
                          <li
                            key={feature}
                            className="flex items-center justify-between gap-2 text-[11px] 2xl:text-xs text-[#FAF5E8]/90"
                          >
                            <span className="flex items-center gap-2">
                              <span className="font-mono text-[9px] 2xl:text-[10px] font-bold text-[#C9A45C]">
                                0{fIdx + 1}
                              </span>
                              <span>{feature}</span>
                            </span>
                            <FeatureIcon
                              aria-hidden="true"
                              className="h-3.5 w-3.5 shrink-0 text-[#C9A45C]/85"
                            />
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                ))}
              </div>

              <div className="rounded-xl border border-[#C9A45C]/35 bg-[#C9A45C]/10 px-4 py-2.5 flex flex-wrap items-center justify-between gap-2 text-[11px] 2xl:text-xs font-semibold text-[#E8C581]">
                <span>
                  Self-Awareness &amp; Self-Healing synced live to your
                  consultation desk
                </span>
              </div>
            </div>
          </article>

          <article className="overflow-hidden rounded-3xl border border-[#C9A45C]/55 bg-white shadow-xl grid grid-cols-1 lg:grid-cols-12 items-stretch">
            <div className="lg:col-span-7 p-5 sm:p-7 flex flex-col justify-between gap-4 bg-[#FDFBF7]">
              <div className="space-y-3.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E6EFEA] px-3 py-1 text-[9px] sm:text-[10px] 2xl:text-[11px] font-bold uppercase tracking-[0.16em] sm:tracking-[0.2em] text-[#0F3D26]">
                    <Stethoscope
                      aria-hidden="true"
                      className="h-3 w-3 sm:h-3.5 sm:w-3.5"
                    />
                    <span>Step 03 · In Consultation</span>
                  </span>
                </div>

                <div>
                  <h3 className="font-serif text-lg sm:text-xl lg:text-2xl 2xl:text-[1.75rem] font-bold text-[#0F3D26]">
                    {HEALER_COCKPIT_FLOW.title}
                  </h3>
                  <p className="mt-1 text-[11px] sm:text-xs 2xl:text-sm text-[#0F3D26]/80 leading-relaxed">
                    {HEALER_COCKPIT_FLOW.subtitle}
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {HEALER_COCKPIT_FLOW.items.map((item) => {
                    const StepIcon = COCKPIT_STEP_ICON_MAP[item] || Stethoscope;
                    return (
                      <div
                        key={item}
                        className="group rounded-xl border border-[#EDE5D5] bg-white px-3.5 py-2.5 shadow-sm hover:border-[#0F3D26] transition-colors flex items-start gap-2.5"
                      >
                        <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-[#0F3D26] text-[#E8C581] group-hover:bg-[#C9A45C] group-hover:text-[#071E14] transition-colors">
                          <StepIcon
                            aria-hidden="true"
                            className="h-3.5 w-3.5"
                          />
                        </span>
                        <div className="min-w-0">
                          <p className="text-[11px] 2xl:text-xs font-semibold text-[#0F3D26] leading-snug">
                            {item}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="rounded-xl border border-[#C9A45C]/45 bg-[#FAF5E8] px-4 py-2.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <span className="inline-flex items-center gap-2 font-serif text-[11px] sm:text-xs 2xl:text-sm font-bold italic text-[#0F3D26]">
                  <HeartPulse
                    aria-hidden="true"
                    className="h-3.5 w-3.5 text-[#7A5628]"
                  />
                  <span>{HEALER_COCKPIT_FLOW.tagline}</span>
                </span>
                <button
                  type="button"
                  onClick={() => openHealOSCheckout(selectedPlan, false)}
                  className="min-h-[40px] w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-[#0F3D26] px-4 sm:px-5 py-2 text-[11px] sm:text-xs 2xl:text-sm font-bold text-[#FAF5E8] hover:bg-[#0B3326] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A45C] transition-colors cursor-pointer shrink-0"
                >
                  <span>Get AyurMitra HealOS</span>
                  <ArrowRight
                    aria-hidden="true"
                    className="h-3.5 w-3.5 2xl:h-4 2xl:w-4 text-[#C9A45C]"
                  />
                </button>
              </div>
            </div>

            <div className="lg:col-span-5 bg-[#071E14] p-4 sm:p-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3 border-t lg:border-t-0 lg:border-l border-[#C9A45C]/30">
              <div className="relative overflow-hidden rounded-2xl border border-[#C9A45C]/50 h-44 sm:h-48 lg:h-[11.5rem]">
                <img
                  src={HEALER_COCKPIT_FLOW.image}
                  alt={HEALER_COCKPIT_FLOW.imageAlt}
                  loading="lazy"
                  className="h-full w-full object-cover object-[center_18%]"
                />
                <span className="absolute bottom-2.5 left-3 rounded-full border border-[#C9A45C]/65 bg-[#071E14]/90 backdrop-blur-sm px-2.5 py-0.5 text-[9px] 2xl:text-[10px] font-bold uppercase tracking-wider text-[#E8C581]">
                  Ayurveda &amp; Vaidya Desk
                </span>
              </div>

              <div className="relative overflow-hidden rounded-2xl border border-[#C9A45C]/50 h-44 sm:h-48 lg:h-[11.5rem]">
                <img
                  src={imgDoctorConsultModern}
                  alt="Physician conversing attentively with patient during consultation"
                  loading="lazy"
                  className="h-full w-full object-cover object-top"
                />
                <span className="absolute bottom-2.5 left-3 rounded-full border border-[#C9A45C]/65 bg-[#071E14]/90 backdrop-blur-sm px-2.5 py-0.5 text-[9px] 2xl:text-[10px] font-bold uppercase tracking-wider text-[#E8C581]">
                  Modern &amp; Multidisciplinary OPD
                </span>
              </div>
            </div>
          </article>
        </div>
      </section>

      <section
        id="hospital-workflow"
        className={`relative bg-[#071E14] py-7 lg:py-10 text-[#FAF5E8] ${SCROLL_OFFSET_CLASS}`}
      >
        <div className=" mx-auto px-4 sm:px-8 lg:px-20 space-y-12">
          <div className="space-y-6">
            <div className="grid grid-cols-1 gap-3 items-end">
              <div className="lg:col-span-7 space-y-2.5 sm:space-y-3">
                <p className="text-[9px] sm:text-[10px] 2xl:text-[11px] font-bold uppercase tracking-[0.2em] sm:tracking-[0.24em] text-[#E8C581]">
                  {HOSPITAL_WORKFLOW_DATA.eyebrow}
                </p>
                <h2 className="font-serif text-lg sm:text-xl md:text-2xl lg:text-3xl xl:text-[2rem] 2xl:text-4xl font-bold leading-tight text-[#FAF5E8]">
                  {HOSPITAL_WORKFLOW_DATA.title}
                </h2>
              </div>
              <p className="lg:col-span-5 text-xs sm:text-[13px] lg:text-sm 2xl:text-base text-[#FAF5E8]/85 leading-relaxed">
                {HOSPITAL_WORKFLOW_DATA.subtitle}
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
              <div className="lg:col-span-6 overflow-hidden rounded-3xl border border-[#C9A45C]/45 h-64 sm:h-80">
                <img
                  src={HOSPITAL_WORKFLOW_DATA.campusImage}
                  alt={HOSPITAL_WORKFLOW_DATA.campusAlt}
                  loading="lazy"
                  className="h-full w-full object-cover object-center"
                />
              </div>
              <div className="lg:col-span-3 overflow-hidden rounded-3xl border border-[#C9A45C]/45 h-64 sm:h-80">
                <img
                  src={imgCampusAerial}
                  alt="Integrated eco-hospital and Gurukul residential courtyard campus"
                  loading="lazy"
                  className="h-full w-full object-cover object-center"
                />
              </div>
              <div className="lg:col-span-3 overflow-hidden rounded-3xl border border-[#C9A45C]/45 h-64 sm:h-80">
                <img
                  src={imgHospitalCampusAlt}
                  alt="Sunlit limestone and timber healthcare courtyard sanctuary"
                  loading="lazy"
                  className="h-full w-full object-cover object-center"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-7 gap-2.5">
              {HOSPITAL_WORKFLOW_DATA.hmsModules.map((mod) => {
                const HmsIcon = HMS_MODULE_ICON_MAP[mod] || CheckCircle2;
                return (
                  <div
                    key={mod}
                    className="rounded-xl border border-[#C9A45C]/30 bg-[#0B3326] px-3 py-2 sm:py-2.5 text-[11px] 2xl:text-xs font-medium text-[#FAF5E8] flex items-center gap-2"
                  >
                    <HmsIcon
                      aria-hidden="true"
                      className="h-3.5 w-3.5 shrink-0 text-[#C9A45C]"
                    />
                    <span>{mod}</span>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="rounded-3xl border border-[#C9A45C]/55 bg-[#FAF5E8] p-4 sm:p-5 lg:p-6 text-[#0F3D26] shadow-xl grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
            <div className="lg:col-span-4 rounded-2xl bg-gradient-to-br from-[#0F3D26] to-[#071E14] p-5 text-[#FAF5E8] border border-[#C9A45C]/45 flex flex-col justify-between gap-4">
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <p className="text-[9px] 2xl:text-[10px] font-bold uppercase tracking-[0.18em] sm:tracking-[0.22em] text-[#E8C581]">
                    Designed Around Diverse Practice Environments
                  </p>
                  <Building2
                    aria-hidden="true"
                    className="h-4 w-4 sm:h-5 sm:w-5 shrink-0 text-[#C9A45C]"
                  />
                </div>
                <h3 className="font-serif text-base sm:text-lg lg:text-xl 2xl:text-2xl font-bold text-[#FAF5E8] leading-snug">
                  9 Practice &amp; Hospital Formats
                </h3>
              </div>

              <p className="border-t border-white/15 pt-3 text-[10px] 2xl:text-[11px] font-medium text-[#E8C581] flex items-center justify-between gap-2">
                <span>Select your setup format to configure HealOS</span>
                <ArrowRight
                  aria-hidden="true"
                  className="h-3.5 w-3.5 shrink-0"
                />
              </p>
            </div>

            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              {HOSPITAL_WORKFLOW_DATA.environments.map((env, idx) => {
                const EnvIcon = ENVIRONMENT_ICON_MAP[env] || Building2;
                return (
                  <button
                    key={env}
                    type="button"
                    onClick={() => openHealOSCheckout(selectedPlan, true, env)}
                    className="group rounded-xl border border-[#C9A45C]/45 bg-white px-3 sm:px-3.5 py-2 sm:py-2.5 text-left flex items-center justify-between gap-2.5 shadow-sm hover:bg-[#0F3D26] hover:border-[#0F3D26] hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A45C] transition-all cursor-pointer"
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span className="inline-flex h-7 w-7 sm:h-8 sm:w-8 shrink-0 items-center justify-center rounded-lg bg-[#E6EFEA] text-[#0F3D26] group-hover:bg-[#C9A45C] group-hover:text-[#071E14] transition-colors">
                        <EnvIcon
                          aria-hidden="true"
                          className="h-3.5 w-3.5 sm:h-4 sm:w-4"
                        />
                      </span>
                      <span className="font-serif text-[11px] sm:text-xs 2xl:text-[13px] font-bold text-[#0F3D26] group-hover:text-[#FAF5E8] leading-snug">
                        {env}
                      </span>
                    </div>
                    <span className="font-mono text-[9px] 2xl:text-[10px] font-bold text-[#7A5628] group-hover:text-[#E8C581] shrink-0">
                      0{idx + 1}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="rounded-3xl border border-[#C9A45C]/45 bg-[#0B3326] p-5 sm:p-8 shadow-2xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6 space-y-5">
              <div>
                <span className="text-[9px] sm:text-[10px] 2xl:text-[11px] font-bold uppercase tracking-[0.18em] sm:tracking-[0.22em] text-[#E8C581]">
                  MORE THAN CONSULTATION MANAGEMENT
                </span>
                <h3 className="mt-2 font-serif text-base sm:text-lg lg:text-xl 2xl:text-2xl font-bold text-[#FAF5E8]">
                  Therapy • Panchakarma • Yoga • Wellness
                </h3>
              </div>

              <ul className="space-y-2.5">
                {HOSPITAL_WORKFLOW_DATA.therapyFeatures.map((feat) => {
                  const TherapyIcon =
                    THERAPY_FEATURE_ICON_MAP[feat] || CheckCircle2;
                  return (
                    <li
                      key={feat}
                      className="flex items-start gap-2.5 rounded-xl border border-white/10 bg-white/5 px-3 sm:px-3.5 py-2 sm:py-2.5 text-[11px] sm:text-xs 2xl:text-sm text-[#FAF5E8]/90"
                    >
                      <TherapyIcon
                        aria-hidden="true"
                        className="mt-0.5 h-3.5 w-3.5 sm:h-4 sm:w-4 shrink-0 text-[#C9A45C]"
                      />
                      <span>{feat}</span>
                    </li>
                  );
                })}
              </ul>

              <div className="flex flex-wrap gap-2 pt-2">
                {HOSPITAL_WORKFLOW_DATA.therapyChips.map((chip) => (
                  <span
                    key={chip}
                    className="rounded-full border border-[#C9A45C]/50 bg-[#C9A45C]/15 px-3 sm:px-3.5 py-1 text-[11px] 2xl:text-xs font-semibold text-[#E8C581]"
                  >
                    {chip}
                  </span>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6 grid grid-cols-12 gap-3">
              <div className="col-span-12 sm:col-span-7 overflow-hidden rounded-2xl border border-[#C9A45C]/45 h-60 sm:h-80">
                <img
                  src={HOSPITAL_WORKFLOW_DATA.therapyImage}
                  alt={HOSPITAL_WORKFLOW_DATA.therapyAlt}
                  loading="lazy"
                  className="h-full w-full object-cover object-center"
                />
              </div>
              <div className="col-span-12 sm:col-span-5 grid grid-cols-2 sm:grid-cols-1 gap-3">
                <div className="overflow-hidden rounded-2xl border border-[#C9A45C]/45 h-36 sm:h-[9.6rem]">
                  <img
                    src={imgPanchakarmaSession}
                    alt="Panchakarma therapist performing Abhyanga healing session"
                    loading="lazy"
                    className="h-full w-full object-cover object-center"
                  />
                </div>
                <div className="overflow-hidden rounded-2xl border border-[#C9A45C]/45 h-36 sm:h-[9.6rem]">
                  <img
                    src={imgTherapyRoomWarm}
                    alt="Warm terracotta Panchakarma therapy suite opening to palms"
                    loading="lazy"
                    className="h-full w-full object-cover object-center"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        id="pricing"
        className={`relative bg-[#FDFBF7] border-b border-[#C9A45C]/30 py-7 lg:py-10 ${SCROLL_OFFSET_CLASS}`}
      >
        <div className=" mx-auto px-4 sm:px-8 lg:px-20 space-y-12">
          <div className="overflow-hidden rounded-3xl border-2 border-[#C9A45C]/60 bg-gradient-to-br from-[#071E14] via-[#0B3326] to-[#071E14] text-[#FAF5E8] shadow-2xl grid grid-cols-1 lg:grid-cols-12 items-stretch">
            <div className="lg:col-span-3 relative min-h-[15rem]">
              <img
                src={imgClinicAtrium}
                alt="Holistic clinic atrium and apothecary reception"
                loading="lazy"
                className="h-full w-full object-cover object-[center_35%]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 right-0 w-10 bg-gradient-to-l from-[#071E14]/45 to-transparent hidden lg:block"
              />
            </div>

            <div className="lg:col-span-5 p-5 sm:p-6 lg:p-8 flex flex-col justify-center space-y-3">
              <span className="self-start inline-flex items-center gap-2 rounded-full border border-[#C9A45C]/55 bg-[#C9A45C]/15 px-3 sm:px-3.5 py-1 text-[9px] sm:text-[10px] 2xl:text-[11px] font-bold uppercase tracking-[0.18em] sm:tracking-[0.22em] text-[#E8C581]">
                <TrendingUp
                  aria-hidden="true"
                  className="h-3 w-3 sm:h-3.5 sm:w-3.5"
                />
                <span>{HEALOS_INTRO_HIGHLIGHT.eyebrow}</span>
              </span>
              <h2 className="font-serif text-lg sm:text-xl md:text-2xl lg:text-[1.65rem] 2xl:text-3xl font-bold text-[#FAF5E8] leading-tight">
                {HEALOS_INTRO_HIGHLIGHT.title}
              </h2>
              <p className="text-xs lg:text-[13px] 2xl:text-sm text-[#FAF5E8]/85 leading-relaxed">
                {HEALOS_INTRO_HIGHLIGHT.summary}
              </p>
              <p className="text-[11px] sm:text-xs 2xl:text-sm text-[#E8C581] leading-relaxed">
                {HEALOS_INTRO_HIGHLIGHT.supportLine}
              </p>
            </div>

            <div className="lg:col-span-4 border-t lg:border-t-0 lg:border-l border-[#C9A45C]/35 bg-white/[0.04] backdrop-blur-sm p-5 sm:p-6 lg:p-8 flex flex-col justify-center text-center space-y-3">
              <p className="text-[10px] sm:text-[11px] 2xl:text-xs font-bold uppercase tracking-[0.18em] sm:tracking-[0.22em] text-[#E8C581]">
                {HEALOS_INTRO_HIGHLIGHT.period}
              </p>
              <div className="font-serif text-xl sm:text-2xl lg:text-3xl xl:text-4xl 2xl:text-[2.75rem] font-bold text-[#C9A45C]">
                {HEALOS_INTRO_HIGHLIGHT.introPrice}
              </div>
              <p className="text-xs lg:text-[13px] 2xl:text-sm font-semibold text-[#FAF5E8]">
                {HEALOS_INTRO_HIGHLIGHT.monthlyEquiv}
              </p>
              <button
                type="button"
                onClick={() => openHealOSCheckout(FOUNDERS_PLANS[0], false)}
                className="min-h-[44px] w-full whitespace-nowrap inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#C9A45C] to-[#E8C581] px-4 py-2.5 sm:py-3 text-[11px] sm:text-xs 2xl:text-sm font-bold text-[#071E14] shadow-md hover:brightness-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white transition cursor-pointer"
              >
                <span>Start 3-Month Onboarding (₹3,000)</span>
                <ArrowRight
                  aria-hidden="true"
                  className="h-3.5 w-3.5 2xl:h-4 2xl:w-4 shrink-0"
                />
              </button>
            </div>
          </div>

          <div className="space-y-6">
            <SectionHeading
              eyebrow="FOUNDERS' EARLY BIRD PRICING · LIMITED TO THE FIRST 100 SETUPS"
              titlePrefix="Start Small. Save More."
              titleHighlight="Stay Longer. Grow Bigger."
              subtitle="Every plan gives your entire clinic full access, team training, and 17 staff seats from Day One. Pick only the 3-month intro pilot—or add a longer cycle now to lock lower monthly costs for 6 years."
              align="center"
              icon={Award}
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {ALL_PLANS_VALUE_PILLARS.map((pillar, idx) => (
                <div
                  key={pillar.title}
                  className="rounded-2xl border border-[#C9A45C]/45 bg-[#FAF5E8] p-3.5 sm:p-4 flex items-start gap-2.5 shadow-sm"
                >
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-[#0F3D26] font-mono text-[10px] font-bold text-[#E8C581]">
                    0{idx + 1}
                  </span>
                  <div className="min-w-0">
                    <p className="text-[11px] sm:text-xs 2xl:text-[13px] font-bold text-[#0F3D26] leading-snug">
                      {pillar.title}
                    </p>
                    <p className="mt-0.5 text-[10px] sm:text-[11px] text-[#0F3D26]/80 leading-snug">
                      {pillar.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {starterPlans.map((plan) => {
                const isSelected = plan.id === selectedPlan.id;
                return (
                  <div
                    key={plan.id}
                    role="button"
                    tabIndex={0}
                    onClick={() => setSelectedPlanId(plan.id)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        setSelectedPlanId(plan.id);
                      }
                    }}
                    className={`rounded-2xl border p-5 sm:p-6 flex flex-col justify-between transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A45C] ${
                      isSelected
                        ? "border-2 border-[#0F3D26] bg-[#FAF5E8] text-[#0F3D26] shadow-xl ring-4 ring-[#0F3D26]/10"
                        : "border-[#C9A45C]/45 bg-white text-[#0F3D26] shadow-sm hover:border-[#0F3D26]/60 hover:shadow-md"
                    }`}
                  >
                    <div>
                      <div
                        aria-hidden="true"
                        className={`mb-4 h-1 w-14 rounded-full ${
                          isSelected ? "bg-[#0F3D26]" : "bg-[#C9A45C]/70"
                        }`}
                      />
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E6EFEA] px-2.5 sm:px-3 py-0.5 text-[9px] sm:text-[10px] 2xl:text-[11px] font-bold uppercase tracking-wider text-[#0F3D26]">
                          {(() => {
                            const PlanIcon = PLAN_ICON_MAP[plan.id] || Award;
                            return (
                              <PlanIcon
                                aria-hidden="true"
                                className="h-3 w-3 shrink-0"
                              />
                            );
                          })()}
                          <span>{plan.badge}</span>
                        </span>
                        {isSelected && (
                          <span className="inline-flex items-center gap-1 rounded-full bg-[#0F3D26] px-2.5 py-0.5 text-[9px] 2xl:text-[10px] font-bold uppercase tracking-wider text-[#E8C581]">
                            <CheckCircle2
                              aria-hidden="true"
                              className="h-3 w-3"
                            />
                            <span>Selected</span>
                          </span>
                        )}
                      </div>

                      <div className="mt-4 flex items-start justify-between gap-2">
                        <div>
                          <h3 className="font-serif text-base sm:text-lg lg:text-xl 2xl:text-2xl font-bold leading-tight">
                            {plan.name}
                          </h3>
                          <span className="mt-0.5 inline-block text-[10px] sm:text-[11px] 2xl:text-xs font-bold text-[#7A5628]">
                            {plan.coverage} Coverage
                          </span>
                        </div>
                        <div className="text-right">
                          <span className="block font-serif text-lg sm:text-xl lg:text-2xl 2xl:text-3xl font-bold text-[#0F3D26] leading-tight">
                            {plan.displayTotal}
                          </span>
                          <span className="inline-block rounded-md border border-[#C9A45C]/45 bg-[#FDFBF7] px-1.5 py-0.5 text-[9px] sm:text-[10px] 2xl:text-[11px] font-bold text-[#0F3D26]">
                            {plan.perMonthHint}
                          </span>
                        </div>
                      </div>

                      <div className="mt-3 space-y-1">
                        <p className="text-xs sm:text-[13px] 2xl:text-sm font-bold text-[#0F3D26] leading-snug">
                          {plan.whyTitle}
                        </p>
                        <span className="inline-block rounded-md bg-[#E6EFEA] px-2 py-0.5 text-[10px] sm:text-[11px] font-bold text-[#0F3D26]">
                          {plan.savingsTag}
                        </span>
                      </div>

                      <ul className="mt-3.5 space-y-1.5 border-t border-[#EDE5D5] pt-3">
                        {plan.benefits.map((benefit) => (
                          <li
                            key={benefit}
                            className="flex items-start gap-2 text-[11px] 2xl:text-xs text-[#0F3D26]/90 leading-snug"
                          >
                            <CheckCircle2
                              aria-hidden="true"
                              className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#0F3D26]"
                            />
                            <span>{benefit}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="mt-3.5 rounded-xl border border-[#EDE5D5] bg-[#FDFBF7] px-3 py-2 space-y-1 text-[10px] sm:text-[11px] 2xl:text-xs">
                        <div className="flex items-center justify-between gap-2 text-[#0F3D26]/85">
                          <span>{plan.introLine}</span>
                          <span className="font-mono font-bold text-[#0F3D26]">
                            {plan.introPriceLabel}
                          </span>
                        </div>
                        <div className="flex items-center justify-between gap-2 text-[#0F3D26]/85">
                          <span>{plan.continuationCycleLabel}</span>
                          <span className="font-mono font-bold text-[#7A5628]">
                            {plan.continuationPriceLabel}
                          </span>
                        </div>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        openHealOSCheckout(plan, true);
                      }}
                      className="mt-5 min-h-[42px] sm:min-h-[44px] w-full rounded-xl bg-[#0F3D26] py-2 sm:py-2.5 text-[11px] sm:text-xs 2xl:text-sm font-bold text-[#FAF5E8] hover:bg-[#0B3326] transition-colors cursor-pointer"
                    >
                      Book {plan.name}
                    </button>
                  </div>
                );
              })}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
              {flagshipPlans.map((plan) => {
                const isSelected = plan.id === selectedPlan.id;
                const isPopular = plan.highlight === "popular";
                const PlanIcon = PLAN_ICON_MAP[plan.id] || Award;
                return (
                  <div
                    key={plan.id}
                    role="button"
                    tabIndex={0}
                    onClick={() => setSelectedPlanId(plan.id)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        setSelectedPlanId(plan.id);
                      }
                    }}
                    className={`rounded-3xl border-2 p-5 sm:p-6 lg:p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-5 sm:gap-6 transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A45C] ${
                      isPopular
                        ? "border-[#C9A45C] bg-[#071E14] text-[#FAF5E8] shadow-2xl"
                        : "border-[#0F3D26] bg-gradient-to-br from-[#0F3D26] to-[#0B3326] text-[#FAF5E8] shadow-xl"
                    } ${isSelected ? "ring-2 ring-[#E8C581]" : ""}`}
                  >
                    <div className="space-y-3">
                      <div className="flex flex-wrap items-center gap-2">
                        <span
                          className={`inline-flex items-center gap-1.5 rounded-full px-2.5 sm:px-3 py-0.5 text-[9px] sm:text-[10px] 2xl:text-[11px] font-bold uppercase tracking-wider ${
                            isPopular
                              ? "bg-[#C9A45C] text-[#071E14]"
                              : "bg-[#E8C581] text-[#071E14]"
                          }`}
                        >
                          <PlanIcon
                            aria-hidden="true"
                            className="h-3 w-3 shrink-0"
                          />
                          <span>{plan.badge}</span>
                        </span>
                        <span className="rounded-full border border-[#C9A45C]/45 bg-white/5 px-2.5 py-0.5 text-[9px] sm:text-[10px] 2xl:text-[11px] font-bold text-[#E8C581]">
                          {plan.coverage} Coverage
                        </span>
                        {isSelected && (
                          <span className="inline-flex items-center gap-1 text-[9px] sm:text-[10px] 2xl:text-[11px] font-bold uppercase tracking-wider text-[#E8C581]">
                            <CheckCircle2 aria-hidden="true" className="h-3 w-3" />
                            <span>Selected</span>
                          </span>
                        )}
                      </div>

                      <div>
                        <h3 className="font-serif text-lg sm:text-xl md:text-2xl 2xl:text-3xl font-bold text-[#FAF5E8]">
                          {plan.name}
                        </h3>
                        <p className="mt-1 text-xs sm:text-[13px] 2xl:text-sm font-bold text-[#E8C581]">
                          {plan.whyTitle}
                        </p>
                      </div>

                      <span className="inline-block rounded-lg border border-[#C9A45C]/40 bg-[#C9A45C]/15 px-2.5 py-1 text-[10px] sm:text-[11px] 2xl:text-xs font-bold text-[#FAF5E8]">
                        {plan.savingsTag}
                      </span>

                      <ul className="space-y-1.5">
                        {plan.benefits.map((benefit) => (
                          <li
                            key={benefit}
                            className="flex items-start gap-2 text-[11px] 2xl:text-xs text-[#FAF5E8]/90 leading-snug"
                          >
                            <CheckCircle2
                              aria-hidden="true"
                              className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#C9A45C]"
                            />
                            <span>{benefit}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="flex flex-wrap items-center gap-1.5 pt-1 text-[10px] sm:text-[11px] font-medium text-[#FAF5E8]/80">
                        <span className="rounded-md bg-white/10 px-2 py-0.5">
                          {plan.introLine}: {plan.introPriceLabel}
                        </span>
                        <span aria-hidden="true" className="text-[#E8C581] font-bold">
                          +
                        </span>
                        <span className="rounded-md bg-white/10 px-2 py-0.5">
                          {plan.continuationCycleLabel}:{" "}
                          {plan.continuationPriceLabel}
                        </span>
                      </div>
                    </div>

                    <div className="sm:text-right space-y-2.5 shrink-0">
                      <div>
                        <div className="font-serif text-xl sm:text-2xl lg:text-3xl 2xl:text-4xl font-bold text-[#E8C581]">
                          {plan.displayTotal}
                        </div>
                        <span className="text-[10px] sm:text-[11px] 2xl:text-xs font-semibold text-[#FAF5E8]/80">
                          {plan.perMonthHint}
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          openHealOSCheckout(plan, true);
                        }}
                        className="min-h-[42px] sm:min-h-[44px] w-full sm:w-auto px-5 sm:px-6 rounded-xl bg-gradient-to-r from-[#C9A45C] to-[#E8C581] py-2 sm:py-2.5 text-[11px] sm:text-xs 2xl:text-sm font-bold text-[#071E14] hover:brightness-105 transition cursor-pointer"
                      >
                        Book {plan.name}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
            <div className="lg:col-span-5 overflow-hidden rounded-3xl border border-[#C9A45C]/55 bg-[#071E14] text-[#FAF5E8] shadow-xl flex flex-col justify-between">
              <div className="relative h-32 sm:h-36 overflow-hidden border-b border-[#C9A45C]/30">
                <img
                  src={imgFounderLounge}
                  alt="Serene sanctuary veranda representing 6-year founder stability"
                  loading="lazy"
                  className="h-full w-full object-cover object-[center_42%]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-[#071E14]/55 to-transparent"
                />
                <div className="absolute bottom-3 left-4 inline-flex items-center gap-2 rounded-full border border-[#C9A45C]/75 bg-[#071E14]/92 backdrop-blur-sm px-3 py-1 text-[9px] 2xl:text-[10px] font-bold uppercase tracking-[0.16em] sm:tracking-[0.2em] text-[#E8C581] shadow-md">
                  <Lock aria-hidden="true" className="h-3 w-3 text-[#C9A45C]" />
                  <span>BECOME AN EARLY BIRD FOUNDER</span>
                </div>
              </div>

              <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between gap-4">
                <div className="space-y-3.5">
                  <div>
                    <h3 className="font-serif text-base sm:text-lg lg:text-xl 2xl:text-2xl font-bold text-[#FAF5E8] leading-snug">
                      Join Early. Lock Your Early Bird Pricing for 6 Years.
                    </h3>
                    <p className="mt-1 text-[10px] sm:text-[11px] 2xl:text-xs text-[#FAF5E8]/75">
                      Renewal rates after your 3-month intro finishes, protected against future price hikes:
                    </p>
                  </div>

                  <div>
                    <h4 className="mb-2 text-[9px] 2xl:text-[10px] font-bold uppercase tracking-[0.18em] sm:tracking-[0.2em] text-[#E8C581]">
                      Early Bird Continuation Rates
                    </h4>
                    <div className="grid grid-cols-2 gap-2">
                      {EARLY_BIRD_CONTINUATION_RATES.map((rate) => (
                        <div
                          key={rate.term}
                          className={`rounded-xl border px-3 py-2.5 flex items-center justify-between gap-2 ${
                            rate.featured
                              ? "border-[#C9A45C] bg-[#0F3D26] text-[#FAF5E8]"
                              : "border-white/15 bg-white/5 text-[#FAF5E8]"
                          }`}
                        >
                          <span className="text-[9px] 2xl:text-[10px] font-bold uppercase tracking-wider text-[#FAF5E8]/80">
                            {rate.term}
                          </span>
                          <span className="font-serif text-sm sm:text-base 2xl:text-lg font-bold text-[#E8C581]">
                            {rate.price}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h4 className="text-[9px] 2xl:text-[10px] font-bold uppercase tracking-[0.18em] sm:tracking-[0.2em] text-[#E8C581]">
                      Your Founder Advantage
                    </h4>
                    <ul className="mt-2 space-y-1.5">
                      {FOUNDER_ADVANTAGES.map((adv) => {
                        const AdvIcon =
                          FOUNDER_ADVANTAGE_ICON_MAP[adv] || CheckCircle2;
                        return (
                          <li
                            key={adv}
                            className="flex items-center gap-2 text-[11px] 2xl:text-xs text-[#FAF5E8]/90"
                          >
                            <AdvIcon
                              aria-hidden="true"
                              className="h-3.5 w-3.5 shrink-0 text-[#C9A45C]"
                            />
                            <span>{adv}</span>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                </div>

                <p className="border-t border-white/10 pt-3 text-[10px] 2xl:text-[11px] font-semibold text-[#E8C581]">
                  Join Early. Lock Your Price. Build for the Future.
                </p>
              </div>
            </div>

            <div className="lg:col-span-7 rounded-3xl border border-[#C9A45C]/55 bg-white p-5 sm:p-6 shadow-lg flex flex-col justify-between gap-4">
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-[9px] sm:text-[10px] 2xl:text-[11px] font-bold uppercase tracking-[0.16em] sm:tracking-[0.2em] text-[#7A5628]">
                    <Building2
                      aria-hidden="true"
                      className="h-3.5 w-3.5 2xl:h-4 2xl:w-4 text-[#0F3D26]"
                    />
                    <span>STANDARD AYURMITRA JYA HEALOS PACKAGE</span>
                  </span>
                  <span className="rounded-full bg-[#0F3D26] px-3 sm:px-3.5 py-1 text-[10px] 2xl:text-[11px] font-bold text-[#E8C581]">
                    Selected Plan: {selectedPlan.name} ({selectedPlan.coverage})
                  </span>
                </div>

                <h3 className="font-serif text-base sm:text-lg lg:text-xl 2xl:text-2xl font-bold text-[#0F3D26]">
                  Everything Included in Your Standard Setup
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {STANDARD_PACKAGE_INCLUDED.map((item) => {
                    const PkgIcon = PACKAGE_INCLUDED_ICON_MAP[item] || Hospital;
                    return (
                      <div
                        key={item}
                        className="flex items-center gap-3 rounded-xl border border-[#EDE5D5] bg-[#FAF5E8] px-3.5 py-2.5 text-[11px] 2xl:text-xs font-semibold text-[#0F3D26]"
                      >
                        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#0F3D26] text-[#E8C581]">
                          <PkgIcon aria-hidden="true" className="h-3.5 w-3.5" />
                        </span>
                        <span className="leading-snug">{item}</span>
                      </div>
                    );
                  })}
                </div>

                <div className="rounded-2xl border border-[#C9A45C]/45 bg-[#FDFBF7] p-4 space-y-3">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div>
                      <p className="text-xs sm:text-[13px] 2xl:text-sm font-bold text-[#0F3D26]">
                        Need More Users? Add ₹{ADDITIONAL_USER_RATE} each
                      </p>
                      <p className="mt-0.5 text-[11px] 2xl:text-xs text-[#0F3D26]/80">
                        Additional Doctor, Reception, Therapist, Nurse or other
                        operational role
                      </p>
                    </div>
                    <div className="inline-flex items-center gap-2.5 rounded-xl border border-[#C9A45C]/50 bg-white px-2.5 py-1 shadow-sm self-start sm:self-auto">
                      <button
                        type="button"
                        aria-label="Decrease additional users"
                        onClick={() =>
                          setExtraUserCount((prev) => Math.max(0, prev - 1))
                        }
                        className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#FAF5E8] text-[#0F3D26] hover:bg-[#EDE5D5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A45C] cursor-pointer"
                      >
                        <Minus aria-hidden="true" className="h-3.5 w-3.5" />
                      </button>
                      <span className="min-w-[2.25rem] text-center font-mono text-xs sm:text-[13px] 2xl:text-sm font-bold text-[#0F3D26]">
                        +{extraUserCount}
                      </span>
                      <button
                        type="button"
                        aria-label="Increase additional users"
                        onClick={() => setExtraUserCount((prev) => prev + 1)}
                        className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#0F3D26] text-[#FAF5E8] hover:bg-[#0B3326] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A45C] cursor-pointer"
                      >
                        <Plus aria-hidden="true" className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-5 gap-1.5">
                    {OPERATIONAL_ROLES.map((role) => (
                      <span
                        key={role}
                        className="flex items-center justify-center text-center rounded-lg border border-[#EDE5D5] bg-white px-2 py-1.5 text-[10px] 2xl:text-[11px] font-semibold text-[#0F3D26] leading-tight"
                      >
                        {role}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="rounded-2xl border border-[#C9A45C]/50 bg-gradient-to-r from-[#FAF5E8] to-[#F3EAD3] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[10px] 2xl:text-[11px] font-semibold text-[#7A5628]">
                    <span>
                      Estimated Setup Total ({selectedPlan.name} +{" "}
                      {extraUserCount} extra user
                      {extraUserCount === 1 ? "" : "s"})
                    </span>
                    <span aria-hidden="true">•</span>
                    <span>
                      {selectedPlan.displayTotal} + ₹
                      {extraUsersCost.toLocaleString("en-IN")}
                    </span>
                  </div>
                  <span className="font-serif text-lg sm:text-xl lg:text-2xl 2xl:text-3xl font-bold text-[#0F3D26]">
                    ₹{combinedPackageTotal.toLocaleString("en-IN")}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => openHealOSCheckout(selectedPlan, true)}
                  className="min-h-[44px] w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-[#0F3D26] px-4 sm:px-5 py-2.5 sm:py-3 text-[11px] sm:text-xs 2xl:text-sm font-bold text-[#FAF5E8] shadow-md hover:bg-[#0B3326] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A45C] transition-colors cursor-pointer shrink-0"
                >
                  <CreditCard
                    aria-hidden="true"
                    className="h-3.5 w-3.5 2xl:h-4 2xl:w-4 text-[#C9A45C]"
                  />
                  <span>Book Selected HealOS Package</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        id="life-membership"
        className={`relative bg-[#071E14] text-[#FAF5E8] border-b border-[#C9A45C]/40 py-7 lg:py-10 ${SCROLL_OFFSET_CLASS}`}
      >
        <div className=" mx-auto px-4 sm:px-8 lg:px-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            <div className="lg:col-span-5 flex flex-col justify-between gap-5">
              <div className="overflow-hidden rounded-3xl border border-[#C9A45C]/55 relative min-h-[16rem] flex-1">
                <img
                  src={imgMembershipPavilion}
                  alt="Lantern-lit carved sandstone heritage pavilion for GlobalAyurX Life Members"
                  loading="lazy"
                  className="h-full w-full object-cover object-center"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#071E14]/75 to-transparent"
                />
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-2 rounded-full border border-[#C9A45C]/60 bg-[#071E14]/90 px-3 sm:px-3.5 py-1 text-[9px] sm:text-[10px] 2xl:text-[11px] font-bold uppercase tracking-[0.16em] sm:tracking-[0.2em] text-[#E8C581]">
                    <GraduationCap
                      aria-hidden="true"
                      className="h-3 w-3 sm:h-3.5 sm:w-3.5"
                    />
                    <span>PROFESSIONAL ECOSYSTEM PASS</span>
                  </span>
                </div>
              </div>

              <div className="rounded-3xl border-2 border-[#C9A45C] bg-[#0B3326] p-5 sm:p-6 lg:p-7 space-y-4 shadow-2xl">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <p className="text-[10px] sm:text-[11px] 2xl:text-xs font-bold uppercase tracking-[0.18em] sm:tracking-[0.22em] text-[#E8C581]">
                      {GLOBALAYURX_LIFE_MEMBERSHIP.feeLabel}
                    </p>
                    <div className="font-serif text-xl sm:text-2xl lg:text-3xl 2xl:text-4xl font-bold text-[#C9A45C]">
                      {GLOBALAYURX_LIFE_MEMBERSHIP.feeDisplay}
                    </div>
                  </div>
                  <span className="rounded-full border border-[#C9A45C]/60 bg-[#C9A45C]/15 px-3 sm:px-3.5 py-1 text-[11px] 2xl:text-xs font-bold text-[#FAF5E8]">
                    {GLOBALAYURX_LIFE_MEMBERSHIP.discountLabel}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => openMembershipCheckout()}
                  className="min-h-[44px] w-full inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#C9A45C] via-[#DFBE78] to-[#C9A45C] px-5 sm:px-6 py-3 sm:py-3.5 text-xs sm:text-[13px] 2xl:text-sm font-bold text-[#071E14] shadow-lg hover:brightness-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white transition cursor-pointer"
                >
                  <span>Take GlobalAyurX Life Membership</span>
                  <ArrowRight
                    aria-hidden="true"
                    className="h-3.5 w-3.5 2xl:h-4 2xl:w-4"
                  />
                </button>
              </div>
            </div>

            <div className="lg:col-span-7 rounded-3xl border border-[#C9A45C]/40 bg-[#0B3326] p-5 sm:p-6 lg:p-8 flex flex-col justify-between gap-6">
              <div className="space-y-2">
                <h2 className="font-serif text-lg sm:text-xl md:text-2xl lg:text-3xl xl:text-[2rem] 2xl:text-4xl font-bold text-[#FAF5E8]">
                  {GLOBALAYURX_LIFE_MEMBERSHIP.title}
                </h2>
                <p className="text-xs sm:text-[13px] lg:text-sm 2xl:text-base font-medium text-[#E8C581]">
                  {GLOBALAYURX_LIFE_MEMBERSHIP.audience}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {GLOBALAYURX_LIFE_MEMBERSHIP.benefits.map((benefit, bIdx) => {
                  const BenefitIcon =
                    MEMBERSHIP_BENEFIT_ICON_MAP[benefit] || CheckCircle2;
                  return (
                    <div
                      key={benefit}
                      className="rounded-2xl border border-white/15 bg-white/5 p-3.5 flex flex-col justify-between gap-2"
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-[10px] 2xl:text-[11px] font-bold text-[#E8C581]">
                          0{bIdx + 1}
                        </span>
                        <BenefitIcon
                          aria-hidden="true"
                          className="h-4 w-4 text-[#C9A45C]"
                        />
                      </div>
                      <span className="text-[11px] sm:text-xs 2xl:text-sm font-medium text-[#FAF5E8]/95 leading-snug">
                        {benefit}
                      </span>
                    </div>
                  );
                })}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center border-t border-white/15 pt-5">
                <div className="sm:col-span-5 overflow-hidden rounded-2xl border border-[#C9A45C]/40 h-36">
                  <img
                    src={imgGurukulCircle}
                    alt="Ayurveda students and senior master in traditional courtyard circle"
                    loading="lazy"
                    className="h-full w-full object-cover object-[center_25%]"
                  />
                </div>
                <p className="sm:col-span-7 text-[11px] sm:text-xs 2xl:text-sm italic text-[#FAF5E8]/80 leading-relaxed">
                  {GLOBALAYURX_LIFE_MEMBERSHIP.policyNote}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section
        id="globalayurx"
        className={`relative bg-[#FAF5E8] border-b border-[#C9A45C]/30 py-7 lg:py-10 ${SCROLL_OFFSET_CLASS}`}
      >
        <div className=" mx-auto px-4 sm:px-8 lg:px-20 space-y-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#C9A45C]/55 bg-white px-3.5 sm:px-4 py-1 text-[9px] sm:text-[10px] 2xl:text-[11px] font-bold uppercase tracking-[0.18em] sm:tracking-[0.22em] text-[#7A5628]">
                <Globe2
                  aria-hidden="true"
                  className="h-3 w-3 sm:h-3.5 sm:w-3.5 text-[#0F3D26]"
                />
                <span>{GLOBALAYURX_PILLARS.eyebrow}</span>
              </span>

              <h2 className="font-serif text-lg sm:text-xl md:text-2xl lg:text-3xl xl:text-[2rem] 2xl:text-4xl font-bold text-[#0F3D26]">
                {GLOBALAYURX_PILLARS.headline}
              </h2>

              <p className="font-serif text-sm sm:text-base lg:text-lg 2xl:text-xl italic text-[#7A5628]">
                {GLOBALAYURX_PILLARS.subheadline}
              </p>

              <p className="text-xs sm:text-[13px] lg:text-sm 2xl:text-base text-[#0F3D26]/85 leading-relaxed ">
                {GLOBALAYURX_PILLARS.description}
              </p>

              <div className="flex flex-wrap items-center gap-2 pt-1">
                {GLOBALAYURX_PILLARS.progression.map((step, sIdx) => (
                  <div key={step} className="flex items-center gap-2">
                    <span className="rounded-full bg-[#0F3D26] px-3 sm:px-3.5 py-1 text-[11px] 2xl:text-xs font-semibold text-[#FAF5E8]">
                      {step}
                    </span>
                    {sIdx < GLOBALAYURX_PILLARS.progression.length - 1 && (
                      <ArrowRight
                        aria-hidden="true"
                        className="h-3.5 w-3.5 text-[#C9A45C]"
                      />
                    )}
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => scrollToSection("events")}
                  className="min-h-[42px] sm:min-h-[44px] inline-flex items-center gap-2 rounded-xl bg-[#0F3D26] px-4 sm:px-5 py-2 sm:py-2.5 text-[11px] sm:text-xs 2xl:text-sm font-bold text-[#FAF5E8] hover:bg-[#0B3326] transition-colors cursor-pointer"
                >
                  <span>Explore GlobalAyurX</span>
                  <ArrowRight
                    aria-hidden="true"
                    className="h-3.5 w-3.5 2xl:h-4 2xl:w-4 text-[#C9A45C]"
                  />
                </button>
                <button
                  type="button"
                  onClick={() => openHealOSCheckout(selectedPlan, true)}
                  className="min-h-[42px] sm:min-h-[44px] inline-flex items-center gap-2 rounded-xl border border-[#C9A45C]/65 bg-white px-4 sm:px-5 py-2 sm:py-2.5 text-[11px] sm:text-xs 2xl:text-sm font-bold text-[#0F3D26] hover:border-[#0F3D26] transition-colors cursor-pointer"
                >
                  <span>Get AyurMitra HealOS</span>
                </button>
              </div>
            </div>
            <div className="lg:col-span-5 space-y-3">
              <div className="overflow-hidden rounded-3xl border border-[#C9A45C]/50 aspect-[16/10] shadow-lg">
                <img
                  src={GLOBALAYURX_PILLARS.image}
                  alt={GLOBALAYURX_PILLARS.imageAlt}
                  loading="lazy"
                  className="h-full w-full object-cover object-[center_20%]"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="overflow-hidden rounded-2xl border border-[#C9A45C]/45 aspect-[4/3]">
                  <img
                    src={imgInsightCircle}
                    alt="Open-air practitioner fellowship dialogue"
                    loading="lazy"
                    className="h-full w-full object-cover object-[center_18%]"
                  />
                </div>
                <div className="overflow-hidden rounded-2xl border border-[#C9A45C]/45 aspect-[4/3]">
                  <img
                    src={imgDarshanWalk}
                    alt="Natural living garden path at SwaGrama"
                    loading="lazy"
                    className="h-full w-full object-cover object-center"
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {GLOBALAYURX_PILLARS.pillars.map((pillar, pIdx) => {
              const pillarVisual =
                PILLAR_VISUALS[pillar.id] || PILLAR_VISUALS["root-healer"];
              const isLastFull =
                pIdx === GLOBALAYURX_PILLARS.pillars.length - 1;
              return (
                <article
                  key={pillar.id}
                  className={`overflow-hidden rounded-3xl border border-[#C9A45C]/45 bg-white shadow-md flex flex-col justify-between ${
                    isLastFull ? "lg:col-span-2 lg:grid lg:grid-cols-12" : ""
                  }`}
                >
                  <div
                    className={`relative overflow-hidden ${
                      isLastFull
                        ? "lg:col-span-6 aspect-[16/10] lg:aspect-auto lg:min-h-[22rem]"
                        : "h-60 sm:h-72"
                    }`}
                  >
                    <img
                      src={pillarVisual.image}
                      alt={pillarVisual.alt}
                      loading="lazy"
                      className={`h-full w-full object-cover ${
                        pillarVisual.objectPos || "object-[center_20%]"
                      }`}
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-[#071E14]/50 to-transparent"
                    />
                    <span className="absolute bottom-3.5 left-5 inline-flex items-center gap-1.5 rounded-full border border-[#C9A45C]/70 bg-[#071E14]/92 backdrop-blur-sm px-3 sm:px-3.5 py-1 text-[9px] sm:text-[10px] 2xl:text-[11px] font-bold uppercase tracking-[0.16em] sm:tracking-[0.2em] text-[#E8C581] shadow-md">
                      {(() => {
                        const PillarIcon = PILLAR_ICON_MAP[pillar.id] || Globe2;
                        return (
                          <PillarIcon
                            aria-hidden="true"
                            className="h-3.5 w-3.5 shrink-0"
                          />
                        );
                      })()}
                      <span>{pillar.badge}</span>
                    </span>
                  </div>

                  <div
                    className={`flex flex-col ${
                      isLastFull
                        ? "lg:col-span-6 p-5 sm:p-8 lg:p-10 justify-center gap-6"
                        : "p-5 sm:p-7 flex-1 justify-between gap-5"
                    }`}
                  >
                    <div className="space-y-4">
                      <div>
                        <p className="text-[9px] sm:text-[10px] 2xl:text-[11px] font-bold uppercase tracking-[0.16em] sm:tracking-[0.18em] text-[#7A5628]">
                          {pillar.subtitle}
                        </p>
                        <h3 className="mt-1 font-serif text-lg sm:text-xl lg:text-2xl 2xl:text-[1.7rem] font-bold text-[#0F3D26]">
                          {pillar.title}
                        </h3>
                        <p className="mt-2 text-xs lg:text-[13px] 2xl:text-sm text-[#0F3D26]/85 leading-relaxed">
                          {pillar.lead}
                        </p>
                      </div>

                      {pillar.journey && (
                        <div className="flex flex-wrap items-center gap-2 rounded-2xl border border-[#EDE5D5] bg-[#FAF5E8] p-3.5">
                          {pillar.journey.map((node, jIdx) => (
                            <div key={node} className="flex items-center gap-2">
                              <span className="rounded-lg bg-white border border-[#C9A45C]/40 px-2.5 py-1 text-[11px] 2xl:text-xs font-semibold text-[#0F3D26]">
                                {node}
                              </span>
                              {jIdx < pillar.journey.length - 1 && (
                                <ArrowRight
                                  aria-hidden="true"
                                  className="h-3.5 w-3.5 text-[#7A5628]"
                                />
                              )}
                            </div>
                          ))}
                        </div>
                      )}

                      {pillar.groups && (
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          {pillar.groups.map((grp) => {
                            const GrpIcon =
                              PILLAR_GROUP_ICON_MAP[grp.heading] || Stethoscope;
                            return (
                              <div
                                key={grp.heading}
                                className="rounded-2xl border border-[#EDE5D5] bg-[#FAF5E8] p-3.5"
                              >
                                <h4 className="inline-flex items-center gap-1.5 font-serif text-xs sm:text-[13px] 2xl:text-sm font-bold text-[#0F3D26]">
                                  <GrpIcon
                                    aria-hidden="true"
                                    className="h-3.5 w-3.5 2xl:h-4 2xl:w-4 shrink-0 text-[#7A5628]"
                                  />
                                  <span>{grp.heading}</span>
                                </h4>
                                <ul className="mt-2 space-y-1">
                                  {grp.items.map((pt) => (
                                    <li
                                      key={pt}
                                      className="flex items-start gap-2 text-[11px] 2xl:text-xs text-[#0F3D26]/90"
                                    >
                                      <CheckCircle2
                                        aria-hidden="true"
                                        className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#0F3D26]"
                                      />
                                      <span>{pt}</span>
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            );
                          })}
                        </div>
                      )}

                      {pillar.disciplines && (
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          {pillar.disciplines.map((disc) => {
                            const DiscIcon =
                              PILLAR_DISCIPLINE_ICON_MAP[disc.name] ||
                              Stethoscope;
                            return (
                              <div
                                key={disc.name}
                                className="rounded-2xl border border-[#EDE5D5] bg-[#FAF5E8] p-3.5"
                              >
                                <h4 className="inline-flex items-center gap-1.5 font-serif text-xs sm:text-[13px] 2xl:text-sm font-bold text-[#0F3D26]">
                                  <DiscIcon
                                    aria-hidden="true"
                                    className="h-3.5 w-3.5 2xl:h-4 2xl:w-4 shrink-0 text-[#7A5628]"
                                  />
                                  <span>{disc.name}</span>
                                </h4>
                                <p className="mt-1 text-[11px] 2xl:text-xs text-[#0F3D26]/80 leading-relaxed">
                                  {disc.detail}
                                </p>
                              </div>
                            );
                          })}
                        </div>
                      )}

                      {pillar.footnote && (
                        <p className="text-[11px] 2xl:text-xs font-serif italic text-[#7A5628]">
                          {pillar.footnote}
                        </p>
                      )}
                    </div>

                    <div className="pt-3 border-t border-[#EDE5D5] flex justify-center">
                      <button
                        type="button"
                        onClick={() =>
                          handlePillarAction(pillar.actionKey, pillar.title)
                        }
                        className="min-h-[42px] sm:min-h-[44px] inline-flex items-center gap-2 rounded-xl bg-[#0F3D26] px-4 sm:px-5 py-2 sm:py-2.5 text-[11px] sm:text-xs 2xl:text-sm font-semibold text-[#FAF5E8] shadow-sm hover:bg-[#0B3326] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A45C] transition-colors cursor-pointer"
                      >
                        <span>{pillar.cta}</span>
                        <ArrowRight
                          aria-hidden="true"
                          className="h-3.5 w-3.5 2xl:h-4 2xl:w-4 text-[#C9A45C]"
                        />
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section
        id="events"
        className={`relative bg-[#FDFBF7] border-b border-[#C9A45C]/30 py-7 lg:py-10 ${SCROLL_OFFSET_CLASS}`}
      >
        <div className=" mx-auto px-4 sm:px-8 lg:px-20 space-y-10">
          <SectionHeading
            eyebrow="PARTICIPATE IN GLOBALAYURX"
            titlePrefix="Recurring Gatherings,"
            titleHighlight="Clinical Training & Gurukul"
            subtitle="Reserve your online meet, Sunday clinic training session, SwaGrama Darshan Visit, or monthly Residential Gurukul immersion."
            align="center"
            icon={Calendar}
          />

          <div className="space-y-6">
            {HEALERS_EVENTS.map((ev, idx) => {
              const reversed = idx % 2 === 1;
              return (
                <article
                  id={ev.id}
                  key={ev.id}
                  className="scroll-mt-32 group overflow-hidden rounded-3xl border border-[#C9A45C]/45 bg-white shadow-md hover:shadow-xl transition-shadow grid grid-cols-1 lg:grid-cols-12 items-stretch"
                >
                  <div
                    className={`lg:col-span-5 relative min-h-[16rem] sm:min-h-[20rem] overflow-hidden ${
                      reversed ? "lg:order-2" : "lg:order-1"
                    }`}
                  >
                    <img
                      src={ev.image}
                      alt={ev.imageAlt}
                      loading="lazy"
                      className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#071E14]/65 to-transparent"
                    />
                    <div className="absolute top-4 inset-x-4 flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-[#071E14]/90 border border-[#C9A45C]/60 px-2.5 sm:px-3 py-1 text-[9px] sm:text-[10px] 2xl:text-[11px] font-bold uppercase tracking-wider text-[#E8C581]">
                        {(() => {
                          const EvIcon =
                            EVENT_CATEGORY_ICON_MAP[ev.id] || Calendar;
                          return (
                            <EvIcon
                              aria-hidden="true"
                              className="h-3 w-3 sm:h-3.5 sm:w-3.5 shrink-0"
                            />
                          );
                        })()}
                        <span>{ev.category}</span>
                      </span>
                      <span className="rounded-full bg-[#C9A45C] px-2.5 sm:px-3 py-1 text-[11px] 2xl:text-xs font-bold text-[#071E14] shadow-sm">
                        {ev.feeLabel}
                      </span>
                    </div>
                    <div className="absolute bottom-4 inset-x-4 flex flex-wrap items-center gap-2 sm:gap-3 text-[11px] 2xl:text-xs font-semibold text-[#FAF5E8]">
                      <span className="inline-flex items-center gap-1.5 rounded-lg bg-[#071E14]/80 px-2.5 py-1">
                        <Calendar
                          aria-hidden="true"
                          className="h-3.5 w-3.5 text-[#E8C581]"
                        />
                        <span>{ev.schedule}</span>
                      </span>
                      <span className="inline-flex items-center gap-1.5 rounded-lg bg-[#071E14]/80 px-2.5 py-1">
                        <Clock
                          aria-hidden="true"
                          className="h-3.5 w-3.5 text-[#E8C581]"
                        />
                        <span>{ev.timing}</span>
                      </span>
                    </div>
                  </div>

                  <div
                    className={`lg:col-span-7 p-5 sm:p-6 lg:p-8 flex flex-col justify-between gap-5 ${
                      reversed ? "lg:order-1" : "lg:order-2"
                    }`}
                  >
                    <div className="space-y-4">
                      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#EDE5D5] pb-3">
                        <span className="text-[11px] 2xl:text-xs font-bold text-[#7A5628]">
                          {ev.audience}
                        </span>
                        {ev.tagline && (
                          <span className="rounded-md bg-[#FAF5E8] border border-[#C9A45C]/40 px-2.5 py-0.5 font-serif text-[11px] 2xl:text-xs italic text-[#0F3D26]">
                            {ev.tagline}
                          </span>
                        )}
                      </div>

                      <h3 className="font-serif text-lg sm:text-xl md:text-2xl lg:text-[1.65rem] 2xl:text-3xl font-bold text-[#0F3D26]">
                        {ev.title}
                      </h3>

                      <p className="text-xs sm:text-[13px] lg:text-sm 2xl:text-base text-[#0F3D26]/85 leading-relaxed">
                        {ev.summary}
                      </p>

                      {ev.flowNote && (
                        <p className="rounded-xl border border-[#C9A45C]/35 bg-[#FAF5E8] px-4 py-2.5 text-[11px] sm:text-xs 2xl:text-sm font-semibold text-[#0F3D26]">
                          {ev.flowNote}
                        </p>
                      )}

                      <div className="flex flex-wrap gap-1.5">
                        {ev.topics.map((topic) => (
                          <span
                            key={topic}
                            className="rounded-full border border-[#EDE5D5] bg-[#FDFBF7] px-2.5 sm:px-3 py-1 text-[11px] 2xl:text-xs font-medium text-[#0F3D26]"
                          >
                            {topic}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="pt-2 flex justify-center">
                      <button
                        type="button"
                        onClick={() => openEventCheckout(ev)}
                        className="min-h-[42px] sm:min-h-[44px] w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-[#0F3D26] px-5 sm:px-6 py-2.5 sm:py-3 text-xs sm:text-[13px] 2xl:text-sm font-bold text-[#FAF5E8] hover:bg-[#0B3326] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A45C] transition-colors cursor-pointer"
                      >
                        <span>{ev.cta}</span>
                        <ArrowRight
                          aria-hidden="true"
                          className="h-3.5 w-3.5 2xl:h-4 2xl:w-4 text-[#C9A45C]"
                        />
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section
        id="journey"
        className={`relative bg-[#FAF5E8] py-10 lg:py-14 ${SCROLL_OFFSET_CLASS}`}
      >
        <div className="mx-auto px-4 sm:px-8 lg:px-20 space-y-10">
          <SectionHeading
            eyebrow="YOUR GLOBALAYURX JOURNEY"
            titlePrefix="Digital Practice to"
            titleHighlight="Community Health"
            subtitle="Follow the complete progression from your first awareness session to collaborative community care."
            align="center"
            icon={Compass}
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {ROADMAP_PHASES.map((phase) => (
              <button
                key={phase.code}
                type="button"
                onClick={() => scrollToSection(phase.id)}
                className="group rounded-2xl border border-[#C9A45C]/45 bg-white px-4 py-3.5 text-left shadow-sm hover:border-[#0F3D26] hover:shadow-md transition-all cursor-pointer flex items-center justify-between gap-3"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span className="flex h-8 w-8 sm:h-9 sm:w-9 shrink-0 items-center justify-center rounded-xl bg-[#0F3D26] font-mono text-[11px] 2xl:text-xs font-bold text-[#E8C581] group-hover:bg-[#C9A45C] group-hover:text-[#071E14] transition-colors">
                    {phase.index}
                  </span>
                  <div className="min-w-0">
                    <p className="font-mono text-[9px] 2xl:text-[10px] font-bold uppercase tracking-wider text-[#7A5628]">
                      {phase.code} · {phase.stepSpan}
                    </p>
                    <p className="font-serif text-xs sm:text-[13px] 2xl:text-sm font-bold text-[#0F3D26] truncate">
                      {phase.title}
                    </p>
                  </div>
                </div>
                <ArrowRight
                  aria-hidden="true"
                  className="h-4 w-4 shrink-0 text-[#7A5628] group-hover:translate-x-0.5 transition-transform"
                />
              </button>
            ))}
          </div>

          <div className="relative pl-8 sm:pl-14 space-y-10">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-[13px] sm:left-[21px] top-4 bottom-6 w-[2px] bg-gradient-to-b from-[#0F3D26] via-[#C9A45C] to-[#0F3D26]/30"
            />

            {ROADMAP_PHASES.map((phase) => {
              const phaseSteps = GLOBALAYURX_JOURNEY_STEPS.slice(
                phase.range[0],
                phase.range[1],
              );
              return (
                <div
                  key={phase.code}
                  id={phase.id}
                  className="relative scroll-mt-28 space-y-5"
                >
                  <span
                    aria-hidden="true"
                    className="absolute -left-8 sm:-left-14 top-1 flex h-7 w-7 sm:h-11 sm:w-11 items-center justify-center rounded-full border-2 border-[#C9A45C] bg-[#0F3D26] font-mono text-[11px] sm:text-xs 2xl:text-sm font-bold text-[#E8C581] shadow-md"
                  >
                    {phase.index}
                  </span>

                  <div className="rounded-2xl border border-[#C9A45C]/45 bg-white px-4 sm:px-6 py-3.5 sm:py-5 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="rounded-full bg-[#0F3D26] px-2.5 sm:px-3 py-0.5 font-mono text-[9px] 2xl:text-[10px] font-bold uppercase tracking-[0.16em] sm:tracking-[0.2em] text-[#E8C581]">
                          {phase.code}
                        </span>
                        <span className="text-[11px] 2xl:text-xs font-bold uppercase tracking-wider text-[#7A5628]">
                          {phase.stepSpan}
                        </span>
                      </div>
                      <h3 className="mt-1.5 font-serif text-base sm:text-lg lg:text-xl 2xl:text-2xl font-bold text-[#0F3D26]">
                        {phase.title}
                      </h3>
                      <p className="mt-0.5 text-[11px] sm:text-xs 2xl:text-sm text-[#0F3D26]/80">
                        {phase.summary}
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                    {phaseSteps.map((step) => {
                      const media = JOURNEY_STEP_MEDIA[step.num];
                      return (
                        <button
                          key={step.num}
                          type="button"
                          onClick={() => scrollToSection(step.targetId)}
                          className="group overflow-hidden rounded-3xl border border-[#C9A45C]/45 bg-white text-left shadow-sm hover:border-[#0F3D26] hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A45C] transition-all cursor-pointer flex flex-col justify-between"
                        >
                          <div>
                            <div className="relative aspect-[16/10] overflow-hidden border-b border-[#EDE5D5] bg-[#071E14]">
                              <img
                                src={media.image}
                                alt={media.alt}
                                loading="lazy"
                                className={`h-full w-full object-cover ${media.objectPos} transition-transform duration-500 group-hover:scale-105`}
                              />
                            </div>

                            <div className="p-4 sm:p-5 space-y-2">
                              <h4 className="font-serif text-sm sm:text-base 2xl:text-lg font-bold text-[#0F3D26] leading-snug group-hover:text-[#0B3326]">
                                {step.action}
                              </h4>
                              <p className="inline-flex items-center gap-1.5 rounded-lg border border-[#EDE5D5] bg-[#FAF5E8] px-2.5 py-1 text-[11px] 2xl:text-xs font-semibold text-[#7A5628]">
                                {(() => {
                                  const StepOutcomeIcon =
                                    JOURNEY_STEP_ICON_MAP[step.num] || Compass;
                                  return (
                                    <StepOutcomeIcon
                                      aria-hidden="true"
                                      className="h-3.5 w-3.5 shrink-0 text-[#0F3D26]"
                                    />
                                  );
                                })()}
                                <span>{step.outcome}</span>
                              </p>
                            </div>
                          </div>

                          <div className="px-4 sm:px-5 pb-3.5 sm:pb-4 pt-2 border-t border-[#EDE5D5] flex items-center justify-between text-[11px] 2xl:text-xs font-bold text-[#0F3D26]">
                            <span>Explore Step {step.num}</span>
                            <ArrowRight
                              aria-hidden="true"
                              className="h-3.5 w-3.5 2xl:h-4 2xl:w-4 text-[#C9A45C] group-hover:translate-x-1 transition-transform"
                            />
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>

          <div className="overflow-hidden rounded-3xl border-2 border-[#C9A45C]/70 bg-[#071E14] text-[#FAF5E8] shadow-2xl grid grid-cols-1 lg:grid-cols-12 items-stretch">
            <div className="lg:col-span-5 relative min-h-[18rem]">
              <img
                src={imgMountainHorizon}
                alt="Sunrise contemplation overlooking misty green mountain sanctuary"
                loading="lazy"
                className="h-full w-full object-cover object-center"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-[#071E14]/85 to-transparent hidden lg:block"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#071E14]/85 to-transparent lg:hidden"
              />
            </div>

            <div className="lg:col-span-7 p-6 sm:p-8 lg:p-10 2xl:p-12 flex flex-col justify-center space-y-5">
              <div className="inline-flex items-center gap-2 text-[10px] sm:text-[11px] 2xl:text-xs font-bold uppercase tracking-[0.18em] sm:tracking-[0.22em] text-[#E8C581]">
                <HeartHandshake
                  aria-hidden="true"
                  className="h-3.5 w-3.5 2xl:h-4 2xl:w-4 shrink-0 text-[#C9A45C]"
                />
                <span>
                  Patient Care → Clinical Learning → Root Healer → Community
                  Health
                </span>
              </div>

              <h2 className="font-serif text-lg sm:text-xl md:text-2xl lg:text-3xl xl:text-[2rem] 2xl:text-4xl font-bold text-[#FAF5E8]">
                One Universe • One Wellness • One Mission
              </h2>

              <p className="text-xs sm:text-[13px] lg:text-sm 2xl:text-base text-[#FAF5E8]/85 leading-relaxed ">
                Begin with AyurMitra HealOS for your clinic or hospital, join
                Sunday Clinical Training, walk SwaGrama Darshan Visit, or become
                a GlobalAyurX Life Member.
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-2.5 sm:gap-3">
                <button
                  type="button"
                  onClick={() => openHealOSCheckout(selectedPlan, true)}
                  className="min-h-[42px] sm:min-h-[44px] inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#C9A45C] to-[#E8C581] px-4 sm:px-6 py-2.5 sm:py-3 text-[11px] sm:text-xs 2xl:text-sm font-bold text-[#071E14] shadow-lg hover:brightness-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white transition cursor-pointer"
                >
                  <span>Get HealOS</span>
                  <ArrowRight
                    aria-hidden="true"
                    className="h-3.5 w-3.5 2xl:h-4 2xl:w-4"
                  />
                </button>
                <button
                  type="button"
                  onClick={() => openEventCheckout(HEALERS_EVENTS[1])}
                  className="min-h-[42px] sm:min-h-[44px] inline-flex items-center gap-2 rounded-xl border border-[#C9A45C]/60 bg-white/10 px-4 sm:px-5 py-2.5 sm:py-3 text-[11px] sm:text-xs 2xl:text-sm font-semibold text-[#FAF5E8] hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A45C] transition-colors cursor-pointer"
                >
                  <span>Join Clinical Training</span>
                </button>
                <button
                  type="button"
                  onClick={() => openEventCheckout(HEALERS_EVENTS[2])}
                  className="min-h-[42px] sm:min-h-[44px] inline-flex items-center gap-2 rounded-xl border border-[#C9A45C]/60 bg-white/10 px-4 sm:px-5 py-2.5 sm:py-3 text-[11px] sm:text-xs 2xl:text-sm font-semibold text-[#FAF5E8] hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A45C] transition-colors cursor-pointer"
                >
                  <span>Book Darshan Visit</span>
                </button>
                <button
                  type="button"
                  onClick={() => openMembershipCheckout()}
                  className="min-h-[42px] sm:min-h-[44px] inline-flex items-center gap-2 rounded-xl border border-white/30 bg-black/30 px-4 sm:px-5 py-2.5 sm:py-3 text-[11px] sm:text-xs 2xl:text-sm font-semibold text-[#E8C581] hover:border-[#C9A45C] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A45C] transition-colors cursor-pointer"
                >
                  <span>Take Life Membership</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <HealOSOnboardingModal
        open={activeModal.kind === "healos"}
        onClose={closeActiveModal}
        initialPlanId={activeModal.planId}
        initialExtraUsers={activeModal.extraUsers}
        initialDiscipline={activeModal.discipline}
        initialSetupFormat={activeModal.setupFormat}
      />

      <GlobalAyurXMembershipModal
        open={activeModal.kind === "membership"}
        onClose={closeActiveModal}
        initialFocusTrack={activeModal.focusTrack}
      />

      <GlobalAyurXGatheringModal
        open={activeModal.kind === "gathering"}
        onClose={closeActiveModal}
        initialEventId={activeModal.eventId}
        contextTag={activeModal.contextTag}
      />

      <SwagramaImmersionModal
        open={activeModal.kind === "immersion"}
        onClose={closeActiveModal}
        initialProgrammeId={activeModal.eventId}
      />
    </main>
  );
}
