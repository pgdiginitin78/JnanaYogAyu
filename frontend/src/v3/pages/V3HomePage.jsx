import { useState } from "react";
import {
  BedDouble,
  Globe,
  HeartPulse,
  Repeat,
  Smartphone,
  Stethoscope,
} from "lucide-react";
import { GalleryCarousel21st } from "../../v2/components/TwentyFirstComponents";
import {
  INITIAL_BLOGS,
  INITIAL_PODCASTS,
  INITIAL_WHITEPAPERS,
  V2_IMAGES,
} from "../../v2/data/v2Data";
import HeroSection from "../components/Hero";
import MantraSection from "../components/Mantra";
import Timeline from "../components/Timeline";
import WhyJyaSection from "../components/WhyJya";
import {
  ClinicalAndAcademySection,
  MarketplaceAndCampsSection,
  MembershipConferenceRoadmapSection,
} from "../components/HomeShowcase";

const PILLAR_TIMELINE_ITEMS = [
  {
    tag: "Pillar 01 · Longevity Movement",
    title: "Shatayush World",
    description:
      "A people-first preventive wellness movement dedicated to healthy 100-year living and interactive personal self-discovery.",
    to: "/v3/membership",
    cta: "Explore Shatayush World",
    featureCards: [
      {
        badge: "Longevity Philosophy",
        title: "100 Years Life Philosophy",
        description:
          "A holistic philosophy devoted to living a meaningful, balanced, and healthy 100-year life aligned with daily Dinacharya, seasonal Ritucharya rhythms, and preventive Ayurvedic wisdom.",
        image: V2_IMAGES.shatayushSunriseImg,
        to: "/v3/membership",
        cta: "Explore Philosophy",
      },
      {
        badge: "Interactive Experience",
        title: "Self-Awareness",
        subheading: "MuktiKhela Game",
        description:
          "An interactive self-awareness and personal discovery experience guiding seekers through playful reflection, mind-body patterns, and Dosha balance insight.",
        image: V2_IMAGES.muktikhelaSanctuaryImg,
        to: "/v3/jnanagurukul",
        cta: "Play MuktiKhela",
      },
    ],
  },
  {
    tag: "Pillar 02 · Clinical & Digital Ecosystem",
    title: "GlobalAyurX",
    description:
      "Unified Ayurvedic practice technology, digital wellness platforms, curated marketplace exchange, and clinical care booking.",
    to: "/v3/globalayurx-services",
    cta: "Explore GlobalAyurX",
    serviceCards: [
      {
        title: "AyurMitra App",
        icon: Smartphone,
        description:
          "AyurMitra application information and services supporting guided wellness tracking, daily routines, and seamless care connection.",
        to: "/v3/globalayurx-services",
        cta: "Explore AyurMitra",
      },
      {
        title: "Website Development",
        icon: Globe,
        description:
          "Healthcare and wellness website development services tailored for Ayurvedic clinics, physicians, hospitals, and sanctuaries.",
        to: "/v3/globalayurx-services/website-development",
        cta: "Website Services",
      },
      {
        title: "Barter / eShop",
        icon: Repeat,
        description:
          "Barter ecosystem and online marketplace offering classical herbal formulations, organic produce, and trusted community exchange.",
        to: "/v3/globalayurx-services/barter",
        cta: "Visit Barter / eShop",
      },
      {
        title: "IPD / OPD",
        icon: Stethoscope,
        description:
          "Inpatient and outpatient clinical management services streamlining patient intake, Panchakarma ward care, and consultations.",
        to: "/v3/globalayurx-services/ipd-opd",
        cta: "View IPD / OPD",
      },
      {
        title: "Stay Booking",
        icon: BedDouble,
        description:
          "Accommodation and wellness stay booking for restorative retreats, residential therapy programs, and sanctuary visits.",
        to: "/v3/globalayurx-services",
        cta: "Book Stay",
      },
      {
        title: "Therapy Booking",
        icon: HeartPulse,
        description:
          "Therapy discovery and appointment booking to schedule tailored Panchakarma sessions and preventive Ayurvedic rituals.",
        to: "/v3/globalayurx-services/clinical-management",
        cta: "Book Therapy",
      },
    ],
  },
  {
    tag: "Pillar 03 · Regenerative Community Ecosystem",
    title: "Ecosphere",
    description:
      "Co-create sustainable JnanaGram communities rooted in ecological living, authentic Ayurvedic branding, clinical SOP governance, and compassionate staff development.",
    image: V2_IMAGES.ecosphereCampusImg,
    to: "/v3/Ecosphere",
    cta: "Explore Ecosphere",
    EcosphereItems: [
      {
        title: "JnanaGram Development",
        description:
          "Masterplanning regenerative SwaGrama village campuses aligned with land, water, and self-sustaining natural ecology.",
        to: "/v3/Ecosphere/jnanagram-development",
      },
      {
        title: "Branding",
        description:
          "Culturally rooted identity systems and authentic storytelling honoring Bharatiya Chikitsa heritage across wellness ventures.",
        to: "/v3/Ecosphere/branding",
      },
      {
        title: "Standard Operating Procedures (SOP)",
        description:
          "Standardized Panchakarma clinical care workflows, hygiene protocols, quality assurance, and hospitality playbooks.",
        to: "/v3/Ecosphere/sop",
      },
      {
        title: "Staff Development",
        description:
          "Structured vaidya and therapist mentorship, holistic training, and resilient care-team readiness across campuses.",
        to: "/v3/Ecosphere/staff-development",
      },
    ],
  },
];

