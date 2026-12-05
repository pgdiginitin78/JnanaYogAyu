import {
  ArrowUpDown,
  CircleDollarSign,
  Coffee,
  Droplets,
  Filter,
  HeartHandshake,
  MapPin,
  Package,
  Repeat,
  ShieldPlus,
  ShoppingCart,
  Sparkles,
  Sprout,
  Star,
  Tag,
  Truck,
} from "lucide-react";
import {
  CONDITION_FILTERS,
  LOCATION_FILTERS,
  MARKETPLACE_CATEGORIES,
  SORT_OPTIONS,
} from "./eshopCatalogData";

const CATEGORY_ICON_MAP = {
  "Herbal Powders": Sprout,
  "Ayurvedic Oils": Droplets,
  "Herbal Teas": Coffee,
  "Immunity Care": ShieldPlus,
  "Wellness Products": Sparkles,
  Others: Package,
};

export default function MarketplaceFilterSidebar({
  filters,
  onChangeFilter,
  onClearAll,
  onApplyFilters,
  categoryCounts,
  className = "",
}) {
  const toggleArrayValue = (key, value) => {
    const current = filters[key] || [];
    const next = current.includes(value)
      ? current.filter((item) => item !== value)
      : [...current, value];
    onChangeFilter(key, next);
  };

  const toggleOfferFlag = (flagKey) => {
    onChangeFilter(flagKey, !filters[flagKey]);
  };

  return (
    <aside
      aria-label="Marketplace Filters"
      className={`rounded-2xl border border-[#E5DBC8] bg-[#FFFDF9] p-4 shadow-[0_6px_22px_rgba(35,28,16,0.04)] flex flex-col justify-between gap-3.5 ${className}`}
    >
      <div className="space-y-3.5">
      <div className="flex items-center justify-between gap-2">
        <div className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#871B2A] to-[#6B1320] px-4 py-1.5 text-xs sm:text-[13px] font-bold text-white shadow-sm">
          <Filter aria-hidden="true" className="h-3.5 w-3.5" />
          <span>Filters</span>
        </div>
        <button
          type="button"
          onClick={onClearAll}
          className="text-xs font-semibold text-[#5E5448] hover:text-[#7B1B28] transition-colors cursor-pointer"
        >
          Clear All
        </button>
      </div>

      <div className="border-t border-[#ECE2D0] pt-3 space-y-2">
        <div className="flex items-center gap-1.5 text-xs sm:text-[13px] font-bold text-[#1E3326]">
          <Filter aria-hidden="true" className="h-3.5 w-3.5 text-[#3B493E]" />
          <span>Category</span>
        </div>

        <div className="space-y-1.5">
          {MARKETPLACE_CATEGORIES.map((category) => {
            const CatIcon = CATEGORY_ICON_MAP[category] || Package;
            const checked = (filters.categories || []).includes(category);
            const count = categoryCounts[category] ?? 0;

            return (
              <label
                key={category}
                className={`flex items-center justify-between gap-2 rounded-lg px-1.5 py-1 text-xs transition-colors cursor-pointer ${
                  checked
                    ? "bg-[#FAF2E8] font-semibold text-[#7B1B28]"
                    : "text-[#3B463D] hover:bg-[#FAF6EE]"
                }`}
              >
                <span className="flex items-center gap-2 min-w-0">
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => toggleArrayValue("categories", category)}
                    className="h-3.5 w-3.5 rounded border-[#D4C7B4] accent-[#7B1B28] cursor-pointer shrink-0"
                  />
                  <CatIcon
                    aria-hidden="true"
                    className={`h-3.5 w-3.5 shrink-0 ${
                      checked ? "text-[#7B1B28]" : "text-[#7A6A55]"
                    }`}
                  />
                  <span className="truncate">{category}</span>
                </span>
                <span className="text-[11px] font-medium text-[#7B7164] shrink-0">
                  ({count})
                </span>
              </label>
            );
          })}
        </div>
      </div>

      <div className="border-t border-[#ECE2D0] pt-3 space-y-2">
        <div className="flex items-center gap-1.5 text-xs sm:text-[13px] font-bold text-[#1E3326]">
          <CircleDollarSign
            aria-hidden="true"
            className="h-3.5 w-3.5 text-[#3B493E]"
          />
          <span>Price Range</span>
        </div>

        <p className="text-center text-xs font-bold text-[#253629]">
          ₹0 – ₹{Number(filters.maxPrice || 5000).toLocaleString("en-IN")}
          {Number(filters.maxPrice || 5000) >= 5000 ? "+" : ""}
        </p>

        <div className="flex items-center gap-1.5 px-0.5">
          <span className="h-2.5 w-2.5 rounded-full bg-[#7B1B28] shrink-0" />
          <input
            type="range"
            min={100}
            max={5000}
            step={50}
            aria-label="Maximum price range"
            value={filters.maxPrice ?? 5000}
            onChange={(e) => onChangeFilter("maxPrice", Number(e.target.value))}
            className="w-full h-1.5 rounded-full bg-[#E5D7C6] accent-[#7B1B28] cursor-pointer"
          />
          <span className="h-2.5 w-2.5 rounded-full bg-[#7B1B28] shrink-0" />
        </div>
      </div>

      <div className="border-t border-[#ECE2D0] pt-3 space-y-2">
        <div className="flex items-center gap-1.5 text-xs sm:text-[13px] font-bold text-[#1E3326]">
          <HeartHandshake
            aria-hidden="true"
            className="h-3.5 w-3.5 text-[#3B493E]"
          />
          <span>Condition</span>
        </div>

        <div className="space-y-1.5">
          {CONDITION_FILTERS.map((cond) => {
            const checked = (filters.conditions || []).includes(cond);
            return (
              <label
                key={cond}
                className={`flex items-center gap-2 rounded-lg px-1.5 py-1 text-xs transition-colors cursor-pointer ${
                  checked
                    ? "bg-[#FAF2E8] font-semibold text-[#7B1B28]"
                    : "text-[#3B463D] hover:bg-[#FAF6EE]"
                }`}
              >
                <input
                  type="checkbox"
                  checked={checked}
                  onChange={() => toggleArrayValue("conditions", cond)}
                  className="h-3.5 w-3.5 rounded border-[#D4C7B4] accent-[#7B1B28] cursor-pointer shrink-0"
                />
                <span>{cond}</span>
              </label>
            );
          })}
        </div>
      </div>

      <div className="border-t border-[#ECE2D0] pt-3 space-y-2">
        <div className="flex items-center gap-1.5 text-xs sm:text-[13px] font-bold text-[#1E3326]">
          <MapPin aria-hidden="true" className="h-3.5 w-3.5 text-[#3B493E]" />
          <span>Location</span>
        </div>

        <div className="relative flex items-center rounded-xl border border-[#E2D6C1] bg-white px-2.5 py-1.5 focus-within:border-[#7B1B28]">
          <MapPin
            aria-hidden="true"
            className="h-3.5 w-3.5 text-[#7A6A55] shrink-0 mr-2"
          />
          <select
            aria-label="Filter by location"
            value={filters.location || "Any Location"}
            onChange={(e) => onChangeFilter("location", e.target.value)}
            className="w-full bg-transparent text-xs font-medium text-[#2A372D] focus:outline-none cursor-pointer"
          >
            {LOCATION_FILTERS.map((loc) => (
              <option key={loc} value={loc}>
                {loc}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="border-t border-[#ECE2D0] pt-3 space-y-2">
        <div className="flex items-center gap-1.5 text-xs sm:text-[13px] font-bold text-[#1E3326]">
          <Tag aria-hidden="true" className="h-3.5 w-3.5 text-[#3B493E]" />
          <span>Offer Type</span>
        </div>

        <div className="space-y-1.5">
          <label className="flex items-center justify-between gap-2 rounded-lg px-1.5 py-1 text-xs text-[#3B463D] hover:bg-[#FAF6EE] cursor-pointer">
            <span className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={Boolean(filters.discountOnly)}
                onChange={() => toggleOfferFlag("discountOnly")}
                className="h-3.5 w-3.5 rounded border-[#D4C7B4] accent-[#7B1B28] cursor-pointer"
              />
              <span>Discount Offer</span>
            </span>
            <span className="inline-flex h-4 w-4 items-center justify-center rounded-full bg-[#7B1B28] text-[9px] font-bold text-white shrink-0">
              %
            </span>
          </label>

          <label className="flex items-center justify-between gap-2 rounded-lg px-1.5 py-1 text-xs text-[#3B463D] hover:bg-[#FAF6EE] cursor-pointer">
            <span className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={Boolean(filters.freeDeliveryOnly)}
                onChange={() => toggleOfferFlag("freeDeliveryOnly")}
                className="h-3.5 w-3.5 rounded border-[#D4C7B4] accent-[#7B1B28] cursor-pointer"
              />
              <span>Free Delivery</span>
            </span>
            <Truck
              aria-hidden="true"
              className="h-3.5 w-3.5 text-[#7B1B28] shrink-0"
            />
          </label>

          <label className="flex items-center justify-between gap-2 rounded-lg px-1.5 py-1 text-xs text-[#3B463D] hover:bg-[#FAF6EE] cursor-pointer">
            <span className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={Boolean(filters.exchangeAvailableOnly)}
                onChange={() => toggleOfferFlag("exchangeAvailableOnly")}
                className="h-3.5 w-3.5 rounded border-[#D4C7B4] accent-[#7B1B28] cursor-pointer"
              />
              <span>Exchange Available</span>
            </span>
            <Repeat
              aria-hidden="true"
              className="h-3.5 w-3.5 text-[#1D4E2F] shrink-0"
            />
          </label>
        </div>
      </div>

      <div className="border-t border-[#ECE2D0] pt-3 space-y-2">
        <div className="flex items-center gap-1.5 text-xs sm:text-[13px] font-bold text-[#1E3326]">
          <ArrowUpDown
            aria-hidden="true"
            className="h-3.5 w-3.5 text-[#3B493E]"
          />
          <span>Sort By</span>
        </div>

        <div className="relative flex items-center rounded-xl border border-[#E2D6C1] bg-white px-2.5 py-1.5 focus-within:border-[#7B1B28]">
          <Star
            aria-hidden="true"
            className="h-3.5 w-3.5 fill-[#D99B26] text-[#D99B26] shrink-0 mr-2"
          />
          <select
            aria-label="Sort products by"
            value={filters.sortBy || "newest"}
            onChange={(e) => onChangeFilter("sortBy", e.target.value)}
            className="w-full bg-transparent text-xs font-medium text-[#2A372D] focus:outline-none cursor-pointer"
          >
            {SORT_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>
      </div>
      </div>

      <button
        type="button"
        onClick={onApplyFilters}
        className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#871B2A] to-[#6B1320] px-4 py-2.5 text-xs sm:text-sm font-bold text-white shadow-sm hover:brightness-110 transition-all cursor-pointer shrink-0"
      >
        <ShoppingCart aria-hidden="true" className="h-4 w-4" />
        <span>Apply Filters</span>
      </button>
    </aside>
  );
}
