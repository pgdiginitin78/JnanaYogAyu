import { useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Compass,
  Cpu,
  Layers,
  Palette,
  Stethoscope,
} from "lucide-react";
import AnimatedLeadershipDeck from "../../../components/ui/AnimatedLeadershipDeck";
import EditorialCollageHero from "../../../components/ui/EditorialCollageHero";

import aboutHeroImg from "../../../assets/images/about/about-hero-sanctuary.jpg";
import pillarRitualImg from "../../../assets/images/about/about-pillar-ritual.jpg";
import pillarDigitalImg from "../../../assets/images/about/about-pillar-digital.jpg";
import pillarVillageImg from "../../../assets/images/about/about-pillar-village.jpg";
import santoshImg from "../../../assets/images/about/leader-santosh-lineage.jpg";
import bhushanPuranikImg from "../../../assets/images/about/leader-bhushan-puranik-tech.jpg";
import bhushanRoutImg from "../../../assets/images/about/leader-bhushan-rout-ops.jpg";
import harshalPatilImg from "../../../assets/images/about/leader-harshal-patil-systems.jpg";
import samruddhiImg from "../../../assets/images/about/leader-samruddhi-brand.jpg";

const ORDERED_JYA_LEADERS = [
  {
    id: "santosh-suryawanshi",
    initials: "SS",
    name: "Vaidya Santosh Suryawanshi",
    credentials: "M.D. (Ayurveda), P.G.C.C.",
    role: "Founder, CEO & Promoter · Ayurvedic Expert",
    pillarTag: "Preventive Ayurveda · 23+ Years",
    icon: Stethoscope,
    image: santoshImg,
    bio: "Practicing classical Ayurveda with a focus on preventive therapy for over 23 years, Vaidya Santosh Suryawanshi leads JnanaYogAyu Pvt. Ltd. as CEO & Promoter, partners in SwaGrama Ayurveda Yoga Nisarga Agro Tourism LLP, and directs Ayurvijnana Chikitsalaya—bringing Vedic longevity frameworks into accessible everyday living.",
    entities: [
      "CEO & Promoter, JnanaYogAyu Pvt. Ltd.",
      "Partner, SwaGrama Agro Tourism LLP",
      "Proprietor, Ayurvijnana Chikitsalaya",
    ],
  },
  {
    id: "bhushan-puranik",
    initials: "BP",
    name: "Mr. Bhushan Puranik",
    credentials: "CTO · 17+ Years Tech Entrepreneurship",
    role: "Co-Founder & Technology Architect",
    pillarTag: "GlobalAyurX Digital Platform",
    icon: Cpu,
    image: bhushanPuranikImg,
    bio: "A seasoned technology entrepreneur with over 17 years building scalable software architectures, Bhushan Puranik leads technology at JnanaYogAyu—engineering the GlobalAyurX clinical infrastructure, AyurMitra wellness companion, and integrated digital workflows.",
    entities: [
      "CTO & Technology Architect, JnanaYogAyu",
      "GlobalAyurX Clinical Suite",
      "AyurMitra Wellness Platform",
    ],
  },
  {
    id: "bhushan-rout",
    initials: "BR",
    name: "Mr. Bhushan Rout",
    credentials: "Executive Leadership · JYA Ecosystem",
    role: "Core Leadership · Operations & Stewardship",
    pillarTag: "Sanctuary Operations & Alignment",
    icon: Layers,
    image: bhushanRoutImg,
    bio: "Guiding institutional alignment within the JnanaYogAyu leadership collective, Bhushan Rout oversees cross-pillar coordination, operational execution, and sanctuary readiness uniting SwaGrama initiatives with holistic partner programs.",
    entities: [
      "JnanaYogAyu Executive Collective",
      "Ecosphere & Sanctuary Operations",
      "Cross-Pillar Execution",
    ],
  },
  {
    id: "harshal-patil",
    initials: "HP",
    name: "Mr. Harshal Patil",
    credentials: "Core Leadership · JYA Ecosystem",
    role: "Core Leadership · Systems & Initiatives",
    pillarTag: "Strategic Systems & Outreach",
    icon: Compass,
    image: harshalPatilImg,
    bio: "Contributing across JnanaYogAyu's core leadership circle, Harshal Patil supports structured execution, platform initiatives, and ecosystem collaboration that translate JYA's preventive framework into accessible everyday experiences.",
    entities: [
      "JnanaYogAyu Leadership Collective",
      "Strategic Systems & Growth",
      "Digital & Community Outreach",
    ],
  },
  {
    id: "samruddhi-puranik",
    initials: "SP",
    name: "Mrs. Samruddhi Puranik",
    credentials: "Strategist & Brand Architect",
    role: "Core Leadership · Brand & Digital Growth",
    pillarTag: "Brand Architecture & Narrative",
    icon: Palette,
    image: samruddhiImg,
    bio: "Specializing in digital strategy, visual identity, and authentic ecosystem storytelling, Samruddhi Puranik shapes how JnanaYogAyu and SwaGrama communicate conscious longevity and Ayurvedic heritage across modern touchpoints.",
    entities: [
      "Strategist & Brand Architect, JnanaYogAyu",
      "Digital Positioning & Identity",
      "SwaGrama Sanctuary Narrative",
    ],
  },
];

