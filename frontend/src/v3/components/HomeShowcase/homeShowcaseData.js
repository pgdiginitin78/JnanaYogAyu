import { V2_IMAGES } from "../../../v2/data/v2Data";
import camp01Img from "../../../assets/images/camps/camp-01.jpg";
import camp02Img from "../../../assets/images/camps/camp-02.jpg";
import camp03Img from "../../../assets/images/camps/camp-03.jpg";
import camp04Img from "../../../assets/images/camps/camp-04.jpg";
import camp05Img from "../../../assets/images/camps/camp-05.jpg";
import camp06Img from "../../../assets/images/camps/camp-06.webp";
import camp07Img from "../../../assets/images/camps/camp-07.jpg";
import camp08Img from "../../../assets/images/camps/camp-08.webp";
import camp09Img from "../../../assets/images/camps/camp-09.jpg";
import camp10Img from "../../../assets/images/camps/camp-10.webp";
import camp11Img from "../../../assets/images/camps/camp-11.jpg";
import camp12Img from "../../../assets/images/camps/camp-12.webp";
import camp13Img from "../../../assets/images/camps/camp-13.jpg";
import camp14Img from "../../../assets/images/camps/camp-14.jpg";
import camp15Img from "../../../assets/images/camps/camp-15.jpg";
import camp16Img from "../../../assets/images/camps/camp-16.jpg";
import camp17Img from "../../../assets/images/camps/camp-17.jpg";
import camp18Img from "../../../assets/images/camps/camp-18.webp";
import camp19Img from "../../../assets/images/camps/camp-19.webp";
import camp20Img from "../../../assets/images/camps/camp-20.jpg";
import camp21Img from "../../../assets/images/camps/camp-21.jpg";
import camp22Img from "../../../assets/images/camps/camp-22.webp";
import camp23Img from "../../../assets/images/camps/camp-23.jpg";

export const MARKETPLACE_CATEGORIES = [
  "All",
  "Herbal Products",
  "Natural Foods",
  "Artisan Goods",
  "Community Barter",
];

export const MARKETPLACE_ITEMS = [
  {
    id: "p1",
    category: "Herbal Products",
    badge: "Bestseller",
    title: "Triphalā Cūrṇa",
    devanagari: "त्रिफळा चूर्ण",
    subtitle: "Classical digestive blend",
    price: "₹280",
    unit: "100 g",
    image: V2_IMAGES.herbalImg,
    cta: "Enquire to order",
    to: "/v3/globalayurx-services/barter",
  },
  {
    id: "p2",
    category: "Herbal Products",
    badge: null,
    title: "Kṣīrabala Taila",
    devanagari: "क्षीरबला तैल",
    subtitle: "Abhyanga massage oil",
    price: "₹420",
    unit: "200 ml",
    image: V2_IMAGES.panchakarmaImg,
    cta: "Enquire to order",
    to: "/v3/globalayurx-services/barter",
  },
  {
    id: "p3",
    category: "Natural Foods",
    badge: "Farm Fresh",
    title: "A2 Bilona Ghee",
    devanagari: "गावरान तूप",
    subtitle: "Hand-churned, small batch",
    price: "₹950",
    unit: "500 ml",
    image: V2_IMAGES.naturalFoodImg,
    cta: "Enquire to order",
    to: "/v3/globalayurx-services/barter",
  },
  {
    id: "p4",
    category: "Natural Foods",
    badge: null,
    title: "SwaGrama Harvest Box",
    devanagari: "स्वग्राम भाजी",
    subtitle: "Seasonal chemical-free produce",
    price: "₹650",
    unit: "weekly",
    image: V2_IMAGES.card2OrganicMarketImg,
    cta: "Enquire to order",
    to: "/v3/globalayurx-services/barter",
  },
  {
    id: "p5",
    category: "Artisan Goods",
    badge: null,
    title: "Clay Cookware Set",
    devanagari: "मातीची भांडी",
    subtitle: "Hand-thrown village pottery",
    price: "₹1,800",
    unit: "3 pcs",
    image: V2_IMAGES.artisanGoodsImg,
    cta: "Enquire to order",
    to: "/v3/globalayurx-services/barter",
  },
  {
    id: "p6",
    category: "Herbal Products",
    badge: "Seasonal",
    title: "Ṛtu Rasāyana Kit",
    devanagari: "ऋतुरसायन",
    subtitle: "Seasonal rejuvenation pack",
    price: "₹1,450",
    unit: "30 days",
    image: V2_IMAGES.wellnessProgramImg,
    cta: "Enquire to order",
    to: "/v3/globalayurx-services/barter",
  },
  {
    id: "p7",
    category: "Artisan Goods",
    badge: null,
    title: "Kāṣāya Herbal Tea",
    devanagari: "काढा",
    subtitle: "Daily immunity decoction",
    price: "₹340",
    unit: "150 g",
    image: V2_IMAGES.serviceConsultancyImg,
    cta: "Enquire to order",
    to: "/v3/globalayurx-services/barter",
  },
  {
    id: "p8",
    category: "Community Barter",
    badge: "Exchange",
    title: "Seed & Produce Swap",
    devanagari: "वस्तुविनिमय",
    subtitle: "Exchange native seeds, produce, skills",
    price: "Barter",
    unit: "peer swap",
    image: V2_IMAGES.barterMarketImg,
    cta: "Propose an exchange",
    to: "/v3/globalayurx-services/barter",
  },
];

