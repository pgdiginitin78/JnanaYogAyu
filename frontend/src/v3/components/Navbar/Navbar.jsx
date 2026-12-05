import { Link } from "react-router-dom";
import {
  Award,
  BookOpen,
  Building2,
  Calendar,
  Camera,
  ClipboardCheck,
  FileText,
  Globe,
  GraduationCap,
  Headphones,
  Heart,
  HeartHandshake,
  Leaf,
  LogIn,
  Megaphone,
  Mic,
  Palette,
  Repeat,
  Share2,
  ShoppingCart,
  Sparkles,
  Sprout,
  Stethoscope,
  Users,
} from "lucide-react";
import logo from "../../../assets/images/brand/horizontal-logo.webp";
import imgAyurXHero from "../../../assets/images/v2/ayurx-healthcare-hero.jpg";
import imgBarterMarket from "../../../assets/images/v2/barter-marketplace.jpg";
import imgEcoCampus from "../../../assets/images/v2/ecosphere-gurukul-campus.jpg";
import imgInsightEvents from "../../../assets/images/v2/insight-events-gathering.jpg";
import imgSwagramaMain from "../../../assets/images/home/swagrama-main.webp";
import imgClinicTech from "../../../assets/images/home/section-two/card1-clinic-tech.webp";
import imgWarmConsultation from "../../../assets/images/marketplace/warm-ayurveda-clinic-consultation.webp";
import imgHerbalStill from "../../../assets/images/marketplace/ayurvedic-herbal-still-life.webp";
import imgServiceDigital from "../../../assets/images/home/services/service-digital.webp";
import imgServiceConsultancy from "../../../assets/images/home/services/service-consultancy.webp";
import imgServiceBranding from "../../../assets/images/home/services/service-branding.webp";
import imgResourceBlog from "../../../assets/images/home/resources/resource-blog.webp";
import imgResourcePodcast from "../../../assets/images/home/resources/resource-podcast.webp";
import imgResourceWhitepaper from "../../../assets/images/home/resources/resource-whitepaper.webp";
import imgLearningCircle from "../../../assets/images/community/traditional-gurukul-learning-circle.webp";
import imgGoldenGathering from "../../../assets/images/community/golden-gathering-under-the-tree.webp";
import imgGurukulLesson from "../../../assets/images/gurukul/traditional-ayurveda-gurukul-lesson.webp";
import imgRainyAcademy from "../../../assets/images/shatayush/rainy-academy-hd.webp";
import MegaMenu from "./MegaMenu";
import { getMegaMenuSections, navbarMenuWithPaths } from "./navbarMenu";

const ICON_MAP = {
  "Clinical Management": Stethoscope,
  "IPD / OPD": Building2,
  "Website Development": Globe,
  "Social Media": Share2,
  Marketing: Megaphone,
  Shoots: Camera,
  "Photography & Video Shoots": Camera,
  Podcast: Mic,
  "Logo & Branding": Palette,
  Barter: Repeat,
  "Barter / eShop": Repeat,
  "JnanaGram Development": Sprout,
  Branding: Award,
  SOP: ClipboardCheck,
  "Standard Operating Procedures (SOP)": ClipboardCheck,
  "Staff Development": Users,
  Academy: GraduationCap,
  "Root Healer Commune": HeartHandshake,
  Gurukul: Leaf,
  Blogs: BookOpen,
  "White Papers": FileText,
  Podcasts: Headphones,
  Events: Calendar,
};

