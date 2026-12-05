import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowUpRight,
  Brain,
  Cpu,
  Globe,
  HeartPulse,
  Leaf,
  Smartphone,
  Sprout,
  TreePine,
  Unplug,
  Users,
} from "lucide-react";
import { HOME_WHY_JYA, V2_IMAGES } from "../../../v2/data/v2Data";

const PAIR_CONFIG = [
  {
    problemIcon: Brain,
    solutionIcon: Leaf,
    image: V2_IMAGES.natureTherapyImg,
    to: "/v3/Ecosphere/jnanagram-development",
    cta: "Explore Natural Living",
    metric: "Daily Rhythm",
  },
  {
    problemIcon: HeartPulse,
    solutionIcon: Users,
    image: V2_IMAGES.communityGatheringImg,
    to: "/v3/Ecosphere",
    cta: "Discover Community",
    metric: "Preventive Care",
  },
  {
    problemIcon: Smartphone,
    solutionIcon: Cpu,
    image: V2_IMAGES.card1ClinicTechImg,
    to: "/v3/globalayurx-services/clinical-management",
    cta: "See Smart Ayurveda",
    metric: "Mindful Tech",
  },
  {
    problemIcon: Unplug,
    solutionIcon: Sprout,
    image: V2_IMAGES.panchakarmaImg,
    to: "/v3/jnanagurukul",
    cta: "Return to Ayurved",
    metric: "Inner Balance",
  },
  {
    problemIcon: Globe,
    solutionIcon: TreePine,
    image: V2_IMAGES.communityPlantingImg,
    to: "/v3/Ecosphere/jnanagram-development",
    cta: "Explore Ecology",
    metric: "Earth Stewardship",
  },
];

function WhyJyaSection() {
  const [activeIndex, setActiveIndex] = useState(0);

  const problems = HOME_WHY_JYA[0]?.items || [];
  const solutions = HOME_WHY_JYA[1]?.items || [];
  const pairs = solutions.map((sol, idx) => ({
    index: idx,
    problem: problems[idx] || { text: "", desc: "" },
    solution: sol,
    ...(PAIR_CONFIG[idx] || PAIR_CONFIG[0]),
  }));

  return (
    <section
      aria-label="Why Humanity Needs JYA"
      className="relative isolate overflow-hidden bg-[#FDFBF7] py-16 sm:py-24 px-4 sm:px-6 lg:px-20"
    >
      <div className="w-full mx-auto space-y-10 lg:space-y-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="">
            <span className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.24em] text-[#8b6534]">
              <span className="h-px w-6 bg-[#C9A45C]" />
              <span>Why Humanity Needs JYA</span>
            </span>
            <h2 className="mt-3 font-serif text-3xl sm:text-4xl lg:text-5xl text-[#0f3d26] leading-tight">
              Five Modern Crises, Answered by{" "}
              <span className="italic text-[#8b6534]">Living Wisdom</span>
            </h2>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row gap-3.5 lg:h-[500px]">
          {pairs.map((pair) => {
            const isActive = activeIndex === pair.index;
            const ProblemIcon = pair.problemIcon;

            return (
              <article
                key={pair.solution.text}
                onMouseEnter={() => setActiveIndex(pair.index)}
                onClick={() => setActiveIndex(pair.index)}
                className={`group relative cursor-pointer overflow-hidden rounded-3xl border lg:transition-[flex-grow] lg:duration-500 lg:ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  isActive
                    ? "lg:flex-[4.2_1_0%] min-h-[360px] lg:min-h-0 border-[#C9A45C]/80 shadow-2xl"
                    : "lg:flex-[1_1_0%] min-h-[96px] lg:min-h-0 border-[#EDE5D5] shadow-sm hover:border-[#C9A45C]/50"
                }`}
              >
                <img
                  src={pair.image}
                  alt={pair.solution.text}
                  loading="eager"
                  decoding="async"
                  className={`absolute inset-0 h-full w-full object-cover object-center transform-gpu will-change-transform transition-transform duration-700 ease-out ${
                    isActive
                      ? "scale-105"
                      : "scale-100 group-hover:scale-[1.03]"
                  }`}
                />

                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#071E14] via-[#071E14]/45 to-transparent"
                />

                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-0 bg-[#071E14] transition-opacity duration-500 ease-out ${
                    isActive
                      ? "opacity-15"
                      : "opacity-60 group-hover:opacity-45"
                  }`}
                />

                <div className="relative z-10 flex h-full flex-col justify-between p-5 sm:p-6 text-[#FAF5E8]">
                  <div
                    className={`mt-auto pt-2 transition-[opacity,transform] duration-300 ease-out ${
                      isActive
                        ? "hidden lg:block lg:opacity-0 lg:translate-y-2 lg:pointer-events-none"
                        : "opacity-100 translate-y-0"
                    }`}
                  >
                    <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#E7D7B5]/85 line-through decoration-[#C9A45C]/70">
                      {pair.problem.text}
                    </p>
                    <h3 className="mt-1 font-serif text-base sm:text-lg font-bold text-white leading-snug">
                      {pair.solution.text}
                    </h3>
                  </div>

                  <div
                    className={`lg:absolute lg:bottom-6 lg:left-6 lg:w-[350px] xl:w-[470px] 2xl:w-[560px] transform-gpu transition-[opacity,transform] duration-300 ease-out ${
                      isActive
                        ? "block opacity-100 translate-y-0 lg:delay-75"
                        : "hidden lg:block opacity-0 translate-y-3 pointer-events-none"
                    }`}
                  >
                    <div className="space-y-4">
                      <div className="rounded-2xl border border-white/15 bg-[#071E14]/90 p-4 space-y-1.5">
                        <div className="flex flex-wrap items-center gap-2 text-[11px] font-semibold">
                          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#C9A45C]/40 bg-white/10 px-2.5 py-0.5 text-[#E7D7B5]">
                            <ProblemIcon
                              className="h-3 w-3 text-[#C9A45C]"
                              aria-hidden="true"
                            />
                            <span>Crisis : {pair.problem.text}</span>
                          </span>
                        </div>
                        <p className="text-xs text-[#FAF5E8]/80 leading-relaxed">
                          Replacing{" "}
                          <span className="text-[#FAF5E8] font-medium lowercase">
                            {pair.problem.desc}
                          </span>
                        </p>
                      </div>

                      <div className="flex flex-col xl:flex-row xl:items-end justify-between gap-4">
                        <div className="space-y-1">
                          <h3 className="font-serif text-2xl sm:text-3xl font-bold text-white leading-tight">
                            {pair.solution.text}
                          </h3>
                          <p className="text-xs sm:text-sm text-[#FAF5E8]/85 leading-relaxed">
                            {pair.solution.desc}
                          </p>
                        </div>

                        <Link
                          to={pair.to}
                          onClick={(e) => e.stopPropagation()}
                          className="group/btn inline-flex shrink-0 min-h-[42px] items-center gap-2 rounded-full bg-[#C9A45C] px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-[#071E14] shadow-lg hover:bg-[#E7D7B5] transition-colors"
                        >
                          <span>{pair.cta}</span>
                          <ArrowUpRight className="h-4 w-4 transition-transform group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default WhyJyaSection;
