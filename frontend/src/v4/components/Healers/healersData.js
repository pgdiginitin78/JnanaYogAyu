import imgHeroClinic from "../../../assets/images/v4-healers/healers-hero-clinic-sanctuary.jpg";
import imgHeroClinicMobile from "../../../assets/images/v4-healers/healers-hero-clinic-sanctuary-mobile.jpg";
import imgHealosClinicalAutomation from "../../../assets/images/v4-healers/healers-arch-clinical-automation.jpg";
import imgHealosPatientJourney from "../../../assets/images/v4-healers/healers-arch-patient-journey.jpg";
import imgHealosConnectedEcosystem from "../../../assets/images/v4-healers/healers-arch-connected-ecosystem.jpg";
import imgPatientConsult from "../../../assets/images/v4-healers/healers-patient-to-healer-consult.jpg";
import imgPanchakarmaSuite from "../../../assets/images/v4-healers/healers-panchakarma-wellness-suite.jpg";
import imgHospitalCampus from "../../../assets/images/v4-healers/healers-hospital-ipd-ecosystem.jpg";
import imgHospitalCampusSanctuary from "../../../assets/images/v4-healers/healers-hospital-campus-sanctuary.jpg";
import imgGlobalAyurxCollab from "../../../assets/images/v4-healers/healers-globalayurx-collaboration.jpg";
import imgEventOnlineMeet from "../../../assets/images/v4-healers/healers-event-online-meet.jpg";
import imgEventClinicalTraining from "../../../assets/images/v4-healers/healers-event-clinical-training.jpg";
import imgEventSwagramaDarshan from "../../../assets/images/v4-healers/healers-event-swagrama-darshan.jpg";
import imgEventResidentialGurukul from "../../../assets/images/v4-healers/healers-event-residential-gurukul.jpg";
import imgLayerClinicalEhr from "../../../assets/images/v4-healers/healers-layer-01-clinical-ehr.jpg";
import imgLayerServicesGrowth from "../../../assets/images/v4-healers/healers-layer-02-services-growth.jpg";
import imgLayerEnterpriseHms from "../../../assets/images/v4-healers/healers-layer-03-enterprise-hms.jpg";
import imgModPatientTracking from "../../../assets/images/v4-healers/healers-mod-01-patient-tracking.jpg";
import imgModSelfAnalysisEhr from "../../../assets/images/v4-healers/healers-mod-02-self-analysis-ehr.jpg";
import imgModExamDiagnosisRx from "../../../assets/images/v4-healers/healers-mod-03-exam-diagnosis-rx.jpg";
import imgModBookingsOpdStays from "../../../assets/images/v4-healers/healers-mod-04-bookings-opd-stays.jpg";
import imgModProgrammesTourism from "../../../assets/images/v4-healers/healers-mod-05-programmes-tourism.jpg";
import imgModPanchakarmaPharmacy from "../../../assets/images/v4-healers/healers-mod-07-panchakarma-pharmacy.jpg";
import imgModWellnessEcommerce from "../../../assets/images/v2/barter-marketplace.jpg";
import imgModGurukulCampus from "../../../assets/images/v2/ecosphere-gurukul-campus.jpg";
import imgModBrandAnalytics from "../../../assets/images/home/section-two/card1-clinic-tech.webp";

export const STICKY_NAV_ITEMS = [
  { id: "overview", label: "Overview" },
  { id: "features", label: "Features & Systems" },
  { id: "clinical-flow", label: "Patient Journey" },
  { id: "hospital-workflow", label: "Hospital & Therapy" },
  { id: "pricing", label: "Pricing & Package" },
  { id: "life-membership", label: "Life Membership" },
  { id: "globalayurx", label: "GlobalAyurX" },
  { id: "events", label: "Events" },
  { id: "journey", label: "Roadmap" },
];

export const HERO_DATA = {
  id: "overview",
  eyebrow: "AYURMITRA JYA HEALOS  ×  GLOBALAYURX",
  headlinePrimary: "One Connected Ecosystem",
  headlineSecondary: "For Healthcare & Wellness.",
  subheadline:
    "One Universal Digital Platform for Healthcare, Healing & Wellness",
  tagline:
    "Digital Support for Better Healthcare. A New Path to Growth for Every Healer.",
  triad: ["Simple.", "Affordable.", "Scalable."],
  description:
    "Bring your practice, clinic, hospital, healthcare or wellness setup, doctors and healers, reception, therapists, nursing staff, patient journey and day-to-day digital workflows into one connected ecosystem with AYURMITRA JYA HEALOS.",
  closingLine: "From Individual Practice to a Connected Healthcare Ecosystem.",
  heroImage: imgHeroClinic,
  heroMobileImage: imgHeroClinicMobile,
  heroAlt:
    "Senior Ayurveda Vaidya and modern physician collaborating over a digital HealOS clinical tablet in a sunlit courtyard clinic",
  audiences: [
    "Doctors",
    "Vaidyas",
    "Hakims",
    "Homoeopaths",
    "Modern Medicine Practitioners",
    "Yoga & Naturopathy Practitioners",
    "Therapists",
    "Clinics",
    "Hospitals",
    "Wellness Centres",
    "Healthcare Institutions",
  ],
  stepGuides: [
    {
      step: "01",
      tag: "Features & Workflow",
      title: "AyurMitra HealOS",
      subtitle: "Patient Journey, EHR, Case Paper & Complete HMS",
      target: "features",
    },
    {
      step: "02",
      tag: "Intro Package",
      title: "Start With ₹3,000",
      subtitle: "3 Months Onboarding · Just ₹1,000 / Month",
      target: "pricing",
    },
    {
      step: "03",
      tag: "Live Gatherings",
      title: "GlobalAyurX Events",
      subtitle: "Online Meet, Clinical Training, Darshan Visit & Gurukul",
      target: "events",
    },
  ],
};

