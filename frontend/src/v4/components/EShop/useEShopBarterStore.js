import { useCallback, useEffect, useId, useRef, useState } from "react";
import {
  ESHOP_IMAGES,
  INITIAL_MARKETPLACE_LISTINGS,
  mapConditionGradeToFilter,
  mapFormCategoryToFilter,
} from "./eshopCatalogData";

const STORAGE_KEY = "jya_v4_eshop_marketplace_v2";
const STORE_SYNC_EVENT = "jya-eshop-store-sync";

const DEFAULT_USERS = [
  {
    id: "user-1",
    name: "Aarav Kulkarni",
    phone: "+91 98220 11223",
    email: "aarav@jnanayogayu.example",
    city: "Pune",
    role: "user",
    pinCode: "411038",
  },
  {
    id: "admin-1",
    name: "Dr. Meera Deshmukh",
    phone: "+91 98220 44556",
    email: "meera.vaidya@jnanayogayu.example",
    city: "Pune",
    role: "admin",
    pinCode: "411038",
  },
  {
    id: "super-1",
    name: "Swami Ananda (Super Admin)",
    phone: "+91 98220 99000",
    email: "superadmin@jnanayogayu.example",
    city: "Lavale, Pune",
    role: "super_admin",
    pinCode: "412115",
  },
];

function createInitialState() {
  return {
    currentUserId: "user-1",
    users: DEFAULT_USERS,
    listings: INITIAL_MARKETPLACE_LISTINGS,
    barterOffers: [
      {
        id: "bo-601",
        listingId: "barter-1",
        listingTitle: "Homegrown Organic Turmeric & Ginger Harvest",
        targetOwnerId: "user-1",
        proposerUserId: "admin-1",
        proposerName: "Dr. Meera Deshmukh",
        offeredItem: "2 kg Wild Multiflora Forest Honey",
        offeredCondition: "Freshly Harvested / First Press",
        offeredQuantity: "2 Glass Jars (1 kg each)",
        estimatedValue: 950,
        fulfillmentMode: "Swap at SwaGrama",
        proposedDate: "2026-11-26",
        pickupCity: "Pune",
        contactPhone: "+91 98220 44556",
        message:
          "Harvested cleanly from Sahyadri foothills; ready for barter exchange at SwaGrama pavilion.",
        status: "pending",
        createdAt: "2026-11-21T10:15:00.000Z",
      },
    ],
    wishlistIds: ["prod-herbal-powder"],
    cart: [],
    orders: [],
  };
}

function loadInitialState() {
  const initial = createInitialState();
  if (typeof window === "undefined") return initial;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return initial;
    const parsed = JSON.parse(raw);
    const savedListings = Array.isArray(parsed.listings) ? parsed.listings : [];
    const savedById = new Map(savedListings.map((item) => [item.id, item]));
    const seedById = new Map(initial.listings.map((item) => [item.id, item]));

    const mergedSeed = initial.listings.map((seedItem) => {
      const existing = savedById.get(seedItem.id);
      if (!existing) return seedItem;
      return {
        ...seedItem,
        ...existing,
        // Always keep live bundled Vite asset URL so cached localStorage hashes never 404
        image: seedItem.image,
        tagline: seedItem.tagline || existing.tagline,
        shortIntro: seedItem.shortIntro || existing.shortIntro,
        reviewsCount: seedItem.reviewsCount ?? existing.reviewsCount,
      };
    });

    const userSubmitted = savedListings
      .filter((item) => !seedById.has(item.id))
      .map((item) => ({
        ...item,
        image:
          item.image && String(item.image).startsWith("data:")
            ? item.image
            : ESHOP_IMAGES.prodHerbalPowder,
      }));

    const repairedCart = Array.isArray(parsed.cart)
      ? parsed.cart.map((c) => ({
          ...c,
          image: seedById.get(c.id)?.image || c.image || ESHOP_IMAGES.prodHerbalPowder,
        }))
      : initial.cart;

    return {
      ...initial,
      ...parsed,
      listings: [...userSubmitted, ...mergedSeed],
      cart: repairedCart,
    };
  } catch {
    return initial;
  }
}