export const PATIENT_CAMP_PACKAGES = [
  { num: "01", title: "HṛdayaRakṣa", focus: "Heart Care", image: camp01Img },
  { num: "02", title: "VṛkkaRakṣa", focus: "Kidney Care", image: camp02Img },
  { num: "03", title: "Madhumeha", focus: "Diabetes Care", image: camp03Img },
  { num: "04", title: "ŚvāsaRakṣa", focus: "Lung & Respiratory", image: camp04Img },
  { num: "05", title: "ManoRakṣa", focus: "Mind & Brain", image: camp05Img },
  { num: "06", title: "AsthiSandhi", focus: "Joint & Spine", image: camp06Img },
  { num: "07", title: "Yogārogya", focus: "Lifestyle", image: camp07Img },
  { num: "08", title: "AgniPācana", focus: "Digestive", image: camp08Img },
  { num: "09", title: "Yakṛta", focus: "Liver Care", image: camp09Img },
  { num: "10", title: "TvakRakṣa", focus: "Skin Care", image: camp10Img },
  { num: "11", title: "StrīSvasthya", focus: "Women's Health", image: camp11Img },
  { num: "12", title: "Mātṛ-Bāla", focus: "Mother & Child", image: camp12Img },
  { num: "13", title: "BālaRakṣa", focus: "Child Health", image: camp13Img },
  { num: "14", title: "Netra-Karṇa-Nāsā", focus: "Eye · Ear · Nose", image: camp14Img },
  { num: "15", title: "Autoimmune", focus: "Autoimmune Care", image: camp15Img },
  { num: "16", title: "Cancer Support", focus: "Supportive Care", image: camp16Img },
  { num: "17", title: "JarāĀrogya", focus: "Senior Citizen", image: camp17Img },
  { num: "18", title: "Mukti", focus: "Freedom", image: camp18Img },
  { num: "19", title: "Immunity", focus: "Immunity Support", image: camp19Img },
  { num: "20", title: "Ayurveda · Yoga · Naturopathy", focus: "Integrated Package", image: camp20Img },
  { num: "21", title: "Rural Agro Wellness", focus: "Tourism Package", image: camp21Img },
  { num: "22", title: "Biodiversity & Nature", focus: "Nature Wellness", image: camp22Img },
  { num: "23", title: "Medical & Wellness", focus: "Tourism Package", image: camp23Img },
];

