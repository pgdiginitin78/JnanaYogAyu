import {
  ArrowUpRight,
  BookOpen,
  Building2,
  CookingPot,
  Droplets,
  Flower2,
  HeartPulse,
  House,
  Leaf,
  PawPrint,
  Sprout,
  Trees,
} from "lucide-react";
import {
  visionHero,
  visionJourney,
  visionPhotos,
  visionServices,
} from "./activitiesData";

const journeyIcons = {
  school: BookOpen,
  cow: PawPrint,
  healing: HeartPulse,
  food: CookingPot,
  craft: Building2,
  water: Droplets,
  farm: Sprout,
  home: House,
  nature: Trees,
  temple: Flower2,
};

function SectionHeading({ title, description, count }) {
  return (
    <div className="mb-6 flex flex-wrap items-end justify-between gap-4 border-b border-[#C8B991]/55 pb-4 sm:mb-8">
      <div>
        <h2 className="font-serif text-2xl font-semibold leading-tight text-[#173A2D] sm:text-3xl">
          {title}
        </h2>
        {description && (
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#53665A]">
            {description}
          </p>
        )}
      </div>
      {count && (
        <span className="text-xs font-medium text-[#746C59]">{count}</span>
      )}
    </div>
  );
}

export default function VisionSection({ onBook }) {
  const generalVisit = {
    serviceName: "General Visit Inquiry",
    nameHindi: "सामान्य दर्शन पूछताछ",
    checkIn: "08:00",
    checkOut: "18:00",
    price: "Price varies",
    benefits: "Ask us about a guided visit to the SwaGrama community.",
  };

  return (
    <div className="space-y-12 sm:space-y-16">
      <section className="grid overflow-hidden rounded-[1.75rem] bg-[#173A2D] shadow-[0_24px_70px_-38px_rgba(23,58,45,0.65)] lg:min-h-[470px] lg:grid-cols-[0.92fr_1.08fr]">
        <div className="flex flex-col justify-center px-6 py-9 text-[#F8F3E8] sm:px-10 sm:py-12 lg:px-14">
          <h2 className="font-serif text-4xl font-medium leading-[1.08] tracking-tight sm:text-5xl lg:text-[3.6rem]">
            Community
            <br />
            <span className="text-[#D9C48D]">Vision</span>
          </h2>
          <p className="mt-5 max-w-xl text-sm leading-7 text-[#F8F3E8]/80 sm:text-base">
            {visionHero.description}
          </p>
          <button
            type="button"
            onClick={() => onBook(generalVisit)}
            className="mt-7 inline-flex min-h-12 w-fit items-center gap-3 rounded-full bg-[#D9C48D] px-5 text-sm font-bold text-[#173A2D] transition-colors hover:bg-[#E9D7A7] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            Begin Your Journey
            <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
          </button>
        </div>
        <figure className="relative min-h-[280px] bg-[#284B3A] sm:min-h-[380px] lg:min-h-full">
          <img
            src={visionHero.image}
            alt={visionHero.alt}
            fetchPriority="high"
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#102A20]/55 via-transparent to-transparent" />
        </figure>
      </section>

      <section aria-label="SwaGrama vision photographs">
        <SectionHeading
          eyebrow="A closer look"
          title="Life at SwaGrama"
          description="A visual journey through a community living in harmony with nature."
          count={`${visionPhotos.length} photographs`}
        />
        <div className="grid grid-cols-2 gap-2.5 sm:gap-4 md:grid-cols-4 md:auto-rows-[145px] lg:auto-rows-[175px]">
          {visionPhotos.map((image, index) => {
            const featured = index === 0 || index === 6;
            return (
              <figure
                key={image}
                className={`group relative min-h-[130px] overflow-hidden rounded-2xl bg-[#E7E0D0] sm:min-h-[160px] md:min-h-0 ${
                  featured ? "md:col-span-2 md:row-span-2" : ""
                }`}
              >
                <img
                  src={image}
                  alt={`SwaGrama community vision ${index + 1}`}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.035]"
                />
              </figure>
            );
          })}
        </div>
      </section>

      <section>
        <SectionHeading
          eyebrow="The journey includes"
          title="A community shaped by care"
          description="Explore a community where learning, wellness, culture, and sustainable living are part of everyday life."
        />
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {visionJourney.map((item) => {
            const Icon = journeyIcons[item.icon] || Leaf;
            return (
              <article
                key={item.title}
                className="group rounded-2xl border border-[#DAD0B9] bg-[#FBF9F4] p-5 transition-colors hover:border-[#AF9563] hover:bg-white"
              >
                <div className="mb-5 flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#EAE4D5] text-[#315642] transition-colors group-hover:bg-[#173A2D] group-hover:text-[#D9C48D]">
                    <Icon aria-hidden="true" className="h-5 w-5" />
                  </span>
                  <h3 className="font-serif text-lg font-semibold text-[#173A2D]">
                    {item.title}
                  </h3>
                </div>
                <p className="mt-2 text-sm leading-6 text-[#586B5C]">
                  {item.description}
                </p>
              </article>
            );
          })}
        </div>
      </section>

      <section className="grid gap-6 rounded-[1.75rem] bg-[#E9E3D4] p-6 sm:p-9  lg:items-center lg:px-12 lg:py-10">
        <div>
          <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#896C3D] sm:text-xs">
            One Universe · One Earth · One Community
          </p>
          <p className="mt-4 font-serif text-xl leading-relaxed text-[#173A2D] sm:text-2xl">
            This comprehensive vision of <strong>स्वग्राम</strong> allows
            visitors to immerse fully in the philosophy of{" "}
            <strong className="font-semibold">
              One Universe, One Earth, One Community
            </strong>
            . Each step is a learning and healing experience — teaching
            responsibility, sustainability, compassion, and mindfulness.
          </p>
        </div>
        <div className="flex justify-center">
          <button
            type="button"
            onClick={() => onBook(generalVisit)}
            className="inline-flex min-h-12 w-fit items-center gap-3 rounded-full bg-[#173A2D] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#285440] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#896C3D]"
          >
            Join Our Community
            <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
          </button>
        </div>
      </section>

      <section>
        <SectionHeading
          eyebrow="Visit SwaGrama"
          title="Visitor Services"
          description="Experience holistic wellness through our curated programs."
        />
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {visionServices.map((service) => (
            <article
              key={service.serviceName}
              className="group grid overflow-hidden rounded-2xl border border-[#DAD0B9] bg-[#FBF9F4] sm:grid-cols-[0.9fr_1.1fr] xl:grid-cols-1"
            >
              <div className="relative min-h-[190px] overflow-hidden bg-[#E7E0D0] sm:min-h-full xl:h-56">
                <img
                  src={service.image}
                  alt={service.serviceName}
                  loading="lazy"
                  decoding="async"
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.035]"
                />
                <span className="absolute left-3 top-3 rounded-full bg-[#F8F3E8]/95 px-3 py-1.5 text-xs font-bold text-[#173A2D]">
                  {service.price}
                </span>
              </div>
              <div className="flex flex-col p-5 sm:p-6">
                <p className="text-xs font-semibold text-[#896C3D]">
                  {service.nameHindi}
                </p>
                <h3 className="mt-1 font-serif text-xl font-semibold text-[#173A2D]">
                  {service.serviceName}
                </h3>
                <p className="mt-3 text-sm leading-6 text-[#586B5C]">
                  {service.description}{" "}
                  {service.mealNote && (
                    <span className="text-[#896C3D]">{service.mealNote}</span>
                  )}
                </p>
                <div className="mt-4 flex items-center gap-2 border-t border-[#DED5C1] pt-3 text-xs font-medium text-[#315642]">
                  <span>{service.checkIn}</span>
                  <span aria-hidden="true" className="h-px w-5 bg-[#B79B64]" />
                  <span>{service.checkOut}</span>
                </div>
                <p className="mt-3 flex-1 text-xs leading-5 text-[#657467]">
                  {service.benefits}
                </p>
                <button
                  type="button"
                  onClick={() => onBook(service)}
                  className="mt-5 inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-[#173A2D] px-4 text-sm font-semibold text-[#173A2D] transition-colors hover:bg-[#173A2D] hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#896C3D]"
                >
                  Book Now
                  <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