const HOME_TIMELINE_STEPS = [
  {
    tag: "OPD · IPD · Ayurmitra",
    title: "Services & Clinical Care",
    description:
      "Reserve verified Ayurvedic OPD consultations, supervised IPD care, Panchakarma detoxification, or clinic digital solutions directly.",
    image: V2_IMAGES.ayurxHeroImg,
    bullets: [
      "Direct guest & member booking without signup friction",
      "Vaidya-led OPD, supervised IPD & Panchakarma detox",
      "Automatic 5%–20% discount applied for active pass holders",
    ],
    to: "/v3/globalayurx-services",
    cta: "Book Clinical Services",
  },
  {
    tag: "Admin-Verified Exchange",
    title: "E-Shop & Barter Goods",
    description:
      "Shop pure herbal formulations or list items to sell and barter—verified by Admin quality check before going live to other community users.",
    image: V2_IMAGES.barterHeroImg,
    bullets: [
      "Classical Ayurvedic formulations & seasonal remedies",
      "Dedicated Sell & Barter listing workflow with image upload",
      "Mandatory Admin verification before live community visibility",
    ],
    to: "/v3/globalayurx-services/barter",
    cta: "Enter Barter & E-Shop",
  },
  {
    tag: "10 Students / Batch · 20% Off",
    title: "Academy ",
    description:
      "Apply for 120+ day Summer (स्वग्रीष्मजाविहार), Rainy (स्ववर्ष्यजाविहार), or Winter (स्वहैमन्तजाविहार) residential cohorts across 5 departments & 21 expertise courses with 20% fee scholarship (₹1,12,000).",
    image: V2_IMAGES.gurukulLessonImg,
    bullets: [
      "Only 10 residential students per batch across 5 departments",
      "21 expertise courses under experienced senior Vaidyas",
      "Complimentary entrance exam with 20% EcoSphere grant",
    ],
    to: "/v3/jnanagurukul/academy",
    cta: "Explore Academy Tracks",
  },
  {
    tag: "Lavale Village Sanctuary",
    title: "Community & SwaGrama Visits",
    description:
      "Experience regenerative village rhythms in Lavale through curated Day Immersions or Overnight Business Model stays.",
    image: V2_IMAGES.ecosphereCampusImg,
    bullets: [
      "Regenerative zero-waste campus near Lavale, Pune",
      "Day Immersion & Overnight Business Model experience",
      "Soil-to-kitchen Ayurvedic residential demonstrations",
    ],
    to: "/v3/Ecosphere/jnanagram-development",
    cta: "Plan SwaGrama Visit",
  },
  {
    tag: "5% · 10% · 20% Tiers",
    title: "Membership & Live Events",
    description:
      "Activate JYA Open, Shatayush World (₹500 · 5%), GlobalAyurX (₹5,000 · 10%), or Ecosphere (20%) passes and reserve lecture seats directly.",
    image: V2_IMAGES.membershipSanctuaryHeroImg,
    bullets: [
      "Continuous 5%–20% savings across clinics, shops & stays",
      "Direct reservations for Shatayush lectures & symposia",
      "Unified 6-tab User Dashboard with full analytics",
    ],
    to: "/v3/membership",
    cta: "Compare Membership Passes",
  },
];