export function useEShopCounts() {
  const [counts, setCounts] = useState(() => {
    const s = loadInitialState();
    return {
      cartCount: s.cart.reduce((sum, item) => sum + (Number(item.qty) || 0), 0),
      wishlistCount: s.wishlistIds.length,
    };
  });

  useEffect(() => {
    const refresh = () => {
      const s = loadInitialState();
      setCounts({
        cartCount: s.cart.reduce((sum, item) => sum + (Number(item.qty) || 0), 0),
        wishlistCount: s.wishlistIds.length,
      });
    };
    window.addEventListener(STORE_SYNC_EVENT, refresh);
    window.addEventListener("storage", refresh);
    return () => {
      window.removeEventListener(STORE_SYNC_EVENT, refresh);
      window.removeEventListener("storage", refresh);
    };
  }, []);

  return counts;
}

export default function useEShopBarterStore() {
  const instanceId = useId();
  const [state, setState] = useState(loadInitialState);
  const [toastMessage, setToastMessage] = useState("");
  const skipSyncEmitRef = useRef(false);

  useEffect(() => {
    if (skipSyncEmitRef.current) {
      skipSyncEmitRef.current = false;
      return;
    }
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      window.dispatchEvent(
        new CustomEvent(STORE_SYNC_EVENT, { detail: instanceId }),
      );
    } catch {
      // Ignore storage quota exceptions
    }
  }, [state, instanceId]);

  useEffect(() => {
    const handleSync = (event) => {
      if (event.detail === instanceId) return;
      skipSyncEmitRef.current = true;
      setState(loadInitialState());
    };
    window.addEventListener(STORE_SYNC_EVENT, handleSync);
    window.addEventListener("storage", handleSync);
    return () => {
      window.removeEventListener(STORE_SYNC_EVENT, handleSync);
      window.removeEventListener("storage", handleSync);
    };
  }, [instanceId]);

  useEffect(() => {
    if (!toastMessage) return undefined;
    const timer = setTimeout(() => setToastMessage(""), 3400);
    return () => clearTimeout(timer);
  }, [toastMessage]);

  const notify = useCallback((msg) => setToastMessage(msg), []);

  const currentUser =
    state.users.find((u) => u.id === state.currentUserId) || null;
  const currentRole = currentUser ? currentUser.role : "guest";
  const isVerifierAdmin =
    currentRole === "admin" || currentRole === "super_admin";

  const switchRoleQuick = useCallback(
    (roleId) => {
      if (roleId === "guest") {
        setState((prev) => ({ ...prev, currentUserId: null }));
        notify("Switched to Guest Buyer preview");
        return;
      }
      const roleAliasMap = {
        member_aarav: "user",
        admin_meera: "admin",
        super_ananda: "super_admin",
      };
      const targetRole = roleAliasMap[roleId] || roleId;
      const pool = state.users?.length ? state.users : DEFAULT_USERS;
      const matched =
        pool.find(
          (u) =>
            u.role === targetRole || u.id === roleId || u.id === targetRole,
        ) ||
        DEFAULT_USERS.find(
          (u) => u.role === targetRole || u.id === roleId,
        );
      if (matched) {
        setState((prev) => ({
          ...prev,
          users: prev.users?.some((u) => u.id === matched.id)
            ? prev.users
            : [...(prev.users || []), matched],
          currentUserId: matched.id,
        }));
        notify(`Switched view to ${matched.name} (${matched.role})`);
      }
    },
    [state.users, notify]
  );

  const toggleWishlist = useCallback(
    (itemId) => {
      setState((prev) => {
        const exists = prev.wishlistIds.includes(itemId);
        const wishlistIds = exists
          ? prev.wishlistIds.filter((id) => id !== itemId)
          : [...prev.wishlistIds, itemId];
        return { ...prev, wishlistIds };
      });
      notify("Saved items updated");
    },
    [notify]
  );

  const addToCart = useCallback(
    (item, qtyToAdd = 1) => {
      const safeQty = Math.max(1, Number(qtyToAdd) || 1);
      setState((prev) => {
        const existing = prev.cart.find((c) => c.id === item.id);
        const cart = existing
          ? prev.cart.map((c) =>
              c.id === item.id ? { ...c, qty: c.qty + safeQty } : c
            )
          : [
              ...prev.cart,
              {
                id: item.id,
                title: item.title,
                price: Number(item.price) || 0,
                image: item.image,
                category: item.marketplaceCategory || item.category,
                qty: safeQty,
              },
            ];
        return { ...prev, cart };
      });
      notify(
        safeQty > 1
          ? `${safeQty} × ${item.title} added to Cart`
          : `${item.title} added to Cart`,
      );
    },
    [notify]
  );

  const updateCartQty = useCallback((itemId, delta) => {
    setState((prev) => ({
      ...prev,
      cart: prev.cart
        .map((c) => (c.id === itemId ? { ...c, qty: c.qty + delta } : c))
        .filter((c) => c.qty > 0),
    }));
  }, []);

  const removeFromCart = useCallback((itemId) => {
    setState((prev) => ({
      ...prev,
      cart: prev.cart.filter((c) => c.id !== itemId),
    }));
  }, []);

  const placeOrder = useCallback(
    (orderPayload) => {
      if (state.cart.length === 0) return null;
      const subtotal = state.cart.reduce(
        (sum, item) => sum + item.price * item.qty,
        0
      );
      const order = {
        id: `ORD-${Date.now().toString().slice(-6)}`,
        customerName: orderPayload.customerName,
        customerPhone: orderPayload.customerPhone,
        email: orderPayload.email,
        address: orderPayload.address,
        deliveryWindow: orderPayload.deliveryWindow,
        paymentMethod: orderPayload.paymentMethod,
        orderNotes: orderPayload.orderNotes || "",
        items: state.cart,
        subtotal,
        total: subtotal,
        status: "Confirmed",
        createdAt: new Date().toISOString(),
      };
      setState((prev) => ({
        ...prev,
        orders: [order, ...prev.orders],
        cart: [],
      }));
      notify(`Order ${order.id} placed cleanly`);
      return order;
    },
    [state.cart, notify]
  );

  const submitListing = useCallback(
    (payload) => {
      if (!currentUser) return null;
      const itemType =
        payload.tradeType === "Direct Sale"
          ? "product"
          : payload.type || "barter";
      const isDirectInternal =
        itemType === "product" && currentUser.role === "super_admin";
      const status = isDirectInternal ? "approved" : "pending";
      const numericPrice = Number(payload.price) || 0;
      const item = {
        id: `LST-${Date.now().toString().slice(-6)}`,
        type: itemType,
        tradeType: payload.tradeType || "Sell or Barter",
        title: payload.title,
        category: payload.category || "Herbal Powders",
        marketplaceCategory: mapFormCategoryToFilter(payload.category),
        sellerName: currentUser.name,
        sellerPhone: payload.sellerPhone || currentUser.phone || "",
        originLocation: payload.originLocation || currentUser.city || "Pune",
        pinCode: payload.pinCode || "",
        harvestDate: payload.harvestDate || "",
        quantityLabel: payload.quantityLabel || "1 Batch",
        conditionGrade:
          payload.conditionGrade || "Freshly Harvested / First Press",
        conditionFilter: mapConditionGradeToFilter(payload.conditionGrade),
        shelfLife: payload.shelfLife || "12 Months",
        purityStandard: payload.purityStandard || "Homegrown Organic",
        exchangeMode: payload.exchangeMode || "Either",
        packagingDetails: payload.packagingDetails || "",
        price: numericPrice,
        mrp: Math.round(numericPrice * 1.2),
        discountPercent: payload.tradeType === "Barter Only" ? 0 : 17,
        rating: 4.9,
        reviewsCount: 1,
        freeDelivery: payload.exchangeMode !== "In-Person at SwaGrama",
        description: payload.description,
        wantsInReturn: payload.wantsInReturn || "",
        image: payload.image,
        imageName: payload.imageName || "",
        status,
        verifiedBy: isDirectInternal ? currentUser.name : "",
        verifiedAt: isDirectInternal ? new Date().toISOString().slice(0, 10) : "",
        rejectionReason: "",
        createdAt: new Date().toISOString().slice(0, 10),
        ownerId: currentUser.id,
      };
      setState((prev) => ({
        ...prev,
        listings: [item, ...prev.listings],
      }));
      notify(
        status === "pending"
          ? "Item submitted! Pending Admin verification before going public"
          : "Item published cleanly"
      );
      return item;
    },
    [currentUser, notify]
  );

  const resubmitListing = useCallback(
    (listingId, updates) => {
      setState((prev) => ({
        ...prev,
        listings: prev.listings.map((item) =>
          item.id === listingId
            ? {
                ...item,
                ...updates,
                marketplaceCategory: updates.category
                  ? mapFormCategoryToFilter(updates.category)
                  : item.marketplaceCategory,
                conditionFilter: updates.conditionGrade
                  ? mapConditionGradeToFilter(updates.conditionGrade)
                  : item.conditionFilter,
                status: "pending",
                rejectionReason: "",
                verifiedBy: "",
                verifiedAt: "",
                resubmittedAt: new Date().toISOString().slice(0, 10),
              }
            : item
        ),
      }));
      notify("Updated listing resubmitted to Admin verification queue");
    },
    [notify]
  );

  const decideListingByAdmin = useCallback(
    (itemId, decision, reason = "") => {
      const verifierName = currentUser?.name || "JYA Admin Verifier";
      const verifiedDate = new Date().toISOString().slice(0, 10);
      setState((prev) => ({
        ...prev,
        listings: prev.listings.map((item) =>
          item.id === itemId
            ? {
                ...item,
                status: decision,
                rejectionReason: decision === "rejected" ? reason : "",
                verifiedBy: decision === "approved" ? verifierName : "",
                verifiedAt: decision === "approved" ? verifiedDate : "",
              }
            : item
        ),
      }));
      notify(
        decision === "approved"
          ? "Item verified by Admin and published live to all buyers"
          : "Item returned to seller with feedback"
      );
    },
    [currentUser, notify]
  );

  const sendBarterOffer = useCallback(
    (item, offerData) => {
      if (!currentUser || !item) return null;
      if (item.ownerId && item.ownerId === currentUser.id) {
        notify("You cannot send an exchange offer to your own listing");
        return null;
      }
      const offeredProductsList = Array.isArray(offerData.offeredProducts)
        ? offerData.offeredProducts
        : [];
      const computedOfferedVal =
        offeredProductsList.length > 0
          ? offeredProductsList.reduce(
              (sum, p) => sum + (Number(p.estimatedValue) || 0),
              0,
            )
          : Number(offerData.estimatedValue) || 0;
      const targetVal = Number(item.price) || 0;
      const offeredVal = computedOfferedVal;
      const computedAmount = Number(
        offerData.settlementAmount ?? Math.abs(targetVal - offeredVal),
      );
      const settlementDirection =
        offerData.settlementDirection ||
        (offerData.settlementMode === "pay_online_balance"
          ? "proposer_pays_online"
          : offerData.settlementMode === "request_online_balance"
            ? "seller_pays_online"
            : "equal");

      const settlementPaymentStatus =
        offerData.settlementPaymentStatus ||
        (settlementDirection === "proposer_pays_online" &&
        offerData.payBalanceTiming === "now"
          ? "paid_in_escrow"
          : settlementDirection === "proposer_pays_online"
            ? "pending_from_proposer"
            : settlementDirection === "seller_pays_online"
              ? "pending_from_seller"
              : "none");

      const settlementTransactionId =
        settlementPaymentStatus === "paid_in_escrow"
          ? `PAY-${Date.now().toString().slice(-6)}`
          : "";

      const primaryTitle =
        offeredProductsList.length > 1
          ? `${offeredProductsList[0].title} + ${offeredProductsList.length - 1} more item${offeredProductsList.length - 1 === 1 ? "" : "s"}`
          : offeredProductsList[0]?.title || offerData.offeredItem;

      const offer = {
        id: `BOF-${Date.now().toString().slice(-6)}`,
        listingId: item.id,
        listingTitle: item.title,
        targetValue: targetVal,
        targetOwnerId: item.ownerId,
        proposerUserId: currentUser.id,
        proposerName: currentUser.name,
        offeredItem: primaryTitle,
        offeredProducts: offeredProductsList,
        offeredCategory:
          offeredProductsList[0]?.category || offerData.offeredCategory || "",
        offeredCondition:
          offeredProductsList[0]?.condition || offerData.offeredCondition || "",
        purityStandard:
          offeredProductsList[0]?.purityStandard ||
          offerData.purityStandard ||
          "",
        offeredQuantity:
          offeredProductsList.length > 1
            ? `${offeredProductsList.length} bundled products`
            : offeredProductsList[0]?.quantity || offerData.offeredQuantity || "",
        estimatedValue: offeredVal,
        settlementMode: offerData.settlementMode || "equal_swap",
        settlementDirection,
        settlementAmount: computedAmount,
        settlementPaymentMethod: offerData.settlementPaymentMethod || "",
        settlementPaymentStatus,
        settlementTransactionId,
        payBalanceTiming: offerData.payBalanceTiming || "on_accept",
        bonusItemsNote: offerData.bonusItemsNote || "",
        offeredBatchDate: offerData.offeredBatchDate || "",
        offeredShelfLife: offerData.offeredShelfLife || "",
        hasDisclosedFlaws: Boolean(offerData.hasDisclosedFlaws),
        flawDetails: offerData.flawDetails || "",
        offeredImageUrl: offerData.offeredImageUrl || "",
        offeredImageName: offerData.offeredImageName || "",
        proofPhotoUrl: offerData.proofPhotoUrl || "",
        proofPhotoName: offerData.proofPhotoName || "",
        verificationCode: offerData.verificationCode || "",
        supportingProofType: offerData.supportingProofType || "",
        supportingProofUrl: offerData.supportingProofUrl || "",
        supportingProofName: offerData.supportingProofName || "",
        fulfillmentMode: offerData.fulfillmentMode || "",
        proposedDate: offerData.proposedDate || "",
        preferredSlot: offerData.preferredSlot || "",
        pickupCity: offerData.pickupCity || currentUser.city || "",
        pickupPinCode: offerData.pickupPinCode || "",
        contactPhone: offerData.contactPhone || currentUser.phone,
        message: offerData.message || "",
        status: "pending",
        createdAt: new Date().toISOString(),
      };
      setState((prev) => ({
        ...prev,
        barterOffers: [offer, ...prev.barterOffers],
      }));
      notify(
        settlementPaymentStatus === "paid_in_escrow"
          ? `Proposal sent & ₹${computedAmount.toLocaleString("en-IN")} held safely in escrow`
          : settlementDirection === "seller_pays_online"
            ? `Exchange proposal sent requesting ₹${computedAmount.toLocaleString("en-IN")} online balance`
            : "Barter exchange proposal sent to verified seller",
      );
      return offer;
    },
    [currentUser, notify]
  );

  const decideBarterOffer = useCallback(
    (offerId, decision) => {
      setState((prev) => ({
        ...prev,
        barterOffers: prev.barterOffers.map((o) =>
          o.id === offerId ? { ...o, status: decision } : o
        ),
      }));
      notify(`Barter offer ${decision}`);
    },
    [notify]
  );

  const completeBarterSettlement = useCallback(
    (offerId, { paymentMethod = "UPI / Digital", acceptOnPay = false } = {}) => {
      const txnId = `PAY-${Date.now().toString().slice(-6)}`;
      setState((prev) => ({
        ...prev,
        barterOffers: prev.barterOffers.map((o) =>
          o.id === offerId
            ? {
                ...o,
                settlementPaymentMethod: paymentMethod,
                settlementPaymentStatus: "paid",
                settlementTransactionId: txnId,
                status: acceptOnPay ? "accepted" : o.status,
              }
            : o
        ),
      }));
      notify(`Online balance settled cleanly (${txnId})`);
      return txnId;
    },
    [notify]
  );

  return {
    state,
    currentUser,
    currentRole,
    isVerifierAdmin,
    toastMessage,
    notify,
    switchRoleQuick,
    toggleWishlist,
    addToCart,
    updateCartQty,
    removeFromCart,
    placeOrder,
    submitListing,
    resubmitListing,
    decideListingByAdmin,
    sendBarterOffer,
    decideBarterOffer,
    completeBarterSettlement,
  };
}
