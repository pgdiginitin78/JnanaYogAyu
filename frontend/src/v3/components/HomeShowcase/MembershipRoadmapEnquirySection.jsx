import { Link } from "react-router-dom";
import { ArrowRight, Check } from "lucide-react";
import { V2_IMAGES } from "../../../v2/data/v2Data";
import {
  CONFERENCE_DAYS,
  DIGITAL_ROADMAP_PHASES,
  MEMBERSHIP_MODES,
} from "./homeShowcaseData";

/**
 * MembershipConferenceRoadmapSection — Implements the 4 Modes of Membership
 * (Levels 01–04), Winter Universal Conference 2027 (7-day seat schedule), and
 * the 6-Phase Digital Opening Roadmap using existing JYA colors.
 */
export default function MembershipConferenceRoadmapSection({
  onSelectEnquiry,
}) {
  return (
    <>
      {/* 1. Four Modes of Membership & Engagement */}
      <section
        id="membership"
        aria-label="Membership Modes"
        className="border-t border-[#EDE5D5] bg-[#FDFBF7] py-10 lg:py-12 px-4 sm:px-6 lg:px-12"
      >
        <div className="mx-auto ">
          <div className="mb-14 grid gap-6 ">
            <div className="lg:col-span-8">
              <span className="inline-flex items-center gap-2.5 font-mono text-xs font-bold uppercase tracking-[0.24em] text-[#8b6534]">
                <span className="h-px w-6 bg-[#C9A45C]" />
                <span>Four modes of membership &amp; engagement</span>
              </span>
              <p className="mt-4 font-serif text-base font-semibold text-[#8b6534]">
                JYA Commune
              </p>
              <h2 className="mt-2 font-serif text-3xl sm:text-4xl  font-bold text-[#0f3d26] leading-[1.04]">
                Choose how{" "}
                <span className="italic font-normal text-[#8b6534]">deep</span>{" "}
                you want to go.
              </h2>
            </div>

            <p className="lg:col-span-4 text-sm sm:text-base leading-relaxed text-[#0f3d26]/75">
              Every level opens a Residential Seasonal Academy cycle. Fees and
              member passes match each step along the ecosystem journey.
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {MEMBERSHIP_MODES.map((plan) => (
              <article
                key={plan.level}
                className={`group relative flex h-full flex-col rounded-[2rem] border p-7 transition-transform duration-500 hover:-translate-y-1.5 ${
                  plan.featured
                    ? "border-[#C9A45C] bg-[#0f3d26] text-[#FAF5E8] shadow-xl"
                    : "border-[#EDE5D5] bg-white text-[#0f3d26] shadow-sm"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  {plan.badge && (
                    <span className="rounded-full bg-[#C9A45C] px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-widest text-[#071E14]">
                      {plan.badge}
                    </span>
                  )}
                </div>

                <p
                  className={`mt-7 font-serif text-lg font-semibold ${
                    plan.featured ? "text-[#E7D7B5]" : "text-[#8b6534]"
                  }`}
                >
                  {plan.brand}
                </p>
                <h3 className="font-serif text-xl font-bold leading-tight">
                  {plan.title}
                </h3>

                <p
                  className={`mt-4 text-sm leading-relaxed ${
                    plan.featured ? "text-[#FAF5E8]/85" : "text-[#0f3d26]/75"
                  }`}
                >
                  {plan.description}
                </p>

                <ul className="mt-6 space-y-2.5">
                  {plan.perks.map((perk) => (
                    <li key={perk} className="flex items-start gap-2.5 text-sm">
                      <Check
                        className={`mt-0.5 h-4 w-4 shrink-0 ${
                          plan.featured ? "text-[#C9A45C]" : "text-[#1a5c3a]"
                        }`}
                      />
                      <span>{perk}</span>
                    </li>
                  ))}
                </ul>

                <Link
                  to="/v3/membership"
                  className={`mt-8 flex items-center justify-center gap-2 rounded-full py-3.5 text-xs sm:text-sm font-bold transition-colors ${
                    plan.featured
                      ? "bg-[#C9A45C] text-[#071E14] hover:bg-[#E7D7B5]"
                      : "border border-[#EDE5D5] bg-[#FBF8F1] text-[#0f3d26] hover:border-[#C9A45C] hover:bg-[#0f3d26] hover:text-[#FAF5E8]"
                  }`}
                >
                  <span>Apply for membership</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 2. Winter Universal Conference 2027 (7 Days · 7 Worlds) */}
      <section
        id="conference"
        aria-label="Winter Universal Conference 2027"
        className="relative overflow-hidden border-t border-[#C9A45C]/30 bg-[#071E14] py-10 lg:py-12 px-4 sm:px-6 lg:px-12 text-[#FAF5E8]"
      >
        <img
          src={V2_IMAGES.insightEventHeroImg}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 h-full w-full object-cover opacity-20"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-[#071E14] via-[#071E14]/85 to-[#071E14]"
        />

        <div className="relative z-10 mx-auto  grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <span className="inline-flex items-center gap-2.5 font-mono text-xs font-bold uppercase tracking-[0.24em] text-[#C9A45C]">
              <span className="h-px w-6 bg-[#C9A45C]" />
              <span>Winter Universal Conference · 2027</span>
            </span>

            <h2 className="mt-3 font-serif text-3xl lg:text-4xl font-bold leading-[1.02]">
              Seven days. Seven worlds.
              <br />
              <span className="italic font-normal text-[#C9A45C]">
                One village.
              </span>
            </h2>
            <p className="mt-6 max-w-md text-sm sm:text-base leading-relaxed text-[#FAF5E8]/80">
              25 – 31 January 2027 at SwaGrama, Lavale. Conferences, an
              exhibition and ceremonies — join as a delegate, speaker, exhibitor
              or volunteer.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() =>
                  onSelectEnquiry?.(
                    "Winter Universal Conference 2027 (Jan 25–31)",
                  )
                }
                className="rounded-full bg-[#C9A45C] px-7 py-3.5 text-xs sm:text-sm font-bold text-[#071E14] shadow-lg transition-colors hover:bg-[#E7D7B5]"
              >
                Reserve a seat
              </button>
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#E7D7B5]/80">
                25 – 31 Jan 2027 · Lavale
              </span>
            </div>
          </div>

          <div className="lg:col-span-7 divide-y divide-white/15 border-y border-white/15">
            {CONFERENCE_DAYS.map((item) => (
              <div
                key={item.dayNum}
                className="group grid grid-cols-[64px_1fr] items-center gap-5 py-5 sm:grid-cols-[90px_1fr_140px]"
              >
                <div>
                  <p className="font-serif text-2xl lg:text-3xl font-bold leading-none text-white transition-colors group-hover:text-[#C9A45C]">
                    {item.date}
                  </p>
                  <p className="mt-1 font-mono text-[10px] uppercase tracking-widest text-[#E7D7B5]/70">
                    Jan · Day {item.dayNum}
                  </p>
                </div>

                <div className="min-w-0">
                  <p className="font-serif text-lg lg:text-xl font-bold text-white">
                    {item.topic}
                  </p>
           
                </div>

                <div className="col-span-2 sm:col-span-1">
                  <div className="flex justify-between font-mono text-[11px] text-[#FAF5E8]/80">
                    <span>Seats</span>
                    <span>{item.seats}</span>
                  </div>
                  <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-white/15">
                    <div
                      className={`h-full rounded-full bg-[#C9A45C] ${item.barWidthClass}`}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Digital Opening Roadmap · 6 Phases */}
      <section
        id="roadmap"
        aria-label="JYA Master Plan Digital Roadmap"
        className="border-t border-[#EDE5D5] bg-[#FDFBF7] py-10 lg:py-12 px-4 sm:px-6 lg:px-12"
      >
        <div className="mx-auto ">
          <div>
            <p className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-[#8b6534]">
              Digital opening roadmap · JYA Master Plan
            </p>
            <h2 className="mt-3 font-serif text-3xl lg:text-4xl font-bold text-[#0f3d26]">
              Six phases to a{" "}
              <span className="italic font-normal text-[#8b6534]">
                universal platform.
              </span>
            </h2>
          </div>

          <div className="mt-10 grid gap-px overflow-hidden rounded-[2rem] border border-[#EDE5D5] bg-[#EDE5D5] sm:grid-cols-2 lg:grid-cols-6 shadow-sm">
            {DIGITAL_ROADMAP_PHASES.map((step) => (
              <div
                key={step.num}
                className="group h-full bg-white p-6 transition-colors duration-500 hover:bg-[#0f3d26]"
              >
                <p className="font-serif text-5xl font-bold text-[#EDE5D5] transition-colors group-hover:text-[#C9A45C]">
                  {step.num}
                </p>
                <p className="mt-10 font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-[#8b6534] group-hover:text-[#E7D7B5]">
                  {step.phase}
                </p>
                <p className="mt-2 font-serif text-lg font-bold leading-tight text-[#0f3d26] group-hover:text-white">
                  {step.title}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
