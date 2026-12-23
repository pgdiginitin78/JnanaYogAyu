import {
  CheckCircle2,
  Clock,
  CreditCard,
  XCircle,
} from "lucide-react";
import EShopModalShell from "../EShop/EShopModalShell";

export function StatusPill({ status }) {
  const s = String(status || "").toLowerCase();
  if (
    s === "approved" ||
    s === "accepted" ||
    s === "confirmed" ||
    s === "active"
  ) {
    return (
      <span className="inline-flex items-center gap-1 rounded-full bg-[#DCEBD2] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#1E562E]">
        <CheckCircle2 aria-hidden="true" className="h-3 w-3" />
        <span>
          {s === "accepted"
            ? "Accepted"
            : s === "confirmed"
              ? "Confirmed"
              : s === "active"
                ? "Active"
                : "Approved & Live"}
        </span>
      </span>
    );
  }
  if (s === "rejected" || s === "declined") {
    return (
      <span className="inline-flex items-center gap-1 rounded-full bg-[#FBEAE8] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#7B1B28]">
        <XCircle aria-hidden="true" className="h-3 w-3" />
        <span>{s === "declined" ? "Declined" : "Needs Edit"}</span>
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1 rounded-full bg-[#FAF5E8] border border-[#D4B882] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#7A5628]">
      <Clock aria-hidden="true" className="h-3 w-3" />
      <span>
        {s === "pending"
          ? "Pending Review"
          : s === "upcoming"
            ? "Upcoming"
            : status}
      </span>
    </span>
  );
}

export function ProposalCard({
  offer,
  direction,
  isAdmin = false,
  onInspect,
  onAccept,
  onDecline,
  onSettle,
}) {
  const isIncoming = direction === "incoming";
  const ownerLabel = offer.targetOwnerName || "Listing Owner";
  const bundle = offer.offeredProducts?.length
    ? offer.offeredProducts
    : [
        {
          title: offer.offeredItem,
          quantity: offer.offeredQuantity,
          estimatedValue: offer.estimatedValue,
          condition: offer.offeredCondition,
          offeredImageUrl: offer.offeredImageUrl,
        },
      ];
  const settlementAmount = Number(offer.settlementAmount) || 0;
  const isPaidEscrow = offer.settlementPaymentStatus === "paid_in_escrow";
  const sellerNeedsToPay =
    offer.settlementDirection === "seller_pays_online" && settlementAmount > 0;
  const proposerNeedsToPay =
    offer.settlementDirection === "proposer_pays_online" &&
    settlementAmount > 0;

  return (
    <div className="rounded-xl border border-[#E5DBC8] bg-[#FFFDF9] p-3 space-y-2.5">
      <div className="flex items-start justify-between gap-2.5">
        <div className="flex items-start gap-2.5 min-w-0">
          {bundle[0]?.offeredImageUrl && (
            <img
              src={bundle[0].offeredImageUrl}
              alt={bundle[0].title}
              className="h-12 w-12 rounded-lg object-cover border border-[#E5DBC8] shrink-0"
            />
          )}
          <div className="min-w-0">
            <p className="font-serif text-sm font-bold text-[#14351F] truncate">
              Swap: {offer.listingTitle}
            </p>
            <p className="text-[11px] text-[#5A5349] truncate">
              {isAdmin
                ? `By: ${offer.proposerName} -> ${ownerLabel}`
                : isIncoming
                  ? `From: ${offer.proposerName}`
                  : `To: ${ownerLabel}`}
            </p>
            <p className="text-[11px] font-bold text-[#7B1B28]">
              Value: ₹
              {Number(offer.estimatedValue || 0).toLocaleString("en-IN")}
            </p>
          </div>
        </div>
        <StatusPill status={offer.status} />
      </div>

      {(sellerNeedsToPay || proposerNeedsToPay) && (
        <div className="rounded-lg border border-[#DCE6CB] bg-[#EFF4E4] px-2.5 py-1.5 flex items-center justify-between text-[11px]">
          <span className="font-semibold text-[#14351F]">
            {sellerNeedsToPay
              ? `Owner pays ₹${settlementAmount.toLocaleString("en-IN")} online`
              : `Proposer pays ₹${settlementAmount.toLocaleString("en-IN")} online`}
          </span>
          <span className="font-bold text-[#1D4E2F]">
            {isPaidEscrow ? "Paid" : "Pending"}
          </span>
        </div>
      )}

      <div className="flex flex-wrap items-center gap-2 pt-1">
        <button
          type="button"
          onClick={() => onInspect(offer)}
          className="rounded-full border border-[#0F3D26]/25 bg-white px-3 py-1 text-[11px] font-bold text-[#14351F] hover:bg-[#FAF6EE] cursor-pointer"
        >
          View Full Details
        </button>
        {!isAdmin && offer.status === "pending" && isIncoming && (
          <>
            {sellerNeedsToPay && !isPaidEscrow ? (
              <button
                type="button"
                onClick={() => onSettle({ offer, roleMode: "seller" })}
                className="inline-flex items-center gap-1 rounded-full bg-[#153D23] px-3 py-1 text-[11px] font-bold text-white cursor-pointer"
              >
                <CreditCard aria-hidden="true" className="h-3 w-3" />
                <span>
                  Pay ₹{settlementAmount.toLocaleString("en-IN")} &amp; Accept
                </span>
              </button>
            ) : (
              <button
                type="button"
                onClick={() => onAccept(offer.id)}
                className="rounded-full bg-[#153D23] px-3 py-1 text-[11px] font-bold text-white cursor-pointer"
              >
                Approve
              </button>
            )}
            <button
              type="button"
              onClick={() => onDecline(offer.id)}
              className="rounded-full border border-[#7B1B28]/30 bg-white px-3 py-1 text-[11px] font-bold text-[#7B1B28] cursor-pointer"
            >
              Decline
            </button>
          </>
        )}
        {!isAdmin &&
          offer.status === "pending" &&
          !isIncoming &&
          proposerNeedsToPay &&
          !isPaidEscrow && (
            <button
              type="button"
              onClick={() => onSettle({ offer, roleMode: "proposer" })}
              className="inline-flex items-center gap-1 rounded-full bg-[#7B1B28] px-3 py-1 text-[11px] font-bold text-white cursor-pointer"
            >
              <CreditCard aria-hidden="true" className="h-3 w-3" />
              <span>
                Pay ₹{settlementAmount.toLocaleString("en-IN")} Now
              </span>
            </button>
          )}
      </div>
    </div>
  );
}

export function ProposalDetailModal({ offer, onClose }) {
  if (!offer) return null;
  const bundle = offer.offeredProducts?.length
    ? offer.offeredProducts
    : [
        {
          title: offer.offeredItem,
          quantity: offer.offeredQuantity,
          estimatedValue: offer.estimatedValue,
          condition: offer.offeredCondition,
          purityStandard: offer.purityStandard,
          batchDate: offer.offeredBatchDate,
          shelfLife: offer.offeredShelfLife,
          offeredImageUrl: offer.offeredImageUrl,
          proofPhotoUrl: offer.proofPhotoUrl,
          supportingProofUrl: offer.supportingProofUrl,
        },
      ];

  return (
    <EShopModalShell
      open={Boolean(offer)}
      onClose={onClose}
      badge={`Proposal ID: ${offer.id}`}
      title={`Exchange Proposal Details — ${offer.listingTitle}`}
      subtitle={`Verification Code: ${offer.verificationCode || "N/A"} · Submitted ${offer.createdAt || "Recently"}`}
      maxWidthClass="3xl"
    >
      <div className="space-y-4 text-xs text-[#1D2D21]">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 rounded-2xl border border-[#DCE6CB] bg-[#EFF4E4] p-4">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-wider text-[#2E6A3C]">
              Target Product Requested
            </p>
            <p className="font-serif text-base font-bold text-[#14351F] mt-0.5">
              {offer.listingTitle}
            </p>
            <p className="font-semibold text-[#7B1B28]">
              Target Value: ₹
              {Number(offer.targetValue || 0).toLocaleString("en-IN")} · Owner:{" "}
              {offer.targetOwnerName || "Listing Owner"}
            </p>
          </div>
          <div>
            <p className="text-[10px] font-bold uppercase tracking-wider text-[#2E6A3C]">
              Total Offered Value &amp; Balance
            </p>
            <p className="font-serif text-base font-bold text-[#14351F] mt-0.5">
              ₹{Number(offer.estimatedValue || 0).toLocaleString("en-IN")} (
              {bundle.length} {bundle.length === 1 ? "Product" : "Products"})
            </p>
            <p className="font-semibold text-[#1D4E2F]">
              {offer.settlementDirection === "equal"
                ? "Equal Value Match (₹0 Balance)"
                : offer.settlementDirection === "proposer_pays_online"
                  ? `Proposer pays ₹${Number(offer.settlementAmount || 0).toLocaleString("en-IN")} online (${offer.settlementPaymentStatus === "paid_in_escrow" ? `Paid · ${offer.settlementTransactionId}` : "Pending"})`
                  : `Owner requested to pay ₹${Number(offer.settlementAmount || 0).toLocaleString("en-IN")} online (${offer.settlementPaymentStatus === "paid_in_escrow" ? `Paid · ${offer.settlementTransactionId}` : "Pending"})`}
            </p>
          </div>
        </div>

        <div className="space-y-2.5">
          <p className="text-[11px] font-bold uppercase tracking-wider text-[#7A5628]">
            Offered Products &amp; Verification Proofs ({bundle.length})
          </p>
          {bundle.map((prod, idx) => (
            <div
              key={`modal-bundle-${idx}`}
              className="rounded-2xl border border-[#E5DBC8] bg-white p-3.5 space-y-2.5"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-start gap-3 min-w-0">
                  {prod.offeredImageUrl && (
                    <img
                      src={prod.offeredImageUrl}
                      alt={prod.title}
                      className="h-16 w-16 rounded-xl object-cover border border-[#E5DBC8] shrink-0"
                    />
                  )}
                  <div className="space-y-0.5 min-w-0">
                    <p className="font-serif text-sm font-bold text-[#14351F]">
                      {idx + 1}. {prod.title}
                    </p>
                    <p className="text-[11px] text-[#4E5A50]">
                      {prod.quantity} · {prod.condition}
                      {prod.purityStandard ? ` · ${prod.purityStandard}` : ""}
                    </p>
                    {(prod.batchDate || prod.shelfLife) && (
                      <p className="text-[11px] text-[#5A5349]">
                        Prep/Harvest: {prod.batchDate || "N/A"} · Shelf Life:{" "}
                        {prod.shelfLife || "N/A"}
                      </p>
                    )}
                    {prod.brandOrOrigin && (
                      <p className="text-[11px] text-[#7A5628]">
                        Source: {prod.brandOrOrigin}
                      </p>
                    )}
                    {prod.itemDescription && (
                      <p className="text-[11px] text-[#3B433B]">
                        {prod.itemDescription}
                      </p>
                    )}
                  </div>
                </div>
                <span className="font-bold text-sm text-[#7B1B28] shrink-0">
                  ₹{Number(prod.estimatedValue || 0).toLocaleString("en-IN")}
                </span>
              </div>

              {(prod.proofPhotoUrl || prod.supportingProofUrl) && (
                <div className="flex flex-wrap items-center gap-3 pt-2 border-t border-[#F1E8D8]">
                  {prod.proofPhotoUrl && (
                    <div className="flex items-center gap-2">
                      <img
                        src={prod.proofPhotoUrl}
                        alt="Possession proof"
                        className="h-12 w-14 rounded-lg object-cover border border-[#3C763D]"
                      />
                      <span className="text-[10px] font-bold text-[#2E6A3C]">
                        Live Possession Proof
                      </span>
                    </div>
                  )}
                  {prod.supportingProofUrl && (
                    <div className="flex items-center gap-2">
                      <img
                        src={prod.supportingProofUrl}
                        alt="Supporting proof"
                        className="h-12 w-14 rounded-lg object-cover border border-[#E5DBC8]"
                      />
                      <span className="text-[10px] font-bold text-[#7A5628]">
                        {prod.supportingProofType || "Supporting Proof"}
                      </span>
                    </div>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="rounded-2xl border border-[#E5DBC8] bg-[#FAF6EE] p-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div className="space-y-1">
            <p className="text-[10px] font-bold uppercase tracking-wider text-[#7A5628]">
              Pickup &amp; Handover Schedule
            </p>
            <p>
              <strong>Mode:</strong>{" "}
              {offer.fulfillmentMode || "Community Swap"}
            </p>
            <p>
              <strong>Location:</strong> {offer.pickupCity} (
              {offer.pickupPinCode})
            </p>
            <p>
              <strong>Date &amp; Slot:</strong>{" "}
              {offer.proposedDate || "Flexible"} ·{" "}
              {offer.preferredSlot || "Anytime"}
            </p>
          </div>
          <div className="space-y-1">
            <p className="text-[10px] font-bold uppercase tracking-wider text-[#7A5628]">
              Proposer Contact &amp; Notes
            </p>
            <p>
              <strong>Proposer:</strong> {offer.proposerName}
            </p>
            <p>
              <strong>Phone:</strong>{" "}
              {offer.contactPhone || "Provided on accept"}
            </p>
            <p>
              <strong>Message:</strong> {offer.message}
            </p>
          </div>
        </div>

        <div className="flex justify-end pt-1">
          <button
            type="button"
            onClick={onClose}
            className="min-h-[40px] rounded-full bg-[#153D23] px-6 py-2 text-xs font-bold text-white hover:bg-[#0F2E1A] cursor-pointer"
          >
            Close Details
          </button>
        </div>
      </div>
    </EShopModalShell>
  );
}

export function BookingDetailModal({ booking, onClose }) {
  if (!booking) return null;
  const detailEntries = Object.entries(booking.details || {}).filter(
    ([, val]) => val !== undefined && val !== null && String(val).trim() !== "",
  );

  return (
    <EShopModalShell
      open={Boolean(booking)}
      onClose={onClose}
      badge={`${booking.categoryLabel} · ${booking.id}`}
      title={booking.title}
      subtitle={booking.subtitle}
      maxWidthClass="2xl"
    >
      <div className="space-y-4 text-xs text-[#1D2D21]">
        <div className="rounded-2xl border border-[#DCE6CB] bg-[#EFF4E4] p-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-wider text-[#2E6A3C]">
              Schedule &amp; Location
            </p>
            <p className="font-bold text-sm text-[#14351F] mt-0.5">
              {booking.dateLabel}
            </p>
            <p className="text-[#4E5A50]">{booking.location}</p>
          </div>
          <div>
            <p className="text-[10px] font-bold uppercase tracking-wider text-[#2E6A3C]">
              Payment &amp; Status
            </p>
            <p className="font-bold text-sm text-[#7B1B28] mt-0.5">
              ₹{Number(booking.amountPaid || 0).toLocaleString("en-IN")} Paid
            </p>
            <p className="text-[#4E5A50]">Ref: {booking.paymentRef}</p>
          </div>
        </div>

        {detailEntries.length > 0 && (
          <div className="rounded-2xl border border-[#E5DBC8] bg-white p-4 space-y-2">
            <p className="text-[10px] font-bold uppercase tracking-wider text-[#7A5628]">
              Full Booking Details
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {detailEntries.map(([key, val]) => (
                <div
                  key={key}
                  className="rounded-xl border border-[#F1E8D8] bg-[#FAF6EE] px-3 py-2"
                >
                  <p className="text-[10px] font-bold uppercase text-[#7A5628]">
                    {key.replace(/([A-Z])/g, " $1")}
                  </p>
                  <p className="text-xs font-semibold text-[#14351F] break-words">
                    {typeof val === "object" ? JSON.stringify(val) : String(val)}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="min-h-[40px] rounded-full bg-[#153D23] px-6 py-2 text-xs font-bold text-white hover:bg-[#0F2E1A] cursor-pointer"
          >
            Close
          </button>
        </div>
      </div>
    </EShopModalShell>
  );
}