export const ECOSYSTEM_VALUE_CHAIN = [
  "AYURMITRA JYA HEALOS",
  "Patient Journey",
  "Standard Package & Pricing",
  "Customisation",
  "Brand, Website, App, Marketing, CRM, Sales, IVR, HR, Analytics = JYA Total Digital Ecosystem",
];

export const SOFTWARE_REQUIREMENT_GROUPS = [
  {
    id: "clinical-core",
    code: "01",
    title: "Clinical & Patient Record Core",
    subtitle: "Consultation, diagnosis, medicines & longitudinal continuity",
    image: imgLayerClinicalEhr,
    imageAlt:
      "AyurMitra web application storing digital patient EHR, case papers, prescriptions, and clinical trends on a clinic desk",
    items: [
      "Patient tracking",
      "Appointments",
      "Self-analysis",
      "Case paper",
      "EHR",
      "Examination",
      "Diagnosis",
      "Medicines",
      "Prescription",
      "Reports",
    ],
  },
  {
    id: "services-growth",
    code: "02",
    title: "Services, Stays & Ecosystem Growth",
    subtitle: "Patient engagement, stays, learning & digital outreach",
    image: imgLayerServicesGrowth,
    imageAlt:
      "AyurMitra portal for therapy bookings, wellness stays, Gurukul programmes, and herbal e-commerce in a sunlit retreat courtyard",
    items: [
      "Bookings",
      "OPD",
      "Therapies",
      "Wellness/illness stays",
      "Programmes",
      "Tourism",
      "E-commerce",
      "Gurukul",
      "Digital marketing",
      "Membership",
    ],
  },
  {
    id: "enterprise-hms",
    code: "03",
    title: "Integrated Software & Enterprise HMS",
    subtitle: "Hospital operations, supply chain, LMS & commercial backbone",
    image: imgLayerEnterpriseHms,
    imageAlt:
      "AyurMitra Enterprise HMS dashboard managing hospital operations, Panchakarma suites, pharmacy supply chain, and analytics",
    items: [
      "Hospital management",
      "Panchakarma",
      "Pharmacy",
      "Manufacturing",
      "Wellness",
      "Research",
      "Medical tourism",
      "Home healthcare",
      "E-commerce",
      "LMS & CRM/marketing integrated platform",
    ],
  },
];

export const PLATFORM_MODULES = [
  "Patient tracking & appointments",
  "Self-analysis, case paper & EHR",
  "Examination, diagnosis, medicines & prescription",
  "Bookings, OPD, therapies & wellness/illness stays",
  "Programmes, tourism & medical tourism",
  "Hospital management & home healthcare",
  "Panchakarma, pharmacy & manufacturing",
  "Wellness, research & e-commerce",
  "Gurukul, LMS & membership",
  "Brand, website, app, digital marketing, CRM, sales, IVR, HR & analytics",
];

