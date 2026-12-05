import imgHeroAyurveda from "../../../assets/images/marketplace/eshop-hero-banner.jpg";
import imgHeroMobile from "../../../assets/images/marketplace/eshop-hero-mobile.jpg";
import imgBarterProps from "../../../assets/images/v2/barter-marketplace.jpg";
import imgBarterCenterBundle from "../../../assets/images/marketplace/barter-center-bundle.png";
import imgBarterSackBundle from "../../../assets/images/marketplace/barter-sack-bundle.png";
import imgProdHerbalPowder from "../../../assets/images/marketplace/rustic-harvest-of-grains-and-garden-freshness.webp";
import imgProdHairOil from "../../../assets/images/marketplace/serene-shirodhara-ayurvedic-spa-ritual.webp";
import imgProdHerbalTea from "../../../assets/images/v4-movement/ayurmitra-living-table.jpg";
import imgProdImmunityBooster from "../../../assets/images/v2/barter-marketplace.jpg";
import imgProdNeemPowder from "../../../assets/images/community/herbal-preparation-in-a-sunlit-courtyard.webp";
import imgProdAshwagandha from "../../../assets/images/home/services/service-barter.webp";
import imgProdTulsiDrops from "../../../assets/images/marketplace/ayurvedic-herbal-still-life.webp";
import imgProdFaceCream from "../../../assets/images/marketplace/rustic-artisan-market-still-life.webp";
import imgCatHerbalPowders from "../../../assets/images/marketplace/ayurvedic-herbal-still-life.webp";
import imgCatAyurvedicOils from "../../../assets/images/marketplace/serene-shirodhara-ayurvedic-spa-ritual.webp";
import imgCatHerbalTeas from "../../../assets/images/v4-movement/ayurmitra-living-table.jpg";
import imgCatImmunityCare from "../../../assets/images/v2/barter-marketplace.jpg";
import imgCatWellnessProducts from "../../../assets/images/marketplace/rustic-artisan-market-still-life.webp";
import imgCatOthers from "../../../assets/images/marketplace/sustainable-village-barter-market.webp";
import imgOrganicMarket from "../../../assets/images/home/section-two/card2-organic-market.webp";

export const ESHOP_IMAGES = {
  heroAyurveda: imgHeroAyurveda,
  heroMobile: imgHeroMobile,
  barterProps: imgBarterProps,
  barterCenterBundle: imgBarterCenterBundle,
  barterSackBundle: imgBarterSackBundle,
  prodHerbalPowder: imgProdHerbalPowder,
  prodHairOil: imgProdHairOil,
  prodHerbalTea: imgProdHerbalTea,
  prodImmunityBooster: imgProdImmunityBooster,
  prodNeemPowder: imgProdNeemPowder,
  prodAshwagandha: imgProdAshwagandha,
  prodTulsiDrops: imgProdTulsiDrops,
  prodFaceCream: imgProdFaceCream,
  catHerbalPowders: imgCatHerbalPowders,
  catAyurvedicOils: imgCatAyurvedicOils,
  catHerbalTeas: imgCatHerbalTeas,
  catImmunityCare: imgCatImmunityCare,
  catWellnessProducts: imgCatWellnessProducts,
  catOthers: imgCatOthers,
};

export const MARKETPLACE_CATEGORIES = [
  "Herbal Powders",
  "Ayurvedic Oils",
  "Herbal Teas",
  "Immunity Care",
  "Wellness Products",
  "Others",
];

export const CONDITION_FILTERS = ["New", "Like New", "Good"];

export const LOCATION_FILTERS = [
  "Any Location",
  "Lavale, Pune",
  "Kothrud, Pune",
  "Mulshi Valley, Pune",
  "SwaGrama Sanctuary",
  "Pune",
];

export const SORT_OPTIONS = [
  { value: "newest", label: "Newest First" },
  { value: "price-low", label: "Price: Low to High" },
  { value: "price-high", label: "Price: High to Low" },
  { value: "top-rated", label: "Highest Rated" },
];

export const POPULAR_CATEGORIES = [
  {
    id: "cat-powders",
    label: "Herbal Powders",
    image: imgCatHerbalPowders,
    fallbackCount: 24,
  },
  {
    id: "cat-oils",
    label: "Ayurvedic Oils",
    image: imgCatAyurvedicOils,
    fallbackCount: 18,
  },
  {
    id: "cat-teas",
    label: "Herbal Teas",
    image: imgCatHerbalTeas,
    fallbackCount: 16,
  },
  {
    id: "cat-immunity",
    label: "Immunity Care",
    image: imgCatImmunityCare,
    fallbackCount: 14,
  },
  {
    id: "cat-wellness",
    label: "Wellness Products",
    image: imgCatWellnessProducts,
    fallbackCount: 12,
  },
  {
    id: "cat-others",
    label: "Others",
    image: imgCatOthers,
    fallbackCount: 10,
  },
];

