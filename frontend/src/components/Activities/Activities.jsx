import { useEffect, useRef, useState } from "react";
import { CalendarDays, HandHeart, Leaf } from "lucide-react";
import VisionSection from "./VisionSection";
import CommunityActivitiesSection from "./CommunityActivitiesSection";
import AnnualEventsSection from "./AnnualEventsSection";
import ActivitiesBookingModal from "./ActivitiesBookingModal";

const sections = [
  { id: "vision", label: "Vision", icon: Leaf },
  {
    id: "community-activities",
    label: "Community Activities",
    icon: HandHeart,
  },
  { id: "annual-events", label: "Annual Events", icon: CalendarDays },
];

export default function Activities() {
  const [activeSection, setActiveSection] = useState("vision");
  const [selectedService, setSelectedService] = useState(null);
  const tabRefs = useRef([]);

  useEffect(() => {
    document.documentElement.classList.add("activities-scrollbar");
    return () => document.documentElement.classList.remove("activities-scrollbar");
  }, []);

  const selectTab = (index) => {
    const section = sections[index];
    if (!section) return;
    setActiveSection(section.id);
    tabRefs.current[index]?.focus();
  };

  const handleTabKeyDown = (event, index) => {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      selectTab((index + 1) % sections.length);
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      selectTab((index + sections.length - 1) % sections.length);
    } else if (event.key === "Home") {
      event.preventDefault();
      selectTab(0);
    } else if (event.key === "End") {
      event.preventDefault();
      selectTab(sections.length - 1);
    }
  };

  const openBooking = (service, origin) => {
    setSelectedService({ ...service, origin });
  };

  return (
    <main
      aria-label="Community Activities"
      className="activities-page min-h-[calc(100vh-4.5rem)] w-full bg-[#F5F1E7] text-[#173A2D]"
    >
      <div className="mx-auto max-w-[1480px] px-4 pb-14 pt-7 sm:px-8 sm:pt-10 lg:px-12">
        <header className="mb-7 flex flex-wrap items-end justify-between gap-4 border-b border-[#C8B991]/55 pb-6 sm:mb-8">
          <div>
            <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.24em] text-[#896C3D] sm:text-xs">
              JnanaYogAyu <span className="px-1.5 text-[#B28C4F]">/</span>{" "}
              SwaGrama
            </p>
            <h1 className="font-serif text-3xl font-semibold leading-tight tracking-tight text-[#173A2D] sm:text-4xl lg:text-5xl">
              Community Activities
            </h1>
          </div>
          <p className="hidden pb-1 text-xs font-medium tracking-wide text-[#586B5C] sm:block">
            Lavale <span className="px-1.5 text-[#B28C4F]">·</span> Pune
          </p>
        </header>

        <nav
          aria-label="Activities sections"
          className="grid grid-cols-3 gap-2 sm:gap-3 items-center justify-center"
          role="tablist"
        >
          {sections.map(({ id, label, icon: Icon }, index) => {
            const isActive = activeSection === id;
            return (
              <button
                key={id}
                ref={(element) => {
                  tabRefs.current[index] = element;
                }}
                id={`${id}-tab`}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-controls={`${id}-panel`}
                tabIndex={isActive ? 0 : -1}
                onClick={() => selectTab(index)}
                onKeyDown={(event) => handleTabKeyDown(event, index)}
                className={`group flex min-h-[76px] items-center gap-2 rounded-2xl border px-2.5 py-3 text-left transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A98951] sm:min-h-[68px] sm:gap-3 sm:px-5 ${
                  isActive
                    ? "border-[#173A2D] bg-[#173A2D] text-[#F8F3E8]"
                    : "border-[#D9CFB8] bg-[#FBF9F4] text-[#315642] hover:border-[#A98951] hover:bg-white"
                }`}
              >
                <span
                  className={`hidden md:flex h-9 w-9 shrink-0 items-center justify-center rounded-full ${
                    isActive
                      ? "bg-[#C9A45C] text-[#173A2D]"
                      : "bg-[#EDE7D8] text-[#82653A]"
                  }`}
                >
                  <Icon aria-hidden="true" className="h-4 w-4" />
                </span>
                <span className="min-w-0">
                
                  <span className="block text-[10px] font-semibold leading-tight sm:text-sm">
                    {label}
                  </span>
                </span>
              </button>
            );
          })}
        </nav>

        <div
          id={`${activeSection}-panel`}
          aria-labelledby={`${activeSection}-tab`}
          className="mt-7 min-h-[50vh] sm:mt-9"
          role="tabpanel"
          tabIndex={0}
        >
          {activeSection === "vision" && (
            <VisionSection
              onBook={(service) => openBooking(service, "CommunityVision")}
            />
          )}
          {activeSection === "community-activities" && (
            <CommunityActivitiesSection
              onBook={(service) => openBooking(service, "CommunityActivity")}
            />
          )}
          {activeSection === "annual-events" && (
            <AnnualEventsSection
              onBook={(service) => openBooking(service, "AnnualEvents")}
            />
          )}
        </div>
      </div>

      {selectedService && (
        <ActivitiesBookingModal
          service={selectedService}
          onClose={() => setSelectedService(null)}
        />
      )}
    </main>
  );
}