export const PLATFORM_MODULE_DETAILS = [
  {
    id: "patient-tracking-appointments",
    code: "01",
    name: "Patient tracking & appointments",
    tag: "Patient Management",
    heading: "Patient Management — Structured Tracking & Appointments",
    summary:
      "A structured journey from patient enquiry and registration into doctor selection, appointments and continuing records.",
    detail:
      "Documented clinical architecture covers UHID / basic information, referral management, doctor selection, online/offline consultation, and payment workflow.",
    image: imgModPatientTracking,
    imageAlt:
      "Sunlit clinic reception desk running the AyurMitra patient tracking, UHID queue, and appointment schedule dashboard",
  },
  {
    id: "self-analysis-case-paper-ehr",
    code: "02",
    name: "Self-analysis, case paper & EHR",
    tag: "Game + Case Paper · EHR",
    heading: "Game + Case Paper & Consolidated Reports / EHR",
    summary:
      "One foundational patient journey unifying hybrid information capture in a mobile-friendly, tick-based, voice-friendly and auto-expand model alongside consolidated longitudinal Vaidya / Doctor EHR.",
    detail:
      "Usable across Ayurveda, Yoga, Naturopathy, Homeopathy and Allopathy — covering Prakriti, Immunity, Wellness Graph, SelfDiagnostic Bank, Health FollowUp and linked digital reports for every visit.",
    image: imgModSelfAnalysisEhr,
    imageAlt:
      "Patient on a sunlit veranda using the AyurMitra tablet app for self-analysis, Prakriti wellness graph, and digital case paper",
  },
  {
    id: "examination-diagnosis-medicines",
    code: "03",
    name: "Examination, diagnosis, medicines & prescription",
    tag: "Clinical Records",
    heading: "Clinical Records — Less Typing, More Clinical Work",
    summary:
      "Built for clinical notes, examination findings, diagnosis, advice notes, medicines, e-prescriptions, Panchakarma notes, IPD progress notes, nursing notes and research observations.",
    detail:
      "Core philosophy emphasises minimum data entry, auto-fill, smart templates, quick notes, one-click actions, elimination of duplicate entry and maximum automation.",
    image: imgModExamDiagnosisRx,
    imageAlt:
      "Ayurveda physician reviewing digital clinical examination, diagnosis, and herbal medicine prescriptions in AyurMitra",
  },
  {
    id: "bookings-opd-therapies-stays",
    code: "04",
    name: "Bookings, OPD, therapies & wellness/illness stays",
    tag: "OPD & Healing Stays",
    heading: "Unified Bookings, OPD Queues, Therapies & Healing Stays",
    summary:
      "Coordinate online and walk-in bookings, OPD queues, dedicated Panchakarma and holistic therapy suites, and residential wellness or illness stay itineraries from one live schedule.",
    detail:
      "Eliminates room conflicts and manual coordination by linking therapist availability, room allocations, dietary schedules and stay billing inside one real-time calendar.",
    image: imgModBookingsOpdStays,
    imageAlt:
      "Sunlit Ayurvedic therapy suite and cottage veranda with AyurMitra Bookings, OPD, and Therapy Stay schedule tablet",
  },
  {
    id: "programmes-tourism-medical-tourism",
    code: "05",
    name: "Programmes, tourism & medical tourism",
    tag: "Retreats & Medical Tourism",
    heading: "Curated Wellness Programmes & Global Medical Tourism",
    summary:
      "Launch structured multi-day seasonal retreats, preventive health programmes, domestic wellness tourism and international medical tourism journeys with seamless guest onboarding.",
    detail:
      "Manages curated itineraries, pre-arrival self-analysis, multi-day clinical milestones, hospitality coordination and post-return remote follow-ups from one portal.",
    image: imgModProgrammesTourism,
    imageAlt:
      "Heritage Ayurvedic sanctuary courtyard welcoming international and domestic guests with the AyurMitra programmes and tourism tablet",
  },
  {
    id: "hospital-management-home-healthcare",
    code: "06",
    name: "Hospital management & home healthcare",
    tag: "IPD & Home Care",
    heading: "Complete Hospital IPD Operations & Home Healthcare",
    summary:
      "Unify hospital IPD admissions, room and bed management, doctor rounds, nursing care logs, institutional insurance billing and doorstep home healthcare visits.",
    detail:
      "Supports CGHS, ECHS, CSMA and TPA workflows alongside discharge summaries and continuous post-discharge home care tracking on the same patient UHID.",
    image: imgHospitalCampus,
    imageAlt:
      "Holistic Ayurvedic hospital campus and IPD healing sanctuary integrated with digital hospital and home healthcare management",
  },
  {
    id: "panchakarma-pharmacy-manufacturing",
    code: "07",
    name: "Panchakarma, pharmacy & manufacturing",
    tag: "Dispensary & Supply Chain",
    heading: "Panchakarma Suites, Dispensary Pharmacy & Manufacturing",
    summary:
      "Connect clinical Panchakarma therapy schedules and herbal oil protocols directly to dispensary pharmacy billing, batch inventory and Ayurvedic formulation manufacturing.",
    detail:
      "Tracks raw herbs, formulation batches, expiry alerts, prescription-to-dispensary fulfilment and therapy consumables with full clinical accountability.",
    image: imgModPanchakarmaPharmacy,
    imageAlt:
      "Sunlit Ayurvedic pharmacy apothecary and formulation workbench running the AyurMitra Panchakarma and pharmacy inventory dashboard",
  },
  {
    id: "wellness-research-ecommerce",
    code: "08",
    name: "Wellness, research & e-commerce",
    tag: "Research & Storefront",
    heading: "Preventive Wellness, Clinical Research & E-Commerce",
    summary:
      "Combine longitudinal patient wellness tracking and structured clinical research documentation with your practice's own herbal, wellness and lifestyle e-commerce storefront.",
    detail:
      "Turns clinical outcomes into organised research insights while enabling patients to reorder prescribed authentic herbal formulations seamlessly online.",
    image: imgModWellnessEcommerce,
    imageAlt:
      "Artisanal Ayurvedic herbal bottles, raw botanicals, turmeric, and wellness preparations representing wellness research and e-commerce",
  },
  {
    id: "gurukul-lms-membership",
    code: "09",
    name: "Gurukul, LMS & membership",
    tag: "Gurukul & Learning",
    heading: "Gurukul Learning Academy, LMS & Community Membership",
    summary:
      "Deliver structured Gurukul teachings, clinical training programmes, digital LMS courses and ongoing patient or healer memberships directly inside your own ecosystem.",
    detail:
      "Supports cohort enrolments, digital study modules, residential workshops, certification tracking and recurring community membership privileges.",
    image: imgModGurukulCampus,
    imageAlt:
      "Traditional sunlit Ayurvedic Gurukul campus and courtyard pavilions for LMS courses, mentorship, and community membership",
  },
  {
    id: "brand-website-crm-analytics",
    code: "10",
    name: "Brand, website, app, digital marketing, CRM, sales, IVR, HR & analytics",
    tag: "Total Digital Ecosystem",
    heading: "Brand, Website, App, CRM, IVR, HR & Executive Analytics",
    summary:
      "Scale your healthcare institution with a unified brand website, patient mobile app, digital marketing funnels, lead CRM, sales pipelines, IVR call flows, HR and executive analytics.",
    detail:
      "Gives clinic founders and hospital directors a single command view across patient acquisition, team operations, revenue performance and multi-centre growth.",
    image: imgModBrandAnalytics,
    imageAlt:
      "Healthcare practice leader reviewing live digital growth, CRM, and clinic analytics on laptop and tablet in a sunlit workspace",
  },
];