const MENU_META = {
  "GlobalAyurX / Services": {
    badge: "HealthTech Platform",
    description:
      "End-to-end Ayurvedic practice infrastructure, clinical workflows, media studio, and conscious commerce.",
    image: imgAyurXHero,
  },
  "Clinical Management": {
    badge: "Practice Core",
    description:
      "Digital Prakriti intake, electronic health records & precision treatment protocols.",
    image: imgClinicTech,
  },
  "IPD / OPD": {
    badge: "Care Flow",
    description:
      "Seamless inpatient Panchakarma ward scheduling and outpatient appointments.",
    image: imgWarmConsultation,
  },
  "Website Development": {
    badge: "Digital Clinic",
    description:
      "Custom booking-ready web presence crafted for Ayurvedic physicians & retreats.",
    image: imgServiceDigital,
  },
  "Social Media": {
    badge: "Media Studio",
    description:
      "Full-stack authentic storytelling, shoots, podcasts & visual brand presence.",
    image: imgServiceBranding,
  },
  Marketing: {
    badge: "Reach & Growth",
    description:
      "Ethical patient education campaigns rooted in authentic Ayurvedic authority.",
    image: imgServiceConsultancy,
  },
  Shoots: {
    badge: "Visual Production",
    description:
      "Cinema-grade sanctuary photography and clinical reels crafted on location.",
    image: imgServiceBranding,
  },
  "Photography & Video Shoots": {
    badge: "Visual Production",
    description:
      "Cinema-grade sanctuary photography and clinical reels crafted on location.",
    image: imgServiceBranding,
  },
  Podcast: {
    badge: "Voice Studio",
    description:
      "Studio-recorded conversations elevating Vedic wellness and clinician insights.",
    image: imgResourcePodcast,
  },
  "Logo & Branding": {
    badge: "Visual Identity",
    description:
      "Timeless emblems, botanical typography, and cohesive practice aesthetics.",
    image: imgServiceBranding,
  },
  Barter: {
    badge: "Circular Trade",
    description:
      "Community medicinal herb, formulation, and ethical resource exchange.",
    image: imgBarterMarket,
  },
  "Barter / eShop": {
    badge: "Circular Trade",
    description:
      "Community medicinal herb, formulation, and ethical resource exchange.",
    image: imgBarterMarket,
  },
  Ecosphere: {
    badge: "Sanctuary Blueprint",
    description:
      "Co-create regenerative JnanaGram ecosystems with proven operational standards and brand stewardship.",
    image: imgEcoCampus,
  },
  "JnanaGram Development": {
    badge: "Eco-Village",
    description:
      "Masterplanning self-sustaining healing campuses in harmony with land & water.",
    image: imgSwagramaMain,
  },
  Branding: {
    badge: "Positioning",
    description:
      "Culturally rooted identity systems that honor Bharatiya Chikitsa heritage.",
    image: imgServiceBranding,
  },
  SOP: {
    badge: "Excellence",
    description:
      "Standardized Panchakarma therapy, hygiene, and guest hospitality playbooks.",
    image: imgHerbalStill,
  },
  "Standard Operating Procedures (SOP)": {
    badge: "Excellence",
    description:
      "Standardized Panchakarma therapy, hygiene, and guest hospitality playbooks.",
    image: imgHerbalStill,
  },
  "Staff Development": {
    badge: "People & Care",
    description:
      "Structured clinical therapist mentorship and mindful team upskilling.",
    image: imgLearningCircle,
  },
  JnanaGurukul: {
    badge: "Lineage & Learning",
    description:
      "Living residential wisdom transmissions uniting classical Samhita study with collective healing.",
    image: imgGurukulLesson,
  },
  Academy: {
    badge: "Seasonal Study",
    description:
      "Guided Ritucharya cohorts and foundational Ayurvedic mastery programs.",
    image: imgRainyAcademy,
  },
  "Root Healer Commune": {
    badge: "Circle of Healers",
    description:
      "Peer fellowship connecting vaidyas, growers, and regenerative practitioners.",
    image: imgGoldenGathering,
  },
  Gurukul: {
    badge: "Immersive Sanctuary",
    description:
      "Direct guru-shishya residential apprenticeship inside living botanical gardens.",
    image: imgGurukulLesson,
  },
  "Insights / Resources": {
    badge: "Knowledge Library",
    description:
      "Research white papers, seasonal journals, live events, and voice transmissions from SwaGrama.",
    image: imgInsightEvents,
  },
  Blogs: {
    badge: "Editorial",
    description:
      "Accessible essays on Dinacharya, Prakriti harmony, and preventive living.",
    image: imgResourceBlog,
  },
  "White Papers": {
    badge: "Research",
    description:
      "Evidence-backed clinical publications and ecosystem impact documentation.",
    image: imgResourceWhitepaper,
  },
  Podcasts: {
    badge: "Audio Series",
    description:
      "Long-form dialogues with senior Acharyas, farmers, and holistic thinkers.",
    image: imgResourcePodcast,
  },
  Events: {
    badge: "Gatherings",
    description:
      "Seasonal retreats, medical symposia, and sacred community immersions.",
    image: imgInsightEvents,
  },
};

