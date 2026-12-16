import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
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
  CalendarDays,
  CheckCircle2,
  ClipboardCheck,
  ClipboardList,
  ClipboardPlus,
  ClipboardSignature,
  Clock,
  Compass,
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
  Network,
  Pill,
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
import { useEffect, useState } from "react";
import imgHospitalCampusVeranda from "../../../assets/images/v4-healers/healers-hospital-campus-veranda.jpg";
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
import imgIntroCampusVeranda from "../../../assets/images/v4-healers/healers-intro-campus-veranda.jpg";
import imgHospitalCampusAerial from "../../../assets/images/v4-healers/healers-hospital-campus-aerial.jpg";
import imgMembershipPavilion from "../../../assets/images/v2/membership-sanctuary-hero.jpg";
import imgWellnessCompanion from "../../../assets/images/v2/user-dashboard-wellness.jpg";
import imgStep01OnlineMeet from "../../../assets/images/v4-healers/healers-journey-step-01.jpg";
import imgStep02CaseSheet from "../../../assets/images/v4-healers/healers-journey-step-02.jpg";
import imgStep03ClinicalTrain from "../../../assets/images/v4-healers/healers-journey-step-03.jpg";
import imgStep04PatientCamp from "../../../assets/images/v4-healers/healers-journey-step-04.jpg";
import imgSystemAyurvedaNadi from "../../../assets/images/v4-healers/healers-system-ayurveda-nadi.jpg";
import imgLivingTable from "../../../assets/images/v4-movement/ayurmitra-living-table.jpg";
import imgDarshanWalk from "../../../assets/images/v4-movement/darshan-village-gather.jpg";
import imgSanctuaryDawn from "../../../assets/images/v4-movement/hero-sanctuary-dawn.jpg";
import imgVaidyaDoorway from "../../../assets/images/v4-movement/opd-vaidya-sanctuary.jpg";
import imgAyurvedaDispensary from "../../../assets/images/v4-movement/phase-1-self-discovery.jpg";
import imgPanchakarmaSession from "../../../assets/images/v4-movement/phase-3-healing.jpg";
import imgCommunityFamily from "../../../assets/images/v4-movement/phase-4-centenarian-living.jpg";
import imgDoctorConsultModern from "../../../assets/images/v4-movement/roadmap-step-04-care.jpg";
import imgCasePaperChecklist from "../../../assets/images/v4-movement/roadmap-step-06-followup.jpg";
import imgStep06NaturalLiving from "../../../assets/images/v4-movement/roadmap-step-07-natural-living.jpg";
import imgStep07GurukulAcademy from "../../../assets/images/v4-movement/roadmap-step-09-academy.jpg";
import { useLenis } from "../../../components/common/SmoothScroll";
import {
  ADDITIONAL_USER_RATE,
  AYURMITRA_PATIENT_APP,
  FEATURES_SHOWCASE_MEDIA,
  FOUNDERS_PLANS,
  GLOBALAYURX_LIFE_MEMBERSHIP,
  GLOBALAYURX_PILLARS,
  HEALER_COCKPIT_FLOW,
  HEALERS_EVENTS,
  HEALOS_INTRO_HIGHLIGHT,
  HERO_DATA,
  HOSPITAL_WORKFLOW_DATA,
  MEDICAL_SYSTEMS,
  PATIENT_DESK_FLOW,
  PLATFORM_MODULE_DETAILS,
  SOFTWARE_REQUIREMENT_GROUPS,
} from "./healersData";
import {
  AyurvedaMortarIcon,
  HomeoDropIcon,
  PranayamaBreathIcon,
  PrescriptionRxIcon,
  ShirodharaIcon,
  YogaLotusIcon,
} from "./HealersIcons";
import {
  GlobalAyurXGatheringModal,
  GlobalAyurXMembershipModal,
  HealOSOnboardingModal,
  SwagramaImmersionModal,
} from "./modals";
import CommonButton from "../../../components/common/buttons/CommonButton";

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
    image: imgSystemAyurvedaNadi,
    alt: "Ayurveda Vaidya performing traditional Nadi Pariksha pulse diagnosis",
    objectPos: "object-center",
    fit: "contain",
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
    shortLabel: "Intake",
    title: "Guided Pre-Visit Intake",
    detail: "Patient completes confidential self-check before arrival",
    image: imgMuktikhelaWelcome,
    alt: "AyurMitra Muktikhela welcome and confidential pre-visit intake screen",
  },
  {
    id: "options",
    shortLabel: "Prompts",
    title: "Interactive Health Prompts",
    detail: "Simple tap-based vitals & daily habit check-ins",
    image: imgMuktikhelaOptions,
    alt: "AyurMitra Muktikhela guided health assessment options screen",
  },
  {
    id: "scorecard",
    shortLabel: "Scorecard",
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
  const [selectedModuleId, setSelectedModuleId] = useState(
    PLATFORM_MODULE_DETAILS[0].id,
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

  const activeModule =
    PLATFORM_MODULE_DETAILS.find((item) => item.id === selectedModuleId) ||
    PLATFORM_MODULE_DETAILS[0];

  const activeAppStep =
    MUKTIKHELA_APP_STEPS.find((step) => step.id === activeAppStepId) ||
    MUKTIKHELA_APP_STEPS[2];

  const selectedPlan =
    FOUNDERS_PLANS.find((plan) => plan.id === selectedPlanId) ||
    FOUNDERS_PLANS[3];

  const continuationPlans = FOUNDERS_PLANS.slice(1);

  const renderPillarCard = (pillar, isLastFull = false) => {
    const pillarVisual =
      PILLAR_VISUALS[pillar.id] || PILLAR_VISUALS["root-healer"];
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
                    PILLAR_DISCIPLINE_ICON_MAP[disc.name] || Stethoscope;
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
              onClick={() => handlePillarAction(pillar.actionKey, pillar.title)}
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
  };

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
        className={`relative w-full min-h-[calc(100vh-4rem)] sm:min-h-[calc(100vh-4.5rem)] flex flex-col justify-center overflow-hidden bg-[#061810] text-[#FAF5E8] ${SCROLL_OFFSET_CLASS}`}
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
          className="hidden lg:block pointer-events-none absolute inset-y-0 left-0 lg:w-[58%] bg-gradient-to-r from-[#061810]/90 via-[#061810]/55 to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#061810]/60 via-[#061810]/15 to-transparent"
        />

        <div className="relative z-10 mx-auto w-full flex-1 flex flex-col justify-center lg:items-start px-4 sm:px-8 lg:px-20 py-6 sm:py-8 lg:py-12 gap-5 sm:gap-6">
          <div className="lg:hidden w-full relative overflow-hidden rounded-2xl border border-[#C9A45C]/45 bg-[#061810] shadow-xl h-52 sm:h-64 md:h-72">
            <img
              src={HERO_DATA.heroMobileImage}
              alt={HERO_DATA.heroAlt}
              className="h-full w-full object-cover object-[center_28%]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#061810]/80 to-transparent"
            />
          </div>

          <div className="w-full lg:max-w-[45.5rem] bg-[#061810]/60  p-5 sm:p-6 backdrop-blur-sm lg:bg-transparent lg:border-0 lg:p-0 lg:backdrop-blur-none lg:rounded-none text-left space-y-3 sm:space-y-4">
            <motion.h1
              initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.05 }}
              className="font-serif text-2xl sm:text-3xl md:text-[2.25rem] lg:text-[2.6rem] xl:text-[3rem] 2xl:text-[3.25rem] font-bold leading-[1.08] 2xl:leading-[1.06] tracking-tight"
            >
              <span className="block text-[#FAF5E8]">
                {HERO_DATA.headlinePrimary}
              </span>
              <span className="block mt-1 bg-gradient-to-r from-[#FAF0D7] via-[#E8C581] to-[#C9A45C] bg-clip-text text-transparent italic pr-2">
                {HERO_DATA.headlineSecondary}
              </span>
            </motion.h1>

            <p className="lg:max-w-lg xl:max-w-xl font-serif text-xs sm:text-sm md:text-base lg:text-[17px] 2xl:text-lg font-medium text-[#E8C581]/95 leading-snug">
              {HERO_DATA.subheadline}
            </p>

            <p className="lg:max-w-md xl:max-w-lg text-[11px] sm:text-xs lg:text-[13px] 2xl:text-sm text-[#FAF5E8]/85 leading-relaxed">
              {HERO_DATA.description}
            </p>

            <div className="flex flex-wrap items-center gap-2.5 sm:gap-3 pt-1.5 sm:pt-2">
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
        </div>
      </section>

      <section
        id="features"
        className={`relative overflow-hidden border-b border-[#C9A45C]/30 bg-[#FAF5E8] py-7 lg:py-10  ${SCROLL_OFFSET_CLASS}`}
      >
        <div className=" mx-auto px-4 sm:px-8 lg:px-20 space-y-12">
          <SectionHeading
            eyebrow="FEATURES & ECOSYSTEM ARCHITECTURE"
            titlePrefix="Total Digital Ecosystem &"
            titleHighlight="Clinical Architecture"
            subtitle="Everything needed to connect patient discovery, self-analysis, EHR consultations, therapies, hospital IPD, e-commerce, Gurukul LMS and marketing in one system."
            icon={Layers}
          />
          <motion.div
            {...revealMotion()}
            className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-7 items-stretch"
          >
            <div className="lg:col-span-6 flex flex-col gap-4 sm:gap-5">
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
              <div className="relative flex-1 overflow-hidden rounded-2xl border border-[#C9A45C]/55 bg-[#071E14] shadow-xl aspect-[4/3] sm:aspect-[16/10] lg:aspect-auto lg:min-h-[19rem]">
                <img
                  src={FEATURES_SHOWCASE_MEDIA.image}
                  alt={FEATURES_SHOWCASE_MEDIA.imageAlt}
                  loading="lazy"
                  className="h-full w-full object-cover object-center"
                />
              </div>
            </div>

            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 lg:grid-rows-2 gap-4 sm:gap-5">
              <div className="relative overflow-hidden rounded-2xl border border-[#C9A45C]/45 bg-[#071E14] shadow-lg aspect-[16/9] lg:aspect-auto lg:h-full lg:min-h-[13.5rem]">
                <img
                  src={FEATURES_SHOWCASE_MEDIA.patientJourneyImage}
                  alt={FEATURES_SHOWCASE_MEDIA.patientJourneyAlt}
                  loading="lazy"
                  className="h-full w-full object-cover object-center"
                />
              </div>
              <div className="relative overflow-hidden rounded-2xl border border-[#C9A45C]/45 bg-[#071E14] shadow-lg aspect-[16/9] lg:aspect-auto lg:h-full lg:min-h-[13.5rem]">
                <img
                  src={FEATURES_SHOWCASE_MEDIA.connectedEcosystemImage}
                  alt={FEATURES_SHOWCASE_MEDIA.connectedEcosystemAlt}
                  loading="lazy"
                  className="h-full w-full object-cover object-center"
                />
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
                <div className="relative h-64 sm:h-80 lg:h-[24rem] overflow-hidden border-b border-[#C9A45C]/30 bg-[#071E14]">
                  {activeSystemVisual.fit === "contain" && (
                    <img
                      src={activeSystemVisual.image}
                      alt=""
                      aria-hidden="true"
                      loading="lazy"
                      className="pointer-events-none absolute inset-0 h-full w-full object-cover scale-110 blur-2xl opacity-45"
                    />
                  )}
                  <img
                    src={activeSystemVisual.image}
                    alt={activeSystemVisual.alt}
                    loading="lazy"
                    className={`relative z-10 h-full w-full ${
                      activeSystemVisual.fit === "contain"
                        ? "object-contain"
                        : "object-cover"
                    } ${
                      activeSystemVisual.objectPos || "object-center"
                    } transition-opacity duration-300`}
                  />
                  <span className="absolute z-20 top-4 left-4 rounded-full border border-[#C9A45C]/70 bg-[#071E14]/90 backdrop-blur-sm px-3 py-1 text-[9px] sm:text-[10px] 2xl:text-[11px] font-bold uppercase tracking-wider text-[#E8C581] shadow-md">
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

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-7 items-stretch">
            {SOFTWARE_REQUIREMENT_GROUPS.map((group, idx) => {
              const GroupIcon =
                SOFTWARE_GROUP_ICON_MAP[group.id] || ClipboardCheck;
              return (
                <motion.article
                  key={group.id}
                  initial={
                    shouldReduceMotion
                      ? false
                      : { opacity: 0, y: 28, scale: 0.98 }
                  }
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    duration: 0.6,
                    delay: idx * 0.12,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  whileHover={
                    shouldReduceMotion
                      ? undefined
                      : {
                          y: -8,
                          transition: {
                            type: "spring",
                            stiffness: 300,
                            damping: 22,
                          },
                        }
                  }
                  className="group relative rounded-3xl border border-[#C9A45C]/45 bg-gradient-to-b from-white via-[#FDFBF7] to-[#F7F1E4] shadow-[0_12px_34px_-14px_rgba(7,30,20,0.14)] hover:border-[#C9A45C] hover:shadow-[0_26px_54px_-18px_rgba(7,30,20,0.24)] transition-[border-color,box-shadow] duration-300 overflow-hidden flex flex-col"
                >
                  <div
                    aria-hidden="true"
                    className="h-[3px] w-full bg-gradient-to-r from-[#0F3D26] via-[#C9A45C] to-[#0F3D26] opacity-75 group-hover:opacity-100 transition-opacity duration-300"
                  />

                  <div className="p-3 pb-0">
                    <div className="relative aspect-[16/9] w-full overflow-hidden rounded-2xl border border-[#C9A45C]/35 bg-[#071E14] shadow-inner">
                      <img
                        src={group.image}
                        alt={group.imageAlt}
                        loading="lazy"
                        className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#071E14]/80 via-[#071E14]/25 to-transparent"
                      />
                    </div>
                  </div>

                  <div className="relative px-5 sm:px-6 pt-0 pb-5 sm:pb-6 flex-1 flex flex-col">
                    <motion.span
                      initial={
                        shouldReduceMotion ? false : { opacity: 0, scale: 0.8 }
                      }
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true, amount: 0.2 }}
                      transition={{
                        type: "spring",
                        stiffness: 280,
                        damping: 20,
                        delay: idx * 0.12 + 0.14,
                      }}
                      className="-mt-6 mb-3.5 relative z-10 inline-flex h-12 w-12 items-center justify-center rounded-2xl border-2 border-[#FDFBF7] bg-gradient-to-br from-[#144B30] via-[#0F3D26] to-[#071E14] text-[#E8C581] ring-1 ring-[#C9A45C]/55 shadow-[0_10px_22px_-6px_rgba(7,30,20,0.45)] transition-transform duration-300 group-hover:scale-105 group-hover:-rotate-3"
                    >
                      <GroupIcon aria-hidden="true" className="h-5 w-5" />
                    </motion.span>

                    <div className="space-y-1.5 lg:min-h-[5.5rem]">
                      <h3 className="font-serif text-lg sm:text-[1.2rem] xl:text-[1.3rem] 2xl:text-[1.4rem] font-bold leading-snug tracking-tight text-[#0F3D26]">
                        {group.title}
                      </h3>

                      <p className="text-xs 2xl:text-[13px] leading-relaxed text-[#0F3D26]/75">
                        {group.subtitle}
                      </p>
                    </div>

                    <div
                      aria-hidden="true"
                      className="relative my-4 h-px w-full overflow-hidden bg-[#E6DAC3]"
                    >
                      <span className="block h-full w-14 bg-gradient-to-r from-[#C9A45C] via-[#E8C581] to-[#C9A45C]/40 transition-all duration-500 ease-out group-hover:w-full" />
                    </div>

                    <div className="flex-1 flex flex-col">
                      <p className="mb-2.5 text-[9px] sm:text-[10px] font-bold uppercase tracking-[0.2em] text-[#8B6534]">
                        Core Capabilities
                      </p>

                      <div className="flex flex-wrap gap-1.5 content-start">
                        {group.items.map((item, itemIdx) => (
                          <motion.span
                            key={item}
                            initial={
                              shouldReduceMotion ? false : { opacity: 0, y: 8 }
                            }
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: 0.1 }}
                            transition={{
                              duration: 0.3,
                              delay: idx * 0.1 + 0.16 + itemIdx * 0.025,
                              ease: [0.22, 1, 0.36, 1],
                            }}
                            whileHover={
                              shouldReduceMotion
                                ? undefined
                                : {
                                    y: -2,
                                    transition: {
                                      type: "spring",
                                      stiffness: 400,
                                      damping: 22,
                                    },
                                  }
                            }
                            className="inline-flex items-center gap-1.5 rounded-lg border border-[#E5D8BF] bg-white/90 px-2.5 py-1 text-[10px] sm:text-[11px] 2xl:text-xs font-semibold text-[#0F3D26] shadow-[0_1px_2px_rgba(7,30,20,0.04)] hover:border-[#0F3D26] hover:bg-[#0F3D26] hover:text-[#FAF5E8] transition-colors duration-200 cursor-default"
                          >
                            <span
                              aria-hidden="true"
                              className="h-1.5 w-1.5 rounded-full bg-[#C9A45C] shrink-0"
                            />
                            <span>{item}</span>
                          </motion.span>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>

          <div className="rounded-3xl border border-[#C9A45C]/55 bg-[#071E14] p-5 sm:p-8 text-[#FAF5E8] shadow-2xl space-y-6">
            <div className="flex flex-col gap-3 border-b border-white/10 pb-5">
              <div>
                <p className="text-[9px] sm:text-[10px] 2xl:text-[11px] font-bold uppercase tracking-[0.2em] sm:tracking-[0.24em] text-[#E8C581]">
                  ALL INTEGRATED ECOSYSTEM MODULES
                </p>
                <h3 className="mt-1.5 font-serif text-lg sm:text-xl md:text-2xl lg:text-[1.65rem] 2xl:text-3xl font-bold leading-tight text-[#FAF5E8]">
                  Complete HealOS{" "}
                  <span className="gradient-heading-dark italic">
                    Ecosystem Modules
                  </span>
                </h3>
              </div>
              <p className="text-[11px] sm:text-xs 2xl:text-sm text-[#FAF5E8]/85 leading-relaxed">
                Every clinical, operational, learning, and digital growth
                workflow in one connected platform. Select any module below:
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
              <div
                role="tablist"
                aria-label="Integrated HealOS ecosystem modules"
                className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2"
              >
                {PLATFORM_MODULE_DETAILS.map((mod) => {
                  const selected = mod.id === activeModule.id;
                  const ModRowIcon =
                    PLATFORM_MODULE_ICON_MAP[mod.name] || CheckCircle2;
                  return (
                    <button
                      key={mod.id}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      onClick={() => setSelectedModuleId(mod.id)}
                      className={`w-full rounded-xl px-3.5 sm:px-4 py-2 sm:py-2.5 text-left text-[11px] sm:text-xs 2xl:text-sm font-semibold transition-all cursor-pointer flex items-center justify-between gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A45C] ${
                        selected
                          ? "bg-[#C9A45C] text-[#071E14] font-bold shadow-md"
                          : "border border-white/10 bg-white/5 text-[#FAF5E8]/90 hover:border-[#C9A45C]/50 hover:bg-white/10"
                      }`}
                    >
                      <span className="flex items-center gap-2 sm:gap-2.5 min-w-0">
                        <ModRowIcon
                          aria-hidden="true"
                          className={`h-3.5 w-3.5 sm:h-4 sm:w-4 shrink-0 ${
                            selected ? "text-[#071E14]" : "text-[#C9A45C]"
                          }`}
                        />

                        <span className="leading-snug">{mod.name}</span>
                      </span>
                      <ArrowRight
                        aria-hidden="true"
                        className={`h-3.5 w-3.5 shrink-0 ${
                          selected ? "text-[#071E14]" : "text-[#C9A45C]/60"
                        }`}
                      />
                    </button>
                  );
                })}
              </div>

              <div
                role="tabpanel"
                aria-label={activeModule.heading}
                className="lg:col-span-7 overflow-hidden rounded-2xl border border-[#C9A45C]/45 bg-[#0B3326] flex flex-col justify-between"
              >
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeModule.id}
                    initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={
                      shouldReduceMotion ? undefined : { opacity: 0, y: -8 }
                    }
                    transition={{
                      duration: 0.3,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="flex-1 flex flex-col justify-between"
                  >
                    <div className="relative h-64 sm:h-80 lg:h-[23rem] overflow-hidden border-b border-[#C9A45C]/30 bg-[#071E14]">
                      <img
                        src={activeModule.image}
                        alt={activeModule.imageAlt}
                        loading="lazy"
                        className="h-full w-full object-cover object-center"
                      />
                    </div>

                    <div className="p-5 sm:p-6 space-y-3">
                      <div className="flex items-start justify-between gap-3">
                        <h4 className="font-serif text-base sm:text-lg lg:text-xl 2xl:text-2xl font-bold leading-snug text-[#FAF5E8]">
                          {activeModule.heading}
                        </h4>
                        {(() => {
                          const ActiveModIcon =
                            PLATFORM_MODULE_ICON_MAP[activeModule.name] ||
                            Layers;
                          return (
                            <ActiveModIcon
                              aria-hidden="true"
                              className="mt-1 h-4 w-4 sm:h-5 sm:w-5 shrink-0 text-[#C9A45C]"
                            />
                          );
                        })()}
                      </div>
                      <p className="text-xs sm:text-[13px] lg:text-sm 2xl:text-base text-[#FAF5E8]/85 leading-relaxed">
                        {activeModule.summary}
                      </p>
                      <p className="pt-3 border-t border-white/10 text-[11px] sm:text-xs 2xl:text-sm text-[#E8C581]/90 leading-relaxed">
                        {activeModule.detail}
                      </p>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        id="clinical-flow"
        aria-label="AyurMitra Patient Experience"
        className={`relative bg-[#FDFBF7] border-b border-[#C9A45C]/30 py-8 sm:py-12 ${SCROLL_OFFSET_CLASS}`}
      >
        <div className="mx-auto px-4 sm:px-8 lg:px-20 space-y-10">
          <div className="grid grid-cols-1 gap-6 items-end">
            <div className="lg:col-span-7">
              <SectionHeading
                eyebrow="AYURMITRA PATIENT EXPERIENCE"
                titlePrefix="One Connected Patient &"
                titleHighlight="Wellness Journey"
                subtitle="See how Front Desk intake and the AyurMitra Patient App (Muktikhela) connect every step before and between doctor consultations."
                icon={Route}
              />
            </div>
          </div>

          <article className="overflow-hidden rounded-3xl border border-[#C9A45C]/50 bg-white shadow-lg grid grid-cols-1 lg:grid-cols-12 items-stretch">
            <div className="lg:col-span-5 flex flex-col gap-3 p-4 bg-[#FDFBF7]">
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
                  <span>Before Your Visit</span>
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
                        <span className="block text-[10px] 2xl:text-[11px] font-bold">
                          {step.shortLabel}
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
                      <span>Companion App</span>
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
                      {group.items.map((feature) => {
                        const FeatureIcon =
                          PATIENT_APP_FEATURE_ICON_MAP[feature] || Activity;
                        return (
                          <li
                            key={feature}
                            className="flex items-center justify-between gap-2 text-[11px] 2xl:text-xs text-[#FAF5E8]/90"
                          >
                            <span className="flex items-center gap-2">
                              <span
                                aria-hidden="true"
                                className="h-1.5 w-1.5 rounded-full bg-[#C9A45C] shrink-0"
                              />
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
                <h2 className="font-serif text-lg sm:text-xl md:text-2xl lg:text-3xl xl:text-[2rem] 2xl:text-4xl font-bold leading-tight text-[#FAF5E8]">
                  {HOSPITAL_WORKFLOW_DATA.title}
                </h2>
              </div>
              <p className="lg:col-span-5 text-xs sm:text-[13px] lg:text-sm  text-[#FAF5E8]/85 leading-relaxed">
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
                  src={imgHospitalCampusAerial}
                  alt="Aerial view of holistic eco-hospital campus, medicinal gardens, and stepped well"
                  loading="lazy"
                  className="h-full w-full object-cover object-center"
                />
              </div>
              <div className="lg:col-span-3 overflow-hidden rounded-3xl border border-[#C9A45C]/45 h-64 sm:h-80">
                <img
                  src={imgHospitalCampusVeranda}
                  alt="Shaded terracotta-roofed courtyard veranda, arched brick staircase, and goshala corridor"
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
        </div>
      </section>

      <section
        id="pricing"
        className={`relative bg-[#FDFBF7] border-b border-[#C9A45C]/30 py-8 lg:py-12 ${SCROLL_OFFSET_CLASS}`}
      >
        <div className="mx-auto px-4 sm:px-8 lg:px-20 space-y-8">
          <SectionHeading
            eyebrow="FOUNDERS' EARLY BIRD PRICING · LIMITED TO THE FIRST 100 SETUPS"
            titlePrefix="Start Small. Save More."
            titleHighlight="Stay Longer. Grow Bigger."
            subtitle="Every plan gives your entire clinic full access, team training, and 17 staff seats from Day One. Pick only the 3-month intro pilot—or add a longer cycle now to lock lower monthly costs for 6 years."
            align="center"
            icon={Award}
          />

          <div className="overflow-hidden rounded-3xl border border-[#C9A45C]/55 bg-gradient-to-r from-[#071E14] via-[#0B3326] to-[#071E14] text-[#FAF5E8] shadow-xl grid grid-cols-1 lg:grid-cols-12 items-stretch">
            <div className="lg:col-span-3 relative min-h-[11rem]">
              <img
                src={imgIntroCampusVeranda}
                alt="Red-brick Ayurvedic clinic building and shaded courtyard veranda surrounded by greenery"
                loading="lazy"
                className="h-full w-full object-cover object-center"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 right-0 w-10 bg-gradient-to-l from-[#071E14]/50 to-transparent hidden lg:block"
              />
            </div>

            <div className="lg:col-span-6 p-5 lg:p-6 flex flex-col justify-center space-y-2">
              <h3 className="font-serif text-base sm:text-lg lg:text-xl 2xl:text-2xl font-bold text-[#FAF5E8] leading-snug">
                {HEALOS_INTRO_HIGHLIGHT.title}
              </h3>
              <p className="text-[11px] sm:text-xs 2xl:text-[13px] text-[#FAF5E8]/85 leading-relaxed">
                {HEALOS_INTRO_HIGHLIGHT.summary}{" "}
                <span className="text-[#E8C581]">
                  {HEALOS_INTRO_HIGHLIGHT.supportLine}
                </span>
              </p>
            </div>

            <div className="lg:col-span-3 border-t lg:border-t-0 lg:border-l border-[#C9A45C]/30 bg-white/[0.04] p-5 lg:p-6 flex flex-col justify-center items-center text-center space-y-2">
              <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#E8C581]">
                {HEALOS_INTRO_HIGHLIGHT.period}
              </p>
              <div className="font-serif text-2xl sm:text-3xl font-bold text-[#C9A45C] leading-none">
                {HEALOS_INTRO_HIGHLIGHT.introPrice}
              </div>
              <p className="text-[11px] sm:text-xs font-semibold text-[#FAF5E8]/90">
                {HEALOS_INTRO_HIGHLIGHT.monthlyEquiv}
              </p>
              <button
                type="button"
                onClick={() => openHealOSCheckout(FOUNDERS_PLANS[0], false)}
                className="mt-1 min-h-[40px] w-full whitespace-nowrap inline-flex items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-[#C9A45C] to-[#E8C581] px-4 py-2 text-[11px] sm:text-xs font-bold text-[#071E14] shadow-md hover:brightness-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white transition cursor-pointer"
              >
                <span>Start Onboarding (₹3,000)</span>
                <ArrowRight
                  aria-hidden="true"
                  className="h-3.5 w-3.5 shrink-0"
                />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 lg:gap-5 items-stretch">
            {continuationPlans.map((plan, idx) => {
              const isSelected = plan.id === selectedPlan.id;
              const isFeatured = Boolean(plan.highlight);
              const PlanIcon = PLAN_ICON_MAP[plan.id] || Award;
              return (
                <motion.div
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
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    duration: 0.45,
                    delay: idx * 0.08,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  whileHover={
                    shouldReduceMotion
                      ? undefined
                      : {
                          y: -5,
                          transition: {
                            type: "spring",
                            stiffness: 320,
                            damping: 24,
                          },
                        }
                  }
                  className={`group relative overflow-hidden rounded-3xl border bg-gradient-to-b from-white via-[#FDFBF7] to-[#F7F1E4] text-[#0F3D26] flex flex-col justify-between transition-[border-color,box-shadow] duration-300 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A45C] ${
                    isSelected
                      ? "border-[#0F3D26] ring-2 ring-[#C9A45C]/65 shadow-[0_20px_44px_-16px_rgba(7,30,20,0.22)]"
                      : "border-[#C9A45C]/45 shadow-[0_10px_28px_-14px_rgba(7,30,20,0.12)] hover:border-[#C9A45C] hover:shadow-[0_20px_40px_-16px_rgba(7,30,20,0.18)]"
                  }`}
                >
                  <div
                    aria-hidden="true"
                    className={`h-[3px] w-full ${
                      isSelected || isFeatured
                        ? "bg-gradient-to-r from-[#0F3D26] via-[#C9A45C] to-[#0F3D26]"
                        : "bg-gradient-to-r from-[#C9A45C]/40 via-[#C9A45C] to-[#C9A45C]/40 opacity-75 group-hover:opacity-100"
                    }`}
                  />

                  <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between gap-4">
                    <div className="space-y-3">
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[9px] font-bold uppercase tracking-wider ${
                            isFeatured
                              ? "bg-[#C9A45C]/25 border border-[#C9A45C]/60 text-[#5B3D16]"
                              : "bg-[#E6EFEA] border border-[#0F3D26]/10 text-[#0F3D26]"
                          }`}
                        >
                          <PlanIcon
                            aria-hidden="true"
                            className="h-3 w-3 shrink-0"
                          />
                          <span>{plan.badge}</span>
                        </span>
                        {isSelected && (
                          <span className="inline-flex items-center gap-1 rounded-full bg-[#0F3D26] px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider text-[#E8C581]">
                            <CheckCircle2
                              aria-hidden="true"
                              className="h-2.5 w-2.5"
                            />
                            <span>Selected</span>
                          </span>
                        )}
                      </div>

                      <div>
                        <h3 className="font-serif text-lg sm:text-xl font-bold leading-tight text-[#0F3D26]">
                          {plan.name}
                        </h3>
                        <span className="mt-0.5 inline-block text-[10px] sm:text-[11px] font-bold text-[#7A5628]">
                          {plan.coverage} Coverage
                        </span>
                      </div>

                      <div className="flex items-baseline gap-2 border-b border-[#E6DAC3] pb-3">
                        <span className="font-serif text-2xl sm:text-[1.65rem] font-bold text-[#0F3D26] leading-none">
                          {plan.displayTotal}
                        </span>
                        <span className="rounded-md border border-[#C9A45C]/45 bg-white px-2 py-0.5 text-[10px] font-bold text-[#7A5628]">
                          {plan.perMonthHint}
                        </span>
                      </div>

                      <div className="space-y-1.5">
                        <p className="text-xs font-bold text-[#0F3D26] leading-snug">
                          {plan.whyTitle}
                        </p>
                        <span className="inline-block rounded-md bg-[#E6EFEA] px-2 py-0.5 text-[10px] font-bold text-[#0F3D26]">
                          {plan.savingsTag}
                        </span>
                      </div>

                      <ul className="space-y-1.5 pt-1">
                        {plan.benefits.map((benefit) => (
                          <li
                            key={benefit}
                            className="flex items-start gap-2 text-[11px] text-[#0F3D26]/90 leading-snug"
                          >
                            <CheckCircle2
                              aria-hidden="true"
                              className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#0F3D26]"
                            />
                            <span>{benefit}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="space-y-3 pt-2">
                      <div className="rounded-xl border border-[#E6DAC3] bg-white/85 px-3 py-2 space-y-1 text-[10px]">
                        <div className="flex items-center justify-between gap-2 text-[#0F3D26]/80">
                          <span>{plan.introLine}</span>
                          <span className="font-mono font-bold text-[#0F3D26]">
                            {plan.introPriceLabel}
                          </span>
                        </div>
                        <div className="flex items-center justify-between gap-2 text-[#0F3D26]/80">
                          <span>{plan.continuationCycleLabel}</span>
                          <span className="font-mono font-bold text-[#7A5628]">
                            {plan.continuationPriceLabel}
                          </span>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          openHealOSCheckout(plan, true);
                        }}
                        className={`min-h-[40px] w-full rounded-xl py-2 text-xs font-bold transition cursor-pointer ${
                          isSelected
                            ? "bg-gradient-to-r from-[#C9A45C] to-[#E8C581] text-[#071E14] shadow-md hover:brightness-105"
                            : "bg-[#0F3D26] text-[#FAF5E8] hover:bg-[#0B3326]"
                        }`}
                      >
                        Book {plan.name}
                      </button>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
       

<div className="flex flex-wrap items-center justify-center gap-3">
  <CommonButton
    type="button"
    label={
      <span className="flex items-center justify-center gap-2.5">
        <CalendarDays size={19} strokeWidth={1.7} />
        Book a Demo
      </span>
    }
    className="
      bg-[#103B2D] text-[#F3DFAF]
      border border-[#B69A61]
      rounded-lg px-6 py-3
      font-semibold
      shadow-sm
      transition-all duration-300
      hover:bg-[#174D3C]
      hover:-translate-y-0.5
      hover:shadow-lg
      active:translate-y-0
    "
  />

  <CommonButton
    type="button"
    label={
      <span className="flex items-center justify-center gap-2.5">
        Buy AyurMitra
        <ArrowRight
          size={19}
          strokeWidth={1.7}
          className="transition-transform duration-300
                     group-hover:translate-x-1"
        />
      </span>
    }
    className="
      group bg-gradient-to-br
      from-[#EAD6A2] to-[#C5A164]
      text-[#153326]
      border border-[#C5A164]
      rounded-lg px-6 py-3
      font-semibold
      shadow-sm
      transition-all duration-300
      hover:from-[#F3DFAF]
      hover:to-[#D4B478]
      hover:-translate-y-0.5
      hover:shadow-lg
      active:translate-y-0
    "
  />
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
                {GLOBALAYURX_LIFE_MEMBERSHIP.benefits.map((benefit) => {
                  const BenefitIcon =
                    MEMBERSHIP_BENEFIT_ICON_MAP[benefit] || CheckCircle2;
                  return (
                    <div
                      key={benefit}
                      className="rounded-2xl border border-white/15 bg-white/5 p-3.5 flex flex-col justify-between gap-2.5"
                    >
                      <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#C9A45C]/35 bg-[#C9A45C]/15 text-[#E8C581]">
                        <BenefitIcon aria-hidden="true" className="h-4 w-4" />
                      </span>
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
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {GLOBALAYURX_PILLARS.pillars.map((pillar, pIdx) =>
              renderPillarCard(
                pillar,
                pIdx === GLOBALAYURX_PILLARS.pillars.length - 1,
              ),
            )}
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
