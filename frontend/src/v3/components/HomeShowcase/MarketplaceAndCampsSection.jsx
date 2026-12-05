import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Heart,
  Repeat,
  RotateCcw,
} from "lucide-react";
import { PerspectiveGallery } from "../../../components/ui/perspective-gallery";
import {
  MARKETPLACE_CATEGORIES,
  MARKETPLACE_ITEMS,
  MUKTIKHELA_QUESTIONS,
  PATIENT_CAMP_PACKAGES,
} from "./homeShowcaseData";

/**
 * MuktikhelaCheckIn — Compact 3-question interactive Dosha gateway paired with the
 * Natural Marketplace eShop & Barter grid and 23 Patient Camp Packages 3D Perspective Gallery.
 */
export default function MarketplaceAndCampsSection({ onSelectEnquiry }) {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [wishlisted, setWishlisted] = useState({});
  const [quizStep, setQuizStep] = useState(0);
  const [scores, setScores] = useState({ Vata: 0, Pitta: 0, Kapha: 0 });

  const visibleProducts =
    selectedCategory === "All"
      ? MARKETPLACE_ITEMS
      : MARKETPLACE_ITEMS.filter((item) => item.category === selectedCategory);

  const toggleWish = (id) => {
    setWishlisted((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleQuizChoice = (dosha) => {
    setScores((prev) => ({ ...prev, [dosha]: (prev[dosha] || 0) + 1 }));
    setQuizStep((prev) => prev + 1);
  };

  const resetQuiz = () => {
    setQuizStep(0);
    setScores({ Vata: 0, Pitta: 0, Kapha: 0 });
  };

  const dominantDosha =
    Object.entries(scores).sort((a, b) => b[1] - a[1])[0]?.[0] || "Tridosha";

  return (
    <>
      {/* 1. Muktikhela Interactive Self-Awareness Check-In Gate */}
      <section
        aria-label="Muktikhela Self-Awareness Gate"
        className="border-t border-[#EDE5D5] bg-[#FDFBF7] py-14 sm:py-20 px-4 sm:px-6 lg:px-12"
      >
        <div className="mx-auto  grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-4">
            <span className="inline-flex items-center gap-2.5 text-[11px] font-bold uppercase tracking-[0.24em] text-[#8b6534]">
              <span className="h-px w-6 bg-[#C9A45C]" />
              <span>MuktiKhela · मुक्तिखेला Gate of Self-Awareness</span>
            </span>
            <h2 className="font-serif text-3xl sm:text-5xl font-bold text-[#0f3d26] leading-tight">
              Three quick reflections before you{" "}
              <span className="italic font-normal text-[#8b6534]">
                explore the village.
              </span>
            </h2>
            <p className="max-w-xl text-sm sm:text-base text-[#0f3d26]/75 leading-relaxed">
              Experience the playful entry into Shatayush Living—check your
              instant Vata, Pitta, or Kapha baseline or continue into the full
              interactive MuktiKhela ritual.
            </p>
            <Link
              to="/v3/jnanagurukul"
              className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#0f3d26] hover:text-[#8b6534] transition-colors"
            >
              <span>Open Full MuktiKhela Experience</span>
              <ArrowUpRight className="h-4 w-4 text-[#C9A45C]" />
            </Link>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-[2rem] border border-[#C9A45C]/50 bg-[#071E14] p-6 sm:p-8 text-[#FAF5E8] shadow-xl">
              <div className="flex items-center justify-between text-xs">
                <span className="font-mono uppercase tracking-[0.2em] text-[#C9A45C]">
                  Muktikhela · मुक्तिखेला
                </span>
                <span className="font-mono text-[#E7D7B5]">
                  {Math.min(quizStep + 1, MUKTIKHELA_QUESTIONS.length)} /{" "}
                  {MUKTIKHELA_QUESTIONS.length}
                </span>
              </div>
              <p className="mt-1.5 font-serif text-xs text-[#E7D7B5]/80">
                मुक्तिः जीवनस्य उत्सवः · The Play of Liberation
              </p>

              {/* Progress Bar */}
              <div className="mt-4 grid grid-cols-3 gap-1.5">
                {MUKTIKHELA_QUESTIONS.map((_, i) => (
                  <span
                    key={i}
                    className={`h-1 rounded-full transition-colors ${
                      i < quizStep || quizStep >= MUKTIKHELA_QUESTIONS.length
                        ? "bg-[#C9A45C]"
                        : i === quizStep
                          ? "bg-[#E7D7B5]/70"
                          : "bg-white/15"
                    }`}
                  />
                ))}
              </div>

              {quizStep < MUKTIKHELA_QUESTIONS.length ? (
                <div className="mt-6 space-y-4">
                  <h3 className="font-serif text-2xl sm:text-3xl text-white">
                    {MUKTIKHELA_QUESTIONS[quizStep].question}
                  </h3>
                  <div className="grid gap-2.5">
                    {MUKTIKHELA_QUESTIONS[quizStep].options.map((opt) => (
                      <button
                        key={opt.label}
                        type="button"
                        onClick={() => handleQuizChoice(opt.dosha)}
                        className="rounded-2xl border border-white/15 bg-white/5 px-4 py-3 text-left text-sm text-[#FAF5E8] transition-colors hover:border-[#C9A45C] hover:bg-[#C9A45C]/15"
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="mt-6 space-y-4">
                  <span className="inline-block rounded-full border border-[#C9A45C]/50 bg-[#C9A45C]/15 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.2em] text-[#E7D7B5]">
                    Present Resonance · {dominantDosha}
                  </span>
                  <h3 className="font-serif text-2xl text-white">
                    Balanced living starts with observing {dominantDosha} tendencies.
                  </h3>
                  <p className="text-xs sm:text-sm text-[#FAF5E8]/80 leading-relaxed">
                    Connect with our Vaidya team at SwaGrama for Nadi Pariksha
                    and personalized seasonal Dinacharya guidance.
                  </p>
                  <div className="flex flex-wrap items-center gap-3 pt-2">
                    <button
                      type="button"
                      onClick={() =>
                        onSelectEnquiry?.(
                          `MuktiKhela Guidance (${dominantDosha})`
                        )
                      }
                      className="inline-flex items-center gap-2 rounded-full bg-[#C9A45C] px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-[#071E14] hover:bg-[#E7D7B5] transition-colors"
                    >
                      <span>Consult Vaidya</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={resetQuiz}
                      className="inline-flex items-center gap-1.5 rounded-full border border-white/20 px-4 py-2 text-xs font-semibold text-[#FAF5E8]/85 hover:border-[#C9A45C]"
                    >
                      <RotateCcw className="h-3.5 w-3.5" />
                      <span>Replay</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 2. Natural Marketplace · eShop & Barter */}
      <section
        id="marketplace"
        aria-label="Natural Marketplace eShop and Barter"
        className="relative border-t border-[#EDE5D5] bg-[#F9F6EE] py-20 lg:py-12 px-4 sm:px-6 lg:px-12"
      >
        <div className="mx-auto ">
          <div className="mb-12 grid gap-6  lg:items-end">
            <div className="lg:col-span-8">
              <span className="inline-flex items-center gap-2.5 text-[11px] font-bold uppercase tracking-[0.24em] text-[#8b6534]">
                <span className="h-px w-6 bg-[#C9A45C]" />
                <span>Natural Marketplace · eShop &amp; Barter</span>
              </span>
       
              <h2 className="mt-2 font-serif text-3xl sm:text-5xl font-bold text-[#0f3d26] leading-[1.06]">
                Honest goods from the{" "}
                <span className="italic font-normal text-[#8b6534]">
                  living village.
                </span>
              </h2>
            </div>

            <p className="lg:col-span-4 text-sm sm:text-base leading-relaxed text-[#0f3d26]/75">
              Herbal essentials, farm-fresh foods and artisan goods made at and
              around SwaGrama — plus a community barter network to exchange
              seeds, produce and skills.
            </p>
          </div>

          {/* Filter Tabs */}
          <div className="mb-10 flex gap-2 overflow-x-auto pb-2">
            {MARKETPLACE_CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`relative shrink-0 rounded-full border px-5 py-2.5 text-xs sm:text-sm font-semibold transition-colors ${
                    active
                      ? "border-[#0f3d26] text-[#FAF5E8]"
                      : "border-[#EDE5D5] bg-white text-[#0f3d26]/80 hover:border-[#C9A45C]"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="homeMarketplaceFilterPill"
                      transition={{
                        type: "spring",
                        stiffness: 340,
                        damping: 30,
                      }}
                      className="absolute inset-0 rounded-full bg-[#0f3d26]"
                    />
                  )}
                  <span className="relative z-10">{category}</span>
                </button>
              );
            })}
          </div>

          {/* 4-Column Product Grid */}
          <div className="grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {visibleProducts.map((item) => {
              const isWished = Boolean(wishlisted[item.id]);
              return (
                <article key={item.id} className="group flex flex-col">
                  <div className="relative aspect-[4/5] overflow-hidden rounded-[1.6rem] border border-[#EDE5D5] bg-white shadow-sm">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#071E14]/55 via-transparent to-transparent opacity-65 transition-opacity group-hover:opacity-90"
                    />

                    {item.badge && (
                      <span className="absolute left-4 top-4 rounded-full bg-[#FDFBF7] px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-widest text-[#0f3d26] shadow-sm">
                        {item.badge}
                      </span>
                    )}

                    <button
                      type="button"
                      onClick={() => toggleWish(item.id)}
                      aria-label={`Save ${item.title} to wishlist`}
                      className={`absolute right-4 top-4 grid h-10 w-10 place-items-center rounded-full backdrop-blur-md transition-colors ${
                        isWished
                          ? "bg-[#C9A45C] text-[#071E14]"
                          : "bg-[#071E14]/65 text-[#FAF5E8] hover:bg-[#071E14]"
                      }`}
                    >
                      <Heart
                        className={`h-4 w-4 ${isWished ? "fill-current" : ""}`}
                      />
                    </button>

                    <button
                      type="button"
                      onClick={() =>
                        onSelectEnquiry?.(`Marketplace: ${item.title}`)
                      }
                      className="absolute inset-x-4 bottom-4 flex translate-y-0 items-center justify-center gap-2 rounded-full bg-[#C9A45C] py-3 text-xs sm:text-sm font-bold text-[#071E14] shadow-lg transition-all duration-300 md:translate-y-16 md:opacity-0 md:group-hover:translate-y-0 md:group-hover:opacity-100 hover:bg-[#E7D7B5]"
                    >
                      <span>{item.cta}</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>

                  <div className="mt-4 flex items-start justify-between gap-3">
                    <div>
                      <p className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-[#8b6534]">
                        {item.category}
                      </p>
                      <h3 className="mt-1 font-serif text-xl font-bold text-[#0f3d26]">
                        {item.title}
                      </h3>
                      <p className="text-xs text-[#0f3d26]/75">
                        <span className="font-semibold text-[#8b6534]">
                          {item.devanagari}
                        </span>{" "}
                        · {item.subtitle}
                      </p>
                    </div>
                    <div className="shrink-0 text-right">
                      <p className="font-serif text-xl font-bold text-[#0f3d26] inline-flex items-center gap-1">
                        {item.price === "Barter" && (
                          <Repeat className="h-4 w-4 text-[#C9A45C]" />
                        )}
                        <span>{item.price}</span>
                      </p>
                      <p className="text-[11px] text-[#0f3d26]/60">
                        {item.unit}
                      </p>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

    
        </div>
      </section>

      {/* 3. रुग्णशिबिर · 23 Patient Camp Packages (21st.dev Perspective Gallery) */}
      <PerspectiveGallery
        items={PATIENT_CAMP_PACKAGES}
        onEnquire={onSelectEnquiry}
     
      />
    </>
  );
}
