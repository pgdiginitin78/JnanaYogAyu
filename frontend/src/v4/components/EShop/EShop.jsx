import { useMemo, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Filter,
  Heart,
  LayoutGrid,
  Leaf,
  List,
  Plus,
  Repeat,
  ShieldCheck,
  ShoppingBag,
  ShoppingCart,
  Tag,
  UserCheck,
  Users,
} from "lucide-react";
import {
  FaHandshakeSimple,
  FaRecycle,
  FaSeedling,
  FaUsers,
} from "react-icons/fa6";
import { BarterExchangeBanner } from "./BarterFlowSection";
import {
  ESHOP_IMAGES,
  MARKETPLACE_CATEGORIES,
  POPULAR_CATEGORIES,
} from "./eshopCatalogData";
import MarketplaceFilterSidebar from "./MarketplaceFilterSidebar";
import {
  GuestPromptModal,
  ListingEditorModal,
  RejectListingModal,
} from "./MarketplaceModals";
import ProductCard from "./ProductCard";
import useEShopBarterStore from "./useEShopBarterStore";

const DEFAULT_FILTERS = {
  categories: [],
  maxPrice: 5000,
  conditions: [],
  location: "Any Location",
  discountOnly: false,
  freeDeliveryOnly: false,
  exchangeAvailableOnly: false,
  sortBy: "newest",
};

const STEPPER_ITEMS = [
  {
    id: "shop",
    title: "Shop",
    subtitle: "Discover Products",
    Icon: ShoppingCart,
  },
  {
    id: "sell",
    title: "Sell",
    subtitle: "List Your Products",
    Icon: Tag,
  },
  {
    id: "barter",
    title: "Barter",
    subtitle: "Exchange Products",
    Icon: Repeat,
  },
  {
    id: "community",
    title: "My Trade Dashboard",
    subtitle: "Listings & Exchange Offers",
    Icon: Users,
  },
];