export const HEALOS_CONNECT_PILLARS = [
  {
    id: "patient-management",
    badge: "Module 01",
    title: "Patient Management",
    summary:
      "A structured journey from patient enquiry and registration into doctor selection, appointments and continuing records.",
    detail:
      "Documented clinical architecture covers UHID / basic information, referral management, doctor selection, online/offline consultation, and payment workflow.",
  },
  {
    id: "game-case-paper",
    badge: "Module 02",
    title: "Game + Case Paper",
    summary:
      "One foundational patient journey unifying hybrid information capture in a mobile-friendly, tick-based, voice-friendly and auto-expand model.",
    detail:
      "Usable across Ayurveda, Yoga, Naturopathy, Homeopathy and Allopathy. SelfJourney additionally includes Prakriti, Immunity, Wellness Graph, SelfDiagnostic Bank and Health FollowUp.",
  },
  {
    id: "clinical-records",
    badge: "Module 03",
    title: "Clinical Records",
    summary:
      "Less Typing. More Clinical Work. Built for clinical notes, examination findings, advice notes, Panchakarma notes, IPD progress notes, nursing notes and research observations.",
    detail:
      "Core philosophy emphasises minimum data entry, auto-fill, smart templates, quick notes, one-click actions, elimination of duplicate entry and maximum automation.",
  },
  {
    id: "reports-ehr",
    badge: "Module 04",
    title: "Reports / EHR",
    summary:
      "Consolidated Vaidya / Doctor / Healer EHR unifying longitudinal case papers, investigations, medicines and treatment records.",
    detail:
      "Links patient management, appointments, Case Paper, examination, diagnosis, medicines and digital reports cleanly for every visit.",
  },
];

export const MEDICAL_SYSTEMS = [
  {
    id: "ayurveda",
    name: "Ayurveda",
    focus: "Nadi, Prakriti & Panchakarma Clinical Depth",
    summary:
      "Clinical thinking, Prakriti assessment, Panchakarma therapy schedules, medicine/oil verification and holistic root-cause continuity.",
  },
  {
    id: "allopathy",
    name: "Modern Medicine / Allopathy",
    focus: "High-Speed Diagnostics, IPD & Insurance Flows",
    summary:
      "Structured EHR charting, lab investigations, IPD rounds, discharge summaries, and CGHS / ECHS / CSMA institutional billing.",
  },
  {
    id: "homoeopathy",
    name: "Homoeopathy",
    focus: "Individualised Constitutional Case Records",
    summary:
      "Shared pre-consultation Case History + longitudinal symptom tracking while keeping homoeopathic remedy selection distinct.",
  },
  {
    id: "unani",
    name: "Unani",
    focus: "Mizaj Assessment & Regimental Workflows",
    summary:
      "Customisable tick-based and voice-friendly case recording tailored to Unani clinical observation and dispensary notes.",
  },
  {
    id: "yoga",
    name: "Yoga",
    focus: "Asana, Pranayama & Meditation Progression",
    summary:
      "Yoga Assessment, daily class attendance, instructor notes, Meditation & Pranayama logs, Lifestyle Counselling and Wellness Score.",
  },
  {
    id: "naturopathy",
    name: "Naturopathy",
    focus: "Natural Living, Diet & Detox Integration",
    summary:
      "Daily hydro/mud/diet regimens, healing stays, lifestyle follow-ups and preventive self-care scoring.",
  },
  {
    id: "wellness",
    name: "Wellness",
    focus: "Self-Awareness to Centenarian Continuity",
    summary:
      "Wellness Graph, Self-Report Bank, weekly/monthly programmes and continuous residential or non-residential stays.",
  },
  {
    id: "therapy",
    name: "Therapy-Based Practices",
    focus: "Therapist Assignment & Response Tracking",
    summary:
      "Dedicated therapy queues linking therapist scheduling, consumable oils/herbs, duration, patient feedback and doctor sign-off.",
  },
  {
    id: "multidisciplinary",
    name: "Multidisciplinary Care",
    focus: "One Patient. Connected Healing Perspectives.",
    summary:
      "Different systems and distinct workflows connected around one shared patient information journey.",
  },
];

export const CONNECTED_JOURNEY_SEQUENCE = [
  "Enquiry",
  "Registration",
  "Referral",
  "Doctor Selection",
  "Payment",
  "Game / Case History",
  "Clinical Care",
  "Follow-Up",
];

export const PATIENT_DESK_FLOW = {
  title: "Patient & Front Desk",
  subtitle: "Seamless arrival, pre-consultation readiness & coordination",
  items: [
    "Patient registration and management (UHID & Referral)",
    "Enquiries, online/offline consultations & appointments",
    "Patient tracking & reception / payment / insurance workflow",
    "Self-Analysis & Wellness Game prior to consultation",
    "Self-History / Case History & digital Case Paper",
    "Reports, longitudinal records & structured Follow-Up",
  ],
};

export const HEALER_COCKPIT_FLOW = {
  title: "Doctor • Vaidya • Healer",
  tagline: "Less Typing. More Clinical Work.",
  subtitle:
    "Minimum data entry with auto-fill, smart templates, quick notes, one-click actions, maximum automation and elimination of duplicate entry.",
  image: imgPatientConsult,
  imageAlt: "Physician and patient engaged in a calm clinical consultation",
  casePaperTraits: [
    "Mobile-Friendly",
    "Tick-Based",
    "Voice-Friendly",
    "Auto-Expand",
  ],
  items: [
    "Access to patient Self-Analysis game results before arrival",
    "EHR / Case Paper unified across medical disciplines",
    "Examination findings, clinical notes & advice notes",
    "Diagnosis, Panchakarma notes, IPD & nursing notes",
    "Treatment-related records, medicines & pharmacy dispensing",
    "Instant prescription, reports, research logs & follow-up",
  ],
};

export const FEATURES_SHOWCASE_MEDIA = {
  image: imgHealosClinicalAutomation,
  imageAlt:
    "AyurMitra HealOS tablet displaying Smart Templates, Auto-Fill Case Notes, One-Click Rx, and voice waveform beside an Ayurvedic brass mortar",
  patientJourneyImage: imgHealosPatientJourney,
  patientJourneyAlt:
    "Holistic clinic practitioner guiding a patient through AyurMitra Patient Discovery, Self-Analysis, and Longitudinal EHR Timeline",
  connectedEcosystemImage: imgHealosConnectedEcosystem,
  connectedEcosystemAlt:
    "AyurMitra HealOS unified dashboard connecting Therapies, Hospital IPD, E-Commerce, Gurukul LMS, and CRM & Growth",
};