export const CLINICAL_UNITS = [
  {
    code: "01",
    title: "JYA OPD",
    location: "New Sanghavi Clinic, Pune",
    description:
      "City consultation room for Ayurveda diagnosis, follow-ups and camp enrolment.",
    tags: ["Consultation", "Follow-up"],
    image: V2_IMAGES.opdImg,
    to: "/v3/globalayurx-services/ipd-opd",
  },
  {
    code: "02a",
    title: "Ayurveda OPD",
    location: "SwaGrama, Lavale",
    description:
      "Classical Nadi Pariksha, Prakriti analysis, and personalized Rasayana & Detox therapy planning in the foothills.",
    tags: ["Nadi Pariksha", "Panchakarma Plan"],
    image: V2_IMAGES.panchakarmaImg,
    to: "/v3/globalayurx-services/ipd-opd",
  },
  {
    code: "02b",
    title: "Yoga OPD",
    location: "SwaGrama, Lavale",
    description:
      "Therapeutic Asana, Pranayama prescriptions, and guided breath discipline tailored for metabolic and joint care.",
    tags: ["Therapeutic Yoga", "Pranayama"],
    image: V2_IMAGES.natureTherapyImg,
    to: "/v3/globalayurx-services/clinical-management",
  },
  {
    code: "02c",
    title: "Homoeopathy OPD",
    location: "SwaGrama, Lavale",
    description:
      "Gentle individualized constitutional remedies integrated collaboratively under the unified SwaGrama clinical team.",
    tags: ["Constitutional Care", "Integrated OPD"],
    image: V2_IMAGES.wellnessProgramImg,
    to: "/v3/globalayurx-services/clinical-management",
  },
  {
    code: "03",
    title: "SwaGrama IPD",
    location: "Healing Stay + Clinical Care",
    description:
      "Multi-day restorative indoor admissions combining physician supervision, freshly prepared Ayurvedic diet, and calm nature immersion.",
    tags: ["Residential Stay", "Supervised IPD"],
    image: V2_IMAGES.swagramMainImg,
    to: "/v3/globalayurx-services/ipd-opd",
  },
];

export const CLINICAL_PARTNER_BADGES = [
  "Ayurvijnana Chikitsalaya",
  "Ayurvijnana Yoga Chikitsalaya",
  "SwaBhava Homoeopathy",
  "AyurMitra app",
];

export const SEASONAL_ACADEMIES = [
  {
    devanagari: "हैमन्तजा",
    title: "Winter Academy",
    cycle: "2026–27",
    image: V2_IMAGES.winterAcademyImg,
  },
  {
    devanagari: "ग्रीष्मजा",
    title: "Summer Academy",
    cycle: "2027",
    image: V2_IMAGES.summerAcademyImg,
  },
  {
    devanagari: "वर्ष्यजा",
    title: "Rainy Academy",
    cycle: "2027",
    image: V2_IMAGES.rainyAcademyImg,
  },
  {
    devanagari: "हैमन्तजा",
    title: "Winter Academy",
    cycle: "2027–28",
    image: V2_IMAGES.gurukulLessonImg,
  },
];

export const LEARNING_JOURNEY_STEPS = [
  "Recurring weekly programmes",
  "Monthly programmes",
  "Online events",
  "SwaGrama darshan",
  "Vihar Academy",
  "Residential Gurukul",
];

export const SEASONAL_TOURS = [
  { devanagari: "स्ववर्ष्यजाभ्रमन्ति", title: "Rainy Tour" },
  { devanagari: "स्वहैमन्तजाभ्रमन्ति", title: "Winter Tour" },
  { devanagari: "स्वग्रीष्मजाभ्रमन्ति", title: "Summer Tour" },
];

export const ACADEMY_EVENTS = [
  {
    title: "Signature Day",
    devanagari: "शतायुषी भव",
    description:
      "A Day with आदिवैद्य Root Healer — the signature Shatayus programme.",
  },
  {
    title: "Family Gurukul",
    devanagari: "मामाच्या गावाला सुट्टी",
    description:
      "Master Christmas Family Gurukul — village holidays where families learn together.",
  },
  {
    title: "Recurring Online Events",
    devanagari: "साप्ताहिक",
    description:
      "Weekly and monthly programmes that open the path to Vihar Academy.",
  },
];

