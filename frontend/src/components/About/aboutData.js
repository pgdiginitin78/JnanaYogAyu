import heroMortarDiyaImg from "../../assets/images/about/about-hero-mortar-diya.jpg";
import whoWeAreCourtyardImg from "../../assets/images/about/about-who-we-are-courtyard.jpg";
import bhushanPuranikImg from "../../assets/images/about/founder-bhushan-puranik.png";
import samruddhiPuranikImg from "../../assets/images/about/founder-samruddhi-puranik.png";
import santoshSuryawanshiImg from "../../assets/images/about/founder-santosh-suryawanshi.jpg";

export const ABOUT_HERO_DATA = {
  eyebrow: "ABOUT US",
  headlinePrimary: "Rooted in Tradition.",
  headlineSecondaryLine1: "Built for the Future",
  headlineSecondaryLine2: "of Healthcare.",
  description:
    "AYURMITRA JYA HEALOS brings traditional healing and modern technology together, creating one connected digital ecosystem for healthcare and wellness professionals.",
  heroImage: heroMortarDiyaImg,
  heroAlt:
    "Stone mortar and pestle with golden turmeric bowls and a lit brass diya in front of a sunlit traditional courtyard veranda",
};

export const WHO_WE_ARE_DATA = {
  eyebrow: "OUR STORY",
  titleLine1: "Connecting People,",
  titleLine2: "Care and Technology.",
  description:
    "We aim to simplify the way healthcare and wellness practices operate. From independent clinics and Ayurvedic practitioners to hospitals and residential healing centres, our platform brings people, processes and patient care together.",
  image: whoWeAreCourtyardImg,
  imageAlt:
    "Sunlit traditional Indian Ayurvedic sanctuary courtyard veranda with terracotta tiled roof and cream pillars",
};

export const VISION_MISSION_DATA = {
  vision: {
    title: "Our Vision",
    description:
      "To create a connected future where traditional wisdom and modern technology work together to enable better healthcare and wellness experiences.",
  },
  mission: {
    title: "Our Mission",
    description:
      "To empower healthcare professionals with intuitive digital solutions that simplify daily operations and allow them to focus more on patient care.",
  },
};

export const FOUNDERS_SECTION_DATA = {
  eyebrow: "MEET OUR FOUNDERS",
  title: "Different Perspectives. One Shared Vision.",
  subtitle:
    "Meet the founding team behind AYURMITRA JYA HEALOS, brought together by a shared vision of building a more connected healthcare and wellness ecosystem.",
  founders: [
    {
      id: "santosh-suryawanshi",
      order: "01",
      name: "Vaidya Santosh Suryawanshi",
      role: "Founder, CEO & Promoter",
      description:
        "MD (Ayurveda) · Ayurvedic Physician & Visionary Leader. CEO & Promoter, JnanaYogAyu Pvt. Ltd.; Partner, SwaGrama & Smart Unity Healthcare; Proprietor, Ayurvijnana Chikitsalaya.",
      initials: "SS",
      image: santoshSuryawanshiImg,
      objectPos: "object-[center_35%]",
    },
    {
      id: "bhushan-puranik",
      order: "02",
      name: "Mr. Bhushan Puranik",
      role: "CTO | Founder & Tech Architect",
      description:
        "A seasoned technology entrepreneur with 17+ years of experience building scalable healthcare platforms.",
      initials: "BP",
      image: bhushanPuranikImg,
      objectPos: "object-[center_12%]",
    },
    {
      id: "bhushan-rout",
      order: "03",
      name: "Mr. Bhushan Rout",
      role: "Founder · Operations & Stewardship",
      description:
        "Guiding institutional alignment, operational execution, and sanctuary readiness across the JYA ecosystem.",
      initials: "BR",
      image: null,
      objectPos: "object-center",
    },
    {
      id: "harshal-patil",
      order: "04",
      name: "Mr. Harshal Patil",
      role: "Founder · Systems & Initiatives",
      description:
        "Driving structured execution, strategic systems, and community outreach across the ecosystem.",
      initials: "HP",
      image: null,
      objectPos: "object-center",
    },
    {
      id: "samruddhi-puranik",
      order: "05",
      name: "Mrs. Samruddhi Puranik",
      role: "Founder, Strategy & Brand Architect",
      description:
        "Strategist and brand architect with expertise in digital marketing and ecosystem storytelling.",
      initials: "SP",
      image: samruddhiPuranikImg,
      objectPos: "object-[center_15%]",
    },
  ],
};

export const WHAT_DRIVES_US_DATA = {
  eyebrow: "WHAT DRIVES US",
  items: [
    {
      id: "people-first",
      iconKey: "users",
      title: "People First",
      description: "Technology designed around practitioners and patients.",
    },
    {
      id: "rooted-in-wisdom",
      iconKey: "mortar",
      title: "Rooted in Wisdom",
      description:
        "Respecting traditional healing while embracing modern technology.",
    },
    {
      id: "connected-care",
      iconKey: "network",
      title: "Connected Care",
      description:
        "Bringing people, processes and healthcare workflows together.",
    },
    {
      id: "continuous-growth",
      iconKey: "growth",
      title: "Continuous Growth",
      description:
        "Supporting practices from independent clinics to full-scale hospitals.",
    },
  ],
};

export const ABOUT_BOTTOM_CTA_DATA = {
  line1: "A Better Way to Care.",
  line2: "A Smarter Way to Grow.",
  primaryAction: {
    label: "Book a Demo",
    to: "/healers#events",
  },
  secondaryAction: {
    label: "Buy AyurMitra",
    to: "/healers#pricing",
  },
};