const MARQUEE_TOKENS = [
  "100-YEAR LIVING FRAMEWORK™",
  "PREVENTIVE AYURVEDA",
  "SWAGRAMA LAVALE, PUNE",
  "GLOBALAYURX ARCHITECTURE",
  "JNANAGURUKUL LINEAGE",
  "ONE UNIVERSE · ONE FAMILY",
];

const EDITORIAL_CHAPTERS = [
  {
    num: "01",
    tag: "Root Heritage",
    title: "Classical Samhitas Translated into Everyday Rhythm",
    description:
      "Rather than keeping Ayurveda confined to clinics or textbooks, JnanaYogAyu weaves seasonal Ritucharya, daily Dinacharya, and mindful nutrition into effortless household habits.",
    image: pillarRitualImg,
  },
  {
    num: "02",
    tag: "Digital Bridge",
    title: "Purpose-Built Care Intelligence via GlobalAyurX",
    description:
      "Through seamless clinical software, OPD/IPD scheduling, and the AyurMitra companion ecosystem, physicians and families stay connected across every stage of preventive wellness.",
    image: pillarDigitalImg,
  },
  {
    num: "03",
    tag: "SwaGrama Sanctuary",
    title: "Where Earth-First Villages Meet Modern Longevity",
    description:
      "Nested near Lavale in the Pune foothills, SwaGrama embodies regenerative community living, natural farming, and residential retreats designed for lasting generational vitality.",
    image: pillarVillageImg,
  },
];

const BENTO_MICRO_PILLARS = [
  {
    id: "dinacharya",
    label: "Dinacharya",
    headline: "Aligned Daily Circadian Rhythm",
    detail:
      "Practical breathwork, digestion awareness, and restorative rest cues harmonized with regional seasons.",
  },
  {
    id: "globalayurx",
    label: "GlobalAyurX",
    headline: "Physician-Grade Digital Workflows",
    detail:
      "Unified consultation records, clinical management, and ethical herbal marketplace infrastructure.",
  },
  {
    id: "swagrama",
    label: "SwaGrama",
    headline: "Community & Agro-Wellness Village",
    detail:
      "Live immersive sanctuary near Symbiosis–Lavale Road dedicated to Panchakarma renewal and conscious learning.",
  },
];

