import { ArrowRight } from "lucide-react";
import { cn } from "../../lib/utils";

/**
 * SeasonalAcademyCard (JSX + Tailwind CSS)
 *
 * 21st.dev-inspired interactive hover reveal showcase card for the three
 * Shatayush Seasonal Academies (Winter, Summer, Rainy).
 */
export function SeasonalAcademyCard({
  index,
  season,
  sanskrit,
  title,
  dates,
  subtitle,
  image,
  imageAlt,
  icon: Icon,
  onSelect,
  className,
}) {
  return (
    <div
      role="button"
      tabIndex={0}
      onClick={onSelect}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onSelect?.();
        }
      }}
      className={cn(
        "group relative h-[380px] sm:h-[410px] cursor-pointer overflow-hidden rounded-[28px] border border-[#C9A45C]/30 bg-[#061A10] shadow-[0_20px_50px_rgba(6,26,16,0.16)] transition-all duration-500 hover:-translate-y-1.5 hover:border-[#E3C07A]/75 hover:shadow-[0_28px_64px_rgba(11,51,30,0.28)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A45C] focus-visible:ring-offset-4",
        className,
      )}
    >
      <img
        src={image}
        alt={imageAlt}
        loading="lazy"
        className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
      />

      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[#04140D]/95 via-[#071E14]/45 to-[#061A10]/20 transition-opacity duration-500 group-hover:from-[#04140D]"
      />

      <div className="absolute inset-x-0 bottom-0 z-10 p-6 space-y-3 transition-transform duration-500 ease-out translate-y-2 group-hover:translate-y-0">
        <div className="space-y-1">
       
          <h4 className="font-serif text-2xl sm:text-[1.65rem] font-bold leading-tight text-white">
            {title}
          </h4>
        </div>

        <p className="text-xs leading-relaxed text-[#D6E3DA] opacity-90 group-hover:opacity-100">
          {subtitle}
        </p>

        <div className="pt-1 flex items-center justify-between gap-3 border-t border-white/15">
          <div className="flex items-center gap-2.5 pt-2">
            <span className="h-0.5 w-6 rounded-full bg-[#E3C07A] transition-all duration-300 group-hover:w-10" />
            <span className="text-[11px] font-medium text-[#FCEBB6]/90">
              {dates}
            </span>
          </div>

          <span className="mt-2 inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#FAF5E8] text-[#071E14] shadow-md transition-all duration-300 group-hover:scale-105 group-hover:bg-[#E3C07A]">
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
          </span>
        </div>
      </div>
    </div>
  );
}

export default SeasonalAcademyCard;