export const AYURMITRA_PATIENT_APP = {
  title: "AYURMITRA PATIENT APP",
  subtitle: "One Digital Companion for the Patient Journey",
  tagline: "Includes Muktikhela — Game Of Emancipation",
  tabs: [
    {
      id: "self-analysis",
      label: "Self-Analysis & Self-Awareness",
      items: [
        "Wellness Graph",
        "Self-Nature & Constitution",
        "Self-Nature Examination",
        "Constitution Examination",
        "Self-Mind",
        "Immunity",
        "Self-Report Bank",
      ],
    },
    {
      id: "healing-continuity",
      label: "Healing & Continuity",
      items: [
        "Self-Healing",
        "Self-Wholesome",
        "Self-Treat",
        "Self-Examination",
        "Self-Follow-Up",
        "Treatment Ratings",
        "More Help",
      ],
    },
  ],
};

export const HOSPITAL_WORKFLOW_DATA = {
  eyebrow: "FROM OPD TO COMPLETE HOSPITAL WORKFLOW",
  title: "From Independent Clinics to Full-Scale Hospitals",
  subtitle:
    "AYURMITRA JYA HEALOS grows smoothly from a solo clinic into complete hospital operations, Panchakarma suites, insurance desks, and residential healing stays.",
  campusImage: imgHospitalCampusSanctuary,
  campusAlt:
    "Traditional terracotta-roofed Ayurvedic hospital and healing sanctuary nestled amidst lush greenery",
  therapyImage: imgPanchakarmaSuite,
  therapyAlt:
    "Serene Ayurvedic Panchakarma Droni table and brass Shirodhara suite",
  hmsModules: [
    "Patient Registration",
    "IPD Admission",
    "Rooms & Beds Management",
    "Insurance · CGHS · ECHS · CSMA",
    "Clinical Assessment",
    "Doctor Assessment",
    "Nursing Notes & Care",
    "Panchakarma",
    "Therapeutic Diet",
    "Investigations",
    "Digital Consent",
    "Billing & Settlement",
    "Discharge & Summaries",
    "Notifications, Reminders & Role Dashboards",
  ],
  environments: [
    "Independent Practices",
    "OPD Clinics",
    "Multi-Speciality Clinics",
    "Hospitals & IPD",
    "Panchakarma Centres",
    "Yoga & Wellness Centres",
    "Therapy Centres",
    "Wellness & Healing Stays",
    "Multi-Branch Healthcare Organisations",
  ],
  therapyFeatures: [
    "Panchakarma therapy schedules & therapist assignment",
    "Therapy types, medicines, herbal oils & session duration",
    "Patient therapy response & doctor verification sign-off",
    "Yoga Assessment, daily attendance & instructor notes",
    "Meditation Attendance & Pranayama Attendance",
    "Lifestyle Counselling & longitudinal Wellness Score",
  ],
  therapyChips: [
    "Panchakarma",
    "Therapies",
    "Yoga",
    "Meditation",
    "Diet",
    "Wellness Activities",
    "Treatment Progress",
  ],
};