export const MEMBERSHIP_MODES = [
  {
    level: "01",
    brand: "JYA",
    title: "Open Membership",
    description:
      "The doorway into the JYA community — online events, reflections and the weekly programme calendar.",
    perks: [
      "Recurring online events",
      "Insights & reflection cards",
      "Community updates",
    ],
    featured: false,
  },
  {
    level: "02",
    brand: "शतायुस्World",
    title: "Life Membership",
    description:
      "For those committing to the 100 Years Life Philosophy and the Shatayus journey.",
    perks: [
      "Shatayus events",
      "Muktikhela self-awareness",
      "Signature Day access",
    ],
    featured: false,
  },
  {
    level: "03",
    badge: "Most chosen",
    brand: "GlobalAyurX",
    title: "Life Membership",
    description:
      "For practitioners and seekers walking the Root Healer clinical path.",
    perks: [
      "Root Healers training",
      "Global Awareness Meets",
      "Residential Gurukul",
    ],
    featured: true,
  },
  {
    level: "04",
    brand: "जैवमण्डल Ecosphere",
    title: "Life Membership",
    description:
      "For builders of the universal village — residence, agro and community projects.",
    perks: [
      "Ecosphere Residential Academy",
      "Seasonal community projects",
      "Village & agro packages",
    ],
    featured: false,
  },
];

export const CONFERENCE_DAYS = [
  {
    date: "25",
    dayNum: 1,
    topic: "Technology",
    devanagari: "वैश्वतंत्रज्ञानसम्मेलन",
    seats: 50,
    barWidthClass: "w-1/3",
  },
  {
    date: "26",
    dayNum: 2,
    topic: "Hospitality",
    devanagari: "वैश्वआतिथ्यसम्मेलन",
    seats: 50,
    barWidthClass: "w-1/3",
  },
  {
    date: "27",
    dayNum: 3,
    topic: "Agriculture",
    devanagari: "वैश्वकृषिसम्मेलन",
    seats: 50,
    barWidthClass: "w-1/3",
  },
  {
    date: "28",
    dayNum: 4,
    topic: "Food & Culture",
    devanagari: "वैश्वसंस्कारपाकसम्मेलन",
    seats: 50,
    barWidthClass: "w-1/3",
  },
  {
    date: "29",
    dayNum: 5,
    topic: "Wellness",
    devanagari: "वैश्वस्वास्थ्यसम्मेलन",
    seats: 50,
    barWidthClass: "w-1/3",
  },
  {
    date: "30",
    dayNum: 6,
    topic: "Ayurveda",
    devanagari: "वैश्ववैद्यसम्मेलन",
    seats: 100,
    barWidthClass: "w-2/3",
  },
  {
    date: "31",
    dayNum: 7,
    topic: "Universal Village",
    devanagari: "लक्ष्यसम्भाव्यसम्मेलन: वैश्वग्राम",
    seats: 150,
    barWidthClass: "w-full",
  },
];

export const DIGITAL_ROADMAP_PHASES = [
  { num: "01", phase: "Phase 1", title: "Foundation Launch" },
  { num: "02", phase: "Phase 2", title: "Multi-Brand Ecosystem Opening" },
  { num: "03", phase: "Phase 3", title: "Scale Engine" },
  { num: "04", phase: "Phase 4", title: "Mega Digital Opening" },
  {
    num: "05",
    phase: "Phase 5",
    title: "Silver Jubilee + Sacred Digital Opening",
  },
  { num: "06", phase: "Phase 6", title: "Continuous Promotions" },
];

export const MUKTIKHELA_QUESTIONS = [
  {
    question: "Your natural body frame?",
    options: [
      { label: "Light, lean", dosha: "Vata" },
      { label: "Medium, athletic", dosha: "Pitta" },
      { label: "Broad, sturdy", dosha: "Kapha" },
    ],
  },
  {
    question: "Everyday digestion & appetite?",
    options: [
      { label: "Irregular, variable", dosha: "Vata" },
      { label: "Strong, sharp hunger", dosha: "Pitta" },
      { label: "Steady, slow metabolism", dosha: "Kapha" },
    ],
  },
  {
    question: "Typical stress response?",
    options: [
      { label: "Restless thoughts, light sleep", dosha: "Vata" },
      { label: "Impatience, intensity", dosha: "Pitta" },
      { label: "Withdrawal, sluggishness", dosha: "Kapha" },
    ],
  },
];
