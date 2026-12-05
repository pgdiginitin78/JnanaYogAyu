import imgHeroDawn from "../../../assets/images/v4-movement/hero-pond-meditation-bg.jpg";
import imgCardBowl from "../../../assets/images/v4-movement/hero-card-singing-bowl.jpg";
import imgCardVeranda from "../../../assets/images/v4-movement/hero-card-veranda-lounge.jpg";
import imgCardSanctuary from "../../../assets/images/v4-movement/hero-card-sanctuary-fire.jpg";
import imgMuktikhelaPortrait from "../../../assets/images/v4-movement/muktikhela-singing-bowl-panel.jpg";
import imgMuktikhelaOrb from "../../../assets/images/v4-movement/muktikhela-who-am-i-orb.jpg";
import imgAyurMitraTable from "../../../assets/images/v4-movement/ayurmitra-living-table.jpg";
import imgPhase1 from "../../../assets/images/v4-movement/phase-1-self-discovery.jpg";
import imgPhase2 from "../../../assets/images/v4-movement/phase-2-root-cause.jpg";
import imgPhase3 from "../../../assets/images/v4-movement/phase-3-healing.jpg";
import imgPhase4 from "../../../assets/images/v4-movement/phase-4-centenarian-living.jpg";
import imgRoadmapPath from "../../../assets/images/v4-movement/roadmap-shatayush-path.jpg";
import imgRoadmapStep01 from "../../../assets/images/v4-movement/roadmap-step-01-know-yourself.jpg";
import imgRoadmapStep02 from "../../../assets/images/v4-movement/roadmap-step-02-ayurmitra.jpg";
import imgRoadmapStep03 from "../../../assets/images/v4-movement/roadmap-step-03-patterns.jpg";
import imgRoadmapStep04 from "../../../assets/images/v4-movement/roadmap-step-04-care.jpg";
import imgRoadmapStep05 from "../../../assets/images/v4-movement/roadmap-step-05-massage.jpg";
import imgRoadmapStep06 from "../../../assets/images/v4-movement/roadmap-step-06-followup.jpg";
import imgRoadmapStep07 from "../../../assets/images/v4-movement/roadmap-step-07-natural-living.jpg";
import imgRoadmapStep08 from "../../../assets/images/v4-movement/roadmap-mountain-meditation.jpg";
import imgRoadmapStep09 from "../../../assets/images/v4-movement/roadmap-step-09-academy.jpg";

export const EDITORIAL_NAV_ITEMS = [
  { id: "overview", label: "Overview" },
  { id: "muktikhela", label: "Muktikhela" },
  { id: "ayurmitra", label: "AyurMitra" },
  { id: "shatayush-journey", label: "Shatayush Journey" },
];

export const HERO_DATA = {
  id: "overview",
  tagline: "Shatayush World — The Global Wellness Movement",
  title: "Know Yourself.",
  highlight: "Live Naturally. Live Consciously.",
  description:
    "A lifelong JYA journey from Self-Awareness to responsible care, Natural Living and conscious longevity.",
  heroImage: imgHeroDawn,
  heroAlt: "Woman meditating beside a singing bowl on a wooden deck over a calm green pond",
  
  
  ringText:
    "Self-Awareness • Muktikhela • Wellness • Shatayush Life • ",
  cardTargets: [
    {
      tag: "Self-Inquiry",
      title: "Muktikhela",
      image: imgCardBowl,description: "A guided self-inquiry for inner clarity.",
      target: "muktikhela",
    },
    {
      tag: "Daily Companion",
      title: "AyurMitra",
      image: imgCardVeranda,
      description: "Your daily companion for natural living.",
      target: "ayurmitra",
    },
    {
      tag: "Journey Within",
      title: "Shatayush Life",
      image: imgCardSanctuary,
      description: "A holistic path to long, healthy and purposeful living.",
      target: "shatayush-journey",
    },
  ],
  horizonNotes: [
    "Self-Awareness",
    "Muktikhela",
    "Wellness",
    "Shatayush Life",
  ],
};

