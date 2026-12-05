import { useMemo } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  ChevronRight,
  Heart,
  Repeat,
  ShoppingBag,
  ShoppingCart,
  Star,
  Trash2,
} from "lucide-react";
import { FaHouse } from "react-icons/fa6";
import useEShopBarterStore from "./useEShopBarterStore";

export default function WishlistPage() {
  const navigate = useNavigate();
  const {
    state,
    toastMessage,
    toggleWishlist,
    addToCart,
  } = useEShopBarterStore();

  const approvedListings = useMemo(
    () => state.listings.filter((item) => item.status === "approved"),
    [state.listings],
  );

  const savedItems = useMemo(
    () =>
      approvedListings.filter((item) => state.wishlistIds.includes(item.id)),
    [approvedListings, state.wishlistIds],
  );

  const cartCount = state.cart.reduce((sum, item) => sum + item.qty, 0);

  return (
    <main
      aria-label="Saved Wishlist — JYA Marketplace"
      className="min-h-[calc(100vh-4.5rem)] bg-[#FAF6EE] text-[#1D3124] font-sans antialiased selection:bg-[#7B1B28] selection:text-white"
    >
      <div className="mx-auto max-w-[1320px] xl:max-w-[1360px] px-3 sm:px-6 lg:px-10 py-6 sm:py-8 space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="space-y-1.5">
            <nav
              aria-label="Breadcrumb"
              className="flex items-center gap-1.5 text-xs font-medium text-[#5A5349]"
            >
              <Link
                to="/v4/e-shop"
                className="inline-flex items-center gap-1 text-[#2F7241] hover:text-[#1D4E2F]"
              >
                <FaHouse aria-hidden="true" className="h-3.5 w-3.5" />
                <span>E-Shop</span>
              </Link>
              <ChevronRight aria-hidden="true" className="h-3 w-3 text-[#7D7568]" />
              <span className="font-semibold text-[#1D2D21]">Wishlist</span>
            </nav>

            <h1 className="font-serif text-2xl sm:text-3xl font-bold text-[#14351F] flex items-center gap-2.5">
              <span>Your Saved Wishlist</span>
              <span className="rounded-full bg-[#DCEBD2] px-3 py-0.5 font-sans text-xs font-extrabold text-[#1E562E]">
                {savedItems.length} Items
              </span>
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <Link
              to="/v4/e-shop"
              className="inline-flex min-h-[40px] items-center gap-2 rounded-full border border-[#E5DBC8] bg-white px-4 py-2 text-xs font-bold text-[#1D2D21] hover:border-[#7B1B28] hover:text-[#7B1B28] transition-colors"
            >
              <span>Browse Marketplace</span>
              <ArrowRight aria-hidden="true" className="h-3.5 w-3.5" />
            </Link>

            <Link
              to="/v4/cart"
              className="inline-flex min-h-[40px] items-center gap-2 rounded-full bg-gradient-to-b from-[#98202F] via-[#801624] to-[#63101B] px-5 py-2 text-xs font-bold text-white shadow-sm hover:brightness-110 transition-all"
            >
              <ShoppingBag aria-hidden="true" className="h-3.5 w-3.5" />
              <span>Go to Cart ({cartCount})</span>
            </Link>
          </div>
        </div>

        {savedItems.length === 0 ? (
          <section className="rounded-2xl border border-[#E5DBC8] bg-white p-10 sm:p-14 text-center space-y-4 shadow-[0_6px_22px_rgba(32,26,15,0.04)]">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#FAF6EE] border border-[#E5DBC8] text-[#7B1B28]">
              <Heart aria-hidden="true" className="h-6 w-6" />
            </div>
            <h2 className="font-serif text-xl sm:text-2xl font-bold text-[#14351F]">
              Your Wishlist Is Currently Empty
            </h2>
            <p className="mx-auto max-w-md text-xs sm:text-sm text-[#5A5349]">
              Tap the Heart icon on any Ayurvedic formulation or community
              barter harvest to save it here for quick checkout or exchange.
            </p>
            <div className="pt-1">
              <button
                type="button"
                onClick={() => navigate("/v4/e-shop")}
                className="inline-flex min-h-[42px] items-center gap-2 rounded-full bg-gradient-to-b from-[#98202F] via-[#801624] to-[#63101B] px-6 py-2.5 text-xs font-bold text-white shadow-sm hover:brightness-110 transition-all cursor-pointer"
              >
                <span>Explore JYA Marketplace</span>
                <ArrowRight aria-hidden="true" className="h-3.5 w-3.5" />
              </button>
            </div>
          </section>
        ) : (
          <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {savedItems.map((item) => {
              const isBarterOnly =
                (item.tradeType || "Direct Sale") === "Barter Only";
              const mrp = Number(item.mrp) || 0;
              const price = Number(item.price) || 0;
              const discountPercent = Number(item.discountPercent) || 0;
              const rating = Number(item.rating || 4.8).toFixed(1);
              const reviewsCount = Number(item.reviewsCount || 64);

              return (
                <div
                  key={item.id}
                  className="group rounded-2xl border border-[#E5DBC8] bg-white p-3 shadow-[0_3px_12px_rgba(35,28,16,0.04)] hover:border-[#7B1B28]/45 hover:shadow-md transition-all flex flex-col justify-between gap-3"
                >
                  <div>
                    <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-[#F4EFE4]">
                      <button
                        type="button"
                        onClick={() => navigate(`/v4/e-shop/${item.id}`)}
                        aria-label={`View details for ${item.title}`}
                        className="block h-full w-full cursor-pointer"
                      >
                        <img
                          src={item.image}
                          alt={item.title}
                          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                        />
                      </button>

                      <span
                        className={`pointer-events-none absolute top-2 left-2 inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[10px] font-bold text-white shadow-sm ${
                          isBarterOnly ? "bg-[#7B1B28]" : "bg-[#1D4E2F]"
                        }`}
                      >
                        {isBarterOnly ? "For Barter" : "For Sale"}
                      </span>

                      <button
                        type="button"
                        onClick={() => toggleWishlist(item.id)}
                        aria-label={`Remove ${item.title} from wishlist`}
                        className="absolute top-2 right-2 h-8 w-8 rounded-full bg-white/95 border border-[#E5DBC8] flex items-center justify-center shadow-sm hover:bg-red-50 hover:text-red-600 transition-colors cursor-pointer"
                      >
                        <Trash2 aria-hidden="true" className="h-3.5 w-3.5" />
                      </button>
                    </div>

                    <div className="pt-3 space-y-1.5">
                      <p className="text-[10px] font-bold uppercase tracking-wider text-[#7A6A55]">
                        {item.marketplaceCategory || item.category} ·{" "}
                        {item.originLocation || "Pune"}
                      </p>
                      <button
                        type="button"
                        onClick={() => navigate(`/v4/e-shop/${item.id}`)}
                        className="block w-full text-left font-sans text-sm font-bold text-[#1D2D21] truncate hover:text-[#7B1B28] transition-colors cursor-pointer"
                      >
                        {item.title}
                      </button>

                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-base font-extrabold text-[#7B1B28]">
                          ₹{price.toLocaleString("en-IN")}
                        </span>
                        {mrp > price && (
                          <span className="text-xs text-[#8C8479] line-through">
                            ₹{mrp.toLocaleString("en-IN")}
                          </span>
                        )}
                        {discountPercent > 0 && !isBarterOnly && (
                          <span className="rounded bg-[#DCEBD2] px-1.5 py-0.5 text-[10px] font-extrabold text-[#1E562E]">
                            {discountPercent}% OFF
                          </span>
                        )}
                      </div>

                      <div className="flex items-center gap-1 text-[11px] font-semibold text-[#2E382F]">
                        <Star
                          aria-hidden="true"
                          className="h-3.5 w-3.5 fill-[#E2A025] text-[#E2A025]"
                        />
                        <span>{rating}</span>
                        <span className="text-[#787066]">({reviewsCount})</span>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2 pt-1">
                    {isBarterOnly ? (
                      <button
                        type="button"
                        onClick={() => navigate(`/v4/e-shop/${item.id}`)}
                        className="w-full inline-flex min-h-[38px] items-center justify-center gap-1.5 rounded-full bg-gradient-to-b from-[#98202F] via-[#801624] to-[#63101B] px-4 py-2 text-xs font-bold text-white shadow-sm hover:brightness-110 transition-all cursor-pointer"
                      >
                        <Repeat aria-hidden="true" className="h-3.5 w-3.5" />
                        <span>Propose Exchange</span>
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() => {
                          addToCart(item, 1);
                          navigate("/v4/cart");
                        }}
                        className="w-full inline-flex min-h-[38px] items-center justify-center gap-1.5 rounded-full bg-gradient-to-b from-[#98202F] via-[#801624] to-[#63101B] px-4 py-2 text-xs font-bold text-white shadow-sm hover:brightness-110 transition-all cursor-pointer"
                      >
                        <ShoppingCart aria-hidden="true" className="h-3.5 w-3.5" />
                        <span>Move to Cart &amp; Checkout</span>
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </section>
        )}
      </div>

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