function AboutLeadershipSection() {
  const [spotlightLeader, setSpotlightLeader] = useState(0);
  const [activeChapter, setActiveChapter] = useState(0);
  const [bentoTab, setBentoTab] = useState(0);

  return (
    <div className="w-full overflow-x-clip bg-[#FAF8F4] text-[#1A1815]">
      {/* 1. 21st.dev Editorial Collage Hero (hero-04 + ImagesBadge) */}
      <EditorialCollageHero
        badgeImages={ORDERED_JYA_LEADERS.map((leader) => ({
          id: leader.id,
          src: leader.image,
          alt: leader.name,
        }))}
        badgeLabel="05 Stewards · About JnanaYogAyu"
        titleLine1="Timeless Ayurveda,"
        titleLine2="Built for a Century."
        description="Uniting 23+ years of classical Ayurvedic wisdom, Yoga therapy, digital architecture, and SwaGrama sanctuary living into one calm preventive ecosystem."
        washImage={pillarDigitalImg}
        primaryImage={aboutHeroImg}
        secondaryImage={pillarRitualImg}
        primaryAlt="Sunlit Travertine Courtyard at SwaGrama Sanctuary"
        secondaryAlt="Classical Ayurvedic Herbal & Manuscript Lineage"
        primaryCta={{ label: "Meet JYA Leadership", href: "#jya-leadership-fan" }}
        secondaryCta={{ label: "Our Philosophy", href: "#jya-story-track" }}
        metrics={[
          { value: "23+ Yrs", label: "Clinical Practice" },
          { value: "05", label: "Core Stewards" },
          { value: "100-Yr", label: "Living Framework™" },
        ]}
      />

      {/* Clean Warm Champagne Infinite Kinetic Ribbon */}
      <div className="overflow-hidden border-y border-[#E6DEC8] bg-[#F7F2E8] py-3.5">
        <motion.div
          animate={{ x: ["0%", "-50%"] }}
          transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
          className="flex w-max items-center gap-8 whitespace-nowrap"
        >
          {[...MARQUEE_TOKENS, ...MARQUEE_TOKENS].map((token, idx) => (
            <div key={`${token}-${idx}`} className="flex items-center gap-8">
              <span className="text-[11px] font-bold uppercase tracking-[0.26em] text-[#1A1815]/80">
                {token}
              </span>
              <span aria-hidden="true" className="text-xs text-[#C9A45C]">
                ✦
              </span>
            </div>
          ))}
        </motion.div>
      </div>

      {/* 2. Interactive 21st.dev Team Fan Stage (01 -> 05 Strict Order) */}
      <section
        id="jya-leadership-fan"
        aria-label="JYA Executive Leadership"
        className="bg-[#F7F3EA] border-b border-[#E6DEC8]"
      >
        <AnimatedLeadershipDeck
          members={ORDERED_JYA_LEADERS}
          activeIndex={spotlightLeader}
          onActiveChange={setSpotlightLeader}
        />
      </section>

      {/* 3. Trending Awwwards Sticky Manifesto + Editorial Chapter Spread */}
      <section
        id="jya-story-track"
        aria-label="Our Philosophy Chapters"
        className="bg-white border-b border-[#E6DEC8] py-16 sm:py-24 px-4 sm:px-6 lg:px-12"
      >
        <div className="mx-auto max-w-7xl grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          {/* Pinned Sticky Manifesto Statement */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-6">
            <span className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.24em] text-[#8b6534]">
              <span className="h-px w-6 bg-[#C9A45C]" />
              <span>02 / Philosophy &amp; Craft</span>
            </span>

            <h2 className="font-serif text-3xl sm:text-5xl font-bold text-[#1A1815] leading-[1.06] tracking-tight">
              Built Around Real{" "}
              <span className="italic font-normal text-[#0f3d26]">Human</span>{" "}
              Rhythm
            </h2>

            <p className="text-sm sm:text-base text-[#1A1815]/75 leading-relaxed">
              Every initiative inside JnanaYogAyu follows three enduring
              shifts—moving health from reactive treatment to conscious daily
              prevention, from isolated apps to calm ecological living.
            </p>

            {/* Kinetic Chapter Index Pills */}
            <div className="flex flex-col gap-2 pt-2">
              {EDITORIAL_CHAPTERS.map((chap, idx) => {
                const selected = activeChapter === idx;
                return (
                  <button
                    key={chap.num}
                    type="button"
                    onClick={() => setActiveChapter(idx)}
                    onMouseEnter={() => setActiveChapter(idx)}
                    className={`relative text-left rounded-2xl px-4 py-3 transition-colors flex items-center justify-between ${
                      selected
                        ? "text-white"
                        : "text-[#1A1815] hover:bg-[#FAF8F4]"
                    }`}
                  >
                    {selected && (
                      <motion.span
                        layoutId="storyChapterPill"
                        transition={{
                          type: "spring",
                          stiffness: 340,
                          damping: 30,
                        }}
                        className="absolute inset-0 rounded-2xl bg-[#0f3d26]"
                      />
                    )}
                    <span className="relative z-10 flex items-center gap-3">
                      <span
                        className={`font-mono text-xs font-bold ${
                          selected ? "text-[#E7D7B5]" : "text-[#8b6534]"
                        }`}
                      >
                        {chap.num}
                      </span>
                      <span className="font-serif text-base font-bold">
                        {chap.tag}
                      </span>
                    </span>
                    <ArrowRight
                      className={`relative z-10 h-4 w-4 ${
                        selected ? "text-[#C9A45C]" : "text-[#1A1815]/40"
                      }`}
                    />
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Overlapping Editorial Picture Spreads */}
          <div className="lg:col-span-7 space-y-12">
            {EDITORIAL_CHAPTERS.map((chap, idx) => {
              const isCurrent = activeChapter === idx;
              return (
                <article
                  key={chap.num}
                  onMouseEnter={() => setActiveChapter(idx)}
                  className="group relative pb-10 sm:pb-12"
                >
                  <div className="overflow-hidden rounded-[2rem] border border-[#E6DEC8] bg-[#FAF8F4]">
                    <img
                      src={chap.image}
                      alt={chap.title}
                      className="aspect-[16/10] w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                    />
                  </div>

                  {/* Overlapping Floating Caption Card (Editorial Magazine Signature) */}
                  <div
                    className={`relative mx-3 sm:mx-8 -mt-12 sm:-mt-16 rounded-3xl border bg-white p-6 sm:p-7 transition-all duration-300 shadow-[0_18px_45px_rgba(26,24,21,0.08)] ${
                      isCurrent ? "border-[#C9A45C]" : "border-[#E6DEC8]"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-[#8b6534]">
                        CHAPTER {chap.num} · {chap.tag}
                      </span>
                      <span className="h-2 w-2 rounded-full bg-[#C9A45C]" />
                    </div>
                    <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#1A1815] leading-snug">
                      {chap.title}
                    </h3>
                    <p className="mt-2 text-xs sm:text-sm text-[#1A1815]/75 leading-relaxed">
                      {chap.description}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. Variable Bento Grid & Architectural Closing Invitation */}
      <section
        aria-label="JYA Ecosystem Bento and Connect"
        className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-12 py-16 sm:py-24 space-y-6"
      >
        <div className="grid grid-cols-1 md:grid-cols-12 md:auto-rows-[210px] gap-5">
          {/* Bento Tile 1 (Large Sanctuary Showcase) */}
          <div className="md:col-span-7 md:row-span-2 group relative min-h-[290px] overflow-hidden rounded-[2rem] border border-[#E6DEC8] bg-[#FAF8F4]">
            <img
              src={aboutHeroImg}
              alt="Sunlit Travertine Courtyard at SwaGrama Sanctuary near Lavale, Pune"
              className="absolute inset-0 h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
            />
            <div className="relative z-10 flex h-full flex-col justify-between p-6 sm:p-8">
              <span className="self-start rounded-full border border-[#E6DEC8] bg-white/95 px-4 py-1 text-[10px] font-bold uppercase tracking-[0.2em] text-[#8b6534] shadow-sm">
                Lavale · Pune Sanctuary
              </span>

              <div className="max-w-lg rounded-3xl border border-[#E6DEC8] bg-white/95 p-5 sm:p-6 backdrop-blur-md shadow-sm">
                <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#1A1815]">
                  SwaGrama Community Sanctuary
                </h3>
                <p className="mt-1.5 text-xs sm:text-sm text-[#1A1815]/75 leading-relaxed">
                  Our earth-connected eco-wellness campus combining Panchakarma
                  renewal, agro-tourism, and seasonal learning circles.
                </p>
              </div>
            </div>
          </div>

          {/* Bento Tile 2 (Typographic Philosophy Stat Card) */}
          <div className="md:col-span-5 md:row-span-1 rounded-[2rem] border border-[#E6DEC8] bg-white p-6 sm:p-7 flex flex-col justify-between">
            <span className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#8b6534]">
              Core Ethos
            </span>
            <p className="font-serif text-xl sm:text-2xl font-bold text-[#1A1815] leading-snug">
              “One Universe. One Community. One Family.{" "}
              <span className="italic font-normal text-[#0f3d26]">
                One Life.
              </span>
              ”
            </p>
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#1A1815]/55">
              Vaidya Santosh Suryawanshi
            </p>
          </div>

          {/* Bento Tile 3 (Interactive Micro-Widget Inside Bento) */}
          <div className="md:col-span-5 md:row-span-1 rounded-[2rem] border border-[#E6DEC8] bg-[#F7F3EA] p-6 flex flex-col justify-between gap-3">
            <div className="flex flex-wrap gap-1.5">
              {BENTO_MICRO_PILLARS.map((tab, idx) => {
                const active = bentoTab === idx;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setBentoTab(idx)}
                    className={`rounded-full px-3 py-1 text-[10px] font-bold uppercase tracking-[0.16em] transition-colors ${
                      active
                        ? "bg-[#0f3d26] text-white"
                        : "bg-white text-[#1A1815]/75 border border-[#E6DEC8] hover:border-[#C9A45C]"
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={BENTO_MICRO_PILLARS[bentoTab].id}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.2 }}
              >
                <p className="font-serif text-lg font-bold text-[#1A1815]">
                  {BENTO_MICRO_PILLARS[bentoTab].headline}
                </p>
                <p className="mt-1 text-xs text-[#1A1815]/75 leading-relaxed">
                  {BENTO_MICRO_PILLARS[bentoTab].detail}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Full-Width Calm Light Closing Bar */}
        <div className="rounded-[2rem] border border-[#E6DEC8] bg-white px-6 sm:px-10 py-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-1.5 max-w-xl">
            <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#8b6534]">
              Walk With Our Ecosystem
            </p>
            <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#1A1815]">
              Experience SwaGrama, GlobalAyurX &amp; Membership Circles
            </h3>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <Link
              to="/v3/membership"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#0f3d26] px-7 py-2.5 text-xs font-bold uppercase tracking-wider text-white hover:bg-[#195335] transition-colors"
            >
              <span>Membership Plans</span>
              <ArrowRight className="h-3.5 w-3.5 text-[#E7D7B5]" />
            </Link>
            <Link
              to="/v3/contact-us"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#E6DEC8] bg-[#FAF8F4] px-6 py-2.5 text-xs font-bold uppercase tracking-wider text-[#1A1815] hover:border-[#0f3d26] transition-colors"
            >
              <span>Contact Us</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

export default AboutLeadershipSection;
