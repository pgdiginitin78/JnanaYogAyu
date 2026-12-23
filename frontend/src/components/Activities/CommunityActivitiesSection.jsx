import { createElement } from "react";
import {
  Activity,
  ArrowUpRight,
  Check,
  Clock3,
  Flower2,
  HandHeart,
  Leaf,
  Sprout,
  Sun,
  UsersRound,
  Waves,
} from "lucide-react";
import {
  communityActivityTypes,
  communityEverydayActivities,
  communityHero,
  communityOffers,
  communityStoryImages,
  communityEventDescriptions,
  communityVisitDetails,
} from "./activitiesData";

const activityIcons = {
  yoga: Activity,
  herbs: Flower2,
  farm: Sprout,
  water: Waves,
  sun: Sun,
  community: UsersRound,
};

function SectionTitle({ label, children }) {
  return (
    <div className="mb-6 border-b border-[#C8B991]/55 pb-4 sm:mb-8">
      <p className="mb-1.5 text-[10px] font-bold uppercase tracking-[0.2em] text-[#896C3D] sm:text-xs">
        {label}
      </p>
      <h2 className="font-serif text-2xl font-semibold text-[#173A2D] sm:text-3xl">
        {children}
      </h2>
    </div>
  );
}

export default function CommunityActivitiesSection({ onBook }) {
  const storyPhotos = [
    {
      image: communityStoryImages.ceremony,
      alt: "Traditional community ceremony at SwaGrama",
      title: "Community Ceremony",
    },
    {
      image: communityStoryImages.fullDay,
      alt: "Full-day community activities and natural living",
      title: "Full Day Activities",
    },
    {
      image: communityStoryImages.alternative,
      alt: "SwaGrama natural community activity",
      title: "Everyday at SwaGrama",
    },
  ];

  return (
    <div className="space-y-12 sm:space-y-16">
      <section className="grid overflow-hidden rounded-[1.75rem] bg-[#173A2D] shadow-[0_24px_70px_-38px_rgba(23,58,45,0.65)] lg:min-h-[410px] lg:grid-cols-[0.9fr_1.1fr]">
        <div className="flex flex-col justify-center px-6 py-9 text-[#F8F3E8] sm:px-10 sm:py-12 lg:px-14">
          <h2 className="font-serif text-4xl font-medium leading-[1.08] tracking-tight sm:text-5xl">
            {communityHero.subtitle}
          </h2>
          <p className="mt-5 max-w-lg text-sm leading-7 text-[#F8F3E8]/80 sm:text-base">
            {communityHero.description}
          </p>
        </div>
        <figure className="relative min-h-[260px] bg-[#284B3A] sm:min-h-[340px] lg:min-h-full">
          <img
            src={communityHero.image}
            alt="SwaGrama community activities"
            fetchPriority="high"
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#102A20]/55 via-transparent to-transparent" />
        </figure>
      </section>

      <section aria-label="Community activity themes">
        <SectionTitle label="Together in practice">
          Everyday ways to take part
        </SectionTitle>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {communityActivityTypes.map((activity, index) => {
            const Icon = activityIcons[activity.icon] || Leaf;
            return (
              <article
                key={activity.label}
                className="rounded-2xl border border-[#DAD0B9] bg-[#FBF9F4] p-4 sm:p-5 flex items-center gap-3"
              >
                <div className=" ">
                  {createElement(Icon, {
                    "aria-hidden": true,
                    className: "h-5 w-5 text-[#82653A]",
                  })}
                </div>
                <h3 className="text-sm font-semibold leading-snug text-[#315642]">
                  {activity.label}
                </h3>
              </article>
            );
          })}
        </div>
      </section>

      <section aria-label="Community activity photographs">
        <SectionTitle label="A shared experience">
          Life in the community
        </SectionTitle>
        <div className="grid gap-3 sm:grid-cols-3 sm:gap-4">
          {storyPhotos.map((photo) => (
            <figure
              key={photo.title}
              className="group relative min-h-[250px] overflow-hidden rounded-2xl bg-[#E7E0D0] sm:min-h-[300px]"
            >
              <img
                src={photo.image}
                alt={photo.alt}
                loading="lazy"
                decoding="async"
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.035]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#102A20]/75 via-transparent to-transparent" />
              <figcaption className="absolute bottom-0 left-0 right-0 p-5 font-serif text-xl font-semibold text-white">
                {photo.title}
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className="grid gap-5 lg:grid-cols-[1.2fr_0.8fr]">
        <article className="rounded-[1.5rem] border border-[#DAD0B9] bg-[#FBF9F4] p-6 sm:p-8">
          <p className="mb-3 text-[10px] font-bold uppercase tracking-[0.2em] text-[#896C3D] sm:text-xs">
            Community Ceremony
          </p>
          <h2 className="font-serif text-2xl font-semibold text-[#173A2D] sm:text-3xl">
            स्वमहाभाव उत्सव
          </h2>
          <p className="mt-4 text-sm leading-7 text-[#53665A]">
            Indian, seasonal and traditional festivals celebrated in their
            natural form, with a full-day experience and meal. A limited
            gathering creates space for meaningful participation.
          </p>
          <p className="mt-5 border-t border-[#DED5C1] pt-5 text-sm leading-7 text-[#53665A]">
            भारतीय, ऋतुजन्य आणि पारंपरिक सणांचे वैज्ञानिक, आरोग्यदायी आणि
            नैसर्गिक पद्धतीने उत्सवमय साजरे करणारे विशेष सामुदायिक आयोजन. या
            उत्सवात सहभागी होणाऱ्या अतिथींना पूर्ण दिवसाचा अनुभव व भोजनाची
            व्यवस्था उपलब्ध असते. वर्षातून निवडक दिवशी आयोजित होणाऱ्या या
            कार्यक्रमात प्रत्येक वेळी १० अतिथींचा मर्यादित सहभाग ठेवला जातो,
            जेणेकरून प्रत्येकाला शांत, अर्थपूर्ण आणि समृद्ध अनुभव मिळू शकेल.
          </p>
          <p className="mt-4 text-sm leading-7 text-[#53665A]">
            संपूर्ण वर्षात एकूण ४६ दिवस भारतीय सण, ऋतुचक्राशी संबंधित परंपरा,
            विधी आणि सांस्कृतिक उपक्रमांचा पूर्ण दिवसाचा उत्सव म्हणून साजरा केला
            जातो. पूर्वनियोजित कार्यक्रम, परिषद किंवा इतर विशेष आयोजन असलेल्या
            दिवशी या समारंभासाठी स्वतंत्र बुकिंग उपलब्ध राहणार नाही.
          </p>
        </article>

        <div className="flex flex-col gap-5">
          <article className="flex-1 rounded-[1.5rem] bg-[#E9E3D4] p-6 sm:p-7">
            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#896C3D] sm:text-xs">
              Everyday Activities
            </p>
            <ul className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
              {communityEverydayActivities.map((activity) => (
                <li
                  key={activity}
                  className="flex items-start gap-3 text-sm leading-6 text-[#315642]"
                >
                  <Check
                    aria-hidden="true"
                    className="mt-1 h-4 w-4 shrink-0 text-[#896C3D]"
                  />
                  {activity}
                </li>
              ))}
            </ul>
          </article>
          <article className="flex-1 rounded-[1.5rem] bg-[#173A2D] p-6 text-[#F8F3E8] sm:p-7">
            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#D9C48D] sm:text-xs">
              स्वग्रामपत्र Community Card
            </p>
            <h3 className="mt-3 font-serif text-2xl font-semibold">
              A shared path to natural living
            </h3>
            <p className="mt-4 text-sm leading-7 text-[#F8F3E8]/80">
              Before booking apply for a स्वग्रामपत्र Community Card to start
              journey towards Hundred Years Natural Lifestyle. Erase Medicine.
              Delete Diseases. Add Health. Multiply Life. स्वग्रामपत्र Community
              Card is gateway to complete all needs of Joint Family. It is a
              Premium Membership with Joint Family Benefit Discount on every
              Privilege Services.
            </p>
            <p className="mt-5 border-t border-white/20 pt-4 text-xs font-semibold tracking-wide text-[#D9C48D]">
              Erase Medicine. Delete Diseases. Add Health. Multiply Life.
            </p>
          </article>
        </div>
      </section>

      <section>
        <SectionTitle label="Event Description">A Day at SwaGrama</SectionTitle>
        <div className="grid gap-3 sm:grid-cols-2">
          {communityEventDescriptions.map((description, index) => (
            <article
              key={description}
              className="rounded-2xl border border-[#DAD0B9] bg-[#FBF9F4] p-5 sm:p-6"
            >
              <p className="mt-3 text-sm leading-7 text-[#53665A]">
                {description}
              </p>
            </article>
          ))}
        </div>
        <article className="mt-4 rounded-2xl border border-[#C8B991]/65 bg-[#E9E3D4] p-5 sm:p-7">
          <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#896C3D] sm:text-xs">
            Visit Details
          </p>
          <p className="mt-3 text-sm leading-7 text-[#315642]">
            {communityVisitDetails}
          </p>
        </article>
      </section>

      <section>
        <SectionTitle label="Plan a visit">Community Programmes</SectionTitle>
        <div className="grid gap-4 xl:grid-cols-2">
          {communityOffers.map((offer, index) => (
            <article
              key={offer.serviceName}
              className="grid overflow-hidden rounded-[1.5rem] border border-[#DAD0B9] bg-[#FBF9F4] sm:grid-cols-[0.9fr_1.1fr]"
            >
              <div className="relative min-h-[240px] bg-[#E7E0D0] sm:min-h-full">
                <img
                  src={offer.image}
                  alt={offer.serviceName}
                  loading="lazy"
                  decoding="async"
                  className="absolute inset-0 h-full w-full object-cover"
                />
              </div>
              <div className="flex flex-col p-5 sm:p-7">
                <p className="text-xs font-semibold text-[#896C3D]">
                  {offer.nameHindi}
                </p>
                <h3 className="mt-1 font-serif text-xl font-semibold leading-snug text-[#173A2D]">
                  {offer.serviceName}
                </h3>
                <p className="mt-3 text-sm leading-6 text-[#53665A]">
                  {offer.description}
                </p>
                <p className="mt-3 flex-1 text-sm leading-6 text-[#657467]">
                  {offer.benefits}
                </p>
                <p className="mt-4 flex items-center gap-2 border-t border-[#DED5C1] pt-4 text-xs font-semibold text-[#315642]">
                  <Clock3
                    aria-hidden="true"
                    className="h-4 w-4 text-[#896C3D]"
                  />
                  {offer.checkIn}–{offer.checkOut} ·{" "}
                  {offer.price ? offer.price : "Complimentary"}
                </p>
                <p className="mt-2 text-xs leading-5 text-[#657467]">
                  {index === 0
                    ? "Community bonding · Two meals · Min. 10 persons"
                    : "Expert guide · Two whole diet meals · Year-round"}
                </p>
                <button
                  type="button"
                  onClick={() => onBook(offer)}
                  className="mt-5 inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-[#173A2D] px-4 text-sm font-semibold text-white transition-colors hover:bg-[#285440] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#896C3D]"
                >
                  Enquire Now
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
