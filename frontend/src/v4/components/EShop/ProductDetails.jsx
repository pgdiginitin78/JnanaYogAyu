import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  BadgeCheck,
  Check,
  ChevronLeft,
  ChevronRight,
  Heart,
  Minus,
  Plus,
  Repeat,
  ShieldCheck,
  ShoppingBag,
  ShoppingCart,
  Star,
} from "lucide-react";
import {
  FaBookOpen,
  FaCircleInfo,
  FaFlask,
  FaHeart,
  FaHouse,
  FaLeaf,
  FaMortarPestle,
  FaSeedling,
  FaSpa,
  FaStar,
  FaTruck,
  FaUser,
} from "react-icons/fa6";
import {
  buildProductGallery,
  getProductDetailMeta,
} from "./eshopCatalogData";
import {
  BarterOfferModal,
  GuestPromptModal,
  RejectListingModal,
} from "./MarketplaceModals";
import useEShopBarterStore from "./useEShopBarterStore";

const DETAIL_TABS = [
  { id: "details", label: "Product Details", Icon: FaCircleInfo },
  { id: "benefits", label: "Benefits", Icon: FaLeaf },
  { id: "usage", label: "Usage Instructions", Icon: FaBookOpen },
  { id: "reviews", label: "Reviews", Icon: FaStar },
  { id: "seller", label: "Seller Info", Icon: FaUser },
];

function DualLeafAccent({ className = "h-5 w-5" }) {
  return (
    <span className="inline-flex items-end shrink-0" aria-hidden="true">
      <FaLeaf className={`${className} text-[#2F7241] -rotate-12`} />
      <FaLeaf className="h-3.5 w-3.5 text-[#5D994B] -ml-1.5 rotate-45" />
    </span>
  );
}

const PRODUCT_VISIT_QTY_KEY = "jya_v4_eshop_product_visit_qty";

function getNextProductQuantity(id, cart = []) {
  if (!id) return 1;
  let prevVisited;
  try {
    const raw = sessionStorage.getItem(PRODUCT_VISIT_QTY_KEY);
    const parsed = raw ? JSON.parse(raw) : {};
    prevVisited = Number(parsed?.[id]) || 0;
  } catch {
    prevVisited = 0;
  }
  const cartEntry = Array.isArray(cart)
    ? cart.find((entry) => entry.id === id)
    : null;
  const prevCartQty = Number(cartEntry?.qty) || 0;
  const baseQty = Math.max(prevVisited, prevCartQty);
  return baseQty > 0 ? baseQty + 1 : 1;
}

function saveProductVisitedQty(id, qty) {
  if (!id) return;
  try {
    const raw = sessionStorage.getItem(PRODUCT_VISIT_QTY_KEY);
    const parsed = raw ? JSON.parse(raw) : {};
    parsed[id] = Math.max(1, Number(qty) || 1);
    sessionStorage.setItem(PRODUCT_VISIT_QTY_KEY, JSON.stringify(parsed));
  } catch {
    // Ignore storage quota errors
  }
}

export default function ProductDetails() {
  const { productId } = useParams();
  return <ProductDetailsContent key={productId || "default"} productId={productId} />;
}