const COMBINED_TIMELINE_ITEMS = [...PILLAR_TIMELINE_ITEMS];

function V3HomePage() {
  const [enquiryTopic, setEnquiryTopic] = useState("");

  const handleSelectEnquiry = (topic) => {
    setEnquiryTopic(topic);
    if (!topic) return;
    const enquiryEl = document.getElementById("v3-home-enquiry");
    if (enquiryEl) {
      enquiryEl.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  };

  return (
    <main className="w-full bg-[#FDFBF7]">
      <HeroSection />
      <MantraSection />
      <section className="bg-[#F9F6EE] border-y border-[#EDE5D5]">
        <Timeline
          data={COMBINED_TIMELINE_ITEMS}
          title="Integrated Experience Across Every JYA Pillar"
          subtitle="Explore clinical care, Admin-verified barter exchange, Gurukul admission, SwaGrama visits, and lifetime passes across one connected ecosystem."
        />
      </section>
      <WhyJyaSection />
      <MarketplaceAndCampsSection onSelectEnquiry={handleSelectEnquiry} />
      <ClinicalAndAcademySection onSelectEnquiry={handleSelectEnquiry} />
      <MembershipConferenceRoadmapSection
        onSelectEnquiry={handleSelectEnquiry}
      />

      <section className="bg-[#F9F6EE] border-t border-[#EDE5D5] py-16 lg:py-10 px-4 sm:px-6 lg:px-8 2xl:px-14">
        <div className="w-full space-y-12">
          <GalleryCarousel21st
            eyebrow="Curated Library Carousel · Blogs, Whitepapers & Podcasts"
            title="Read Reflections, Research Papers & Vaidya Episodes"
            subtitle="Slide across our complete publication library with full photography — filter by Essays, PDF Whitepapers, or Audio Dialogues."
            filters={[
              { id: "all", label: "All Library (9)" },
              { id: "blog", label: "Blogs" },
              { id: "whitepaper", label: "Whitepapers" },
              { id: "podcast", label: "Podcasts" },
            ]}
            items={[
              ...INITIAL_BLOGS.map((post, idx) => ({
                id: post.id,
                kind: "blog",
                category: "JYA Journal · Blog",
                tag: post.tag,
                meta: post.meta,
                title: post.title,
                description: post.body,
                image: [
                  V2_IMAGES.resourceBlogImg,
                  V2_IMAGES.shatayushSelfAwarenessImg,
                  V2_IMAGES.shatayushConsciousLongevityImg,
                ][idx % 3],
                to: "/v2/insight?tab=blogs",
                cta: "Read Article",
              })),
              ...INITIAL_WHITEPAPERS.map((paper, idx) => ({
                id: paper.id,
                kind: "whitepaper",
                category: "Research Whitepaper",
                tag: paper.tag,
                meta: paper.meta,
                title: paper.title,
                description: paper.summary,
                image: [
                  V2_IMAGES.resourceWhitepaperImg,
                  V2_IMAGES.serviceConsultancyImg,
                  V2_IMAGES.ecosphereCampusImg,
                ][idx % 3],
                to: "/v2/insight?tab=whitepapers",
                cta: "Download PDF",
              })),
              ...INITIAL_PODCASTS.map((ep, idx) => ({
                id: ep.id,
                kind: "podcast",
                category: "Shatayushi Podcast",
                tag: ep.tag,
                meta: ep.meta,
                title: ep.title,
                description: ep.summary,
                image: [
                  V2_IMAGES.resourcePodcastImg,
                  V2_IMAGES.swagramMainImg,
                  V2_IMAGES.ayurxHeroImg,
                ][idx % 3],
                to: "/v2/insight?tab=podcasts",
                cta: "Watch & Listen",
              })),
            ]}
          />
        </div>
      </section>
    </main>
  );
}

export default V3HomePage;