export const GLOBALAYURX_PILLARS = {
  eyebrow: "GLOBALAYURX — THE GLOBAL WELLNESS MISSION",
  headline: "One Universe • One Wellness • One Mission",
  subheadline: "From Clinical Knowledge to Community Health",
  description:
    "A professional JYA pathway connecting Vaidyas, Doctors, Root Healers, Yoga-Naturopathy Experts, Practitioners, Students, ecosystem experts and JYA Runners through clinical interaction, professional learning, digital systems, Natural Living and community participation. GlobalAyurX does not seek to erase the identity of different disciplines — it creates a collaborative ecosystem in which each professional contributes within their own field.",
  progression: [
    "Patient Care",
    "Clinical Learning",
    "Root Healer Development",
    "Community Health",
  ],
  image: imgGlobalAyurxCollab,
  imageAlt:
    "Multidisciplinary Vaidya, allopathic doctor, and yoga mentor collaborating",
  pillars: [
    {
      id: "root-healer",
      badge: "Pillar 01",
      title: "The Root Healer",
      subtitle: "Care Beyond a Single Consultation",
      lead: "A patient's health journey involves more than symptoms and prescriptions — it also integrates lifestyle, food, activity, follow-up, appropriate therapies, and collaborative perspectives across Ayurveda, Yoga, Naturopathy, Homeopathy, and Allopathy while preserving each practitioner's clinical judgement.",
      journey: [
        "Understand the Person",
        "Understand the Case",
        "Apply Clinical Judgement",
        "Coordinate Appropriate Care",
        "Guide Follow-Up",
        "Connect Health with Living",
      ],
      cta: "Become Part of GlobalAyurX",
      actionKey: "membership",
    },
    {
      id: "clinical-learning",
      badge: "Pillar 02",
      title: "Clinical Learning",
      subtitle: "Learn Where Care Actually Happens",
      lead: "The underlying JYA Case Paper captures information in a simple, mobile-friendly, tick-based and voice-friendly format before the consultation so patient information is ready before the patient reaches the doctor, allowing the doctor to concentrate on deeper clinical thinking, diagnosis, and treatment planning.",
      groups: [
        {
          heading: "For Practitioners",
          items: [
            "Case understanding",
            "Patient interaction",
            "Clinical discussion",
            "Treatment planning",
            "Follow-up thinking",
            "Collaborative learning",
          ],
        },
        {
          heading: "For Students",
          items: [
            "Clinical exposure",
            "Case observation",
            "Understanding different healing perspectives",
            "Learning from real clinical workflows",
          ],
        },
      ],
      footnote: "Patient Care + Clinical Education + Root Healer Training",
      cta: "Explore Clinical Learning",
      actionKey: "clinical-training",
    },
    {
      id: "patient-camp",
      badge: "Pillar 03",
      title: "Patient Camp",
      subtitle: "Direct Patient Experience + Clinical Learning",
      lead: "Patient Camps unite direct community care with live medical mentorship, including disease-specific assessments and Yoga & Wellness components such as Yoga Assessment, instructor notes, meditation, Pranayama, Lifestyle Counselling and Wellness Score.",
      groups: [
        {
          heading: "For Patients",
          items: [
            "Structured consultation",
            "Disease-specific & constitution assessment",
            "Appropriate professional guidance",
            "Lifestyle & follow-up direction",
          ],
        },
        {
          heading: "For Students & Root Healers",
          items: [
            "Real-world clinical exposure",
            "Structured case understanding",
            "Guided patient interaction",
            "Multidisciplinary professional discussion",
          ],
        },
      ],
      footnote: "Where compassionate patient service meets living clinical education",
      cta: "Explore Patient Camps",
      actionKey: "clinical-training",
    },
    {
      id: "collaboration",
      badge: "Pillar 04",
      title: "Professional Collaboration",
      subtitle: "Different Disciplines. Shared Patient Journey.",
      lead: "The aim is not to make every discipline identical — the aim is to connect appropriate clinical knowledge cleanly around each patient.",
      disciplines: [
        {
          name: "Ayurveda",
          detail:
            "Clinical thinking, constitution assessment and authentic Ayurveda-based care.",
        },
        {
          name: "Yoga & Lifestyle",
          detail:
            "Yoga Assessment, daily attendance, instructor notes, meditation, Pranayama, Lifestyle Counselling and Wellness Score.",
        },
        {
          name: "Homoeopathy & Other Systems",
          detail:
            "Independent professional scope using a shared foundational patient-information journey where appropriate.",
        },
        {
          name: "Modern Medicine & Institutional Care",
          detail:
            "Seamless integration into broader clinical and hospital workflows where required.",
        },
      ],
      cta: "Join Professional Network",
      actionKey: "online-meet",
    },
    {
      id: "community-health",
      badge: "Pillar 05",
      title: "Community Health",
      subtitle: "From Clinic to Living Environment",
      lead: "Health does not happen only inside the clinic. Food, family, environment, occupation, agriculture, community, Ayurveda, Yoga, Nature, Agro, Wellness/Illness Tourism, Rural initiatives and Village-Management Consultancy form the wider setting in which people live.",
      journey: ["Clinic", "Learning", "Natural Living", "Community"],
      cta: "Experience SwaGrama Darshan Visit",
      actionKey: "darshan-visit",
    },
  ],
};

export const HEALOS_INTRO_HIGHLIGHT = {
  eyebrow: "START SMALL. GROW WITH CONFIDENCE.",
  title: "You do not need to transform everything on Day One.",
  introPrice: "₹3,000",
  period: "Start with 3 Months",
  monthlyEquiv: "Just ₹1,000 / Month",
  summary:
    "Use your first three months to introduce AYURMITRA JYA HEALOS into your workflow, familiarise your team with the platform and experience how digitalisation fits into your organisation.",
  supportLine:
    "Enjoy demo, e-learning, training and online/offline technical support during office hours. After that, choose the continuation plan that best fits your needs.",
};

export const ALL_PLANS_VALUE_PILLARS = [
  {
    title: "Up to 17 Team Seats Included",
    detail: "2 Doctors + 5 Front Desk + 10 Therapists / Nursing Staff",
  },
  {
    title: "Full Patient-to-Healer Flow",
    detail: "Registration, Self-Analysis Game, Case Paper, EHR & Therapy",
  },
  {
    title: "Demo, E-Learning & Support",
    detail: "Team training & online/offline technical help during office hours",
  },
  {
    title: "6-Year Early Bird Rate Lock",
    detail: "First 100 setups stay protected against future price increases",
  },
];