export const MUKTIKHELA_DATA = {
  id: "muktikhela",
  eyebrow: "Begin With Yourself",
  title: "Muktikhela | Emancipation Game",
  intro:
    "Modern life gives us information, healthcare and technology. But one of the most important journeys still begins with a simple question.",
  foundationLead: "This is the foundation of Muktikhela | Emancipation Game.",
  synthesis:
    "The JYA concept brings Game + Case History together as a SelfJourney beginning with SelfAnalysis and extending through Prakriti, Immunity, Wellness Graph, SelfDiagnostic Bank, Health FollowUp and SelfExamination towards a SelfHealing-oriented journey.",
  portraitImage: imgMuktikhelaPortrait,
  portraitAlt: "Hammered brass singing bowl with rising steam resting on a stone slab beside calm golden water",
  orbImage: imgMuktikhelaOrb,
  orbAlt: "Crystal sphere holding a golden meditating figure",
  questions: [
    "How am I living?",
    "What is my Prakriti?",
    "What patterns do I see in my health, mind and lifestyle?",
    "Where can I take greater responsibility?",
    "When do I need qualified professional care?",
  ],
  journeySteps: [
    "Self-Analysis",
    "Prakriti",
    "Immunity",
    "Wellness Graph",
    "Case History",
    "Professional Care",
    "Self-Healing",
  ],
  progression: [
    "Know Yourself",
    "Understand Your Patterns",
    "Seek Appropriate Help",
    "Follow Up",
    "Live Consciously",
  ],
  ctaLabel: "Start Muktikhela",
};

export const AYURMITRA_DATA = {
  id: "ayurmitra",
  eyebrow: "AyurMitra -> Muktikhela",
  title: "AyurMitra — The Global Wellness Friend",
  subtitle:
    "Your Daily Natural Living Companion. AyurMitra is your digital gateway into Shatayush World.",
  landscapeImage: imgAyurMitraTable,
  landscapeAlt: "Hand-carved veranda table overlooking lush green botanical garden",
  flowMoments: [
    {
      title: "Download AyurMitra",
      context: "Gateway",
      actionLabel: "Download App",
      href: "https://play.google.com/store/apps/details?id=com.appointmentb&hl=en_IN",
      presetKey: "ayurmitra",
      detail:
        "Enter Shatayush World through your daily natural living companion.",
    },
    {
      title: "Play Muktikhela",
      context: "Self-Inquiry",
      actionLabel: "Play Now",
      presetKey: "muktikhela",
      detail:
        "A guided self-inquiry for awareness and balance.",
    },
    {
      title: "Fill Case History",
      context: "Unified Record",
      actionLabel: "Add Record",
      presetKey: "muktikhela",
      detail:
        "Maintain your complete personal health record.",
    },
    {
      title: "Book Appropriate Care",
      context: "Clinical Link",
      actionLabel: "Book Now",
      presetKey: "appointment",
      detail:
        "Choose the right consultation or therapy for you.",
    },
    {
      title: "Continue Follow-Up",
      context: "Longevity",
      actionLabel: "View Follow-Up",
      presetKey: "ayurmitra",
      detail:
        "Track progress and stay on your wellness path.",
    },
  ],
  dimensions: [
    {
      name: "Self-Analysis & Wellness Graph",
      note: "Visualizes your ongoing constitutional and daily habit balance.",
    },
    {
      name: "Prakriti, Mind & Immunity",
      note: "Core vitality markers uniting body, mind, and natural resilience.",
    },
    {
      name: "Case History",
      note: "Shared medical timeline bridging self-awareness with physician care.",
    },
    {
      name: "Health Follow-Up",
      note: "Consistent longitudinal tracking after lifestyle shifts and consultations.",
    },
  ],
  ecosystemReach: [
    "Appointments & Regular OPD",
    "Global Programmes & SwaGrama Visits",
    "Gurukul & Skill Development",
    "Services / Therapy & Wellness or Illness Stays",
    "Tourism Bookings",
    "Membership & Commerce",
  ],
};

