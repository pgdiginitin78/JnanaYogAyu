import { useMemo, useState } from "react";
import { ArrowUpRight, CalendarDays, MapPin } from "lucide-react";
import bannerImage from "../../assets/communityActivities/annual-events-banner.webp";
import { eventsData2026 } from "./eventsData2026";

const months = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

function getDefaultMonth() {
  const now = new Date();
  return now.getFullYear() === 2026 ? months[now.getMonth()] : months[0];
}

function displayPrice(price) {
  if (price === null || price === undefined || price === "") {
    return "Complimentary";
  }
  return `₹${Number(price).toLocaleString("en-IN")}`;
}

export default function AnnualEventsSection({ onBook }) {
  const [activeMonth, setActiveMonth] = useState(getDefaultMonth);
  const eventsByMonth = useMemo(
    () =>
      months.reduce((all, month) => {
        all[month] = eventsData2026.filter((event) => event.month === month);
        return all;
      }, {}),
    [],
  );
  const activeEvents = eventsByMonth[activeMonth] || [];

  return (
    <div className="space-y-10 sm:space-y-14">
      <section className="grid overflow-hidden rounded-[1.75rem] bg-[#173A2D] shadow-[0_24px_70px_-38px_rgba(23,58,45,0.65)] lg:min-h-[410px] lg:grid-cols-[1fr_0.95fr]">
        <div className="flex flex-col justify-center px-6 py-9 text-[#F8F3E8] sm:px-10 sm:py-12 lg:px-14">
       
          <h2 className="font-serif text-4xl font-medium leading-[1.08] tracking-tight sm:text-5xl">
            Annual Events
            <br />
            <span className="text-[#D9C48D]">&amp; Calendar 2026</span>
          </h2>
          <p className="mt-5 max-w-xl text-sm leading-7 text-[#F8F3E8]/80 sm:text-base">
            Discover our curated collection of cultural festivals, wellness
            communes, and spiritual ceremonies throughout the year.
          </p>
          <p className="mt-6 inline-flex items-center gap-2 text-sm text-[#F8F3E8]/80">
            <MapPin aria-hidden="true" className="h-4 w-4 text-[#D9C48D]" />
             {eventsData2026.length} events across the year
          </p>
        </div>
        <figure className="relative min-h-[260px] bg-[#284B3A] sm:min-h-[340px] lg:min-h-full">
          <img
            src={bannerImage}
            alt="Annual events gathering"
            fetchPriority="high"
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#102A20]/40 via-transparent to-transparent" />
        </figure>
      </section>

      <section aria-label="Annual event calendar">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-3 border-b border-[#C8B991]/55 pb-4">
          <div>
            <p className="mb-1.5 text-[10px] font-bold uppercase tracking-[0.2em] text-[#896C3D] sm:text-xs">
              Explore the calendar
            </p>
            <h3 className="font-serif text-2xl font-semibold text-[#173A2D] sm:text-3xl">
              Events in {activeMonth}
            </h3>
          </div>
          <p className="text-sm font-medium text-[#586B5C]">
            {activeEvents.length} event{activeEvents.length === 1 ? "" : "s"}
          </p>
        </div>

        <div
          aria-label="Choose an event month"
          className="mb-8 grid grid-cols-2 gap-2 sm:grid-cols-3 sm:gap-3 md:grid-cols-4 lg:grid-cols-6"
          role="group"
        >
          {months.map((month) => {
            const count = eventsByMonth[month].length;
            const isActive = month === activeMonth;
            return (
              <button
                key={month}
                type="button"
                aria-pressed={isActive}
                onClick={() => setActiveMonth(month)}
                className={`flex min-h-12 items-center justify-between gap-2 rounded-xl border px-3 text-left text-xs font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#896C3D] sm:px-4 sm:text-sm ${
                  isActive
                    ? "border-[#173A2D] bg-[#173A2D] text-[#F8F3E8]"
                    : "border-[#DAD0B9] bg-[#FBF9F4] text-[#315642] hover:border-[#A98951] hover:bg-white"
                }`}
              >
                <span>{month}</span>
                <span
                  className={`rounded-full px-2 py-0.5 text-[10px] ${
                    isActive
                      ? "bg-white/15 text-[#E9D7A7]"
                      : "bg-[#EAE4D5] text-[#82653A]"
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {activeEvents.length > 0 ? (
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {activeEvents.map((event) => (
              <article
                key={`${event.date}-${event.serviceName}`}
                className="group flex flex-col overflow-hidden rounded-2xl border border-[#DAD0B9] bg-[#FBF9F4]"
              >
                <div className="relative h-56 overflow-hidden bg-[#E7E0D0] md:h-64">
                  <img
                    src={event.image}
                    alt={event.serviceName}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.035]"
                  />
                  
                </div>
                <div className="flex flex-1 flex-col p-5 sm:p-6">
                  <p className="flex items-center gap-2 text-xs font-semibold text-[#896C3D]">
                    <CalendarDays aria-hidden="true" className="h-4 w-4" />
                    {event.date}
                  </p>
                  <h4 className="mt-3 font-serif text-xl font-semibold leading-snug text-[#173A2D]">
                    {event.serviceName}
                  </h4>
                  <p className="mt-2 text-sm leading-6 text-[#586B5C]">
                    {event.description}
                  </p>
                  {event.benefits && (
                    <p className="mt-4 flex-1 border-t border-[#DED5C1] pt-4 text-sm leading-6 text-[#657467]">
                      {event.benefits}
                    </p>
                  )}
                  <button
                    type="button"
                    onClick={() =>
                      onBook({
                        ...event,
                        nameHindi: event.serviceName,
                      })
                    }
                    className="mt-5 inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-[#173A2D] px-4 text-sm font-semibold text-white transition-colors hover:bg-[#285440] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#896C3D]"
                  >
                    Enquire About Event
                    <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <p className="rounded-2xl border border-dashed border-[#C8B991] bg-[#FBF9F4] px-5 py-12 text-center text-sm text-[#586B5C]">
            No events are listed for {activeMonth}.
          </p>
        )}
      </section>
    </div>
  );
}