function getMenuIcon(label) {
  return ICON_MAP[label] || Sparkles;
}

function getMenuMeta(label) {
  return (
    MENU_META[label] || {
      badge: "JnanaYogAyu",
      description: `Explore dedicated pathways within ${label}.`,
      image: imgSwagramaMain,
    }
  );
}

function Navbar() {
  return (
    <MegaMenu
      navItems={navbarMenuWithPaths}
      logoSrc={logo}
      logoAlt="JnanaYogAyu"
      logoPath="/v3"
      getSubMenuSections={getMegaMenuSections}
      getIcon={getMenuIcon}
      getMeta={getMenuMeta}
      renderRightActions={(closeAll) => (
        <>
          <Link
            to="/v3/wishlist"
            onClick={closeAll}
            aria-label="Wishlist"
            title="Wishlist"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#0f3d26]/15 bg-[#FBF8F1] text-[#0f3d26] hover:border-[#C9A45C] hover:bg-[#e6efea] hover:scale-105 transition-all"
          >
            <Heart className="h-[18px] w-[18px]" />
          </Link>

          <Link
            to="/v3/cart"
            onClick={closeAll}
            aria-label="Cart"
            title="Cart"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#0f3d26]/15 bg-[#FBF8F1] text-[#0f3d26] hover:border-[#C9A45C] hover:bg-[#e6efea] hover:scale-105 transition-all"
          >
            <ShoppingCart className="h-[18px] w-[18px]" />
          </Link>

          <Link
            to="/v3/login"
            onClick={closeAll}
            className="inline-flex h-10 items-center justify-center gap-1.5 rounded-full bg-gradient-to-r from-[#0f3d26] to-[#1a5c3a] px-4 2xl:px-5 text-xs font-bold tracking-wide text-[#FAF5E8] shadow-sm ring-1 ring-[#C9A45C]/30 hover:shadow-md hover:ring-[#C9A45C] transition-all whitespace-nowrap"
          >
            <LogIn className="h-3.5 w-3.5 text-[#C9A45C]" />
            <span>Login</span>
          </Link>
        </>
      )}
      renderMobileActions={(closeAll) => (
        <>
          <Link
            to="/v3/wishlist"
            onClick={closeAll}
            className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-full border border-[#0f3d26]/20 bg-white px-4 py-2 text-xs font-bold text-[#0f3d26] hover:bg-[#e6efea]"
          >
            <Heart className="h-4 w-4 text-[#8b6534]" />
            <span>Wishlist</span>
          </Link>
          <Link
            to="/v3/cart"
            onClick={closeAll}
            className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-full border border-[#0f3d26]/20 bg-white px-4 py-2 text-xs font-bold text-[#0f3d26] hover:bg-[#e6efea]"
          >
            <ShoppingCart className="h-4 w-4 text-[#8b6534]" />
            <span>Cart</span>
          </Link>
          <Link
            to="/v3/login"
            onClick={closeAll}
            className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#0f3d26] to-[#1a5c3a] px-5 py-2.5 text-xs font-bold text-[#FAF5E8] hover:brightness-110"
          >
            <LogIn className="h-4 w-4 text-[#C9A45C]" />
            <span>Login</span>
          </Link>
        </>
      )}
    />
  );
}

export default Navbar;
