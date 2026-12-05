import { useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import {
  ACADEMY_EVENTS,
  CLINICAL_PARTNER_BADGES,
  CLINICAL_UNITS,
  LEARNING_JOURNEY_STEPS,
  SEASONAL_ACADEMIES,
  SEASONAL_TOURS,
} from "./homeShowcaseData";

/**
 * ClinicalAndAcademySection — Renders Clinical OPD & IPD facility explorer
 * followed by JnanaGurukul / Vihar Academy (arch frames, 6-step journey, seasonal
 * tours, and upcoming community events) in existing JYA colors.
 */
export default function ClinicalAndAcademySection({ onSelectEnquiry }) {
  const [selectedUnitIndex, setSelectedUnitIndex] = useState(0);
  const activeUnit = CLINICAL_UNITS[selectedUnitIndex] || CLINICAL_UNITS[0];

  return (
    <>
      {/* 1. Clinical OPD & IPD Experience */}
      <section
        id="clinical"
        aria-label="Clinical OPD and IPD"
        className="border-t border-[#EDE5D5] bg-[#FDFBF7] py-10 lg:py-12 px-4 sm:px-6 lg:px-12"
      >
        <div className="mx-auto ">
          <div className="mb-14 grid gap-6  lg:items-end">
            <div className="lg:col-span-8">
              <span className="inline-flex items-center gap-2.5 font-mono text-xs font-bold uppercase tracking-[0.24em] text-[#8b6534]">
                <span className="h-px w-6 bg-[#C9A45C]" />
                <span>Clinical OPD &amp; IPD</span>
              </span>
              <p className="mt-4 font-serif text-base font-semibold text-[#8b6534]">
                JYA Clinical Experience
              </p>
              <h2 className="mt-2 font-serif text-3xl  lg:text-4xl font-bold text-[#0f3d26] leading-[1.04]">
                Care in the city.{" "}
                <span className="italic font-normal text-[#8b6534]">
                  Healing
                </span>{" "}
                in the village.
              </h2>
            </div>

            <p className="lg:col-span-4 text-sm sm:text-base leading-relaxed text-[#0f3d26]/75">
              From the New Sanghavi Clinic in Pune to the SwaGrama OPD &amp; IPD
              in Lavale — Ayurveda, Yoga and Homoeopathy working as one clinical
              team.
            </p>
          </div>

          <div className="grid gap-10 lg:grid-cols-12 items-start">
            {/* Left Interactive Unit List */}
            <div className="lg:col-span-7">
              <div className="divide-y divide-[#EDE5D5] border-y border-[#EDE5D5]">
                {CLINICAL_UNITS.map((unit, idx) => {
                  const selected = idx === selectedUnitIndex;
                  return (
                    <button
                      key={unit.code}
                      type="button"
                      onClick={() => setSelectedUnitIndex(idx)}
                      onMouseEnter={() => setSelectedUnitIndex(idx)}
                      className="group flex w-full items-center gap-5 py-6 text-left transition-colors"
                    >
                

                      <span className="flex-1">
                        <span
                          className={`block font-serif text-lg lg:text-xl font-bold transition-transform duration-300 ${
                            selected
                              ? "translate-x-2 text-[#0f3d26]"
                              : "text-[#0f3d26]/60 group-hover:text-[#0f3d26]"
                          }`}
                        >
                          {unit.title}
                        </span>
                        <span className="mt-1 block text-xs sm:text-sm text-[#0f3d26]/70">
                          {unit.location}
                        </span>
                      </span>

                      <span
                        className={`h-3 w-3 rounded-full transition-colors ${
                          selected ? "bg-[#C9A45C]" : "bg-[#EDE5D5]"
                        }`}
                      />
                    </button>
                  );
                })}
              </div>

              <div className="mt-8 flex flex-wrap gap-2">
                {CLINICAL_PARTNER_BADGES.map((badge) => (
                  <span
                    key={badge}
                    className="rounded-full border border-[#EDE5D5] bg-white px-4 py-2 text-xs font-semibold text-[#0f3d26]"
                  >
                    {badge}
                  </span>
                ))}
              </div>
            </div>

            {/* Right Sticky Selected Unit Card */}
            <div className="lg:col-span-5 lg:sticky lg:top-28">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeUnit.code}
                  initial={{ opacity: 0.4, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0.4, y: -8 }}
                  transition={{ duration: 0.25, ease: "easeOut" }}
                  className="overflow-hidden rounded-[2rem] border border-[#EDE5D5] bg-white shadow-xl"
                >
                  <div className="relative h-64 overflow-hidden">
                    <img
                      src={activeUnit.image}
                      alt={activeUnit.title}
                      className="h-full w-full object-cover object-center"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-[#071E14]/70 via-transparent to-transparent"
                    />
                  </div>

                  <div className="p-7 space-y-4">
                    <div>
                      <p className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-[#8b6534]">
                        {activeUnit.location}
                      </p>
                      <h3 className="mt-1.5 font-serif text-lg lg:text-xl font-bold text-[#0f3d26]">
                        {activeUnit.title}
                      </h3>
                    </div>

                    <p className="text-sm leading-relaxed text-[#0f3d26]/75">
                      {activeUnit.description}
                    </p>

                    <div className="flex flex-wrap gap-2">
                      {activeUnit.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full bg-[#e6efea] px-3 py-1 text-xs font-semibold text-[#0f3d26]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <div className="pt-2 flex flex-wrap gap-3">
                      <button
                        type="button"
                        onClick={() =>
                          onSelectEnquiry?.(
                            `Appointment: ${activeUnit.title} (${activeUnit.location})`
                          )
                        }
                        className="flex-1 rounded-full bg-[#0f3d26] py-3.5 px-5 text-xs sm:text-sm font-bold text-[#FAF5E8] transition-colors hover:bg-[#1a5c3a]"
                      >
                        Request appointment
                      </button>
                      <Link
                        to={activeUnit.to}
                        className="inline-flex items-center justify-center rounded-full border border-[#EDE5D5] bg-[#FBF8F1] px-4 py-3.5 text-xs font-bold text-[#0f3d26] hover:border-[#C9A45C]"
                      >
                        <ArrowRight className="h-4 w-4 text-[#C9A45C]" />
                      </Link>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>

      {/* 2. JnanaGurukul · विहार Academy · SwaGrama365 */}
      <section
        id="academy"
        aria-label="JnanaGurukul Vihar Academy"
        className="border-t border-[#C9A45C]/30 bg-gradient-to-b from-[#071E14] via-[#0B2D1E] to-[#071E14] py-20 lg:py-28 px-4 sm:px-6 lg:px-12 text-[#FAF5E8]"
      >
        <div className="mx-auto ">
          <div className="mb-14 grid gap-6 ">
            <div className="lg:col-span-8">
              <span className="inline-flex items-center gap-2.5 font-mono text-xs font-bold uppercase tracking-[0.24em] text-[#C9A45C]">
                <span className="h-px w-6 bg-[#C9A45C]" />
                <span>JnanaGurukul · Academy</span>
              </span>
              <p className="mt-4 font-serif text-base font-semibold text-[#E7D7B5]">
                SwaGrama
              </p>
              <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-bold leading-[1.04]">
                Three seasons.{" "}
                <span className="italic font-normal text-[#C9A45C]">
                  One cycle.
                </span>{" "}
                120+ days of living learning.
              </h2>
            </div>

            <p className="lg:col-span-4 text-sm sm:text-base leading-relaxed text-[#FAF5E8]/80">
              SwaGrama is a living gurukul. Each seasonal Vihar Academy follows
              the Universal Calendar (वैश्ववर्षपद) — learn online, on darshan
              visits, or fully residential.
            </p>
          </div>

          {/* 4 Arch-Framed Seasonal Academy Cards */}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {SEASONAL_ACADEMIES.map((season, idx) => (
              <article
                key={`${season.title}-${idx}`}
                className="group relative h-[410px] overflow-hidden rounded-t-full rounded-b-[2rem] border border-[#C9A45C]/35 bg-[#0f3d26]"
              >
                <img
                  src={season.image}
                  alt={season.title}
                  className="absolute inset-0 h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-110"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#071E14] via-[#071E14]/50 to-transparent"
                />
                <div className="relative z-10 flex h-full flex-col justify-end p-6">
                 
                  <h3 className="mt-1 font-serif text-xl font-bold text-white">
                    {season.title}
                  </h3>
                  <p className="mt-2 font-mono text-xs uppercase tracking-[0.2em] text-[#C9A45C]">
                    {season.cycle}
                  </p>
                </div>
              </article>
            ))}
          </div>

          {/* Learning Journey Steps + Seasonal Tours & Events */}
          <div className="mt-16 grid gap-12 lg:grid-cols-2">
            <div>
              <p className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-[#C9A45C]">
                Learning journey
              </p>
              <ol className="mt-6 border-b border-white/15">
                {LEARNING_JOURNEY_STEPS.map((step, i) => (
                  <li
                    key={step}
                    className="flex items-center gap-5 border-t border-white/15 py-4"
                  >
                    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-[#C9A45C]/50 font-mono text-xs font-bold text-[#E7D7B5]">
                      {i + 1}
                    </span>
                    <span className="text-base sm:text-lg text-[#FAF5E8]">
                      {step}
                    </span>
                  </li>
                ))}
              </ol>
            </div>

            <div className="space-y-8">
              <div>
                <p className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-[#C9A45C]">
                  Seasonal tours &amp; Ritu Rasāyana
                </p>
                <div className="mt-5 grid gap-3 sm:grid-cols-3">
                  {SEASONAL_TOURS.map((tour) => (
                    <div
                      key={tour.title}
                      className="rounded-2xl border border-white/15 bg-white/5 p-5"
                    >
                    
                      <p className="mt-1.5 font-serif text-xl font-bold text-white">
                        {tour.title}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <p className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-[#C9A45C]">
                  Events · Past | Upcoming
                </p>
                <div className="mt-4 space-y-3">
                  {ACADEMY_EVENTS.map((ev) => (
                    <div
                      key={ev.title}
                      className="rounded-2xl border border-white/15 bg-white/5 p-5 transition-colors hover:border-[#C9A45C]"
                    >
                      <div className="flex flex-wrap items-baseline gap-x-3">
                        <span className="font-serif text-lg font-bold text-white">
                          {ev.title}
                        </span>
                      
                      </div>
                      <p className="mt-1 text-xs sm:text-sm text-[#FAF5E8]/80">
                        {ev.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