export const BARTER_PHOTO_PRESETS = [
  {
    key: "powders",
    label: "Organic Herbal Powders",
    image: imgProdHerbalPowder,
  },
  {
    key: "oils",
    label: "Ayurvedic Hair & Body Oils",
    image: imgProdHairOil,
  },
  {
    key: "teas",
    label: "Herbal Teas & Infusions",
    image: imgProdHerbalTea,
  },
  {
    key: "immunity",
    label: "Immunity Tonics & Roots",
    image: imgProdImmunityBooster,
  },
  {
    key: "wellness",
    label: "Artisan Wellness Vessels",
    image: imgCatWellnessProducts,
  },
];

export function mapFormCategoryToFilter(rawCategory) {
  const text = String(rawCategory || "").toLowerCase();
  if (text.includes("powder")) return "Herbal Powders";
  if (text.includes("oil") || text.includes("formulation") || text.includes("ghee")) {
    return "Ayurvedic Oils";
  }
  if (text.includes("tea") || text.includes("infusion")) return "Herbal Teas";
  if (text.includes("immun") || text.includes("capsule") || text.includes("drop")) {
    return "Immunity Care";
  }
  if (
    text.includes("vessel") ||
    text.includes("wellness") ||
    text.includes("cream") ||
    text.includes("khadi")
  ) {
    return "Wellness Products";
  }
  if (text.includes("barter goods") && !text.includes("-")) return "Herbal Powders";
  return "Others";
}

export function mapConditionGradeToFilter(grade) {
  const g = String(grade || "").toLowerCase();
  if (g.includes("gently") || g.includes("vintage")) return "Like New";
  if (g.includes("sun-dried")) return "Good";
  return "New";
}