export const FOUNDERS_PLANS = [
  {
    id: "start-intro",
    badge: "Try First · Intro Only",
    name: "Start",
    subName: "3-Month Getting Started Intro Plan",
    continuationLabel: "Intro only (decide renewal later)",
    coverage: "3 Months",
    introAmount: 3000,
    continuationAmount: 0,
    totalAmount: 3000,
    displayTotal: "₹3,000",
    perMonthHint: "₹1,000 / mo",
    whyTitle: "Low-Risk 90-Day Pilot for New Setups",
    savingsTag: "Try HealOS at ₹1,000 / month",
    introLine: "First 3 Months (Intro)",
    introPriceLabel: "₹3,000",
    continuationCycleLabel: "After 3 Months",
    continuationPriceLabel: "Choose plan later",
    benefits: [
      "Launch full HealOS for up to 17 staff seats",
      "Includes live demo, e-learning & team training",
      "Upgrade after 3 months with zero lock-in",
    ],
    bestFor: "Test HealOS in 1 setup before committing longer.",
    highlight: null,
  },
  {
    id: "flexible-quarterly",
    badge: "Flexible · 3 + 3 Mo",
    name: "Flexible",
    subName: "3-Month Intro + 3-Month Quarterly Plan",
    continuationLabel: "+ Quarterly ₹4,500",
    coverage: "6 Months",
    introAmount: 3000,
    continuationAmount: 4500,
    totalAmount: 7500,
    displayTotal: "₹7,500",
    perMonthHint: "₹1,250 / mo avg",
    whyTitle: "Half-Year Rollout Without Annual Lock",
    savingsTag: "Quarterly renewal locked @ ₹1,500 / mo",
    introLine: "First 3 Months (Intro)",
    introPriceLabel: "₹3,000",
    continuationCycleLabel: "+ Next 3 Months (Quarterly)",
    continuationPriceLabel: "₹4,500",
    benefits: [
      "6 months for reception, Muktikhela & EHR habit",
      "Locks ₹4,500 quarterly renewal for 6 years",
      "17 team seats, training & office-hours support",
    ],
    bestFor: "Intro + first quarterly cycle bundled together.",
    highlight: null,
  },
  {
    id: "growth-halfyear",
    badge: "Growth · 3 + 6 Mo",
    name: "Growth",
    subName: "3-Month Intro + 6-Month Continuation Plan",
    continuationLabel: "+ 6 Months ₹8,100",
    coverage: "9 Months",
    introAmount: 3000,
    continuationAmount: 8100,
    totalAmount: 11100,
    displayTotal: "₹11,100",
    perMonthHint: "₹1,233 / mo avg",
    whyTitle: "Scale OPD, Therapies & Repeat Visits",
    savingsTag: "Saves ₹900 vs 2× Quarterly renewals",
    introLine: "First 3 Months (Intro)",
    introPriceLabel: "₹3,000",
    continuationCycleLabel: "+ Next 6 Months (Half-Year)",
    continuationPriceLabel: "₹8,100",
    benefits: [
      "9 uninterrupted months for therapy & follow-up flows",
      "Drops continuation rate from ₹1,500 to ₹1,350/mo",
      "Locks ₹8,100 half-year pricing for 6 years",
    ],
    bestFor: "Covers 9 months straight with lower renewal cost.",
    highlight: null,
  },
  {
    id: "annual-smart",
    badge: "Most Popular",
    name: "Annual Smart",
    subName: "3-Month Getting Started + 12-Month Annual Plan",
    continuationLabel: "+ Annual ₹14,400",
    coverage: "15 Months",
    introAmount: 3000,
    continuationAmount: 14400,
    totalAmount: 17400,
    displayTotal: "₹17,400",
    perMonthHint: "₹1,160 / mo avg",
    whyTitle: "15 Continuous Months + Best Annual Value",
    savingsTag: "Saves ₹3,600/yr vs Quarterly renewals",
    introLine: "First 3 Months (Intro)",
    introPriceLabel: "₹3,000",
    continuationCycleLabel: "+ Next 12 Months (Annual)",
    continuationPriceLabel: "₹14,400",
    benefits: [
      "Full 15-month runway across OPD, EHR, therapies & billing",
      "Locks ₹14,400/yr (₹1,200/mo) for 6 full years",
      "Up to 17 seats + guided onboarding, e-learning & support",
    ],
    bestFor: "15 months uninterrupted + locks ₹14,400/yr renewal for 6 years.",
    highlight: "popular",
  },
  {
    id: "founder-3year",
    badge: "Best Long-Term Value",
    name: "3-Year Founder",
    subName: "3-Month Getting Started + 36-Month Founder Plan",
    continuationLabel: "+ 36 Months ₹36,000",
    coverage: "39 Months",
    introAmount: 3000,
    continuationAmount: 36000,
    totalAmount: 39000,
    displayTotal: "₹39,000",
    perMonthHint: "₹1,000 / mo avg",
    whyTitle: "Intro ₹1,000/mo Rate Locked Over 3+ Years",
    savingsTag: "Saves ₹18,000 vs Quarterly (₹7,200 vs Annual)",
    introLine: "First 3 Months (Intro)",
    introPriceLabel: "₹3,000",
    continuationCycleLabel: "+ Next 36 Months (3-Year)",
    continuationPriceLabel: "₹36,000",
    benefits: [
      "Lowest possible ₹1,000/mo rate for 39 total months",
      "Ideal for Hospitals, IPD & Panchakarma centres",
      "Zero renewal disruption + 6-Year Price Protection",
    ],
    bestFor: "Lowest ₹1,000/mo effective rate locked across 3+ full years.",
    highlight: "best",
  },
];

export const EARLY_BIRD_CONTINUATION_RATES = [
  { term: "Quarterly", price: "₹4,500" },
  { term: "6 Months", price: "₹8,100" },
  { term: "Annual", price: "₹14,400", featured: true },
  { term: "36 Months", price: "₹36,000", featured: true },
];

export const FOUNDER_ADVANTAGES = [
  "Start from only ₹3,000",
  "Special Early Bird continuation rates",
  "6-Year Early Bird Price Protection",
  "Short- and long-term choices",
  "Scale as your organisation grows",
];

export const STANDARD_PACKAGE_INCLUDED = [
  "1 Clinic / Hospital / Healthcare / Wellness Setup",
  "Up to 2 Doctors / Vaidyas / Healers",
  "Up to 5 Reception / Front-Desk Users",
  "Up to 10 Therapists / Nursing Staff",
];

export const ADDITIONAL_USER_RATE = 500;

export const OPERATIONAL_ROLES = [
  "Admin",
  "Doctor",
  "RMO",
  "Reception",
  "Insurance Executive",
  "Billing Executive",
  "Nurse",
  "Therapist",
  "Dietician",
  "Housekeeping",
];

