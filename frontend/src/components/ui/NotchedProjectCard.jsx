import { ArrowUpRight } from "lucide-react";
import { cn } from "../../lib/utils";

export function NotchedProjectCard({
  href = "#",
  onClick,
  title,
  description,
  image,
  imageAlt = "",
  badge,
  tags = [],
  screen,
  dimClass = "",
  monochrome = false,
  accentClass = "group-hover:bg-[#E3C07A] group-hover:text-[#071E14]",
  className,
}) {
  const tone = monochrome
    ? "grayscale transition-[filter,transform] duration-500 group-hover:grayscale-0 group-focus-visible:grayscale-0"
    : "transition-transform duration-500";

  const handleClick = (e) => {
    if (onClick) {
      e.preventDefault();
      onClick(e);
    }
  };

  return (
    <a
      href={href}
      onClick={handleClick}
      className={cn(
        "group flex flex-col rounded-[28px] outline-none focus-visible:ring-2 focus-visible:ring-[#C9A45C] focus-visible:ring-offset-4",
        className,
      )}
    >
      <div className="relative">
        <div className="relative aspect-[4/3] overflow-hidden rounded-[28px] [-webkit-mask-image:linear-gradient(#000,#000),url('data:image/svg+xml;utf8,<svg%20xmlns=%22http://www.w3.org/2000/svg%22%20width=%22112%22%20height=%22112%22%20viewBox=%220%200%20112%20112%22><path%20d=%22M112%200L108%200A28%2028%200%200%201%2080%2028L76%2028A48%2048%200%200%200%2028%2076L28%2080A28%2028%200%200%201%200%20108L0%20112L112%20112Z%22%20fill=%22%23000%22/></svg>')] [-webkit-mask-position:0_0,right_-4px_bottom_-4px] [-webkit-mask-repeat:no-repeat,no-repeat] [-webkit-mask-size:100%_100%,112px_112px] [-webkit-mask-composite:xor] [mask-image:linear-gradient(#000,#000),url('data:image/svg+xml;utf8,<svg%20xmlns=%22http://www.w3.org/2000/svg%22%20width=%22112%22%20height=%22112%22%20viewBox=%220%200%20112%20112%22><path%20d=%22M112%200L108%200A28%2028%200%200%201%2080%2028L76%2028A48%2048%200%200%200%2028%2076L28%2080A28%2028%200%200%201%200%20108L0%20112L112%20112Z%22%20fill=%22%23000%22/></svg>')] [mask-position:0_0,right_-4px_bottom_-4px] [mask-repeat:no-repeat,no-repeat] [mask-size:100%_100%,112px_112px] [mask-composite:exclude]">
          <img
            src={image}
            alt={screen ? "" : imageAlt}
            className={cn(
              "absolute inset-0 h-full w-full object-cover",
              tone,
              !screen && "group-hover:scale-[1.04]",
            )}
          />
          {dimClass && (
            <div
              aria-hidden="true"
              className={cn("absolute inset-0", dimClass)}
            />
          )}
          {screen && (
            <img
              src={screen.src}
              alt={screen.alt}
              className={cn(
                "absolute bottom-0 right-0 w-[82%] origin-bottom-right drop-shadow-[0_18px_40px_rgba(0,0,0,0.5)] group-hover:scale-[1.07]",
                tone,
                screen.className,
              )}
            />
          )}
          {badge && (
            <div className="pointer-events-none absolute inset-x-0 top-0 flex justify-center pt-4">
              <span className="rounded-full border border-white/40 bg-black/30 px-2.5 py-1 text-[11px] font-medium text-white backdrop-blur-md">
                {badge}
              </span>
            </div>
          )}
        </div>

        <span
          aria-hidden="true"
          className={cn(
            "absolute bottom-0 right-0 flex h-16 w-16 items-center justify-center rounded-full bg-[#0B331E] text-[#FAF5E8] transition-all duration-300 group-hover:scale-105",
            accentClass,
          )}
        >
          <ArrowUpRight className="h-5 w-5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </span>
      </div>

      <h3 className="mt-5 font-serif text-2xl font-bold tracking-tight text-[#0B331E]">
        {title}
      </h3>
      {description && (
        <p className="mt-2 text-sm sm:text-base leading-relaxed text-[#425247]">
          {description}
        </p>
      )}
      {tags.length > 0 && (
        <ul className="mt-4 flex flex-wrap gap-2">
          {tags.map((t, i) => (
            <li
              key={`${t}-${i}`}
              className="rounded-full border border-[#DFD2B8] bg-white/80 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-[#8B6534]"
            >
              {t}
            </li>
          ))}
        </ul>
      )}
    </a>
  );
}

export default NotchedProjectCard;
