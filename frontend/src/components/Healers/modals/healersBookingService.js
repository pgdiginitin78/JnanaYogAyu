import openRazorpayPayment from "../../../services/razorpay";
import { saveUserBooking } from "../../../hooks/useUserBookings";

export const HEALERS_FLOW_CONTRACTS = {
  healos: {
    flowType: "healos_setup",
    endpointHint: "/api/v1/partners/healos-onboarding",
    tables: ["partners", "partner_locations", "payment_orders"],
    paymentMode: "razorpay_order_required",
  },
  membership: {
    flowType: "globalayurx_life_membership",
    endpointHint: "/api/v1/memberships/apply",
    tables: ["membership_applications", "user_memberships", "practitioners"],
    paymentMode: "razorpay_order_required",
  },
  gathering: {
    flowType: "globalayurx_gathering_rsvp",
    endpointHint: "/api/v1/enquiries",
    tables: ["enquiries", "notification_logs"],
    paymentMode: "free_bypass",
  },
  immersion: {
    flowType: "swagrama_immersion_booking",
    endpointHint: "/api/v1/bookings",
    tables: ["bookings", "facility_inventory", "payment_orders"],
    paymentMode: "razorpay_with_server_discount_check",
  },
  community: {
    flowType: "community_activity_booking",
    endpointHint: "/api/v1/bookings",
    tables: ["bookings", "payment_orders"],
    paymentMode: "razorpay_order_required",
  },
};

export function formatIsoDate(dateVal) {
  if (!dateVal) return "";
  try {
    const d = new Date(dateVal);
    if (Number.isNaN(d.getTime())) return String(dateVal);
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  } catch {
    return String(dateVal);
  }
}

async function tryPersistToBackend(endpointHint, payload) {
  const baseUrl = import.meta.env.VITE_API_BASE_URL;
  if (!baseUrl) {
    return { synced: false, mode: "frontend_ready_payload" };
  }
  try {
    const cleanBase = String(baseUrl).replace(/\/$/, "");
    const res = await fetch(`${cleanBase}${endpointHint}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    if (!res.ok) {
      return { synced: false, mode: "backend_pending_endpoint" };
    }
    const data = await res.json();
    return { synced: true, mode: "api_persisted", serverData: data };
  } catch {
    return { synced: false, mode: "backend_unreachable" };
  }
}

export async function submitHealersFlow({
  flowKey,
  referencePrefix,
  amount = 0,
  paymentTitle,
  paymentDescription,
  applicant,
  domainPayload,
  razorpayNotes = {},
  onComplete,
  onStartPayment,
  onEndPayment,
  onPaymentFailure,
}) {
  const contract = HEALERS_FLOW_CONTRACTS[flowKey];
  const fullName = [applicant.firstName, applicant.lastName]
    .filter(Boolean)
    .join(" ");

  const buildResult = async (paymentRef, razorpayData = null) => {
    const referenceId = `${referencePrefix}-${Math.floor(100000 + Math.random() * 900000)}`;
    const normalizedPayload = {
      flowType: contract.flowType,
      endpointHint: contract.endpointHint,
      targetTables: contract.tables,
      clientSubmittedAt: new Date().toISOString(),
      referenceId,
      applicant: {
        ...applicant,
        fullName,
      },
      domainPayload,
      payment: {
        currency: "INR",
        amount: Number(amount),
        status: Number(amount) > 0 ? "CLIENT_CAPTURED" : "COMPLIMENTARY",
        paymentRef,
        razorpayOrderId: razorpayData?.orderId || null,
        razorpaySignature: razorpayData?.signature || null,
      },
    };

    const syncResult = await tryPersistToBackend(
      contract.endpointHint,
      normalizedPayload,
    );

    saveUserBooking({
      flowKey,
      referenceId,
      title: paymentTitle || paymentDescription || "JYA Wellness Booking",
      subtitle: paymentDescription || fullName,
      personName: fullName,
      doctorName:
        domainPayload?.doctorName ||
        domainPayload?.practitioner ||
        domainPayload?.preferredVaidya ||
        "JYA Vaidya Team",
      dateLabel:
        domainPayload?.preferredDate ||
        domainPayload?.checkInDate ||
        new Date().toISOString().slice(0, 10),
      location: applicant?.city || "SwaGrama Sanctuary, Pune",
      amountPaid: Number(amount),
      paymentRef,
      details: domainPayload || {},
    });

    onComplete({
      referenceId,
      paymentRef,
      applicantName: fullName,
      amountPaid: Number(amount),
      syncResult,
      normalizedPayload,
    });
  };

  if (Number(amount) <= 0) {
    await buildResult("Complimentary Pass (₹0)");
    return;
  }

  onStartPayment?.();
  await openRazorpayPayment({
    amount: Number(amount),
    name: paymentTitle,
    description: paymentDescription,
    prefill: {
      name: fullName,
      email: applicant.email,
      contact: applicant.mobile,
    },
    notes: {
      flowType: contract.flowType,
      endpointHint: contract.endpointHint,
      ...razorpayNotes,
    },
    onSuccess: async (response) => {
      const paymentRef =
        response?.paymentId ||
        response?.razorpay_payment_id ||
        "Confirmed Online";
      onEndPayment?.();
      await buildResult(paymentRef, response);
    },
    onFailure: (failure) => {
      onEndPayment?.();
      onPaymentFailure?.(failure);
    },
  });
}