export const GLOBALAYURX_LIFE_MEMBERSHIP = {
  id: "globalayurx-membership",
  title: "GlobalAyurX Life Membership",
  audience: "For Ayurveda Vaidya • JYA Ecosystem Leaders • JYA Ecosystem Runners",
  fee: 5000,
  feeDisplay: "₹5,000",
  feeLabel: "One-Time Registration",
  discountLabel: "Eligible Member Discount: 10%",
  benefits: [
    "Designated special-area access",
    "Regular / Weekly / Monthly Programmes",
    "Online & Offline Learning",
    "Clinical Learning access",
    "Residential Experiences",
    "Non-Residential Experiences",
    "120+ Days Online & Offline Academy ecosystem",
    "Choice among available programmes based on need",
    "Eligible programme, service and product benefits (10%)",
  ],
  policyNote:
    "Membership Renewal / Updates: As applicable under the prevailing JYA policy.",
};

export const HEALERS_EVENTS = [
  {
    id: "online-meet",
    category: "Online Global Gathering",
    title: "GlobalAyurX Online Global Awareness Meet",
    schedule: "Every 4th Saturday",
    timing: "8:45 PM – 9:45 PM",
    feeAmount: 0,
    feeLabel: "Free",
    audience: "For Root Healers & JYA Runners • Online",
    summary:
      "A global introduction to GlobalAyurX Philosophy, Clinical Ecosystem, Healer Networking, Multidisciplinary Knowledge, Professional Collaboration and Holistic Healing Vision.",
    topics: [
      "GlobalAyurX Philosophy",
      "Clinical Ecosystem",
      "Healer Networking",
      "Multidisciplinary Knowledge",
      "Professional Collaboration",
      "Holistic Healing Vision",
    ],
    cta: "Join Online Meet",
    image: imgEventOnlineMeet,
    imageAlt:
      "Senior Ayurveda practitioner hosting the Online Global Awareness Meet",
  },
  {
    id: "clinical-training",
    category: "Weekly Clinic Immersion",
    title: "Root Healers Clinical Training",
    schedule: "Every Sunday",
    timing: "9:00 AM – 2:00 PM",
    feeAmount: 0,
    feeLabel: "Free • JYA Clinic",
    audience: "Practitioners, Students & Root Healers",
    summary:
      "A regular clinic-based learning programme preparing patient information before consultation and reducing avoidable duplication so the clinician can focus on deeper clinical thinking.",
    topics: [
      "Clinical Observation",
      "Case Understanding",
      "Patient Interaction",
      "Examination",
      "Clinical Discussion",
      "Treatment Planning",
      "Root Healer Development",
    ],
    cta: "Join Clinical Training",
    image: imgEventClinicalTraining,
    imageAlt:
      "Master clinician guiding medical practitioners and students during Sunday Clinical Training",
  },
  {
    id: "darshan-visit",
    category: "Monthly Ecological Field Visit",
    title: "GlobalAyurX SwaGrama Darshan Visit",
    schedule: "Every 4th Sunday",
    timing: "2:15 PM – 7:15 PM",
    feeAmount: 1000,
    feeLabel: "₹1,000 per participant",
    audience: "For Root Healers & JYA Runners",
    summary:
      "Move beyond the clinic and experience health in the living context of food, environment, family, agriculture, community and Natural Living.",
    flowNote: "Clinic Knowledge → Living Context → Community Understanding",
    topics: [
      "Food",
      "Environment",
      "Family",
      "Agriculture",
      "Community",
      "Natural Living",
    ],
    cta: "Book Darshan Visit",
    image: imgEventSwagramaDarshan,
    imageAlt: "Healers walking through SwaGrama organic medicinal herb farm",
  },
  {
    id: "residential-gurukul",
    category: "1 Night • 2 Days Immersion",
    title: "GlobalAyurX Residential Gurukul",
    tagline: "From Observing to Living",
    schedule: "Every 4th Friday–Saturday",
    timing: "Check-in: 2:15 PM  |  Check-out: 11:15 AM",
    feeAmount: 3000,
    feeLabel: "₹3,000 per participant",
    audience: "For Root Healers & JYA Runners",
    summary:
      "An immersive learning environment connecting Clinical Knowledge, Natural Living, Healing Sciences, Community Integration and Holistic Health Experience.",
    topics: [
      "Clinical Knowledge",
      "Natural Living",
      "Healing Sciences",
      "Community Integration",
      "Holistic Health Experience",
    ],
    cta: "Book Residential Gurukul",
    image: imgEventResidentialGurukul,
    imageAlt:
      "Evening lantern-lit Residential Gurukul courtyard circle of healers",
  },
];

export const GLOBALAYURX_JOURNEY_STEPS = [
  {
    num: "01",
    action: "Connect",
    outcome: "GlobalAyurX Online Meet",
    targetId: "events",
  },
  {
    num: "02",
    action: "Understand the Patient Journey",
    outcome: "Game • Case Paper • Clinical Records",
    targetId: "clinical-flow",
  },
  {
    num: "03",
    action: "Learn in Practice",
    outcome: "Root Healers Clinical Training",
    targetId: "events",
  },
  {
    num: "04",
    action: "Gain Direct Exposure",
    outcome: "Patient Camps",
    targetId: "globalayurx",
  },
  {
    num: "05",
    action: "Digitise the Workflow",
    outcome: "AyurMitra HealOS",
    targetId: "features",
  },
  {
    num: "06",
    action: "Experience Health Beyond the Clinic",
    outcome: "SwaGrama Darshan Visit",
    targetId: "events",
  },
  {
    num: "07",
    action: "Live the Learning",
    outcome: "Residential Gurukul",
    targetId: "events",
  },
  {
    num: "08",
    action: "Collaborate",
    outcome: "Professional Network",
    targetId: "globalayurx",
  },
  {
    num: "09",
    action: "Expand the Impact",
    outcome: "Community Health",
    targetId: "globalayurx",
  },
];
