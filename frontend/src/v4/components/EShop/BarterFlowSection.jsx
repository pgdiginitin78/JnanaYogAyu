import { useState } from "react";
import {
  AlertCircle,
  ArrowRight,
  BadgeCheck,
  Check,
  CheckCircle2,
  Clock,
  CreditCard,
  Edit3,
  Eye,
  PlusCircle,
  ShieldCheck,
  UserCheck,
  XCircle,
} from "lucide-react";
import { ESHOP_IMAGES } from "./eshopCatalogData";
import { BarterBalancePaymentModal } from "./MarketplaceModals";

const ROLE_SWITCH_OPTIONS = [
  { id: "user", label: "Seller / Other User (Aarav)" },
  { id: "admin", label: "Admin Verifier (Dr. Meera)" },
  { id: "super_admin", label: "Super Admin" },
  { id: "guest", label: "Guest Buyer" },
];

export function BarterExchangeBanner({ onStartBartering }) {
  return (
    <div className="relative overflow-hidden rounded-2xl border border-[#CBE0B8] bg-gradient-to-r from-[#E2ECC2] via-[#F5F4D5] to-[#D4E4B4] px-5 sm:px-6 lg:px-7 py-4 sm:py-5 shadow-[0_6px_22px_rgba(27,67,44,0.06)]">
      <div className="relative z-10 grid grid-cols-1 md:grid-cols-[minmax(0,0.95fr)_auto_minmax(0,1.15fr)] items-center gap-4 lg:gap-5">
        <div className="space-y-2.5">
          <h2 className="font-serif text-xl sm:text-2xl font-bold text-[#14351F] leading-tight">
            Barter Exchange
          </h2>
          <p className="text-xs sm:text-[13px] text-[#223F2B] leading-relaxed max-w-[240px]">
            Swap products and services with other members in our community.
          </p>
          <div className="pt-1">
            <button
              type="button"
              onClick={onStartBartering}
              className="inline-flex min-h-[38px] items-center justify-center gap-2 rounded-full bg-[#153D23] px-5 py-2 text-xs font-bold text-white shadow-sm hover:bg-[#0F2E1A] transition-colors cursor-pointer"
            >
              <span>Start Bartering</span>
              <ArrowRight aria-hidden="true" className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        <div className="flex items-center justify-center">
          <div className="relative flex items-center justify-center w-[264px] sm:w-[272px] py-8">
            <div className="pointer-events-none absolute inset-2 rounded-full bg-gradient-to-b from-[#FAF8DF]/75 via-[#F6F5DA]/60 to-transparent blur-md" />

            <svg
              aria-hidden="true"
              viewBox="0 0 272 200"
              className="pointer-events-none absolute inset-0 h-full w-full text-[#153D23] z-10"
            >
              {/* Top smooth tapered crescent arrow aligned directly over Bowl -> Bottle */}
              <path
                d="M 88 28 C 114 7, 145 6, 169 16.5 L 168.5 9 C 168.8 7.3, 170.5 6.9, 172 8.2 L 187.5 25.5 C 188.8 27, 187.8 28.4, 185.8 28.2 L 161.5 26.8 C 159.8 26.6, 159.3 25, 160.8 24.1 L 166.5 21.8 C 143 11.8, 114 13.5, 90.2 30.2 C 88.5 31.2, 86.8 29.2, 88 28 Z"
                fill="currentColor"
              />
              {/* Bottom 180-deg symmetric tapered crescent arrow aligned directly under Bottle -> Bowl */}
              <path
                d="M 184 172 C 158 193, 127 194, 103 183.5 L 103.5 191 C 103.2 192.7, 101.5 193.1, 100 191.8 L 84.5 174.5 C 83.2 173, 84.2 171.6, 86.2 171.8 L 110.5 173.2 C 112.2 173.4, 112.7 175, 111.2 175.9 L 105.5 178.2 C 129 188.2, 158 186.5, 181.8 169.8 C 183.5 168.8, 185.2 170.8, 184 172 Z"
                fill="currentColor"
              />
            </svg>

            <img
              src={ESHOP_IMAGES.barterCenterBundle}
              alt="Ayurvedic Tulsi herbal bowl, golden oil carafe, and seeds"
              className="relative z-0 h-[120px] sm:h-[128px] w-auto object-contain drop-shadow-[0_6px_12px_rgba(32,58,28,0.14)] select-none"
            />
          </div>
        </div>

        <div className="flex items-center justify-between gap-2 lg:gap-4 min-w-0">
          <div className="space-y-2.5 shrink-0">
            <h3 className="font-serif text-base sm:text-lg font-bold text-[#14351F] whitespace-nowrap">
              What Do You Want?
            </h3>
            <ul className="space-y-2 text-xs font-semibold text-[#213B29]">
              {[
                "Exchange Your Products",
                "Get What You Need",
                "No Cash, No Hassle",
              ].map((line) => (
                <li
                  key={line}
                  className="flex items-center gap-2 whitespace-nowrap"
                >
                  <span className="inline-flex h-4 w-4 items-center justify-center rounded-full bg-[#4F843F] text-white shrink-0 shadow-sm">
                    <Check
                      aria-hidden="true"
                      className="h-2.5 w-2.5 stroke-[3]"
                    />
                  </span>
                  <span>{line}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="hidden sm:flex items-end justify-end self-end translate-y-4 sm:translate-y-5 -mr-2 lg:-mr-4 pointer-events-none select-none">
            <img
              src={ESHOP_IMAGES.barterSackBundle}
              alt="Botanical harvest burlap sack, golden oil bottle, herb bowl, and seeds"
              className="h-32 md:h-[142px] lg:h-[162px] w-auto max-w-[180px] object-contain object-bottom drop-shadow-[0_6px_14px_rgba(24,48,20,0.18)]"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default function CommunityMarketDesk({
  store,
  onOpenAddListing,
  onOpenEditListing,
  onInspectListing,
  onOpenRejectListing,
}) {
  const {
    state,
    currentUser,
    currentRole,
    isVerifierAdmin,
    switchRoleQuick,
    decideListingByAdmin,
    decideBarterOffer,
    completeBarterSettlement,
  } = store;

  const [settlingCtx, setSettlingCtx] = useState(null);

  const pendingVerificationItems = state.listings.filter(
    (item) => item.status === "pending",
  );
  const rejectedItems = state.listings.filter(
    (item) => item.status === "rejected",
  );
  const mySubmittedItems = currentUser
    ? state.listings.filter((item) => item.ownerId === currentUser.id)
    : [];
  const myIncomingOffers = currentUser
    ? state.barterOffers.filter((o) => o.targetOwnerId === currentUser.id)
    : [];
  const mySentOffers = currentUser
    ? state.barterOffers.filter((o) => o.proposerUserId === currentUser.id)
    : [];

  return (
    <section
      id="v4-community-desk"
      className="scroll-mt-24 space-y-5 rounded-2xl border border-[#E5DBC8] bg-[#FFFDF9] p-4 sm:p-6 shadow-[0_6px_22px_rgba(35,28,16,0.04)]"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#ECE2D0] pb-4">
        <div className="space-y-0.5">
          <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#7B1B28]">
            Community Trade, Admin Verification &amp; Offers Desk
          </p>
          <div className="flex items-center gap-2 text-xs text-[#2B372D]">
            <UserCheck
              aria-hidden="true"
              className="h-4 w-4 text-[#1D4E2F] shrink-0"
            />
            <span>
              Active Account:{" "}
              <strong className="text-[#1D2D21]">
                {currentUser
                  ? `${currentUser.name} (${currentRole})`
                  : "Guest Buyer Preview"}
              </strong>
            </span>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {ROLE_SWITCH_OPTIONS.map((r) => {
            const isActive =
              (r.id === "guest" && !currentUser) || currentRole === r.id;
            return (
              <button
                key={r.id}
                type="button"
                onClick={() => switchRoleQuick(r.id)}
                className={`rounded-full px-3 py-1.5 text-[11px] font-bold transition-colors cursor-pointer ${
                  isActive
                    ? "bg-gradient-to-r from-[#871B2A] to-[#6B1320] text-white shadow-sm"
                    : "border border-[#E2D6C1] bg-[#FAF6EE] text-[#2A372D] hover:border-[#7B1B28]/50"
                }`}
              >
                {r.label}
              </button>
            );
          })}
        </div>
      </div>

      {isVerifierAdmin && (
        <div className="rounded-2xl border border-[#D4B882] bg-[#FAF5E8] p-4 sm:p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#1D4E2F] px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-white">
                <ShieldCheck aria-hidden="true" className="h-3.5 w-3.5" />
                <span>Admin Quality Verification Queue</span>
              </span>
              <h3 className="mt-1.5 font-serif text-lg font-bold text-[#1E3326]">
                Pending Verification ({pendingVerificationItems.length})
              </h3>
            </div>
            <span className="rounded-full border border-[#D4B882] bg-white px-3 py-1 text-[11px] font-bold text-[#7A5628]">
              {rejectedItems.length} Returned for Revision
            </span>
          </div>

          {pendingVerificationItems.length === 0 ? (
            <p className="rounded-xl border border-[#ECE2D0] bg-white p-4 text-center text-xs text-[#4F5A51]">
              All submitted items have been reviewed. Switch to Seller or add a
              new product to queue a listing for Admin verification.
            </p>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {pendingVerificationItems.map((item) => (
                <div
                  key={item.id}
                  className="rounded-xl border border-[#D4B882] bg-white p-4 flex flex-col justify-between gap-3 shadow-sm"
                >
                  <div className="flex items-start gap-3">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="h-16 w-16 rounded-lg object-cover border border-[#ECE2D0] shrink-0"
                    />
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap gap-1.5">
                        <span className="rounded-full bg-[#FAF5E8] border border-[#D4B882] px-2 py-0.5 text-[9px] font-bold uppercase text-[#7A5628]">
                          Pending Review
                        </span>
                        <span className="rounded-full bg-[#E7F2E9] px-2 py-0.5 text-[9px] font-bold text-[#1D4E2F]">
                          {item.tradeType || "Sell or Barter"}
                        </span>
                      </div>
                      <h4 className="mt-1 font-serif text-sm sm:text-base font-bold text-[#1D2D21]">
                        {item.title}
                      </h4>
                      <p className="text-[11px] text-[#5B5246]">
                        Seller: <strong>{item.sellerName}</strong> · ₹
                        {Number(item.price || 0).toLocaleString("en-IN")} ·{" "}
                        {item.originLocation}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-[#ECE2D0]">
                    <button
                      type="button"
                      onClick={() => onInspectListing(item)}
                      className="inline-flex items-center gap-1 rounded-lg border border-[#E2D6C1] bg-[#FAF6EE] px-3 py-1.5 text-[11px] font-bold text-[#2A372D] hover:bg-[#EFE7D8] cursor-pointer"
                    >
                      <Eye aria-hidden="true" className="h-3.5 w-3.5" />
                      <span>Inspect Spec</span>
                    </button>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => onOpenRejectListing(item)}
                        className="inline-flex items-center gap-1 rounded-lg border border-[#7B1B28]/30 bg-[#FAF2E8] px-3 py-1.5 text-[11px] font-bold text-[#7B1B28] hover:bg-[#F3E2D0] cursor-pointer"
                      >
                        <XCircle aria-hidden="true" className="h-3.5 w-3.5" />
                        <span>Reject</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => decideListingByAdmin(item.id, "approved")}
                        className="inline-flex items-center gap-1 rounded-lg bg-[#1D4E2F] px-3.5 py-1.5 text-[11px] font-bold text-white hover:bg-[#143922] cursor-pointer"
                      >
                        <CheckCircle2
                          aria-hidden="true"
                          className="h-3.5 w-3.5"
                        />
                        <span>Approve Live</span>
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {currentUser && (
        <div id="v4-seller-tracker" className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 className="font-serif text-base sm:text-lg font-bold text-[#1E3326]">
                My Submitted Listings ({mySubmittedItems.length})
              </h3>
              <p className="text-[11px] text-[#5B5246]">
                Items submitted by {currentUser.name} and their current
                verification status.
              </p>
            </div>
            <button
              type="button"
              onClick={onOpenAddListing}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#1D4E2F] px-3.5 py-2 text-xs font-bold text-white hover:bg-[#153C23] transition-colors cursor-pointer"
            >
              <PlusCircle aria-hidden="true" className="h-3.5 w-3.5" />
              <span>Add Listing</span>
            </button>
          </div>

          {mySubmittedItems.length === 0 ? (
            <p className="rounded-xl border border-[#ECE2D0] bg-[#FAF6EE] p-4 text-xs text-[#5B5246]">
              No listings submitted yet under this profile. Click{" "}
              <strong>Add Listing</strong> to submit a product or harvest.
            </p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
              {mySubmittedItems.map((item) => (
                <div
                  key={item.id}
                  className="rounded-xl border border-[#E2D6C1] bg-[#FAF6EE] p-3.5 flex flex-col justify-between gap-2.5"
                >
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between gap-2">
                      {item.status === "approved" && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-[#E7F2E9] px-2 py-0.5 text-[9px] font-bold uppercase text-[#1D4E2F]">
                          <BadgeCheck aria-hidden="true" className="h-3 w-3" />
                          <span>Verified Live</span>
                        </span>
                      )}
                      {item.status === "pending" && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-[#FAF5E8] border border-[#D4B882] px-2 py-0.5 text-[9px] font-bold uppercase text-[#7A5628]">
                          <Clock aria-hidden="true" className="h-3 w-3" />
                          <span>Pending Admin</span>
                        </span>
                      )}
                      {item.status === "rejected" && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-[#7B1B28] px-2 py-0.5 text-[9px] font-bold uppercase text-white">
                          <AlertCircle aria-hidden="true" className="h-3 w-3" />
                          <span>Returned</span>
                        </span>
                      )}
                      <span className="text-xs font-bold text-[#7B1B28]">
                        ₹{Number(item.price || 0).toLocaleString("en-IN")}
                      </span>
                    </div>
                    <h4 className="font-serif text-sm font-bold text-[#1D2D21]">
                      {item.title}
                    </h4>
                    <p className="text-[11px] text-[#5B5246]">
                      {item.tradeType} · {item.quantityLabel}
                    </p>
                    {item.status === "rejected" && item.rejectionReason && (
                      <p className="rounded-lg bg-white border border-[#7B1B28]/25 p-2 text-[11px] text-[#1D2D21]">
                        <strong>Feedback:</strong> {item.rejectionReason}
                      </p>
                    )}
                  </div>

                  <div className="pt-2 border-t border-[#E2D6C1] flex items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => onInspectListing(item)}
                      className="inline-flex items-center gap-1 text-[11px] font-bold text-[#1D4E2F] hover:underline cursor-pointer"
                    >
                      <Eye aria-hidden="true" className="h-3.5 w-3.5" />
                      <span>Inspect</span>
                    </button>
                    {item.status === "rejected" && (
                      <button
                        type="button"
                        onClick={() => onOpenEditListing(item)}
                        className="inline-flex items-center gap-1 rounded-lg bg-[#7B1B28] px-3 py-1 text-[11px] font-bold text-white hover:brightness-110 cursor-pointer"
                      >
                        <Edit3 aria-hidden="true" className="h-3 w-3" />
                        <span>Edit &amp; Resubmit</span>
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {currentUser &&
        (myIncomingOffers.length > 0 || mySentOffers.length > 0) && (
          <div id="v4-barter-desk" className="space-y-3 pt-2 border-t border-[#ECE2D0]">
            <h3 className="font-serif text-base sm:text-lg font-bold text-[#1E3326]">
              Live Exchange Proposals ({myIncomingOffers.length} Incoming ·{" "}
              {mySentOffers.length} Sent)
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
              {myIncomingOffers.map((offer) => (
                <BarterOfferSummaryCard
                  key={offer.id}
                  offer={offer}
                  direction="incoming"
                  onDecide={decideBarterOffer}
                  onOpenBalancePay={(targetOffer, roleMode) =>
                    setSettlingCtx({ offer: targetOffer, roleMode })
                  }
                />
              ))}

              {mySentOffers.map((offer) => (
                <BarterOfferSummaryCard
                  key={offer.id}
                  offer={offer}
                  direction="sent"
                  onOpenBalancePay={(targetOffer, roleMode) =>
                    setSettlingCtx({ offer: targetOffer, roleMode })
                  }
                />
              ))}
            </div>
          </div>
        )}

      <BarterBalancePaymentModal
        key={settlingCtx?.offer?.id || "closed-balance-pay"}
        offer={settlingCtx?.offer || null}
        roleMode={settlingCtx?.roleMode || "seller"}
        onClose={() => setSettlingCtx(null)}
        onConfirmPayment={completeBarterSettlement}
      />
    </section>
  );
}

function BarterOfferSummaryCard({
  offer,
  direction,
  onDecide,
  onOpenBalancePay,
}) {
  const isIncoming = direction === "incoming";
  const settlementAmt = Number(offer.settlementAmount) || 0;
  const isPaid =
    offer.settlementPaymentStatus === "paid" ||
    offer.settlementPaymentStatus === "paid_in_escrow";
  const sellerOwesOnline =
    offer.settlementDirection === "seller_pays_online" && settlementAmt > 0;
  const proposerOwesOnline =
    offer.settlementDirection === "proposer_pays_online" && settlementAmt > 0;

  return (
    <div
      className={`rounded-xl border p-4 space-y-2.5 ${
        isIncoming
          ? "border-[#D4B882] bg-[#FAF5E8]"
          : "border-[#E2D6C1] bg-[#FAF6EE]"
      }`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span
          className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase ${
            isIncoming ? "bg-[#1D4E2F] text-white" : "bg-[#E7F2E9] text-[#1D4E2F]"
          }`}
        >
          {isIncoming ? "Incoming" : "Sent Proposal"} · {offer.status}
        </span>
        <span className="text-[11px] font-semibold text-[#7A5628]">
          {isIncoming
            ? `From ${offer.proposerName}`
            : offer.proposedDate || "Scheduled"}
        </span>
      </div>

      <div className="flex items-start gap-3">
        {offer.offeredImageUrl && (
          <img
            src={offer.offeredImageUrl}
            alt={offer.offeredItem}
            className="h-14 w-14 rounded-lg object-cover border border-[#E2D6C1] shrink-0"
          />
        )}
        <div className="min-w-0 flex-1 space-y-0.5">
          <h4 className="font-serif text-sm font-bold text-[#1D2D21] truncate">
            {isIncoming ? `For: ${offer.listingTitle}` : `Target: ${offer.listingTitle}`}
          </h4>
          <p className="text-xs text-[#2B372D]">
            <strong>{isIncoming ? "Offered" : "Your Offer"}:</strong>{" "}
            {offer.offeredItem} ({offer.offeredQuantity || "Standard"} · Est. ₹
            {Number(offer.estimatedValue || 0).toLocaleString("en-IN")})
          </p>
          {(offer.offeredCondition || offer.offeredShelfLife) && (
            <p className="text-[11px] text-[#5B5246]">
              {[offer.offeredCondition, offer.offeredShelfLife]
                .filter(Boolean)
                .join(" · ")}
            </p>
          )}
          {Array.isArray(offer.offeredProducts) &&
            offer.offeredProducts.length > 1 && (
              <div className="pt-1 flex flex-wrap gap-1.5">
                {offer.offeredProducts.map((prod, idx) => (
                  <span
                    key={`${offer.id}-prod-${idx}`}
                    className="rounded-md border border-[#E2D6C1] bg-white px-2 py-0.5 text-[10px] font-semibold text-[#1D3124]"
                  >
                    {idx + 1}. {prod.title} (₹
                    {Number(prod.estimatedValue || 0).toLocaleString("en-IN")})
                  </span>
                ))}
              </div>
            )}
        </div>
      </div>

      {(sellerOwesOnline || proposerOwesOnline) && (
        <div
          className={`rounded-xl border px-3 py-2 text-[11px] font-semibold flex flex-wrap items-center justify-between gap-2 ${
            isPaid
              ? "border-[#DCE6CB] bg-[#EFF4E4] text-[#1E562E]"
              : "border-[#C9A45C] bg-white text-[#7B1B28]"
          }`}
        >
          <span className="inline-flex items-center gap-1.5">
            <CreditCard aria-hidden="true" className="h-3.5 w-3.5 shrink-0" />
            {isPaid ? (
              <span>
                Online Balance Settled: ₹{settlementAmt.toLocaleString("en-IN")}{" "}
                ({offer.settlementPaymentMethod}
                {offer.settlementTransactionId
                  ? ` · ${offer.settlementTransactionId}`
                  : ""}
                )
              </span>
            ) : sellerOwesOnline ? (
              <span>
                Balance Requested: Owner pays ₹
                {settlementAmt.toLocaleString("en-IN")} online to balance higher
                item value
              </span>
            ) : (
              <span>
                Remaining Due: Proposer owes ₹
                {settlementAmt.toLocaleString("en-IN")} online
              </span>
            )}
          </span>

          {!isPaid && !isIncoming && proposerOwesOnline && offer.status !== "declined" && (
            <button
              type="button"
              onClick={() => onOpenBalancePay?.(offer, "proposer")}
              className="rounded-lg bg-gradient-to-r from-[#871B2A] to-[#6B1320] px-3 py-1 text-[11px] font-bold text-white hover:brightness-110 cursor-pointer"
            >
              Pay ₹{settlementAmt.toLocaleString("en-IN")} Online Now
            </button>
          )}
        </div>
      )}

      {offer.bonusItemsNote && (
        <p className="rounded-lg bg-white border border-[#E2D6C1] px-2.5 py-1.5 text-[11px] text-[#1D4E2F]">
          <strong>Balance Items Note:</strong> {offer.bonusItemsNote}
        </p>
      )}

      {(offer.proofPhotoUrl || offer.supportingProofUrl || offer.pickupCity) && (
        <div className="flex flex-wrap items-center gap-2 text-[10px]">
          {offer.proofPhotoUrl && (
            <span className="inline-flex items-center gap-1 rounded-full bg-[#DCEBD2] px-2 py-0.5 font-bold text-[#1E562E]">
              <ShieldCheck aria-hidden="true" className="h-3 w-3" />
              <span>
                Possession Proof{" "}
                {offer.verificationCode ? `(${offer.verificationCode})` : ""}
              </span>
            </span>
          )}
          {offer.supportingProofUrl && (
            <span className="inline-flex items-center gap-1 rounded-full bg-white border border-[#E2D6C1] px-2 py-0.5 font-bold text-[#2A372D]">
              {offer.supportingProofType || "Supporting Proof Attached"}
            </span>
          )}
          {offer.hasDisclosedFlaws && (
            <span className="inline-flex items-center gap-1 rounded-full bg-[#FAF0E6] border border-[#7B1B28]/30 px-2 py-0.5 font-bold text-[#7B1B28]">
              Disclosed Note: {offer.flawDetails}
            </span>
          )}
          {offer.pickupCity && (
            <span className="text-[#5B5246] font-medium">
              Dispatch: {offer.pickupCity}
              {offer.pickupPinCode ? ` (${offer.pickupPinCode})` : ""} ·{" "}
              {offer.fulfillmentMode}
            </span>
          )}
        </div>
      )}

      {offer.proofPhotoUrl && (
        <div className="flex items-center gap-2 pt-0.5">
          <img
            src={offer.proofPhotoUrl}
            alt="Possession verification proof"
            className="h-11 w-14 rounded-md object-cover border border-[#C9A45C]"
          />
          {offer.supportingProofUrl && (
            <img
              src={offer.supportingProofUrl}
              alt={offer.supportingProofType || "Supporting document"}
              className="h-11 w-14 rounded-md object-cover border border-[#E2D6C1]"
            />
          )}
        </div>
      )}

      <p className="text-[11px] text-[#5B5246]">{offer.message}</p>

      {isIncoming && offer.status === "pending" && onDecide && (
        <div className="flex flex-wrap gap-2 pt-2 border-t border-[#E2D6C1]">
          {sellerOwesOnline && !isPaid ? (
            <button
              type="button"
              onClick={() => onOpenBalancePay?.(offer, "seller")}
              className="inline-flex items-center gap-1.5 rounded-lg bg-gradient-to-r from-[#871B2A] to-[#6B1320] px-3.5 py-1.5 text-xs font-bold text-white hover:brightness-110 cursor-pointer"
            >
              <CreditCard aria-hidden="true" className="h-3.5 w-3.5" />
              <span>
                Pay ₹{settlementAmt.toLocaleString("en-IN")} Online &amp; Accept
              </span>
            </button>
          ) : (
            <button
              type="button"
              onClick={() => onDecide(offer.id, "accepted")}
              className="rounded-lg bg-[#1D4E2F] px-3.5 py-1.5 text-xs font-bold text-white hover:bg-[#143922] cursor-pointer"
            >
              Accept Exchange
            </button>
          )}
          <button
            type="button"
            onClick={() => onDecide(offer.id, "declined")}
            className="rounded-lg border border-[#7B1B28]/35 bg-white px-3.5 py-1.5 text-xs font-bold text-[#7B1B28] hover:bg-[#FAF2E8] cursor-pointer"
          >
            Decline
          </button>
        </div>
      )}
    </div>
  );
}