export const MOVEMENT_JOURNEY_DATA = {
  id: "shatayush-journey",
  eyebrow: "Shatayush: Journey Within",
  titleLineOne: "Four Questions. Four Phases.",
  titleLineTwo: "One Life Journey.",
  subtitle:
    "A lifelong movement guiding self-discovery, root-cause understanding, responsible self-healing, and conscious centenarian living.",
  ctaLabel: "Explore the Journey",
  phases: [
    {
      number: "01",
      phaseLabel: "Phase 1",
      question: "Who Am I?",
      reflection: "Self-Discovery",
      image: imgPhase1,
      imageAlt: "Young seeker in calm dialogue with an elder Ayurvedic mentor beside apothecary herbs",
      detail:
        "Wellness Graph • Constitution • Mind • Immunity • Self-Analysis — corresponding directly with the JYA SelfJourney framework.",
    },
    {
      number: "02",
      phaseLabel: "Phase 2",
      question: "Why Am I Suffering?",
      reflection: "Root-Cause Inquiry",
      image: imgPhase2,
      imageAlt: "Ayurvedic physician explaining constitutional body patterns on a clinical consultation chart",
      detail:
        "Lifestyle • Habits • Work • Emotions • Stress • Disease Analysis — including Self-Work, Hobby, Occupation, Addiction and Habits Style within Muktikhela.",
    },
    {
      number: "03",
      phaseLabel: "Phase 3",
      question: "How Do I Heal?",
      reflection: "Active Participation in Health Regeneration",
      image: imgPhase3,
      imageAlt: "Traditional Ayurvedic Abhyanga herbal oil therapy performed on a carved wooden table",
      detail:
        "Swapathya Self-Wholesome -> MoreHelp -> Self-Treat -> Self-Examination -> Self-FollowUp -> Self-Treatment Ratings, intended to complement, not replace, appropriate professional healthcare.",
    },
    {
      number: "04",
      phaseLabel: "Phase 4",
      question: "How Do I Live 100 Years?",
      reflection: "Shatayush Centenarian Lifestyle",
      keywords:
        "Natural Living • Dinacharya • Ritucharya • Family • Community • SwaGrama",
      quote:
        "Daily Shatayush Centenarian Score — Make every day a day of 100 years.",
      image: imgPhase4,
      imageAlt: "Three-generation family sharing a nourishing meal in brass bowls in a sunlit courtyard",
      detail:
        "Natural Living • Dinacharya • Ritucharya • Family • Community • SwaGrama — including a Daily Shatayush Centenarian Score to make every day a day of 100 years.",
    },
  ],
  roadmapHeading: "Jnana Yog Ayu (JYA)",
  roadmapTitleStart: "Your Shatayush",
  roadmapTitleEnd: "Life Journey",
  roadmapSubheading:
    "A guided, integrated path from self-awareness to appropriate care, natural living and a meaningful 100+ years of life.",
  roadmapPathTitle: "The Shatayush Path",
  roadmapPathImage: imgRoadmapPath,
  roadmapPathAlt:
    "Traditional wooden eco-wellness veranda surrounded by lush greenery and stone path",
  roadmapProgressLabel: "Journey Progress",
  roadmapCtaLabel: "Start Your Shatayush Journey",
  roadmapSeasonalCta: {
    title: "Seasonal Academy",
    subtitle: "Learn & Practice with Nature's Rhythm",
  },
  roadmapPhases: [
    {
      number: "01",
      timelineLabel: "Phase 1",
      title: "Self Awareness",
      stepsRange: "Steps 01 – 03",
      presetKey: "muktikhela",
    },
    {
      number: "02",
      timelineLabel: "Phase 2",
      title: "Right Care",
      stepsRange: "Steps 04 – 06",
      presetKey: "appointment",
    },
    {
      number: "03",
      timelineLabel: "Phase 3",
      title: "Natural Living & Growth",
      stepsRange: "Steps 07 – 09",
      presetKey: "ayurmitra",
    },
  ],
  journeySteps: [
    {
      number: "01",
      phaseIndex: 0,
      title: "Know Yourself",
      detail: "Self-Awareness",
      image: imgRoadmapStep01,
      imageAlt:
        "Silhouette meditating in lotus posture on a mountain cliff facing the golden sunrise",
      imagePosClass: "object-[center_45%]",
      presetKey: "muktikhela",
      presetOption: "Guided Self-Inquiry",
    },
    {
      number: "02",
      phaseIndex: 0,
      title: "Begin the SelfJourney",
      detail: "AyurMitra • Muktikhela",
      image: imgRoadmapStep02,
      imageAlt:
        "Stone mortar and pale wooden pestle with fresh Ayurvedic herbs against garden foliage",
      imagePosClass: "object-[center_62%]",
      presetKey: "ayurmitra",
      presetOption: "Companion Onboarding",
    },
    {
      number: "03",
      phaseIndex: 0,
      title: "Understand Your Patterns",
      detail: "Wellness Graph • Prakriti • Mind • Immunity",
      image: imgRoadmapStep03,
      imageAlt:
        "Hands holding a tablet displaying a glowing cyan human body silhouette and colorful bar charts",
      imagePosClass: "object-center",
      presetKey: "muktikhela",
      presetOption: "Complete Case History Walkthrough",
    },
    {
      number: "04",
      phaseIndex: 1,
      title: "Seek Appropriate Care",
      detail: "OPD • Patient Camp • Healing Services",
      image: imgRoadmapStep04,
      imageAlt:
        "Smiling senior Indian physician in white coat and stethoscope consulting a patient",
      imagePosClass: "object-[center_32%]",
      presetKey: "appointment",
      presetOption: "New Case Consultation",
    },
    {
      number: "05",
      phaseIndex: 1,
      title: "Go Deeper When Needed",
      detail: "SwaGrama IPD • Healing Stay",
      image: imgRoadmapStep05,
      imageAlt:
        "Ayurvedic warm herbal oil back massage with rolled towels, glass oil bottles, and glowing candles",
      imagePosClass: "object-[center_48%]",
      presetKey: "appointment",
      presetOption: "New Case Consultation",
    },
    {
      number: "06",
      phaseIndex: 1,
      title: "Continue",
      detail: "Health Follow-Up",
      image: imgRoadmapStep06,
      imageAlt:
        "Close-up hand holding a dark pen ticking checkboxes on a follow-up clipboard",
      imagePosClass: "object-center",
      presetKey: "appointment",
      presetOption: "Health Follow-Up",
    },
    {
      number: "07",
      phaseIndex: 2,
      title: "Experience Natural Living",
      detail: "Darshan Visit • Residential Gurukul",
      image: imgRoadmapStep07,
      imageAlt:
        "Traditional clay-tiled Indian eco-wellness cottage with flagstone path and lawn",
      imagePosClass: "object-[center_55%]",
      presetKey: "ayurmitra",
      presetOption: "Family Wellness Circle",
    },
    {
      number: "08",
      phaseIndex: 2,
      title: "Transform",
      detail: "Shatayushi Bhava",
      image: imgRoadmapStep08,
      imageAlt:
        "Meditator seated on a quiet mountain ridge overlooking golden sunrise valleys",
      imagePosClass: "object-[center_52%]",
      presetKey: "muktikhela",
      presetOption: "Guided Self-Inquiry",
    },
    {
      number: "09",
      phaseIndex: 2,
      title: "Live & Learn Seasonally",
      detail: "Winter • Summer • Rainy Academy → Shatayush Life",
      image: imgRoadmapStep09,
      imageAlt:
        "Senior guru teaching students seated outdoors beneath canopy trees in the Gurukul courtyard",
      imagePosClass: "object-[center_62%]",
      presetKey: "ayurmitra",
      presetOption: "Family Wellness Circle",
    },
  ],
};

export const BOOKING_PRESETS = {
  ayurmitra: {
    category: "AyurMitra -> Muktikhela",
    title: "Join AyurMitra",
    fee: "Digital SelfJourney Gateway",
    summary:
      "Begin your daily natural living companion connecting Self-Analysis, Wellness Graph, Prakriti, Mind, Immunity, Case History and Health Follow-Up.",
    options: ["Companion Onboarding", "Family Wellness Circle"],
  },
  muktikhela: {
    category: "Muktikhela | Emancipation Game",
    title: "Start Muktikhela",
    fee: "Game + Case History",
    summary:
      "Begin structured self-inquiry across SelfAnalysis, Prakriti, Immunity, Wellness Graph, SelfDiagnostic Bank, Health FollowUp and SelfExamination.",
    options: ["Guided Self-Inquiry", "Complete Case History Walkthrough"],
  },
  appointment: {
    category: "Shatayush World • Care Gateway",
    title: "Book Appointment",
    fee: "Self-Awareness + Appropriate Care",
    summary:
      "Connect your AyurMitra & Muktikhela Case History with appropriate professional healthcare.",
    options: ["New Case Consultation", "Health Follow-Up"],
  },
};