export default function EShop() {
  const store = useEShopBarterStore();
  const {
    state,
    currentUser,
    toastMessage,
    notify,
    switchRoleQuick,
    toggleWishlist,
    submitListing,
    resubmitListing,
    decideListingByAdmin,
  } = store;

  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const urlTab = searchParams.get("tab");
  const urlCategory = searchParams.get("category");
  const initialTab =
    urlTab === "sale" ||
    urlTab === "barter" ||
    urlTab === "mine" ||
    urlTab === "all"
      ? urlTab
      : urlTab === "eshop"
        ? "sale"
        : "all";

  const [activeSegment, setActiveSegment] = useState("shop");
  const [activeTab, setActiveTabState] = useState(initialTab);
  const [viewMode, setViewMode] = useState("grid");
  const [filters, setFilters] = useState(() => ({
    ...DEFAULT_FILTERS,
    categories: urlCategory ? [urlCategory] : [],
  }));
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [showAllProducts, setShowAllProducts] = useState(false);
  const [catOffset, setCatOffset] = useState(0);
  const [showAllCategories, setShowAllCategories] = useState(false);

  const [guestPromptOpen, setGuestPromptOpen] = useState(false);
  const [listModalOpen, setListModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [rejectTargetItem, setRejectTargetItem] = useState(null);

  const setActiveTab = (tabId) => {
    setActiveTabState(tabId);
    setShowAllProducts(false);
    setSearchParams(
      { tab: tabId },
      { replace: true, preventScrollReset: true },
    );
  };

  const scrollToWorkspace = () => {
    const el = document.getElementById("marketplace-workspace");
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const approvedListings = useMemo(
    () => state.listings.filter((item) => item.status === "approved"),
    [state.listings],
  );

  const saleListings = useMemo(
    () =>
      approvedListings.filter(
        (item) => (item.tradeType || "Direct Sale") !== "Barter Only",
      ),
    [approvedListings],
  );

  const barterListings = useMemo(
    () =>
      approvedListings.filter(
        (item) =>
          item.type === "barter" ||
          (item.tradeType || "Direct Sale") !== "Direct Sale",
      ),
    [approvedListings],
  );

  const myListings = useMemo(() => {
    if (!currentUser) return [];
    return state.listings.filter((item) => item.ownerId === currentUser.id);
  }, [state.listings, currentUser]);

  const categoryCounts = useMemo(() => {
    const map = {};
    MARKETPLACE_CATEGORIES.forEach((cat) => {
      map[cat] = approvedListings.filter(
        (item) => (item.marketplaceCategory || item.category) === cat,
      ).length;
    });
    return map;
  }, [approvedListings]);

  const tabBaseListings = useMemo(() => {
    if (activeTab === "sale") return saleListings;
    if (activeTab === "barter") return barterListings;
    if (activeTab === "mine") return myListings;
    return approvedListings;
  }, [activeTab, approvedListings, saleListings, barterListings, myListings]);

  const filteredListings = useMemo(() => {
    const filtered = tabBaseListings.filter((item) => {
      const cat = item.marketplaceCategory || item.category;
      if (filters.categories.length > 0 && !filters.categories.includes(cat)) {
        return false;
      }

      const itemPrice = Number(item.price) || 0;
      if (filters.maxPrice < 5000 && itemPrice > filters.maxPrice) {
        return false;
      }

      const itemCond = item.conditionFilter || "New";
      if (
        filters.conditions.length > 0 &&
        !filters.conditions.includes(itemCond)
      ) {
        return false;
      }

      if (
        filters.location &&
        filters.location !== "Any Location" &&
        !String(item.originLocation || "")
          .toLowerCase()
          .includes(filters.location.toLowerCase())
      ) {
        return false;
      }

      if (filters.discountOnly && !(Number(item.discountPercent) > 0)) {
        return false;
      }

      if (filters.freeDeliveryOnly && !item.freeDelivery) {
        return false;
      }

      if (
        filters.exchangeAvailableOnly &&
        (item.tradeType || "Direct Sale") === "Direct Sale"
      ) {
        return false;
      }

      return true;
    });

    const sorted = [...filtered];
    if (filters.sortBy === "price-low") {
      sorted.sort((a, b) => (Number(a.price) || 0) - (Number(b.price) || 0));
    } else if (filters.sortBy === "price-high") {
      sorted.sort((a, b) => (Number(b.price) || 0) - (Number(a.price) || 0));
    } else if (filters.sortBy === "top-rated") {
      sorted.sort((a, b) => (Number(b.rating) || 0) - (Number(a.rating) || 0));
    }
    return sorted;
  }, [tabBaseListings, filters]);

  const hasActiveFilters =
    filters.categories.length > 0 ||
    filters.maxPrice < 5000 ||
    filters.conditions.length > 0 ||
    filters.location !== "Any Location" ||
    filters.discountOnly ||
    filters.freeDeliveryOnly ||
    filters.exchangeAvailableOnly;

  const displayedListings =
    showAllProducts || hasActiveFilters || activeTab !== "all"
      ? filteredListings
      : filteredListings.slice(0, 8);

  const savedItems = useMemo(
    () =>
      approvedListings.filter((item) => state.wishlistIds.includes(item.id)),
    [approvedListings, state.wishlistIds],
  );
  const cartCount = state.cart.reduce((sum, item) => sum + item.qty, 0);

  const visiblePopularCategories = useMemo(() => {
    if (showAllCategories) return POPULAR_CATEGORIES;
    const total = POPULAR_CATEGORIES.length;
    const items = [];
    for (let i = 0; i < Math.min(5, total); i += 1) {
      items.push(POPULAR_CATEGORIES[(catOffset + i) % total]);
    }
    return items;
  }, [catOffset, showAllCategories]);

  const handleFilterChange = (key, value) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  };

  const handleClearFilters = () => {
    setFilters(DEFAULT_FILTERS);
    notify("All filters cleared");
  };

  const handleApplyFilters = () => {
    setMobileFiltersOpen(false);
    scrollToWorkspace();
    notify(`Showing ${filteredListings.length} matching products`);
  };

  const handleSelectStepper = (segmentId) => {
    setActiveSegment(segmentId);
    if (segmentId === "shop") {
      setActiveTab("all");
      scrollToWorkspace();
    } else if (segmentId === "sell") {
      setActiveTab("sale");
      scrollToWorkspace();
    } else if (segmentId === "barter") {
      setActiveTab("barter");
      scrollToWorkspace();
    } else if (segmentId === "community") {
      navigate("/v4/e-shop/dashboard");
    }
  };

  const handleOpenAddProduct = () => {
    if (!currentUser) {
      setGuestPromptOpen(true);
      return;
    }
    setEditingItem(null);
    setListModalOpen(true);
  };

  const handleSelectCategoryCard = (categoryLabel) => {
    setFilters((prev) => ({
      ...prev,
      categories: [categoryLabel],
    }));
    setActiveTab("all");
    scrollToWorkspace();
    notify(`Filtered to ${categoryLabel}`);
  };

  return (
    <main
      aria-label="JYA Marketplace — Buy, Sell & Barter"
      className="min-h-[calc(100vh-4.5rem)] bg-[#FAF6EE] text-[#1D3124] font-sans antialiased selection:bg-[#7B1B28] selection:text-white"
    >
      <div className="mx-auto max-w-[1480px] px-3 sm:px-6 lg:px-10 2xl:px-12 py-4 sm:py-6 space-y-4 sm:space-y-5">
        <section className="relative overflow-hidden rounded-2xl border border-[#E6DCC9] bg-[#FAF2E2] shadow-[0_10px_30px_rgba(32,26,15,0.06)] lg:min-h-[405px] xl:min-h-[435px] lg:flex lg:items-center">
          <img
            src={ESHOP_IMAGES.heroMobile}
            alt="Ayurvedic herbal powders, mortar and golden oils"
            className="lg:hidden pointer-events-none absolute inset-0 h-full w-full object-cover object-bottom select-none"
          />

          <img
            src={ESHOP_IMAGES.heroAyurveda}
            alt="Ayurvedic herbal powders, mortar and golden oils"
            className="hidden lg:block pointer-events-none absolute inset-0 h-full w-full object-cover object-right select-none"
          />

          <div className="relative z-20 max-w-[560px] px-5 sm:px-8 lg:px-11 pt-6 sm:pt-8 pb-56 sm:pb-64 md:pb-72 lg:py-8 space-y-3.5">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#E5D7BE]/80 bg-[#F4E9D5]/95 px-4 py-1.5 text-xs font-bold text-[#1D3223] shadow-[0_2px_6px_rgba(35,28,16,0.06)]">
              <FaUsers
                aria-hidden="true"
                className="h-3.5 w-3.5 text-[#173B23]"
              />
              <span>JYA Marketplace</span>
            </span>

            <h1 className="font-serif text-3xl sm:text-4xl lg:text-[48px] xl:text-[52px] font-bold tracking-tight text-[#14321F] leading-[1.06]">
              Buy • Sell • Barter
            </h1>

            <p className="max-w-[465px] font-serif text-xs sm:text-sm lg:text-[17px] font-medium text-[#1F2E23] leading-[1.38]">
              A trusted platform to trade Ayurvedic products and services within
              our community.
            </p>

            <div className="grid grid-cols-2 sm:flex sm:flex-nowrap items-center gap-x-3 sm:gap-x-0 gap-y-3 pt-1 max-w-[300px] sm:max-w-none">
              {[
                { label: "Pure & Natural", kind: "seedling" },
                { label: "Trusted Community", kind: "shield" },
                { label: "Fair Trade", kind: "handshake" },
                { label: "Sustainable Living", kind: "recycle" },
              ].map((badge, idx) => (
                <div key={badge.label} className="flex items-center">
                  <div
                    className={`flex flex-1 flex-col items-center text-center gap-1.5 sm:px-3.5 ${
                      idx === 0 ? "sm:pl-0" : ""
                    }`}
                  >
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#F3E8D6] shadow-[inset_0_1px_2px_rgba(255,255,255,0.9),0_2px_6px_rgba(35,28,16,0.06)]">
                      {badge.kind === "seedling" && (
                        <FaSeedling
                          aria-hidden="true"
                          className="h-[18px] w-[18px] text-[#163821]"
                        />
                      )}
                      {badge.kind === "shield" && (
                        <ShieldCheck
                          aria-hidden="true"
                          className="h-5 w-5 fill-[#163821] text-[#F3E8D6]"
                        />
                      )}
                      {badge.kind === "handshake" && (
                        <FaHandshakeSimple
                          aria-hidden="true"
                          className="h-5 w-5 text-[#163821]"
                        />
                      )}
                      {badge.kind === "recycle" && (
                        <FaRecycle
                          aria-hidden="true"
                          className="h-[18px] w-[18px] text-[#163821]"
                        />
                      )}
                    </span>
                    <span className="text-[11px] sm:text-[11.5px] font-bold text-[#1F2F23] whitespace-nowrap">
                      {badge.label}
                    </span>
                  </div>
                  {idx < 3 && (
                    <div
                      aria-hidden="true"
                      className="hidden sm:block w-px h-10 bg-[#D7C9B1] shrink-0"
                    />
                  )}
                </div>
              ))}
            </div>

            <div className="pt-1.5 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => handleSelectStepper("shop")}
                className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-full bg-gradient-to-b from-[#98202F] via-[#801624] to-[#63101B] px-7 py-2.5 text-xs sm:text-[13.5px] font-bold text-white ring-1 ring-[#A82A3A]/50 shadow-[0_6px_14px_rgba(110,18,30,0.34)] hover:brightness-110 transition-all cursor-pointer"
              >
                <span>Start Your Journey</span>
                <ArrowRight aria-hidden="true" className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() => navigate("/v4/e-shop/dashboard")}
                className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-full border border-[#153D23]/25 bg-white/95 px-5 py-2.5 text-xs sm:text-[13.5px] font-bold text-[#14321F] shadow-sm hover:border-[#7B1B28] hover:text-[#7B1B28] transition-all cursor-pointer"
              >
                <UserCheck aria-hidden="true" className="h-4 w-4 text-[#1D4E2F]" />
                <span>My Trade Dashboard</span>
              </button>
            </div>
          </div>
        </section>

        <nav
          aria-label="Marketplace Mode Navigation"
          className="overflow-hidden rounded-2xl border border-[#E5DBC8] bg-[#FFFDF9] p-1.5 shadow-[0_4px_16px_rgba(35,28,16,0.05)] grid grid-cols-2 lg:grid-cols-4 gap-1 lg:gap-0"
        >
          {STEPPER_ITEMS.map((step, index) => {
            const StepIcon = step.Icon;
            const isActive = activeSegment === step.id;
            const isCommunity = step.id === "community";
            const zOrderClass =
              index === 0
                ? "lg:z-30"
                : index === 1
                  ? "lg:z-20"
                  : index === 2
                    ? "lg:z-10"
                    : "lg:z-0";
            const edgeRadiusClass =
              index === 0
                ? "rounded-xl lg:rounded-l-full lg:rounded-r-none"
                : index === STEPPER_ITEMS.length - 1
                  ? "rounded-xl lg:rounded-l-none lg:rounded-r-xl"
                  : "rounded-xl lg:rounded-none";

            return (
              <button
                key={step.id}
                type="button"
                onClick={() => handleSelectStepper(step.id)}
                className={`relative flex items-center justify-between gap-2 px-4 sm:px-5 ${
                  index > 0 ? "lg:pl-9" : ""
                } py-2.5 sm:py-3 text-left transition-all cursor-pointer ${zOrderClass} ${edgeRadiusClass} ${
                  isActive
                    ? "bg-gradient-to-b from-[#941F2E] via-[#7E1623] to-[#63101B] text-white"
                    : isCommunity
                      ? "bg-[#F3EDE0] text-[#1D2D21] hover:bg-[#EAE1CF]"
                      : "bg-[#FFFDF9] text-[#1D2D21] hover:bg-[#FAF6EE]"
                }`}
              >
                <div className="flex items-center gap-3 min-w-0">
                  <StepIcon
                    aria-hidden="true"
                    className={`h-6 w-6 shrink-0 ${
                      isActive ? "text-white" : "text-[#224A32]"
                    }`}
                  />
                  <div className="min-w-0">
                    <p
                      className={`text-xs sm:text-sm font-bold leading-tight truncate ${
                        isActive ? "text-white" : "text-[#1D2D21]"
                      }`}
                    >
                      {step.title}
                    </p>
                    <p
                      className={`text-[10px] sm:text-[11px] truncate ${
                        isActive ? "text-white/85" : "text-[#5D5449]"
                      }`}
                    >
                      {step.subtitle}
                    </p>
                  </div>
                </div>

                {isCommunity && (
                  <ArrowRight
                    aria-hidden="true"
                    className={`h-4 w-4 shrink-0 ${
                      isActive ? "text-white" : "text-[#3B493E]"
                    }`}
                  />
                )}

                {index < STEPPER_ITEMS.length - 1 &&
                  (isActive ? (
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 22 64"
                      preserveAspectRatio="none"
                      className="hidden lg:block pointer-events-none absolute -right-5 top-0 h-full w-5 z-40 drop-shadow-[2px_0_3px_rgba(35,28,16,0.12)]"
                    >
                      <defs>
                        <linearGradient
                          id={`jyaStepGrad-${step.id}`}
                          x1="0%"
                          y1="0%"
                          x2="0%"
                          y2="100%"
                        >
                          <stop offset="0%" stopColor="#941F2E" />
                          <stop offset="50%" stopColor="#7E1623" />
                          <stop offset="100%" stopColor="#63101B" />
                        </linearGradient>
                      </defs>
                      <polygon
                        points="0,0 22,32 0,64"
                        fill={`url(#jyaStepGrad-${step.id})`}
                      />
                    </svg>
                  ) : (
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 20 64"
                      preserveAspectRatio="none"
                      className="hidden lg:block pointer-events-none absolute -right-4 top-0 h-full w-4 z-30 text-[#E5DBC8]"
                    >
                      <polygon points="0,0 18,32 0,64" fill="#FFFDF9" />
                      <polyline
                        points="0,0 18,32 0,64"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.5"
                      />
                    </svg>
                  ))}
              </button>
            );
          })}
        </nav>

        <div
          id="marketplace-workspace"
          className="scroll-mt-24 grid grid-cols-1 lg:grid-cols-[252px_minmax(0,1fr)] xl:grid-cols-[266px_minmax(0,1fr)] gap-4 sm:gap-5 items-stretch"
        >
          <div className="flex flex-col">
            <div className="lg:hidden flex items-center justify-between gap-2 mb-3">
              <button
                type="button"
                onClick={() => setMobileFiltersOpen((prev) => !prev)}
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#871B2A] to-[#6B1320] px-4 py-2 text-xs font-bold text-white shadow-sm cursor-pointer"
              >
                <Filter aria-hidden="true" className="h-3.5 w-3.5" />
                <span>
                  {mobileFiltersOpen ? "Hide Filters" : "Show Filters"}
                </span>
              </button>
              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={handleClearFilters}
                  className="text-xs font-semibold text-[#7B1B28] underline cursor-pointer"
                >
                  Clear All
                </button>
              )}
            </div>

            <MarketplaceFilterSidebar
              filters={filters}
              onChangeFilter={handleFilterChange}
              onClearAll={handleClearFilters}
              onApplyFilters={handleApplyFilters}
              categoryCounts={categoryCounts}
              className={`${mobileFiltersOpen ? "flex" : "hidden lg:flex"} h-full`}
            />
          </div>

          <div className="space-y-4 min-w-0">
            <div className="flex flex-col md:flex-row items-stretch gap-3">
              <div className="flex-1 rounded-2xl border border-[#DCE6D3] bg-gradient-to-r from-[#F2F7EC] to-[#E6EFE0] px-4 sm:px-5 py-3 shadow-sm flex flex-col justify-center">
                <div className="flex items-center gap-2 text-xs sm:text-sm font-bold text-[#1E3B27]">
                  <Leaf aria-hidden="true" className="h-4 w-4 text-[#235D38]" />
                  <span>How It Works?</span>
                </div>

                <div className="mt-2 flex flex-wrap sm:flex-nowrap items-center justify-between gap-2 sm:gap-3 text-[11px] font-medium text-[#2A3F2F]">
                  {[
                    { num: "1", text: "List Your Product (or What You Want)" },
                    { num: "2", text: "Choose to Buy, Sell or Barter" },
                    { num: "3", text: "Connect & Trade with Community" },
                  ].map((s, idx) => (
                    <div key={s.num} className="flex items-center gap-2">
                      <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-[#1E472D] text-[10px] font-bold text-white shrink-0">
                        {s.num}
                      </span>
                      <span className="leading-snug">{s.text}</span>
                      {idx < 2 && (
                        <ArrowRight
                          aria-hidden="true"
                          className="hidden sm:block h-3.5 w-3.5 text-[#5D7563] shrink-0"
                        />
                      )}
                    </div>
                  ))}
                </div>
              </div>

              <button
                type="button"
                onClick={handleOpenAddProduct}
                className="shrink-0 md:w-[215px] xl:w-[235px] rounded-2xl bg-gradient-to-b from-[#234F33] to-[#163822] px-5 py-3.5 flex items-center justify-center gap-2 text-xs sm:text-sm font-bold text-white shadow-sm hover:brightness-110 transition-all cursor-pointer"
              >
                <Plus aria-hidden="true" className="h-4 w-4" />
                <span>Add Product</span>
              </button>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2.5">
              <div className="inline-flex flex-wrap items-center rounded-full border border-[#E5DBC8] bg-white p-1 shadow-sm">
                {[
                  {
                    id: "all",
                    label: `All Products (${approvedListings.length})`,
                  },
                  {
                    id: "sale",
                    label: `For Sale (${saleListings.length})`,
                  },
                  {
                    id: "barter",
                    label: `For Barter (${barterListings.length})`,
                  },
                  {
                    id: "mine",
                    label: `My Listings (${myListings.length})`,
                  },
                ].map((tab) => {
                  const selected = activeTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => {
                        if (tab.id === "mine") {
                          navigate("/v4/e-shop/dashboard");
                          return;
                        }
                        setActiveTab(tab.id);
                      }}
                      className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition-all cursor-pointer ${
                        selected
                          ? "bg-gradient-to-r from-[#871B2A] to-[#6B1320] text-white shadow-sm"
                          : "text-[#3B433B] hover:bg-[#FAF6EE]"
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>

              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={() => navigate("/v4/e-shop/dashboard")}
                  title="Open My Trade & Barter Dashboard"
                  aria-label="Open My Trade and Barter Dashboard"
                  className="inline-flex h-8 items-center gap-1.5 rounded-xl border border-[#1D4E2F]/25 bg-[#EFF4E4] px-2.5 text-[11px] font-bold text-[#14351F] hover:border-[#7B1B28]/50 transition-colors cursor-pointer shadow-sm"
                >
                  <UserCheck aria-hidden="true" className="h-3.5 w-3.5 text-[#1D4E2F]" />
                  <span>My Dashboard</span>
                </button>

                <button
                  type="button"
                  onClick={() => navigate("/v4/wishlist")}
                  aria-label="Open Wishlist Page"
                  title="Saved Wishlist"
                  className="inline-flex h-8 items-center gap-1 rounded-xl border border-[#E5DBC8] bg-white px-2 text-[11px] font-bold text-[#1D3124] hover:border-[#7B1B28]/50 transition-colors cursor-pointer shadow-sm"
                >
                  <Heart
                    aria-hidden="true"
                    className={`h-3.5 w-3.5 ${savedItems.length > 0 ? "fill-[#7B1B28] text-[#7B1B28]" : "text-[#7B1B28]"}`}
                  />
                  <span>{savedItems.length}</span>
                </button>

                <button
                  type="button"
                  onClick={() => navigate("/v4/cart")}
                  aria-label="Open Cart & Checkout Page"
                  title="Shopping Cart & Checkout"
                  className="inline-flex h-8 items-center gap-1 rounded-xl border border-[#E5DBC8] bg-white px-2 text-[11px] font-bold text-[#7B1B28] hover:border-[#7B1B28] transition-colors cursor-pointer shadow-sm"
                >
                  <ShoppingBag aria-hidden="true" className="h-3.5 w-3.5" />
                  <span>{cartCount}</span>
                </button>

                <div className="inline-flex items-center rounded-xl border border-[#E5DBC8] bg-white p-1 shadow-sm">
                  <button
                    type="button"
                    onClick={() => setViewMode("grid")}
                    className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-bold transition-colors cursor-pointer ${
                      viewMode === "grid"
                        ? "bg-[#7B1B28] text-white"
                        : "text-[#4D453B] hover:bg-[#FAF6EE]"
                    }`}
                  >
                    <LayoutGrid aria-hidden="true" className="h-3.5 w-3.5" />
                    <span>Grid</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setViewMode("list")}
                    className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-bold transition-colors cursor-pointer ${
                      viewMode === "list"
                        ? "bg-[#7B1B28] text-white"
                        : "text-[#4D453B] hover:bg-[#FAF6EE]"
                    }`}
                  >
                    <List aria-hidden="true" className="h-3.5 w-3.5" />
                    <span>List</span>
                  </button>
                </div>
              </div>
            </div>

            {displayedListings.length === 0 ? (
              <div className="rounded-2xl border border-[#E5DBC8] bg-white p-8 text-center space-y-3">
                <p className="font-serif text-lg font-bold text-[#1E3326]">
                  No products match the selected filters
                </p>
                <p className="text-xs text-[#5D5449]">
                  Adjust your price slider, category checkboxes, or condition
                  filters to see more community items.
                </p>
                <button
                  type="button"
                  onClick={handleClearFilters}
                  className="rounded-xl bg-gradient-to-r from-[#871B2A] to-[#6B1320] px-4 py-2 text-xs font-bold text-white cursor-pointer"
                >
                  Reset All Filters
                </button>
              </div>
            ) : (
              <div className="space-y-3">
                <div
                  className={
                    viewMode === "grid"
                      ? "grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3.5"
                      : "space-y-3"
                  }
                >
                  {displayedListings.map((item) => (
                    <ProductCard
                      key={item.id}
                      item={item}
                      viewMode={viewMode}
                      isSaved={state.wishlistIds.includes(item.id)}
                      onToggleWishlist={toggleWishlist}
                      onView={(selected) => navigate(`/v4/e-shop/${selected.id}`)}
                    />
                  ))}
                </div>

                {activeTab === "all" &&
                  !hasActiveFilters &&
                  filteredListings.length > 8 && (
                    <div className="flex justify-center pt-1">
                      <button
                        type="button"
                        onClick={() => setShowAllProducts((prev) => !prev)}
                        className="inline-flex items-center gap-1.5 rounded-full border border-[#E2D6C1] bg-white px-4 py-1.5 text-xs font-bold text-[#2A372D] hover:border-[#7B1B28] hover:text-[#7B1B28] transition-colors cursor-pointer"
                      >
                        <span>
                          {showAllProducts
                            ? "Show Featured 8 Products"
                            : `View All ${filteredListings.length} Products & Barter Goods`}
                        </span>
                        <ArrowRight
                          aria-hidden="true"
                          className="h-3.5 w-3.5"
                        />
                      </button>
                    </div>
                  )}
              </div>
            )}

            <BarterExchangeBanner
              onStartBartering={() => {
                setActiveTab("barter");
                scrollToWorkspace();
              }}
            />
          </div>
        </div>

        <section aria-label="Popular Categories" className="space-y-3.5 pt-1">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <Leaf aria-hidden="true" className="h-4 w-4 text-[#235D38]" />
              <h2 className="font-serif text-lg sm:text-xl font-bold text-[#1E3326]">
                Popular Categories
              </h2>
            </div>

            <button
              type="button"
              onClick={() => setShowAllCategories((prev) => !prev)}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#E2D6C1] bg-white px-3.5 py-1.5 text-xs font-bold text-[#2D392E] shadow-sm hover:border-[#7B1B28] hover:text-[#7B1B28] transition-colors cursor-pointer"
            >
              <span>
                {showAllCategories ? "Carousel View" : "View All Categories"}
              </span>
              <ArrowRight aria-hidden="true" className="h-3.5 w-3.5" />
            </button>
          </div>

          <div className="relative">
            {!showAllCategories && (
              <button
                type="button"
                onClick={() =>
                  setCatOffset(
                    (prev) =>
                      (prev - 1 + POPULAR_CATEGORIES.length) %
                      POPULAR_CATEGORIES.length,
                  )
                }
                aria-label="Previous categories"
                className="hidden sm:flex absolute -left-3.5 top-1/2 -translate-y-1/2 z-10 h-8 w-8 items-center justify-center rounded-full border border-[#E2D6C1] bg-white text-[#2A372D] shadow-md hover:border-[#7B1B28] hover:text-[#7B1B28] transition-colors cursor-pointer"
              >
                <ChevronLeft aria-hidden="true" className="h-4 w-4" />
              </button>
            )}

            <div
              className={`grid gap-3.5 ${
                showAllCategories
                  ? "grid-cols-2 sm:grid-cols-3 lg:grid-cols-6"
                  : "grid-cols-2 sm:grid-cols-3 lg:grid-cols-5"
              }`}
            >
              {visiblePopularCategories.map((cat) => {
                const liveCount = categoryCounts[cat.label] ?? 0;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => handleSelectCategoryCard(cat.label)}
                    className="group rounded-2xl border border-[#E5DBC8] bg-white p-2.5 text-center shadow-sm hover:border-[#7B1B28]/50 hover:shadow-md transition-all cursor-pointer"
                  >
                    <div className="aspect-[4/3] w-full overflow-hidden rounded-xl bg-[#F4EFE4] mb-2.5">
                      <img
                        src={cat.image}
                        alt={cat.label}
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                    </div>
                    <p className="text-xs sm:text-sm font-bold text-[#1D2D21] truncate">
                      {cat.label}
                    </p>
                    <p className="text-[11px] font-medium text-[#6B6459]">
                      ({liveCount} Items)
                    </p>
                  </button>
                );
              })}
            </div>

            {!showAllCategories && (
              <button
                type="button"
                onClick={() =>
                  setCatOffset((prev) => (prev + 1) % POPULAR_CATEGORIES.length)
                }
                aria-label="Next categories"
                className="hidden sm:flex absolute -right-3.5 top-1/2 -translate-y-1/2 z-10 h-8 w-8 items-center justify-center rounded-full border border-[#E2D6C1] bg-white text-[#2A372D] shadow-md hover:border-[#7B1B28] hover:text-[#7B1B28] transition-colors cursor-pointer"
              >
                <ChevronRight aria-hidden="true" className="h-4 w-4" />
              </button>
            )}
          </div>
        </section>
      </div>

      <GuestPromptModal
        open={guestPromptOpen}
        onClose={() => setGuestPromptOpen(false)}
        onSelectRole={switchRoleQuick}
      />

      <ListingEditorModal
        key={`${editingItem?.id || "new"}-${listModalOpen ? "open" : "closed"}`}
        open={listModalOpen}
        editingItem={editingItem}
        currentUser={currentUser}
        onClose={() => {
          setListModalOpen(false);
          setEditingItem(null);
        }}
        onSubmitListing={submitListing}
        onResubmitListing={resubmitListing}
        notify={notify}
      />

      <RejectListingModal
        key={rejectTargetItem?.id || "closed-reject"}
        targetItem={rejectTargetItem}
        onClose={() => setRejectTargetItem(null)}
        onConfirmReject={decideListingByAdmin}
      />

      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.95 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="fixed bottom-5 right-5 z-[70] rounded-full border border-[#D4B882] bg-[#1E3326] text-[#FAF5E8] px-5 py-3 shadow-2xl font-sans text-xs font-bold"
          >
            {toastMessage}
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