function ProductDetailsContent({ productId }) {
  const navigate = useNavigate();

  const store = useEShopBarterStore();
  const {
    state,
    currentUser,
    isVerifierAdmin,
    toastMessage,
    notify,
    switchRoleQuick,
    toggleWishlist,
    addToCart,
    decideListingByAdmin,
    sendBarterOffer,
  } = store;

  const approvedListings = useMemo(
    () => state.listings.filter((entry) => entry.status === "approved"),
    [state.listings],
  );

  const item = useMemo(() => {
    const matched = state.listings.find((entry) => entry.id === productId);
    if (matched) return matched;
    return approvedListings[0] || state.listings[0] || null;
  }, [state.listings, approvedListings, productId]);

  const [selectedThumb, setSelectedThumb] = useState(0);
  const [quantity, setQuantity] = useState(() =>
    getNextProductQuantity(item?.id || productId, state.cart),
  );
  const [activeTab, setActiveTab] = useState("details");
  const [relatedOffset, setRelatedOffset] = useState(0);

  const [guestPromptOpen, setGuestPromptOpen] = useState(false);
  const [offerTargetItem, setOfferTargetItem] = useState(null);
  const [rejectTargetItem, setRejectTargetItem] = useState(null);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [productId]);

  useEffect(() => {
    saveProductVisitedQty(item?.id || productId, quantity);
  }, [item?.id, productId, quantity]);

  const galleryImages = useMemo(() => buildProductGallery(item), [item]);
  const meta = useMemo(() => getProductDetailMeta(item), [item]);

  const relatedPool = useMemo(() => {
    if (!item) return approvedListings;
    const preferredOrder = [
      "prod-neem-powder",
      "prod-turmeric-powder",
      "prod-ashwagandha-powder",
      "prod-amla-powder",
      "prod-herbal-tea",
    ];
    const others = approvedListings.filter((entry) => entry.id !== item.id);
    const prioritized = preferredOrder
      .map((id) => others.find((entry) => entry.id === id))
      .filter(Boolean);
    const remaining = others.filter(
      (entry) => !preferredOrder.includes(entry.id),
    );
    return [...prioritized, ...remaining];
  }, [approvedListings, item]);

  const visibleRelated = useMemo(() => {
    if (relatedPool.length === 0) return [];
    const count = Math.min(5, relatedPool.length);
    const slice = [];
    for (let i = 0; i < count; i += 1) {
      slice.push(relatedPool[(relatedOffset + i) % relatedPool.length]);
    }
    return slice;
  }, [relatedPool, relatedOffset]);

  const cartCount = state.cart.reduce((sum, entry) => sum + entry.qty, 0);

  if (!item) {
    return (
      <main className="min-h-[calc(100vh-4.5rem)] bg-[#FAF6EE] px-4 py-16 text-center">
        <div className="mx-auto max-w-lg rounded-2xl border border-[#E5DBC8] bg-white p-8 space-y-4">
          <h1 className="font-serif text-2xl font-bold text-[#14351F]">
            Product Not Found
          </h1>
          <p className="text-sm text-[#4B564D]">
            This product listing is unavailable or has been removed.
          </p>
          <button
            type="button"
            onClick={() => navigate("/v4/e-shop")}
            className="inline-flex items-center gap-2 rounded-full bg-gradient-to-b from-[#98202F] via-[#801624] to-[#63101B] px-6 py-2.5 text-xs font-bold text-white cursor-pointer"
          >
            <ArrowLeft aria-hidden="true" className="h-3.5 w-3.5" />
            <span>Back to E-Shop</span>
          </button>
        </div>
      </main>
    );
  }

  const isSaved = state.wishlistIds.includes(item.id);
  const isBarterOnly = (item.tradeType || "Direct Sale") === "Barter Only";
  const mrp = Number(item.mrp) || 0;
  const price = Number(item.price) || 0;
  const discountPercent =
    Number(item.discountPercent) ||
    (mrp > price ? Math.round(((mrp - price) / mrp) * 100) : 0);
  const rating = Number(item.rating || 4.8).toFixed(1);
  const reviewsCount = Number(item.reviewsCount || 124);
  const activeImage = galleryImages[selectedThumb] || item.image;

  const handlePrevImage = () => {
    setSelectedThumb(
      (prev) => (prev - 1 + galleryImages.length) % galleryImages.length,
    );
  };

  const handleNextImage = () => {
    setSelectedThumb((prev) => (prev + 1) % galleryImages.length);
  };

  const handleAddToCartMain = () => {
    if (isBarterOnly) {
      handleOpenBarter(item);
      return;
    }
    addToCart(item, quantity);
  };

  const handleOpenBarter = (targetItem) => {
    if (!currentUser) {
      setGuestPromptOpen(true);
      return;
    }
    setOfferTargetItem(targetItem);
  };

  return (
    <main
      aria-label={`${item.title} — JYA Marketplace`}
      className="min-h-[calc(100vh-4.5rem)] bg-[#FAF6EE] text-[#1D3124] font-sans antialiased selection:bg-[#7B1B28] selection:text-white"
    >
      <div className="mx-auto max-w-[1320px] xl:max-w-[1360px] px-3 sm:px-6 lg:px-10 py-5 sm:py-7 space-y-6 sm:space-y-8">
        {item.status !== "approved" && (
          <div className="rounded-2xl border border-[#DFC99B] bg-[#FFF8EB] px-4 py-3 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-xs font-bold text-[#7A5628]">
              <BadgeCheck aria-hidden="true" className="h-4 w-4 text-[#7B1B28]" />
              <span>
                Listing Status:{" "}
                <span className="uppercase text-[#7B1B28]">{item.status}</span>
                {item.rejectionReason ? ` — ${item.rejectionReason}` : ""}
              </span>
            </div>
            {isVerifierAdmin && item.status === "pending" && (
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => setRejectTargetItem(item)}
                  className="rounded-full border border-[#7A5628]/40 bg-white px-4 py-1.5 text-xs font-bold text-[#7A5628] hover:bg-[#FAF1E0] transition-colors cursor-pointer"
                >
                  Reject with Reason
                </button>
                <button
                  type="button"
                  onClick={() => decideListingByAdmin(item.id, "approved")}
                  className="rounded-full bg-[#153D23] px-4 py-1.5 text-xs font-bold text-white hover:bg-[#0F2E1A] transition-colors cursor-pointer"
                >
                  Verify &amp; Approve Live
                </button>
              </div>
            )}
          </div>
        )}

        <section
          aria-label="Product overview"
          className="grid grid-cols-1 lg:grid-cols-[445px_minmax(0,1fr)] xl:grid-cols-[485px_minmax(0,1fr)] gap-6 lg:gap-9 items-start"
        >
          <div>
            <div className="relative aspect-[1.03/1] w-full overflow-hidden rounded-2xl border border-[#E5DBC8] bg-white shadow-[0_6px_22px_rgba(32,26,15,0.06)]">
              <img
                src={activeImage}
                alt={item.title}
                className="h-full w-full object-cover transition-all duration-300"
              />

              <button
                type="button"
                onClick={() => toggleWishlist(item.id)}
                aria-label={isSaved ? "Remove from Wishlist" : "Save to Wishlist"}
                className="absolute top-3.5 right-3.5 h-9 w-9 rounded-full bg-white/95 border border-[#E5DBC8] flex items-center justify-center shadow-[0_2px_8px_rgba(0,0,0,0.12)] hover:scale-105 transition-transform cursor-pointer"
              >
                <Heart
                  aria-hidden="true"
                  className={`h-4 w-4 ${
                    isSaved
                      ? "fill-[#7B1B28] text-[#7B1B28]"
                      : "text-[#7B1B28]"
                  }`}
                />
              </button>

              <button
                type="button"
                onClick={handlePrevImage}
                aria-label="Previous product photo"
                className="absolute left-3 top-1/2 -translate-y-1/2 h-8 w-8 rounded-full bg-white/90 hover:bg-white text-[#233227] flex items-center justify-center shadow-[0_2px_8px_rgba(0,0,0,0.14)] transition-all cursor-pointer"
              >
                <ChevronLeft aria-hidden="true" className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={handleNextImage}
                aria-label="Next product photo"
                className="absolute right-3 top-1/2 -translate-y-1/2 h-8 w-8 rounded-full bg-white/90 hover:bg-white text-[#233227] flex items-center justify-center shadow-[0_2px_8px_rgba(0,0,0,0.14)] transition-all cursor-pointer"
              >
                <ChevronRight aria-hidden="true" className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-3 grid grid-cols-4 gap-2.5 sm:gap-3">
              {galleryImages.map((imgSrc, idx) => {
                const isActive = idx === selectedThumb;
                return (
                  <button
                    key={`${item.id}-thumb-${idx}`}
                    type="button"
                    onClick={() => setSelectedThumb(idx)}
                    aria-label={`View photo ${idx + 1} of ${item.title}`}
                    className={`relative aspect-[1.22/1] w-full overflow-hidden rounded-xl bg-white transition-all cursor-pointer ${
                      isActive
                        ? "border-2 border-[#3C763D] ring-1 ring-[#3C763D]/30 shadow-sm"
                        : "border border-[#E5DBC8] opacity-90 hover:opacity-100 hover:border-[#C9B99B]"
                    }`}
                  >
                    <img
                      src={imgSrc}
                      alt={`${item.title} preview ${idx + 1}`}
                      className="h-full w-full object-cover"
                    />
                  </button>
                );
              })}
            </div>
          </div>

          <div className="space-y-3 sm:space-y-3.5 min-w-0">
            <nav
              aria-label="Breadcrumb"
              className="flex flex-wrap items-center gap-1.5 text-xs font-medium text-[#5A5349]"
            >
              <Link
                to="/v4/e-shop"
                aria-label="Back to E-Shop"
                className="inline-flex items-center text-[#2F7241] hover:text-[#1D4E2F] transition-colors"
              >
                <FaHouse aria-hidden="true" className="h-3.5 w-3.5" />
              </Link>
              <ChevronRight
                aria-hidden="true"
                className="h-3 w-3 text-[#7D7568] shrink-0"
              />
              <Link
                to={`/v4/e-shop?category=${encodeURIComponent(meta.category)}`}
                className="hover:text-[#7B1B28] transition-colors"
              >
                {meta.category}
              </Link>
              <ChevronRight
                aria-hidden="true"
                className="h-3 w-3 text-[#7D7568] shrink-0"
              />
              <span className="font-semibold text-[#1D2D21] truncate">
                {item.title}
              </span>
              <Link
                to="/v4/e-shop/dashboard"
                className="ml-auto inline-flex items-center gap-1 rounded-full border border-[#1D4E2F]/25 bg-[#EFF4E4] px-3 py-1 text-[11px] font-bold text-[#14351F] hover:bg-[#DCEBD2] transition-colors shrink-0"
              >
                <span>My Trade Dashboard</span>
              </Link>
            </nav>

            <h1 className="font-serif italic font-bold text-[28px] sm:text-[34px] xl:text-[38px] leading-[1.12] tracking-tight text-[#14351F] flex flex-wrap items-center gap-2">
              <span>{item.title}</span>
              <DualLeafAccent />
            </h1>

            <p className="text-[13px] sm:text-[14px] font-bold text-[#1D2D21]">
              {meta.subtitle}
            </p>

            <div className="flex flex-wrap items-center gap-2.5 text-[13px] font-bold text-[#1D2D21]">
              <div className="inline-flex items-center gap-1.5">
                <Star
                  aria-hidden="true"
                  className="h-4 w-4 fill-[#E2A025] text-[#E2A025]"
                />
                <span>
                  {rating} ({reviewsCount} Reviews)
                </span>
              </div>
              <span
                aria-hidden="true"
                className="h-3.5 w-px bg-[#CFC4B0] shrink-0"
              />
              <div className="inline-flex items-center gap-1.5">
                <ShieldCheck
                  aria-hidden="true"
                  className="h-4 w-4 fill-[#2B6E3F] text-white"
                />
                <span>Trusted Seller</span>
              </div>
            </div>

            <div className="flex flex-wrap items-baseline gap-2.5 pt-0.5">
              <span className="text-[28px] sm:text-[32px] font-extrabold text-[#7B1B28] leading-none tracking-tight">
                ₹{price.toLocaleString("en-IN")}
              </span>
              {mrp > price && (
                <span className="text-base sm:text-lg font-medium text-[#7A7368] line-through">
                  ₹{mrp.toLocaleString("en-IN")}
                </span>
              )}
              {discountPercent > 0 && !isBarterOnly && (
                <span className="rounded-md bg-[#DCEBD2] px-2.5 py-0.5 text-xs font-extrabold text-[#1E562E]">
                  {discountPercent}% OFF
                </span>
              )}
              {isBarterOnly && (
                <span className="rounded-md bg-[#DCEBD2] px-2.5 py-0.5 text-xs font-extrabold text-[#1E562E]">
                  Barter Exchange
                </span>
              )}
            </div>

            <p className="text-[13px] sm:text-[14px] leading-[1.55] text-[#283329] max-w-[600px]">
              {meta.shortIntro}
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-0.5">
              {[
                { label: "100% Natural", kind: "natural" },
                { label: "No Chemicals", kind: "flask" },
                { label: "Ayurvedic", kind: "mortar" },
                { label: "Eco Friendly", kind: "shield" },
              ].map((feat) => (
                <div
                  key={feat.label}
                  className="rounded-xl border border-[#ECE2CE] bg-[#F6EFE2] px-2.5 py-2.5 flex flex-col items-center justify-center text-center gap-1.5"
                >
                  {feat.kind === "natural" && (
                    <span className="inline-flex items-end" aria-hidden="true">
                      <FaLeaf className="h-[18px] w-[18px] text-[#1D4E2F] -rotate-12" />
                      <FaLeaf className="h-3 w-3 text-[#2E6A3C] -ml-1 rotate-45" />
                    </span>
                  )}
                  {feat.kind === "flask" && (
                    <FaFlask
                      aria-hidden="true"
                      className="h-[18px] w-[18px] text-[#1D4E2F]"
                    />
                  )}
                  {feat.kind === "mortar" && (
                    <FaMortarPestle
                      aria-hidden="true"
                      className="h-[19px] w-[19px] text-[#1D4E2F]"
                    />
                  )}
                  {feat.kind === "shield" && (
                    <ShieldCheck
                      aria-hidden="true"
                      className="h-5 w-5 fill-[#1D4E2F] text-[#F6EFE2]"
                    />
                  )}
                  <span className="text-[11px] sm:text-[11.5px] font-bold text-[#1D2D21] whitespace-nowrap">
                    {feat.label}
                  </span>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-0.5">
              <div className="flex items-center gap-3">
                <span className="text-[13px] font-bold text-[#1D2D21]">
                  Quantity:
                </span>
                <div className="inline-flex items-center rounded-lg border border-[#DCD1BC] bg-white divide-x divide-[#EAE1D0] shadow-sm">
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    disabled={quantity <= 1}
                    aria-label="Decrease quantity"
                    className="h-8 w-8 flex items-center justify-center text-[#1D2D21] hover:bg-[#FAF6EE] transition-colors cursor-pointer disabled:opacity-40"
                  >
                    <Minus aria-hidden="true" className="h-3.5 w-3.5" />
                  </button>
                  <span className="min-w-[38px] text-center text-xs font-bold text-[#1D2D21]">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.min(20, q + 1))}
                    aria-label="Increase quantity"
                    className="h-8 w-8 flex items-center justify-center text-[#1D2D21] hover:bg-[#FAF6EE] transition-colors cursor-pointer"
                  >
                    <Plus aria-hidden="true" className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>

              {cartCount > 0 && (
                <button
                  type="button"
                  onClick={() => navigate("/v4/cart")}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#E5DBC8] bg-white px-3 py-1 text-[11px] font-bold text-[#7B1B28] shadow-sm hover:border-[#7B1B28] transition-colors cursor-pointer"
                >
                  <ShoppingBag aria-hidden="true" className="h-3.5 w-3.5" />
                  <span>Checkout Cart ({cartCount})</span>
                </button>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-0.5">
              {isBarterOnly ? (
                <>
                  <button
                    type="button"
                    onClick={() => handleOpenBarter(item)}
                    className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-gradient-to-b from-[#98202F] via-[#801624] to-[#63101B] px-5 py-2.5 text-[13.5px] font-bold text-white shadow-[0_5px_14px_rgba(110,18,30,0.3)] hover:brightness-110 transition-all cursor-pointer"
                  >
                    <Repeat aria-hidden="true" className="h-4 w-4" />
                    <span>Propose Exchange</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => toggleWishlist(item.id)}
                    className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full border-[1.5px] border-[#8B2331] bg-white px-5 py-2.5 text-[13.5px] font-bold text-[#7B1B28] shadow-sm hover:bg-[#FAF2F3] transition-colors cursor-pointer"
                  >
                    <Heart
                      aria-hidden="true"
                      className={`h-4 w-4 ${isSaved ? "fill-[#7B1B28]" : ""}`}
                    />
                    <span>{isSaved ? "Saved in Wishlist" : "Save to Wishlist"}</span>
                  </button>
                </>
              ) : (
                <>
                  <button
                    type="button"
                    onClick={handleAddToCartMain}
                    className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-gradient-to-b from-[#98202F] via-[#801624] to-[#63101B] px-5 py-2.5 text-[13.5px] font-bold text-white shadow-[0_5px_14px_rgba(110,18,30,0.3)] hover:brightness-110 transition-all cursor-pointer"
                  >
                    <ShoppingCart aria-hidden="true" className="h-4 w-4" />
                    <span>Add to Cart</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => handleOpenBarter(item)}
                    className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full border-[1.5px] border-[#8B2331] bg-white px-5 py-2.5 text-[13.5px] font-bold text-[#7B1B28] shadow-sm hover:bg-[#FAF2F3] transition-colors cursor-pointer"
                  >
                    <Repeat aria-hidden="true" className="h-4 w-4" />
                    <span>Add to Barter</span>
                  </button>
                </>
              )}
            </div>

            <div className="rounded-xl border border-[#DCE6CF] bg-[#EFF4E4] px-4 py-2.5 grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-0 sm:divide-x sm:divide-[#D1DEC2]">
              <div className="flex items-center gap-3">
                <FaTruck
                  aria-hidden="true"
                  className="h-5 w-5 text-[#2E6A3C] shrink-0"
                />
                <div className="leading-tight">
                  <p className="text-xs font-bold text-[#1D2D21]">
                    Free Delivery
                  </p>
                  <p className="text-[11px] font-medium text-[#465146]">
                    On orders above ₹3000
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3 sm:pl-5">
                <ShieldCheck
                  aria-hidden="true"
                  className="h-5 w-5 fill-[#2E6A3C] text-[#EFF4E4] shrink-0"
                />
                <div className="leading-tight">
                  <p className="text-xs font-bold text-[#1D2D21]">
                    Easy Returns
                  </p>
                  <p className="text-[11px] font-medium text-[#465146]">
                    Within 7 Days
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section
          aria-label="Product specifications and community information"
          className="rounded-2xl border border-[#E5DBC8] bg-white p-3.5 sm:p-5 lg:p-6 shadow-[0_6px_22px_rgba(32,26,15,0.05)] space-y-5"
        >
          <div
            role="tablist"
            aria-label="Product information sections"
            className="rounded-2xl sm:rounded-full border border-[#EFE6D5] bg-[#FAF4E8] p-1 grid grid-cols-2 sm:grid-cols-5 gap-1"
          >
            {DETAIL_TABS.map((tab) => {
              const TabIcon = tab.Icon;
              const isSelected = activeTab === tab.id;
              const displayLabel =
                tab.id === "reviews"
                  ? `${tab.label} (${reviewsCount})`
                  : tab.label;

              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveTab(tab.id)}
                  className={`inline-flex min-h-[38px] items-center justify-center gap-2 rounded-full px-3 py-2 text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
                    isSelected
                      ? "bg-gradient-to-b from-[#98202F] via-[#801624] to-[#63101B] text-white shadow-sm"
                      : "text-[#1D2D21] hover:bg-[#EFE6D4]"
                  }`}
                >
                  <TabIcon
                    aria-hidden="true"
                    className={`h-3.5 w-3.5 shrink-0 ${
                      isSelected
                        ? "text-white"
                        : tab.id === "benefits" || tab.id === "reviews"
                          ? "text-[#2E6A3C]"
                          : "text-[#14351F]"
                    }`}
                  />
                  <span className="truncate">{displayLabel}</span>
                </button>
              );
            })}
          </div>

          {activeTab === "details" && (
            <div className="grid grid-cols-1 lg:grid-cols-[1.22fr_0.78fr] gap-6 items-stretch">
              <div className="space-y-3.5 px-1 sm:px-2 flex flex-col justify-center">
                <h2 className="font-serif text-xl sm:text-[22px] font-bold text-[#14351F]">
                  About This Product
                </h2>
                <p className="text-[13.5px] leading-[1.65] text-[#283329]">
                  {meta.aboutParagraph}
                </p>
                <ul className="space-y-2.5 pt-1">
                  {meta.aboutBullets.map((bullet) => (
                    <li
                      key={bullet}
                      className="flex items-center gap-2.5 text-[13px] font-semibold text-[#1D2D21]"
                    >
                      <span className="inline-flex h-4 w-4 items-center justify-center rounded-full bg-[#3B773E] text-white shrink-0">
                        <Check
                          aria-hidden="true"
                          className="h-2.5 w-2.5 stroke-[3]"
                        />
                      </span>
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl border border-[#DCE6CB] bg-[#ECF2DF] p-4 sm:p-5 flex flex-col justify-between">
                <div className="flex items-center gap-1.5">
                  <FaLeaf
                    aria-hidden="true"
                    className="h-4 w-4 text-[#2A683B] -rotate-12 shrink-0"
                  />
                  <h3 className="font-serif text-base sm:text-[17px] font-bold text-[#14351F]">
                    Key Highlights
                  </h3>
                  <FaSeedling
                    aria-hidden="true"
                    className="h-3 w-3 text-[#4F843F] opacity-85 shrink-0"
                  />
                </div>

                <div className="mt-3 grid grid-cols-2">
                  <div className="border-r border-b border-[#CFDAB8] py-4 px-2 flex flex-col items-center justify-center text-center gap-1.5">
                    <span className="inline-flex items-end" aria-hidden="true">
                      <FaLeaf className="h-5 w-5 text-[#194429] -rotate-12" />
                      <FaLeaf className="h-3.5 w-3.5 text-[#3C763D] -ml-1 rotate-45" />
                    </span>
                    <span className="text-xs font-bold text-[#1D2D21] leading-snug">
                      Natural
                      <br />
                      Ingredients
                    </span>
                  </div>

                  <div className="border-b border-[#CFDAB8] py-4 px-2 flex flex-col items-center justify-center text-center gap-1.5">
                    <ShieldCheck
                      aria-hidden="true"
                      className="h-6 w-6 fill-[#194429] text-[#ECF2DF]"
                    />
                    <span className="text-xs font-bold text-[#1D2D21] leading-snug">
                      Ayurvedic
                      <br />
                      Formulation
                    </span>
                  </div>

                  <div className="border-r border-[#CFDAB8] py-4 px-2 flex flex-col items-center justify-center text-center gap-1.5">
                    <FaHeart
                      aria-hidden="true"
                      className="h-5 w-5 text-[#194429]"
                    />
                    <span className="text-xs font-bold text-[#1D2D21] leading-snug">
                      Improves
                      <br />
                      Wellness
                    </span>
                  </div>

                  <div className="py-4 px-2 flex flex-col items-center justify-center text-center gap-1.5">
                    <FaSpa
                      aria-hidden="true"
                      className="h-5 w-5 text-[#194429]"
                    />
                    <span className="text-xs font-bold text-[#1D2D21] leading-snug">
                      Safe for
                      <br />
                      Daily Use
                    </span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === "benefits" && (
            <div className="space-y-4 px-1 sm:px-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="font-serif text-xl sm:text-[22px] font-bold text-[#14351F]">
                  Traditional Ayurvedic Benefits
                </h2>
                <span className="rounded-full bg-[#ECF2DF] px-3 py-1 text-[11px] font-bold text-[#1E562E]">
                  {item.purityStandard || "Homegrown Organic"}
                </span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                {meta.benefits.map((b) => (
                  <div
                    key={b.title}
                    className="rounded-xl border border-[#DCE6CB] bg-[#F7FAF0] p-4 space-y-1.5"
                  >
                    <div className="flex items-center gap-2">
                      <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-[#3B773E] text-white shrink-0">
                        <Check
                          aria-hidden="true"
                          className="h-3 w-3 stroke-[3]"
                        />
                      </span>
                      <h3 className="text-sm font-bold text-[#14351F]">
                        {b.title}
                      </h3>
                    </div>
                    <p className="text-xs leading-relaxed text-[#334135] pl-7">
                      {b.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === "usage" && (
            <div className="space-y-4 px-1 sm:px-2">
              <h2 className="font-serif text-xl sm:text-[22px] font-bold text-[#14351F]">
                Recommended Usage Instructions
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
                {meta.usageSteps.map((stepObj) => (
                  <div
                    key={stepObj.step}
                    className="rounded-xl border border-[#ECE2CE] bg-[#FAF6EE] p-4 space-y-2"
                  >
                    <span className="inline-block rounded-full bg-[#7B1B28] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white">
                      {stepObj.step}
                    </span>
                    <h3 className="text-sm font-bold text-[#14351F]">
                      {stepObj.title}
                    </h3>
                    <p className="text-xs leading-relaxed text-[#384339]">
                      {stepObj.text}
                    </p>
                  </div>
                ))}
              </div>
              <p className="text-xs text-[#5A5349]">
                Pack Size:{" "}
                <strong className="text-[#1D2D21]">
                  {item.quantityLabel || "250 g Food-Grade Pack"}
                </strong>{" "}
                · Shelf Life:{" "}
                <strong className="text-[#1D2D21]">
                  {item.shelfLife || "12 Months"}
                </strong>{" "}
                · Packaging:{" "}
                <strong className="text-[#1D2D21]">
                  {item.packagingDetails || "Moisture-Sealed Pack"}
                </strong>
              </p>
            </div>
          )}

          {activeTab === "reviews" && (
            <div className="space-y-4 px-1 sm:px-2">
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#DCE6CB] bg-[#EFF4E4] px-4 py-3">
                <div className="flex items-center gap-3">
                  <span className="text-2xl font-extrabold text-[#14351F]">
                    {rating}
                  </span>
                  <div className="space-y-0.5">
                    <div className="flex items-center gap-0.5">
                      {[1, 2, 3, 4, 5].map((starNum) => (
                        <Star
                          key={starNum}
                          aria-hidden="true"
                          className="h-3.5 w-3.5 fill-[#E2A025] text-[#E2A025]"
                        />
                      ))}
                    </div>
                    <p className="text-xs font-semibold text-[#334135]">
                      Based on {reviewsCount} verified community reviews
                    </p>
                  </div>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-[11px] font-bold text-[#1E562E] border border-[#DCE6CB]">
                  <BadgeCheck aria-hidden="true" className="h-3.5 w-3.5" />
                  <span>100% Genuine Community Feedback</span>
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
                {meta.sampleReviews.map((rev) => (
                  <div
                    key={rev.id}
                    className="rounded-xl border border-[#E5DBC8] bg-[#FFFDF9] p-4 space-y-2 flex flex-col justify-between"
                  >
                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-0.5">
                          {[1, 2, 3, 4, 5].map((n) => (
                            <Star
                              key={n}
                              aria-hidden="true"
                              className={`h-3 w-3 ${
                                n <= rev.rating
                                  ? "fill-[#E2A025] text-[#E2A025]"
                                  : "text-[#D4CAB7]"
                              }`}
                            />
                          ))}
                        </div>
                        <span className="text-[10px] font-medium text-[#7A7368]">
                          {rev.date}
                        </span>
                      </div>
                      <p className="text-xs leading-relaxed text-[#2D382E]">
                        &ldquo;{rev.comment}&rdquo;
                      </p>
                    </div>
                    <div className="pt-2 border-t border-[#F1E8D8] flex items-center justify-between text-[11px]">
                      <span className="font-bold text-[#14351F]">
                        {rev.author}
                      </span>
                      <span className="text-[#5A5349]">{rev.location}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === "seller" && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 px-1 sm:px-2">
              <div className="rounded-xl border border-[#ECE2CE] bg-[#FAF6EE] p-4 sm:p-5 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-wider text-[#7A5628]">
                      Verified Community Source
                    </p>
                    <h2 className="font-serif text-lg sm:text-xl font-bold text-[#14351F]">
                      {item.sellerName || "JYA Herbal Pharmacy"}
                    </h2>
                  </div>
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#DCEBD2] px-3 py-1 text-[11px] font-bold text-[#1E562E]">
                    <ShieldCheck
                      aria-hidden="true"
                      className="h-3.5 w-3.5 fill-[#1E562E] text-[#DCEBD2]"
                    />
                    <span>Trusted Seller</span>
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
                  {[
                    [
                      "Origin & PIN",
                      `${item.originLocation || "Lavale, Pune"} ${item.pinCode ? `(${item.pinCode})` : ""}`,
                    ],
                    ["Seller Contact", item.sellerPhone || "+91 98220 10101"],
                    ["Batch Grade", item.conditionGrade || "Fresh Batch"],
                    ["Logistics Mode", item.exchangeMode || "Courier Both Sides"],
                    [
                      "Prep / Harvest Date",
                      item.harvestDate || "Current Season",
                    ],
                    [
                      "Trade Options",
                      item.tradeType || "Direct Sale / Barter",
                    ],
                  ].map(([label, val]) => (
                    <div
                      key={label}
                      className="rounded-lg border border-[#E5DBC8] bg-white px-3 py-2"
                    >
                      <p className="text-[10px] font-bold uppercase tracking-wider text-[#7A6B56]">
                        {label}
                      </p>
                      <p className="mt-0.5 font-semibold text-[#1D2D21]">
                        {val}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-xl border border-[#DCE6CB] bg-[#ECF2DF] p-4 sm:p-5 flex flex-col justify-between space-y-3">
                <div className="space-y-2">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-[#2A683B]">
                    Quality Verification &amp; Barter Preference
                  </p>
                  <p className="text-xs leading-relaxed text-[#223927]">
                    {item.verifiedBy
                      ? `Reviewed and certified chemical-free by ${item.verifiedBy} on ${item.verifiedAt || "verification"}.`
                      : "Pending formal quality review by the JYA verification panel."}
                  </p>
                  {item.wantsInReturn && (
                    <div className="rounded-lg border border-[#CFDAB8] bg-white/80 p-3 text-xs">
                      <span className="block text-[10px] font-bold uppercase tracking-wider text-[#7B1B28]">
                        Preferred Barter Items
                      </span>
                      <span className="font-semibold text-[#14351F]">
                        {item.wantsInReturn}
                      </span>
                    </div>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => handleOpenBarter(item)}
                  className="inline-flex min-h-[40px] items-center justify-center gap-2 rounded-full border-[1.5px] border-[#8B2331] bg-white px-5 py-2 text-xs font-bold text-[#7B1B28] hover:bg-[#FAF2F3] transition-colors cursor-pointer"
                >
                  <Repeat aria-hidden="true" className="h-3.5 w-3.5" />
                  <span>Propose Community Barter Swap</span>
                </button>
              </div>
            </div>
          )}
        </section>

        <section aria-label="You May Also Like" className="space-y-4 pt-1">
          <div className="text-center space-y-1">
            <div className="flex items-center justify-center gap-2.5">
              <DualLeafAccent className="h-4 w-4" />
              <h2 className="font-serif text-xl sm:text-[26px] font-bold text-[#14351F]">
                You May Also Like
              </h2>
              <span className="scale-x-[-1] inline-flex">
                <DualLeafAccent className="h-4 w-4" />
              </span>
            </div>
            <p className="text-xs sm:text-[13px] font-medium text-[#3F4A3F]">
              Discover more products from our Ayurvedic collection
            </p>
          </div>

          <div className="relative">
            {relatedPool.length > 1 && (
              <button
                type="button"
                onClick={() =>
                  setRelatedOffset(
                    (prev) =>
                      (prev - 1 + relatedPool.length) % relatedPool.length,
                  )
                }
                aria-label="Previous recommended products"
                className="hidden sm:flex absolute -left-3.5 top-1/2 -translate-y-1/2 z-10 h-8 w-8 items-center justify-center rounded-full border border-[#E2D6C1] bg-white text-[#2A372D] shadow-md hover:border-[#7B1B28] hover:text-[#7B1B28] transition-colors cursor-pointer"
              >
                <ChevronLeft aria-hidden="true" className="h-4 w-4" />
              </button>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3.5">
              {visibleRelated.map((rel) => {
                const relSaved = state.wishlistIds.includes(rel.id);
                const relMrp = Number(rel.mrp) || 0;
                const relPrice = Number(rel.price) || 0;
                const relDiscount = Number(rel.discountPercent) || 0;
                const relRating = Number(rel.rating || 4.7).toFixed(1);
                const relReviews = Number(rel.reviewsCount || 89);
                const relBarterOnly =
                  (rel.tradeType || "Direct Sale") === "Barter Only";

                return (
                  <div
                    key={rel.id}
                    className="group rounded-2xl border border-[#E5DBC8] bg-white p-2.5 shadow-[0_3px_12px_rgba(35,28,16,0.04)] hover:border-[#7B1B28]/45 hover:shadow-md transition-all flex flex-col justify-between"
                  >
                    <div>
                      <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-[#F4EFE4]">
                        <button
                          type="button"
                          onClick={() => navigate(`/v4/e-shop/${rel.id}`)}
                          aria-label={`View ${rel.title}`}
                          className="block h-full w-full cursor-pointer"
                        >
                          <img
                            src={rel.image}
                            alt={rel.title}
                            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                          />
                        </button>
                        <button
                          type="button"
                          onClick={() => toggleWishlist(rel.id)}
                          aria-label={
                            relSaved
                              ? `Remove ${rel.title} from Wishlist`
                              : `Save ${rel.title} to Wishlist`
                          }
                          className="absolute top-2 right-2 h-7 w-7 rounded-full bg-white/95 border border-[#E5DBC8] flex items-center justify-center shadow-sm hover:scale-105 transition-transform cursor-pointer"
                        >
                          <Heart
                            aria-hidden="true"
                            className={`h-3.5 w-3.5 ${
                              relSaved
                                ? "fill-[#7B1B28] text-[#7B1B28]"
                                : "text-[#7B1B28]"
                            }`}
                          />
                        </button>
                      </div>

                      <div className="pt-2.5 px-0.5 space-y-1">
                        <button
                          type="button"
                          onClick={() => navigate(`/v4/e-shop/${rel.id}`)}
                          title={rel.title}
                          className="block w-full text-left font-sans text-[13.5px] font-bold text-[#1D2D21] truncate hover:text-[#7B1B28] transition-colors cursor-pointer"
                        >
                          {rel.title}
                        </button>

                        <div className="flex flex-wrap items-center gap-1.5 text-[11px] font-semibold text-[#2E382F]">
                          <span className="inline-flex items-center gap-1">
                            <Star
                              aria-hidden="true"
                              className="h-3.5 w-3.5 fill-[#E2A025] text-[#E2A025]"
                            />
                            <span>{relRating}</span>
                            <span className="text-[#787066]">
                              ({relReviews})
                            </span>
                          </span>
                          {relDiscount > 0 && !relBarterOnly && (
                            <span className="rounded bg-[#DCEBD2] px-1.5 py-0.5 text-[10px] font-extrabold text-[#1E562E]">
                              {relDiscount}% OFF
                            </span>
                          )}
                        </div>

                        <div className="flex items-baseline gap-1.5 pb-2">
                          <span className="text-[15px] font-extrabold text-[#7B1B28]">
                            ₹{relPrice.toLocaleString("en-IN")}
                          </span>
                          {relMrp > relPrice && (
                            <span className="text-[11px] font-medium text-[#8C8479] line-through">
                              ₹{relMrp.toLocaleString("en-IN")}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() =>
                        relBarterOnly
                          ? handleOpenBarter(rel)
                          : addToCart(rel, 1)
                      }
                      className="w-full rounded-full bg-gradient-to-b from-[#98202F] via-[#801624] to-[#63101B] py-2 text-xs font-bold text-white shadow-sm hover:brightness-110 transition-all cursor-pointer"
                    >
                      {relBarterOnly ? "Propose Barter" : "Add to Cart"}
                    </button>
                  </div>
                );
              })}
            </div>

            {relatedPool.length > 1 && (
              <button
                type="button"
                onClick={() =>
                  setRelatedOffset((prev) => (prev + 1) % relatedPool.length)
                }
                aria-label="Next recommended products"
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

      <BarterOfferModal
        key={offerTargetItem?.id || "closed-pd-offer"}
        item={offerTargetItem}
        currentUser={currentUser}
        onClose={() => setOfferTargetItem(null)}
        onSubmitOffer={sendBarterOffer}
        onViewExchangeDesk={() => navigate("/v4/dashboard")}
        notify={notify}
      />

      <RejectListingModal
        key={rejectTargetItem?.id || "closed-pd-reject"}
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
            className="fixed bottom-5 right-5 z-[70] flex items-center gap-3 rounded-full border border-[#D4B882] bg-[#1E3326] text-[#FAF5E8] px-5 py-2.5 shadow-2xl font-sans text-xs font-bold"
          >
            <span>{toastMessage}</span>
            {toastMessage.toLowerCase().includes("barter") ||
            toastMessage.toLowerCase().includes("proposal") ||
            toastMessage.toLowerCase().includes("escrow") ? (
              <button
                type="button"
                onClick={() => navigate("/v4/e-shop?tab=barter")}
                className="rounded-full bg-[#FAF5E8] px-3 py-1 text-[11px] font-bold text-[#1D4E2F] hover:bg-white transition-colors cursor-pointer"
              >
                Manage Exchange Desk →
              </button>
            ) : (
              cartCount > 0 && (
                <button
                  type="button"
                  onClick={() => navigate("/v4/cart")}
                  className="rounded-full bg-[#FAF5E8] px-3 py-1 text-[11px] font-bold text-[#7B1B28] hover:bg-white transition-colors cursor-pointer"
                >
                  Go to Cart &amp; Pay ({cartCount})
                </button>
              )
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