export const INITIAL_MARKETPLACE_LISTINGS = [
  {
    id: "prod-herbal-powder",
    type: "product",
    tradeType: "Direct Sale",
    title: "Organic Herbal Powder",
    marketplaceCategory: "Herbal Powders",
    category: "Herbal Powders",
    sellerName: "JYA Herbal Pharmacy",
    sellerPhone: "+91 98220 10101",
    originLocation: "Lavale, Pune",
    pinCode: "412115",
    harvestDate: "2026-11-18",
    quantityLabel: "250 g Food-Grade Pack",
    conditionGrade: "Freshly Harvested / First Press",
    conditionFilter: "New",
    shelfLife: "12 Months",
    purityStandard: "Homegrown Organic",
    exchangeMode: "Courier Both Sides",
    packagingDetails: "Moisture-Sealed Kraft & Glass Jar",
    price: 499,
    mrp: 699,
    discountPercent: 29,
    rating: 4.8,
    reviewsCount: 124,
    freeDelivery: true,
    tagline: "Pure & Natural | 100% Ayurvedic",
    shortIntro:
      "Experience the goodness of nature with our premium organic herbal powder. Made from handpicked herbs for better health, wellness and vitality.",
    description:
      "Our Organic Herbal Powder is carefully prepared using traditional Ayurvedic methods. It is free from chemicals and artificial additives, ensuring pure nutrition and holistic wellness for you and your family.",
    wantsInReturn: "",
    image: imgProdHerbalPowder,
    status: "approved",
    verifiedBy: "Dr. Meera Deshmukh",
    verifiedAt: "2026-11-19",
    rejectionReason: "",
    createdAt: "2026-11-19",
    ownerId: "super-1",
  },
  {
    id: "prod-hair-oil",
    type: "product",
    tradeType: "Direct Sale",
    title: "Ayurvedic Hair Oil",
    marketplaceCategory: "Ayurvedic Oils",
    category: "Ayurvedic Oils",
    sellerName: "SwaGrama Rasashala",
    sellerPhone: "+91 98220 20202",
    originLocation: "Pune",
    pinCode: "411038",
    harvestDate: "2026-11-15",
    quantityLabel: "200 ml Glass Bottle",
    conditionGrade: "Sealed Clinical-Grade Batch",
    conditionFilter: "New",
    shelfLife: "18 Months",
    purityStandard: "Classical Prep",
    exchangeMode: "Courier Both Sides",
    packagingDetails: "Cork-Sealed Apothecary Glass Bottle",
    price: 349,
    mrp: 499,
    discountPercent: 30,
    rating: 4.7,
    reviewsCount: 98,
    freeDelivery: true,
    description:
      "Slow-simmered Bhringraj, Brahmi, Amalaki, and pure cold-pressed sesame oil following classical Taila Pak Vidhi.",
    wantsInReturn: "",
    image: imgProdHairOil,
    status: "approved",
    verifiedBy: "Dr. Meera Deshmukh",
    verifiedAt: "2026-11-16",
    rejectionReason: "",
    createdAt: "2026-11-16",
    ownerId: "super-1",
  },
  {
    id: "prod-herbal-tea",
    type: "product",
    tradeType: "Direct Sale",
    title: "Herbal Tea Mix",
    marketplaceCategory: "Herbal Teas",
    category: "Herbal Teas",
    sellerName: "SwaGrama Kitchen Collective",
    sellerPhone: "+91 98220 44556",
    originLocation: "SwaGrama Sanctuary",
    pinCode: "412115",
    harvestDate: "2026-11-17",
    quantityLabel: "150 g Loose Botanicals",
    conditionGrade: "Freshly Harvested / First Press",
    conditionFilter: "New",
    shelfLife: "9 Months",
    purityStandard: "Homegrown Organic",
    exchangeMode: "In-Person at SwaGrama",
    packagingDetails: "Resealable Cotton-Lined Pouch",
    price: 199,
    mrp: 249,
    discountPercent: 20,
    rating: 4.8,
    reviewsCount: 102,
    freeDelivery: false,
    description:
      "Caffeine-free digestive infusion combining crushed cardamom, wild tulsi, fresh ginger slices, and warming cinnamon bark.",
    wantsInReturn: "",
    image: imgProdHerbalTea,
    status: "approved",
    verifiedBy: "Swami Ananda (Super Admin)",
    verifiedAt: "2026-11-18",
    rejectionReason: "",
    createdAt: "2026-11-18",
    ownerId: "admin-1",
  },
  {
    id: "barter-immunity-booster",
    type: "barter",
    tradeType: "Barter Only",
    title: "Immunity Booster",
    marketplaceCategory: "Immunity Care",
    category: "Immunity Care",
    sellerName: "Dr. Meera Deshmukh",
    sellerPhone: "+91 98220 44556",
    originLocation: "Kothrud, Pune",
    pinCode: "411038",
    harvestDate: "2026-11-14",
    quantityLabel: "60 Herbal Veg Capsules + Tonic",
    conditionGrade: "Sealed Clinical-Grade Batch",
    conditionFilter: "New",
    shelfLife: "18 Months",
    purityStandard: "Classical Prep",
    exchangeMode: "Either",
    packagingDetails: "Tamper-Sealed Amber Apothecary Jar",
    price: 750,
    mrp: 950,
    discountPercent: 0,
    rating: 4.8,
    reviewsCount: 76,
    freeDelivery: true,
    description:
      "Giloy, Amla, and Tulsi immunity rasayana concentrate prepared for seasonal resilience and available for direct community barter.",
    wantsInReturn: "Wild multiflora honey, raw turmeric rhizomes, or organic millet grains",
    image: imgProdImmunityBooster,
    status: "approved",
    verifiedBy: "Swami Ananda (Super Admin)",
    verifiedAt: "2026-11-15",
    rejectionReason: "",
    createdAt: "2026-11-15",
    ownerId: "admin-1",
  },
  {
    id: "prod-neem-powder",
    type: "product",
    tradeType: "Direct Sale",
    title: "Neem Powder",
    marketplaceCategory: "Herbal Powders",
    category: "Herbal Powders",
    sellerName: "SwaGrama Natural Farms",
    sellerPhone: "+91 98220 30303",
    originLocation: "Mulshi Valley, Pune",
    pinCode: "412108",
    harvestDate: "2026-11-13",
    quantityLabel: "200 g Shade-Dried Churna",
    conditionGrade: "Freshly Harvested / First Press",
    conditionFilter: "New",
    shelfLife: "12 Months",
    purityStandard: "Wildcrafted Harvest",
    exchangeMode: "Courier Both Sides",
    packagingDetails: "Airtight Zip Kraft Pouch",
    price: 149,
    mrp: 199,
    discountPercent: 25,
    rating: 4.7,
    reviewsCount: 89,
    freeDelivery: true,
    description:
      "Shade-dried pure tender Neem leaf and amla botanicals ground cool to preserve chlorophyll and gentle skin & scalp purity.",
    wantsInReturn: "",
    image: imgProdNeemPowder,
    status: "approved",
    verifiedBy: "Dr. Meera Deshmukh",
    verifiedAt: "2026-11-14",
    rejectionReason: "",
    createdAt: "2026-11-14",
    ownerId: "super-1",
  },
  {
    id: "barter-ashwagandha",
    type: "barter",
    tradeType: "Barter Only",
    title: "Ashwagandha Capsules",
    marketplaceCategory: "Immunity Care",
    category: "Immunity Care",
    sellerName: "Swami Ananda (SwaGrama Studio)",
    sellerPhone: "+91 98220 99000",
    originLocation: "Lavale, Pune",
    pinCode: "412115",
    harvestDate: "2026-11-11",
    quantityLabel: "90 Root-Extract Batch",
    conditionGrade: "Sun-Dried & Stone-Processed",
    conditionFilter: "Like New",
    shelfLife: "15 Months",
    purityStandard: "Classical Prep",
    exchangeMode: "Courier Both Sides",
    packagingDetails: "Woven Cane Box + Amber Glass Jar",
    price: 680,
    mrp: 850,
    discountPercent: 0,
    rating: 4.8,
    reviewsCount: 67,
    freeDelivery: false,
    description:
      "Whole Nagori Ashwagandha root preparation milled after sun-curing for vitality, sleep rhythm, and restorative strength.",
    wantsInReturn: "Pure cow ghee (500 ml), cold-pressed sesame oil, or handwoven cotton towel",
    image: imgProdAshwagandha,
    status: "approved",
    verifiedBy: "Dr. Meera Deshmukh",
    verifiedAt: "2026-11-12",
    rejectionReason: "",
    createdAt: "2026-11-12",
    ownerId: "super-1",
  },
  {
    id: "prod-tulsi-drops",
    type: "product",
    tradeType: "Direct Sale",
    title: "Tulsi Drops",
    marketplaceCategory: "Immunity Care",
    category: "Immunity Care",
    sellerName: "JYA Herbal Pharmacy",
    sellerPhone: "+91 98220 10101",
    originLocation: "Pune",
    pinCode: "411038",
    harvestDate: "2026-11-16",
    quantityLabel: "2 × 30 ml Dropper Set",
    conditionGrade: "Sealed Clinical-Grade Batch",
    conditionFilter: "New",
    shelfLife: "24 Months",
    purityStandard: "Classical Prep",
    exchangeMode: "Courier Both Sides",
    packagingDetails: "Dark UV-Protected Dropper Vials",
    price: 199,
    mrp: 299,
    discountPercent: 33,
    rating: 4.8,
    reviewsCount: 76,
    freeDelivery: true,
    description:
      "Panch-Tulsi steam-distilled arka extract combining Rama, Krishna, and Vana Tulsi with aromatic green cardamom.",
    wantsInReturn: "",
    image: imgProdTulsiDrops,
    status: "approved",
    verifiedBy: "Dr. Meera Deshmukh",
    verifiedAt: "2026-11-17",
    rejectionReason: "",
    createdAt: "2026-11-17",
    ownerId: "super-1",
  },
  {
    id: "prod-face-cream",
    type: "product",
    tradeType: "Direct Sale",
    title: "Herbal Face Cream",
    marketplaceCategory: "Wellness Products",
    category: "Wellness Products",
    sellerName: "Swagram Artisan Collective",
    sellerPhone: "+91 98220 44556",
    originLocation: "SwaGrama Sanctuary",
    pinCode: "412115",
    harvestDate: "2026-11-12",
    quantityLabel: "100 g Clay & Rose Balm",
    conditionGrade: "Artisanal / Handcrafted New",
    conditionFilter: "New",
    shelfLife: "10 Months",
    purityStandard: "Homegrown Organic",
    exchangeMode: "Either",
    packagingDetails: "Natural Beeswax Wrap + Glass Jar",
    price: 449,
    mrp: 599,
    discountPercent: 25,
    rating: 4.7,
    reviewsCount: 112,
    freeDelivery: true,
    description:
      "Whipped shea, washed Shata Dhauta Ghrita, sandalwood, and crushed damask rose petals in a light nourishing botanical balm.",
    wantsInReturn: "",
    image: imgProdFaceCream,
    status: "approved",
    verifiedBy: "Swami Ananda (Super Admin)",
    verifiedAt: "2026-11-13",
    rejectionReason: "",
    createdAt: "2026-11-13",
    ownerId: "admin-1",
  },
  {
    id: "barter-1",
    type: "barter",
    tradeType: "Sell or Barter",
    title: "Homegrown Organic Turmeric & Ginger Harvest",
    marketplaceCategory: "Herbal Powders",
    category: "Barter Goods",
    sellerName: "Aarav Kulkarni",
    sellerPhone: "+91 98220 11223",
    originLocation: "Lavale, Pune",
    pinCode: "412115",
    harvestDate: "2026-11-10",
    quantityLabel: "5 kg (2 kg Turmeric + 3 kg Ginger)",
    conditionGrade: "Freshly Harvested / First Press",
    conditionFilter: "New",
    shelfLife: "14 Months in Breathable Clay/Cloth",
    purityStandard: "Homegrown Organic",
    exchangeMode: "In-Person at SwaGrama",
    packagingDetails: "Unbleached Cotton Pouch + Kraft Carton",
    price: 750,
    mrp: 900,
    discountPercent: 17,
    rating: 4.9,
    reviewsCount: 54,
    freeDelivery: false,
    description:
      "Sun-dried heirloom Lakadong turmeric and organic ginger grown without chemical inputs in Lavale community beds.",
    wantsInReturn: "Raw forest honey, A2 Bilona ghee, or handmade cotton cloth",
    image: imgCatHerbalPowders,
    status: "approved",
    verifiedBy: "Dr. Meera Deshmukh",
    verifiedAt: "2026-11-12",
    rejectionReason: "",
    createdAt: "2026-11-10",
    ownerId: "user-1",
  },
  {
    id: "barter-2",
    type: "barter",
    tradeType: "Sell or Barter",
    title: "Handspun Khadi Yoga Mat & Meditation Cushion",
    marketplaceCategory: "Others",
    category: "Barter Goods - Textiles",
    sellerName: "Dr. Meera Deshmukh",
    sellerPhone: "+91 98220 44556",
    originLocation: "Kothrud, Pune",
    pinCode: "411038",
    harvestDate: "2026-10-28",
    quantityLabel: "1 Complete Set (Mat + Buckwheat Cushion)",
    conditionGrade: "Artisanal / Handcrafted New",
    conditionFilter: "Good",
    shelfLife: "5+ Years Handloom Durability",
    purityStandard: "Artisan Handloom",
    exchangeMode: "Either",
    packagingDetails: "Natural Dyed Canvas Roll",
    price: 1400,
    mrp: 1750,
    discountPercent: 20,
    rating: 4.9,
    reviewsCount: 41,
    freeDelivery: true,
    description:
      "Natural-dyed thick handspun cotton meditation mat paired with supportive hull cushion crafted for daily Sadhana.",
    wantsInReturn: "Cold-pressed sesame oil, organic millets, or brass puja bowls",
    image: imgCatWellnessProducts,
    status: "approved",
    verifiedBy: "Swami Ananda (Super Admin)",
    verifiedAt: "2026-11-14",
    rejectionReason: "",
    createdAt: "2026-10-28",
    ownerId: "admin-1",
  },
  {
    id: "barter-3",
    type: "barter",
    tradeType: "Barter Only",
    title: "Cold-Pressed Sesame & Herbs Abhyanga Oil Pair",
    marketplaceCategory: "Ayurvedic Oils",
    category: "Barter Goods - Formulations",
    sellerName: "Swami Ananda (SwaGrama Studio)",
    sellerPhone: "+91 98220 99000",
    originLocation: "Lavale, Pune",
    pinCode: "412115",
    harvestDate: "2026-11-05",
    quantityLabel: "2 Glass Pitchers (500 ml total)",
    conditionGrade: "Freshly Harvested / First Press",
    conditionFilter: "Like New",
    shelfLife: "18 Months",
    purityStandard: "Classical Prep",
    exchangeMode: "Courier Both Sides",
    packagingDetails: "Cushioned Recycled Craft Box",
    price: 1150,
    mrp: 1350,
    discountPercent: 0,
    rating: 4.8,
    reviewsCount: 39,
    freeDelivery: true,
    description:
      "Wood-pressed warm Vata-pacifying sesame oil infused gently with Bala root and Vetiver.",
    wantsInReturn: "A2 Gir cow ghee (1 L) or dried Ashwagandha / Shatavari roots",
    image: imgCatAyurvedicOils,
    status: "approved",
    verifiedBy: "Dr. Meera Deshmukh",
    verifiedAt: "2026-11-08",
    rejectionReason: "",
    createdAt: "2026-11-05",
    ownerId: "super-1",
  },
  {
    id: "barter-4",
    type: "barter",
    tradeType: "Sell or Barter",
    title: "Wildcrafted Sahyadri Multiflora Raw Forest Honey",
    marketplaceCategory: "Others",
    category: "Barter Goods",
    sellerName: "Kavita Joshi (Sahyadri Collective)",
    sellerPhone: "+91 98110 77889",
    originLocation: "Mulshi Valley, Pune",
    pinCode: "412108",
    harvestDate: "2026-11-18",
    quantityLabel: "2 Glass Jars (500 g each · 1 kg total)",
    conditionGrade: "Freshly Harvested / First Press",
    conditionFilter: "New",
    shelfLife: "24 Months Unheated Natural Seal",
    purityStandard: "Wildcrafted Harvest",
    exchangeMode: "In-Person at SwaGrama",
    packagingDetails: "Tamper-Sealed Amber Food-Grade Glass Jars",
    price: 1200,
    mrp: 1450,
    discountPercent: 17,
    rating: 4.9,
    reviewsCount: 62,
    freeDelivery: false,
    description:
      "Unheated single-origin multiflora forest honey strained through fine Khadi cloth without sugar feeding.",
    wantsInReturn:
      "Heirloom turmeric rhizomes, cold-pressed mustard oil, or clay cookpots",
    image: imgCatOthers,
    status: "pending",
    verifiedBy: "",
    verifiedAt: "",
    rejectionReason: "",
    createdAt: "2026-11-18",
    ownerId: "member-ext-4",
  },
  {
    id: "prod-turmeric-powder",
    type: "product",
    tradeType: "Direct Sale",
    title: "Turmeric Powder",
    marketplaceCategory: "Herbal Powders",
    category: "Herbal Powders",
    sellerName: "SwaGrama Natural Farms",
    sellerPhone: "+91 98220 30303",
    originLocation: "Lavale, Pune",
    pinCode: "412115",
    harvestDate: "2026-11-16",
    quantityLabel: "250 g Heirloom Curcumin Pack",
    conditionGrade: "Freshly Harvested / First Press",
    conditionFilter: "New",
    shelfLife: "14 Months",
    purityStandard: "Homegrown Organic",
    exchangeMode: "Courier Both Sides",
    packagingDetails: "Moisture-Sealed Kraft & Glass Jar",
    price: 199,
    mrp: 249,
    discountPercent: 20,
    rating: 4.8,
    reviewsCount: 102,
    freeDelivery: true,
    tagline: "High-Curcumin Lakadong | 100% Pure",
    shortIntro:
      "Single-origin golden Lakadong turmeric rhizomes slow-dried and cool-milled for potent daily immunity and golden milk rituals.",
    description:
      "Our Turmeric Powder is stone-milled at low heat from pesticide-free heirloom rhizomes to preserve volatile golden oils and natural curcumin content.",
    wantsInReturn: "",
    image: imgCatHerbalPowders,
    status: "approved",
    verifiedBy: "Dr. Meera Deshmukh",
    verifiedAt: "2026-11-17",
    rejectionReason: "",
    createdAt: "2026-11-17",
    ownerId: "super-1",
  },
  {
    id: "prod-ashwagandha-powder",
    type: "product",
    tradeType: "Direct Sale",
    title: "Ashwagandha Powder",
    marketplaceCategory: "Herbal Powders",
    category: "Herbal Powders",
    sellerName: "JYA Herbal Pharmacy",
    sellerPhone: "+91 98220 10101",
    originLocation: "Pune",
    pinCode: "411038",
    harvestDate: "2026-11-15",
    quantityLabel: "200 g Nagori Root Churna",
    conditionGrade: "Freshly Harvested / First Press",
    conditionFilter: "New",
    shelfLife: "18 Months",
    purityStandard: "Classical Prep",
    exchangeMode: "Courier Both Sides",
    packagingDetails: "Tamper-Sealed Amber Apothecary Jar",
    price: 369,
    mrp: 499,
    discountPercent: 27,
    rating: 4.7,
    reviewsCount: 76,
    freeDelivery: true,
    tagline: "Nagori Root Adaptogen | 100% Ayurvedic",
    shortIntro:
      "Finely sifted sun-dried Ashwagandha root churna supporting restful sleep, nervous balance, and sustained natural vitality.",
    description:
      "Prepared from mature Nagori Withania somnifera roots washed cleanly and stone-ground into ultra-fine churna for traditional warm milk infusions.",
    wantsInReturn: "",
    image: imgProdAshwagandha,
    status: "approved",
    verifiedBy: "Dr. Meera Deshmukh",
    verifiedAt: "2026-11-16",
    rejectionReason: "",
    createdAt: "2026-11-16",
    ownerId: "super-1",
  },
  {
    id: "prod-amla-powder",
    type: "product",
    tradeType: "Direct Sale",
    title: "Amla Powder",
    marketplaceCategory: "Herbal Powders",
    category: "Herbal Powders",
    sellerName: "Swagram Artisan Collective",
    sellerPhone: "+91 98220 44556",
    originLocation: "Mulshi Valley, Pune",
    pinCode: "412108",
    harvestDate: "2026-11-14",
    quantityLabel: "200 g Wild-Harvested Rasayana",
    conditionGrade: "Sun-Dried & Stone-Processed",
    conditionFilter: "New",
    shelfLife: "12 Months",
    purityStandard: "Wildcrafted Harvest",
    exchangeMode: "Courier Both Sides",
    packagingDetails: "Airtight Zip Kraft Pouch",
    price: 129,
    mrp: 165,
    discountPercent: 22,
    rating: 4.6,
    reviewsCount: 68,
    freeDelivery: true,
    tagline: "Shade-Dried Indian Gooseberry | 100% Natural",
    shortIntro:
      "Seed-free wild Indian gooseberry churna rich in natural antioxidants for digestion, skin radiance, and hair nourishment.",
    description:
      "Hand-deseeded mature Amla fruits slowly shade-dried away from direct heat so natural phytonutrients and gentle sour rasas stay intact.",
    wantsInReturn: "",
    image: imgOrganicMarket,
    status: "approved",
    verifiedBy: "Swami Ananda (Super Admin)",
    verifiedAt: "2026-11-15",
    rejectionReason: "",
    createdAt: "2026-11-15",
    ownerId: "admin-1",
  },
];

