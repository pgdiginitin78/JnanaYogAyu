import { useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import MorphGallery from "../../../components/ui/MorphGallery";
import homeHeroImg from "../../../assets/images/v2/home-sanctuary-hero.jpg";
import homeHeroThumb from "../../../assets/images/home/swagrama-main.webp";
import ayurxHeroImg from "../../../assets/images/v2/ayurx-healthcare-hero.jpg";
import ayurxHeroThumb from "../../../assets/images/home/section-two/card1-clinic-tech.webp";
import ecoCampusImg from "../../../assets/images/v2/ecosphere-gurukul-campus.jpg";
import ecoCampusThumb from "../../../assets/images/home/section-two/card3-community-ecosystem.webp";
import shatayushImg from "../../../assets/images/v2/shatayush-sunrise-veranda.jpg";
import gurukulLessonThumb from "../../../assets/images/gurukul/traditional-ayurveda-gurukul-lesson.webp";
import membershipImg from "../../../assets/images/v2/membership-sanctuary-hero.jpg";
import membershipThumb from "../../../assets/images/membership/membership-hero.webp";

const HERO_SLIDES = [
  {
    src: homeHeroImg,
    thumb: homeHeroThumb,
    alt: "SwaGrama Ayurvedic sanctuary at dawn",
    eyebrow: "Bharatiya Chikitsa · Preventive Longevity",
    title: "Ancient Wisdom, Living Digital Sanctuary.",
    description:
      "Uniting authentic Ayurveda, regenerative SwaGrama community living, and conscious technology into one calm wellness ecosystem.",
    ctaLabel: "Explore GlobalAyurX",
    ctaPath: "/v3/globalayurx-services",
  },
  {
    src: ayurxHeroImg,
    thumb: ayurxHeroThumb,
    alt: "GlobalAyurX clinical intelligence & care architecture",
    eyebrow: "GlobalAyurX · Clinical & Care Suite",
    title: "Precision Care Rooted in Classical Samhitas.",
    description:
      "Seamless clinical management, OPD & IPD workflows, curated media studios, and ethical herbal commerce built for practitioners.",
    ctaLabel: "Clinical Management",
    ctaPath: "/v3/globalayurx-services/clinical-management",
  },
  {
    src: ecoCampusImg,
    thumb: ecoCampusThumb,
    alt: "Ecosphere JnanaGram campus and community sanctuary",
    eyebrow: "Ecosphere · Regenerative Village Blueprint",
    title: "Self-Sustaining Healing Communities.",
    description:
      "Co-create eco-wellness campuses backed by verified operational SOPs, cultural branding, and therapist stewardship.",
    ctaLabel: "Discover Ecosphere",
    ctaPath: "/v3/ecosphere",
  },
  {
    src: shatayushImg,
    thumb: gurukulLessonThumb,
    alt: "JnanaGurukul sunrise academy and living study",
    eyebrow: "JnanaGurukul · Root Healer Commune",
    title: "Residential Immersion in Living Tradition.",
    description:
      "Transformative seasonal academies and guru-shishya fellowships cultivating the next century of holistic vaidyas.",
    ctaLabel: "Enter JnanaGurukul",
    ctaPath: "/v3/jnanagurukul",
  },
  {
    src: membershipImg,
    thumb: membershipThumb,
    alt: "SwaGrama Circle conscious sanctuary membership",
    eyebrow: "SwaGrama Circle · Sanctuary Membership",
    title: "Belong to a Century-Spanning Wellness Way.",
    description:
      "Unlock preventive retreats, priority Ayurvedic care, seasonal learning access, and trusted community barter privileges.",
    ctaLabel: "View Membership",
    ctaPath: "/v3/membership",
  },
];

function HeroSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const currentSlide = HERO_SLIDES[activeIndex] || HERO_SLIDES[0];

  return (
    <section
      aria-label="JnanaYogAyu Sanctuary Hero"
      className="relative w-full overflow-hidden bg-[#071E14]"
    >
      <MorphGallery
        items={HERO_SLIDES}
        index={activeIndex}
        onIndexChange={setActiveIndex}
        autoplay={4000}
        pauseOnHover={false}
        duration={1400}
        noiseScale={3.5}
        edge={0.18}
        drift={0.45}
        arrows={false}
        thumbnails={false}
        heightClass="h-[calc(100svh-4rem)] sm:h-[calc(100svh-4.5rem)] min-h-[600px] max-h-[920px]"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-r from-[#071E14]/90 via-[#071E14]/60 to-[#071E14]/20"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-b from-[#071E14]/40 via-transparent to-[#071E14]/75"
      />

      <div className="pointer-events-none absolute inset-0 z-10 mx-auto flex w-full items-center px-6 sm:px-14 lg:px-20 py-8">
        <div className="flex w-full items-center justify-between gap-10">
          <div className="pointer-events-auto max-w-2xl">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeIndex}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.35, ease: "easeOut" }}
              >
                <h1 className="mt-5 font-serif text-3xl sm:text-5xl lg:text-[3.4rem] font-bold leading-[1.1] tracking-tight text-[#FAF5E8] drop-shadow-sm">
                  {currentSlide.title}
                </h1>

                <p className="mt-4 font-sans text-sm sm:text-base lg:text-lg leading-relaxed text-[#FAF5E8]/85 max-w-xl">
                  {currentSlide.description}
                </p>

                <div className="mt-7 flex flex-wrap items-center gap-3.5">
                  <Link
                    to={currentSlide.ctaPath}
                    className="group inline-flex min-h-[46px] items-center gap-2 rounded-full bg-gradient-to-r from-[#C9A45C] to-[#D9B66E] px-6 py-3 font-sans text-xs sm:text-sm font-bold text-[#071E14] shadow-lg hover:brightness-105 transition-all"
                  >
                    <span>{currentSlide.ctaLabel}</span>
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                  </Link>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
