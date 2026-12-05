import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { motion, useMotionValueEvent, useScroll } from "framer-motion";
import { ArrowRight } from "lucide-react";

function Timeline({ data = [], title, subtitle }) {
  const containerRef = useRef(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeIndex, setActiveIndex] = useState(0);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 30%", "end 75%"],
  });

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    const clamped = Math.min(Math.max(latest, 0), 1);
    setScrollProgress((prev) =>
      Math.abs(clamped - prev) >= 0.008 || clamped === 0 || clamped === 1
        ? clamped
        : prev,
    );
  });

  const handleMilestoneClick = (index, event) => {
    setActiveIndex(index);
    const rowEl = event.currentTarget.closest("[data-timeline-row]");
    if (rowEl) {
      rowEl.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  };

  return (
    <div className="w-full py-7 lg:py-10 px-4 sm:px-6 lg:px-20">
      <div className="w-full mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{ duration: 0.45, ease: "easeOut" }}
          className="mb-14 lg:mb-20"
        >
          {title && (
            <h2 className="mt-3 font-serif text-3xl sm:text-4xl lg:text-5xl text-[#0f3d26] leading-tight">
              {title}
            </h2>
          )}
          {subtitle && (
            <p className="mt-3 max-w-3xl text-sm sm:text-base text-[#0f3d26]/75 leading-relaxed">
              {subtitle}
            </p>
          )}
        </motion.div>

        <div
          ref={containerRef}
          className="relative space-y-16 sm:space-y-20 lg:space-y-28"
        >
          {data.length > 1 && (
            <div
              aria-hidden="true"
              className="pointer-events-none hidden lg:block absolute left-[17px] top-4 bottom-8 w-[3px] rounded-full bg-[#0f3d26]/15 overflow-hidden"
            >
              <motion.div
                initial={{ scaleY: 0 }}
                animate={{ scaleY: scrollProgress }}
                transition={{
                  type: "spring",
                  stiffness: 220,
                  damping: 30,
                  mass: 0.35,
                }}
                className="h-full w-full origin-top rounded-full bg-gradient-to-b from-[#0f3d26] via-[#C9A45C] to-[#E7D7B5] shadow-[0_0_14px_rgba(201,164,92,0.55)]"
              />
            </div>
          )}

          {data.map((item, index) => {
            const activationThreshold =
              data.length > 1 ? index * (0.85 / (data.length - 1)) : 0;
            const isReached =
              index === 0 || scrollProgress >= activationThreshold;
            const isSelected = activeIndex === index;

            return (
              <div
                key={item.title}
                data-timeline-row
                className="relative grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start"
              >
                <div className="lg:col-span-4 lg:sticky lg:top-28 flex items-start gap-4 z-10">
                  <button
                    type="button"
                    onClick={(e) => handleMilestoneClick(index, e)}
                    aria-label={`Jump to ${item.title}`}
                    aria-current={isSelected ? "step" : undefined}
                    className="relative flex flex-col items-center shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C9A45C] rounded-full"
                  >
                    <div
                      className={`h-9 w-9 rounded-full border-2 flex items-center justify-center transition-all duration-300 ${
                        isReached || isSelected
                          ? "border-[#C9A45C] bg-[#0f3d26] ring-4 ring-[#C9A45C]/25 scale-105 shadow-md"
                          : "border-[#C9A45C]/45 bg-[#FFFDF9] shadow-sm"
                      }`}
                    >
                      <span
                        className={`h-2.5 w-2.5 rounded-full transition-colors duration-300 ${
                          isReached || isSelected
                            ? "bg-[#C9A45C]"
                            : "bg-[#C9A45C]/45"
                        }`}
                      />
                    </div>
                  </button>

                  <motion.div
                    initial={{ opacity: 0.55, x: -12 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: false, amount: 0.2 }}
                    transition={{ duration: 0.4, ease: "easeOut" }}
                    className="space-y-2 pb-2"
                  >
                    <h3 className="font-serif text-2xl lg:text-2xl  font-bold text-[#0f3d26] leading-snug">
                      {item.title}
                    </h3>
                    {item.description && (
                      <p className="text-xs sm:text-sm text-[#0f3d26]/75 leading-relaxed">
                        {item.description}
                      </p>
                    )}
                    {item.to && (
                      <Link
                        to={item.to}
                        className="mt-3 inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-[#0f3d26] px-6 py-2.5 text-xs font-bold uppercase tracking-wider text-[#FAF5E8] hover:bg-[#1a5c3a] hover:shadow-md transition-all"
                      >
                        <span>{item.cta || "Explore Pillar"}</span>
                        <ArrowRight className="h-3.5 w-3.5 text-[#C9A45C]" />
                      </Link>
                    )}
                  </motion.div>
                </div>

                <motion.div
                  initial={{ opacity: 0.45, y: 24, scale: 0.99 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: false, amount: 0.15 }}
                  transition={{ duration: 0.45, ease: "easeOut" }}
                  className="lg:col-span-8"
                >
                  {item.featureCards && item.featureCards.length > 0 && (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                      {item.featureCards.map((card) => (
                        <div
                          key={card.title}
                          className="group rounded-3xl border border-[#EDE5D5] bg-[#FFFDF9] p-4 sm:p-5 shadow-md hover:border-[#C9A45C]/60 hover:shadow-xl transition-all flex flex-col justify-between space-y-4"
                        >
                          <div>
                            {card.image && (
                              <div className="aspect-[16/10] w-full overflow-hidden rounded-2xl border border-[#EDE5D5] bg-[#FBF8F1]">
                                <img
                                  src={card.image}
                                  alt={card.title}
                                  className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                                />
                              </div>
                            )}

                            <div className="mt-4 space-y-1.5">
                              {card.badge && (
                                <span className="inline-block rounded-full bg-[#e6efea] px-3 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-[#0f3d26]">
                                  {card.badge}
                                </span>
                              )}
                              <h4 className="pt-1 font-serif text-xl sm:text-2xl font-bold text-[#0f3d26] leading-snug">
                                {card.title}
                              </h4>
                              {card.subheading && (
                                <p className="font-serif text-sm sm:text-base italic font-semibold text-[#8b6534]">
                                  {card.subheading}
                                </p>
                              )}
                              <p className="pt-1 text-xs sm:text-sm text-[#0f3d26]/75 leading-relaxed">
                                {card.description}
                              </p>
                            </div>
                          </div>

                          {card.to && (
                            <div className="pt-3 border-t border-[#EDE5D5]">
                              <Link
                                to={card.to}
                                className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#0f3d26] hover:text-[#8b6534] transition-colors"
                              >
                                <span>{card.cta || "Explore"}</span>
                                <ArrowRight className="h-3.5 w-3.5 text-[#C9A45C] transition-transform group-hover:translate-x-0.5" />
                              </Link>
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  )}

                  {item.serviceCards && item.serviceCards.length > 0 && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4 sm:gap-5">
                      {item.serviceCards.map((service, cardIdx) => {
                        const IconComp = service.icon;
                        return (
                          <div
                            key={service.title}
                            className="group rounded-3xl border border-[#EDE5D5] bg-[#FFFDF9] p-5 sm:p-6 shadow-sm hover:border-[#C9A45C] hover:shadow-xl transition-all flex flex-col justify-between gap-4"
                          >
                            <div>
                              <div className="flex items-center justify-between gap-3">
                                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-[#C9A45C]/40 bg-[#0f3d26] text-[#C9A45C] shadow-sm group-hover:scale-105 transition-transform">
                                  {IconComp && (
                                    <IconComp
                                      className="h-5 w-5"
                                      aria-hidden="true"
                                    />
                                  )}
                                </div>
                                <span className="rounded-full border border-[#EDE5D5] bg-[#FBF8F1] px-2.5 py-0.5 font-mono text-[11px] font-bold text-[#8b6534]">
                                  0{cardIdx + 1}
                                </span>
                              </div>

                              <h4 className="mt-4 font-serif text-lg sm:text-xl font-bold text-[#0f3d26] group-hover:text-[#8b6534] transition-colors">
                                {service.title}
                              </h4>
                              <p className="mt-2 text-xs sm:text-sm text-[#0f3d26]/75 leading-relaxed">
                                {service.description}
                              </p>
                            </div>

                            {service.to && (
                              <div className="pt-3 border-t border-[#EDE5D5]">
                                <Link
                                  to={service.to}
                                  className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#0f3d26] hover:text-[#8b6534] transition-colors"
                                >
                                  <span>{service.cta || "Explore"}</span>
                                  <ArrowRight className="h-3.5 w-3.5 text-[#C9A45C] transition-transform group-hover:translate-x-0.5" />
                                </Link>
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  )}

                  {!item.featureCards?.length && !item.serviceCards?.length && (
                    <div className="group rounded-3xl border border-[#EDE5D5] bg-[#FFFDF9] p-4 sm:p-5 shadow-md hover:border-[#C9A45C]/50 hover:shadow-xl transition-all space-y-5">
                      {item.image && (
                        <div className="aspect-video w-full overflow-hidden rounded-2xl border border-[#EDE5D5] bg-[#FBF8F1]">
                          <img
                            src={item.image}
                            alt={item.title}
                            className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-[1.03]"
                          />
                        </div>
                      )}

                      {item.EcosphereItems &&
                        item.EcosphereItems.length > 0 && (
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                            {item.EcosphereItems.map((ecoItem) => (
                              <Link
                                key={ecoItem.title}
                                to={ecoItem.to || "/v3/Ecosphere"}
                                className="rounded-2xl border border-[#EDE5D5] bg-[#FBF8F1] p-4 hover:border-[#C9A45C] hover:bg-white transition-all flex flex-col justify-between gap-2"
                              >
                                <div>
                                  <div className="flex items-center justify-between gap-2">
                                    <h4 className="font-serif text-base sm:text-lg font-bold text-[#0f3d26]">
                                      {ecoItem.title}
                                    </h4>
                                    <ArrowRight className="h-3.5 w-3.5 shrink-0 text-[#C9A45C]" />
                                  </div>
                                  <p className="mt-1.5 text-xs text-[#0f3d26]/75 leading-relaxed">
                                    {ecoItem.description}
                                  </p>
                                </div>
                              </Link>
                            ))}
                          </div>
                        )}

                      {item.bullets && item.bullets.length > 0 && (
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                          {item.bullets.map((bullet) => (
                            <div
                              key={bullet}
                              className="rounded-xl border border-[#EDE5D5] bg-[#FBF8F1] p-3 text-xs text-[#0f3d26]/85 leading-relaxed flex items-start gap-2 hover:border-[#C9A45C]/45 transition-colors"
                            >
                              <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-[#C9A45C] shrink-0" />
                              <span>{bullet}</span>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  )}
                </motion.div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default Timeline;