export const PAYMENT_METHODS = [
  { id: "UPI / Digital", label: "UPI / Digital" },
  { id: "Card", label: "Debit / Credit Card" },
  { id: "Cash on Delivery", label: "Pay at Pickup / COD" },
];

export const DELIVERY_WINDOW_CARDS = [
  {
    value: "Standard Courier (3-5 Working Days)",
    title: "Standard Courier Dispatch",
    time: "3 – 5 Working Days",
    availability: "Pan-India Open",
  },
  {
    value: "Morning Slot (09:00 AM - 01:00 PM)",
    title: "Morning Local Dispatch",
    time: "09:00 AM – 01:00 PM",
    availability: "Next-Day Window",
  },
  {
    value: "SwaGrama Dispensary Self Pickup",
    title: "SwaGrama Desk Pickup",
    time: "08:30 AM – 06:00 PM",
    availability: "Same-Day Ready",
  },
];

export function buildProductGallery(item) {
  const customGallery = Array.isArray(item?.galleryImages)
    ? item.galleryImages.filter(Boolean)
    : [];
  const pool = [
    item?.image,
    ...customGallery,
    imgCatHerbalPowders,
    imgProdNeemPowder,
    imgProdTulsiDrops,
    imgProdHairOil,
    imgOrganicMarket,
  ].filter(Boolean);

  const unique = [];
  pool.forEach((src) => {
    if (!unique.includes(src)) unique.push(src);
  });

  while (unique.length < 4) {
    unique.push(imgCatHerbalPowders);
  }
  return unique.slice(0, 4);
}

