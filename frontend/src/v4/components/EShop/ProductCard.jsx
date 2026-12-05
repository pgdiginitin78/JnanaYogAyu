import { Heart, Repeat, Star } from "lucide-react";

export default function ProductCard({
  item,
  viewMode = "grid",
  isSaved = false,
  onToggleWishlist,
  onView,
}) {
  const itemTradeType = item.tradeType || "Direct Sale";
  const isBarterPrimary =
    itemTradeType === "Barter Only" ||
    (item.type === "barter" && itemTradeType !== "Direct Sale");
  const mrp = Number(item.mrp) || 0;
  const price = Number(item.price) || 0;
  const discountPercent = Number(item.discountPercent) || 0;
  const rating = Number(item.rating || 4.8).toFixed(1);
  const reviewsCount = Number(item.reviewsCount || 64);

  if (viewMode === "list") {
    return (
      <div className="group rounded-2xl border border-[#E5DBC8] bg-white p-3 shadow-[0_3px_12px_rgba(35,28,16,0.04)] hover:border-[#7B1B28]/50 hover:shadow-md transition-all flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
        <div className="relative aspect-[4/3] sm:w-44 shrink-0 overflow-hidden rounded-xl bg-[#F4EFE4]">
          <button
            type="button"
            onClick={() => onView(item)}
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
              isBarterPrimary ? "bg-[#7B1B28]" : "bg-[#1D4E2F]"
            }`}
          >
            <Star aria-hidden="true" className="h-2.5 w-2.5 fill-white" />
            <span>{isBarterPrimary ? "For Barter" : "For Sale"}</span>
          </span>
        </div>

        <div className="flex-1 min-w-0 space-y-1.5">
          <div className="flex items-start justify-between gap-2">
            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#7A6A55]">
                {item.marketplaceCategory || item.category} ·{" "}
                {item.originLocation || "Pune"}
              </span>
              <h3 className="font-sans text-sm sm:text-base font-bold text-[#1D2D21]">
                <button
                  type="button"
                  onClick={() => onView(item)}
                  className="text-left hover:text-[#7B1B28] transition-colors cursor-pointer"
                >
                  {item.title}
                </button>
              </h3>
            </div>
            <button
              type="button"
              onClick={() => onToggleWishlist(item.id)}
              aria-label={isSaved ? "Remove from Wishlist" : "Save to Wishlist"}
              className="h-8 w-8 rounded-full bg-[#FAF6EE] border border-[#E5DBC8] flex items-center justify-center shrink-0 cursor-pointer hover:scale-105 transition-transform"
            >
              <Heart
                aria-hidden="true"
                className={`h-4 w-4 ${
                  isSaved ? "fill-[#7B1B28] text-[#7B1B28]" : "text-[#374339]"
                }`}
              />
            </button>
          </div>

          <p className="text-xs text-[#4F5A51] line-clamp-2">
            {item.description}
          </p>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
            <div className="flex flex-wrap items-center gap-3">
              {isBarterPrimary ? (
                <span className="inline-flex items-center gap-1.5 text-sm font-bold text-[#7B1B28]">
                  <span>Exchange</span>
                  <Repeat aria-hidden="true" className="h-3.5 w-3.5 text-[#1D3224]" />
                </span>
              ) : (
                <div className="flex items-center gap-1.5">
                  <span className="text-[15px] font-bold text-[#7B1B28]">
                    ₹{price.toLocaleString("en-IN")}
                  </span>
                  {mrp > price && (
                    <span className="text-[11px] text-[#8C8479] line-through">
                      ₹{mrp.toLocaleString("en-IN")}
                    </span>
                  )}
                  {discountPercent > 0 && (
                    <span className="rounded bg-[#E7F2E9] px-1.5 py-0.5 text-[10px] font-bold text-[#1D5B34]">
                      {discountPercent}% OFF
                    </span>
                  )}
                </div>
              )}

              <div className="flex items-center gap-1 text-[11px] font-semibold text-[#2E382F]">
                <Star
                  aria-hidden="true"
                  className="h-3.5 w-3.5 fill-[#D99B26] text-[#D99B26]"
                />
                <span>{rating}</span>
                <span className="text-[#787066]">({reviewsCount})</span>
              </div>
            </div>

            <div className="flex items-center gap-2">
              {isBarterPrimary ? (
                <button
                  type="button"
                  onClick={() => onView(item)}
                  className="inline-flex min-h-[34px] items-center justify-center rounded-full bg-gradient-to-b from-[#98202F] via-[#801624] to-[#63101B] px-5 py-1.5 text-xs font-bold text-white shadow-sm hover:brightness-110 transition-all cursor-pointer"
                >
                  Exchange
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => onView(item)}
                  className="inline-flex min-h-[34px] items-center justify-center rounded-full bg-gradient-to-b from-[#98202F] via-[#801624] to-[#63101B] px-5 py-1.5 text-xs font-bold text-white shadow-sm hover:brightness-110 transition-all cursor-pointer"
                >
                  Buy Now
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="group rounded-2xl border border-[#E5DBC8] bg-white p-2.5 shadow-[0_3px_12px_rgba(35,28,16,0.04)] hover:border-[#7B1B28]/50 hover:shadow-[0_8px_22px_rgba(35,28,16,0.08)] transition-all flex flex-col justify-between">
      <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-[#F4EFE4]">
        <button
          type="button"
          onClick={() => onView(item)}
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
            isBarterPrimary ? "bg-[#7B1B28]" : "bg-[#1D4E2F]"
          }`}
        >
          <Star aria-hidden="true" className="h-2.5 w-2.5 fill-white text-white" />
          <span>{isBarterPrimary ? "For Barter" : "For Sale"}</span>
        </span>

        <button
          type="button"
          onClick={() => onToggleWishlist(item.id)}
          aria-label={isSaved ? "Remove from Wishlist" : "Save to Wishlist"}
          className="absolute top-2 right-2 h-7 w-7 rounded-full bg-white/95 border border-[#E5DBC8] flex items-center justify-center shadow-sm hover:scale-105 transition-transform cursor-pointer"
        >
          <Heart
            aria-hidden="true"
            className={`h-3.5 w-3.5 ${
              isSaved ? "fill-[#7B1B28] text-[#7B1B28]" : "text-[#374339]"
            }`}
          />
        </button>
      </div>

      <div className="pt-2.5 px-0.5 flex-1 flex flex-col justify-between space-y-2">
        <div className="space-y-1">
          <h3
            className="font-sans text-[13px] sm:text-sm font-bold text-[#1D2D21] truncate"
            title={item.title}
          >
            <button
              type="button"
              onClick={() => onView(item)}
              className="block w-full truncate text-left hover:text-[#7B1B28] transition-colors cursor-pointer"
            >
              {item.title}
            </button>
          </h3>

          {isBarterPrimary ? (
            <div className="flex items-center gap-1.5 min-h-[22px]">
              <span className="text-[14px] sm:text-[15px] font-bold text-[#7B1B28]">
                Exchange
              </span>
              <Repeat
                aria-hidden="true"
                className="h-3.5 w-3.5 text-[#1D3224]"
              />
            </div>
          ) : (
            <div className="flex flex-wrap items-center gap-1.5 min-h-[22px]">
              <span className="text-[14px] sm:text-[15px] font-bold text-[#7B1B28]">
                ₹{price.toLocaleString("en-IN")}
              </span>
              {mrp > price && (
                <span className="text-[11px] font-medium text-[#8C8479] line-through">
                  ₹{mrp.toLocaleString("en-IN")}
                </span>
              )}
              {discountPercent > 0 && (
                <span className="rounded bg-[#E7F2E9] px-1.5 py-0.5 text-[10px] font-bold text-[#1D5B34]">
                  {discountPercent}% OFF
                </span>
              )}
            </div>
          )}

          <div className="flex items-center gap-1 text-[11px] font-semibold text-[#2E382F]">
            <Star
              aria-hidden="true"
              className="h-3.5 w-3.5 fill-[#D99B26] text-[#D99B26]"
            />
            <span>{rating}</span>
            <span className="text-[#787066]">({reviewsCount})</span>
          </div>
        </div>

        <div className="pt-0.5">
          {isBarterPrimary ? (
            <button
              type="button"
              onClick={() => onView(item)}
              className="w-full inline-flex min-h-[34px] items-center justify-center rounded-full bg-gradient-to-b from-[#98202F] via-[#801624] to-[#63101B] px-3 py-1.5 text-xs font-bold text-white shadow-sm hover:brightness-110 transition-all cursor-pointer"
            >
              Exchange
            </button>
          ) : (
            <button
              type="button"
              onClick={() => onView(item)}
              className="w-full inline-flex min-h-[34px] items-center justify-center rounded-full bg-gradient-to-b from-[#98202F] via-[#801624] to-[#63101B] px-3 py-1.5 text-xs font-bold text-white shadow-sm hover:brightness-110 transition-all cursor-pointer"
            >
              Buy Now
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