export function getProductDetailMeta(item) {
  const category = item?.marketplaceCategory || item?.category || "Ayurvedic Care";
  const subtitle =
    item?.tagline ||
    `${item?.purityStandard || "Pure & Natural"} | 100% Ayurvedic`;
  const shortIntro =
    item?.shortIntro ||
    item?.description ||
    "Experience the goodness of nature with our carefully sourced Ayurvedic formulation crafted for daily health, wellness, and vitality.";
  const aboutParagraph =
    item?.description ||
    `Our ${item?.title || "Ayurvedic Formulation"} is carefully prepared using traditional Ayurvedic methods. It is free from chemicals and artificial additives, ensuring pure nutrition and holistic wellness for you and your family.`;

  const isOil = category.toLowerCase().includes("oil");
  const isTea = category.toLowerCase().includes("tea");

  const customBenefitsList =
    typeof item?.keyBenefits === "string" && item.keyBenefits.trim()
      ? item.keyBenefits
          .split(/\n|,/)
          .map((s) => s.trim())
          .filter(Boolean)
      : [];

  const aboutBullets =
    customBenefitsList.length > 0
      ? customBenefitsList.slice(0, 4)
      : [
          "100% Natural & Pure",
          isOil ? "Nourishes & Soothes Naturally" : "Boosts Immunity",
          "Supports Overall Health",
          "Suitable for All Age Groups",
        ];

  const benefits =
    customBenefitsList.length > 0
      ? customBenefitsList.slice(0, 4).map((b) => ({
          title: b,
          detail: `Verified ${item?.purityStandard || "Pure & Natural"} benefit shared by ${item?.sellerName || "the listing seller"}.`,
        }))
      : isOil
    ? [
        {
          title: "Deep Root & Tissue Nourishment",
          detail:
            "Cold-pressed base lipids carry fat-soluble botanicals gently into scalp and skin layers.",
        },
        {
          title: "Balances Vata Dryness",
          detail:
            "Warming classical herbs calm tension, stiffness, and seasonal dryness.",
        },
        {
          title: "Small-Batch Craftsmanship",
          detail:
            "Prepared with zero mineral oil, silicones, synthetic fragrances, or chemical solvents.",
        },
        {
          title: "Restorative Nightly Ritual",
          detail:
            "Supports restful sleep and relaxed circulation when massaged gently before rest.",
        },
      ]
    : [
        {
          title: "Boosts Natural Immunity & Vitality",
          detail:
            "Dense plant polyphenols and traditional Ayurvedic herbs nourish everyday resilience.",
        },
        {
          title: "Supports Clean Digestion & Agni",
          detail:
            "Gentle aromatic botanicals aid balanced absorption without harsh stimulants.",
        },
        {
          title: "Zero Synthetic Additives",
          detail:
            "100% chemical-free, non-irradiated, and tested by JYA quality reviewers.",
        },
        {
          title: "Pure Whole-Herb Integrity",
          detail:
            "Slow-dried away from intense heat to retain natural chlorophyll, essential oils, and aroma.",
        },
      ];

  const customUsageSteps =
    typeof item?.usageInstructions === "string" && item.usageInstructions.trim()
      ? [
          {
            step: "Step 01",
            title: "Seller Usage Guidance",
            text: item.usageInstructions.trim(),
          },
          {
            step: "Step 02",
            title: "Safe Storage",
            text: `Keep in ${item?.packagingDetails || "an airtight container"} in a cool, dry place. Shelf life: ${item?.shelfLife || "12 Months"}.`,
          },
        ]
      : null;

  const usageSteps = customUsageSteps
    ? customUsageSteps
    : isOil
    ? [
        {
          step: "Step 01",
          title: "Warm Gently",
          text: "Take 1–2 teaspoons in a small bowl and warm slightly by placing the bowl in warm water.",
        },
        {
          step: "Step 02",
          title: "Apply Slowly",
          text: "Part hair or apply onto skin and massage in gentle circular fingertips for 5–8 minutes.",
        },
        {
          step: "Step 03",
          title: "Rest & Cleanse",
          text: "Leave on for at least 45 minutes or overnight, then wash with mild herbal cleanser.",
        },
      ]
    : isTea
      ? [
          {
            step: "Step 01",
            title: "Boil Fresh Water",
            text: "Bring 180 ml of fresh drinking water to a gentle rolling boil in a steel or clay vessel.",
          },
          {
            step: "Step 02",
            title: "Steep Botanicals",
            text: "Add 1 level teaspoon of the herbal blend, cover with a lid, and steep for 4–5 minutes.",
          },
          {
            step: "Step 03",
            title: "Strain & Sip Warm",
            text: "Strain into your favorite cup. Enjoy plain or with a touch of raw honey once slightly cooled.",
          },
        ]
      : [
          {
            step: "Step 01",
            title: "Recommended Daily Serving",
            text: "Mix 1 level teaspoon (approx. 3–5 g) of powder into warm water, lukewarm milk, or raw honey.",
          },
          {
            step: "Step 02",
            title: "Best Time to Take",
            text: "Consume once or twice daily, ideally 20 minutes before breakfast or after a light evening meal.",
          },
          {
            step: "Step 03",
            title: "Proper Storage",
            text: "Reseal the airtight jar immediately after scooping with a dry spoon and keep in a cool, dark shelf.",
          },
        ];

  const sampleReviews = [
    {
      id: "rev-1",
      author: "Ananya Deshpande",
      location: "Kothrud, Pune",
      rating: 5,
      date: "2 weeks ago",
      verified: true,
      comment:
        "Extremely fresh aroma right when opening the jar. You can immediately tell this was ground in small batches without fillers.",
    },
    {
      id: "rev-2",
      author: "Rohan Patwardhan",
      location: "Lavale, Pune",
      rating: 5,
      date: "1 month ago",
      verified: true,
      comment:
        "Consistent quality every order. Even tried a community barter swap with organic millets through JYA and everything went smoothly.",
    },
    {
      id: "rev-3",
      author: "Meenakshi Joshi",
      location: "Mulshi Valley",
      rating: 4,
      date: "1 month ago",
      verified: true,
      comment:
        "Packaging is clean, plastic-minimized, and the herbal potency feels very soothing for daily family routine.",
    },
  ];

  return {
    category,
    subtitle,
    shortIntro,
    aboutParagraph,
    aboutBullets,
    benefits,
    usageSteps,
    sampleReviews,
  };
}
