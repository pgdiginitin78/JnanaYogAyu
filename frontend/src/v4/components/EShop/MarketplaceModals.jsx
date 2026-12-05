import { useEffect, useRef, useState } from "react";
import { useFieldArray, useForm, useWatch } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  BadgeCheck,
  Camera,
  Check,
  CheckCircle2,
  CreditCard,
  FileCheck2,
  Heart,
  ImagePlus,
  Minus,
  Phone,
  Plus,
  Repeat,
  ShieldAlert,
  ShieldCheck,
  ShoppingBag,
  Trash2,
  Upload,
} from "lucide-react";
import CheckBoxField from "../../../components/common/forms/CheckBoxField";
import DatePickerField from "../../../components/common/forms/DatePickerField";
import DropdownField from "../../../components/common/forms/DropdownField";
import InputArea from "../../../components/common/forms/InputArea";
import InputField from "../../../components/common/forms/InputField";
import RadioField from "../../../components/common/forms/RadioField";
import {
  getDropdownValue,
  v2CheckoutSchema,
  v2RejectReasonSchema,
} from "../../../v2/validation/v2Schemas";
import {
  barterBalancePaymentSchema,
  barterExchangeSchema,
  listingEditorSchema,
} from "./barterExchangeSchema";
import {
  BARTER_PHOTO_PRESETS,
  DELIVERY_WINDOW_CARDS,
  PAYMENT_METHODS,
} from "./eshopCatalogData";
import EShopModalShell, {
  EShopFormSection,
  EShopSlotSelector,
  FieldError,
} from "./EShopModalShell";

const BARTER_CATEGORIES = [
  { label: "Herbal Powders & Churna Harvest", value: "Herbal Powders" },
  { label: "Ayurvedic Oils & Classical Formulations", value: "Ayurvedic Oils" },
  { label: "Herbal Teas & Infusions", value: "Herbal Teas" },
  { label: "Immunity Care & Tonics", value: "Immunity Care" },
  {
    label: "Wellness Products, Clay & Kansa Vessels",
    value: "Wellness Products",
  },
  { label: "Handspun Khadi, Seeds & Others", value: "Others" },
];

const TRADE_TYPES = [
  { id: "Sell or Barter", label: "Sell (₹) or Barter" },
  { id: "Barter Only", label: "Barter Exchange Only" },
  { id: "Direct Sale", label: "Direct Sale Only (₹)" },
];

const CONDITION_GRADES = [
  {
    label: "Freshly Harvested / First Press",
    value: "Freshly Harvested / First Press",
  },
  {
    label: "Artisanal / Handcrafted New",
    value: "Artisanal / Handcrafted New",
  },
  {
    label: "Sealed Clinical-Grade Batch",
    value: "Sealed Clinical-Grade Batch",
  },
  {
    label: "Sun-Dried & Stone-Processed",
    value: "Sun-Dried & Stone-Processed",
  },
  {
    label: "Gently Used / Vintage Instrument",
    value: "Gently Used / Vintage Instrument",
  },
];

const PURITY_STANDARDS = [
  { label: "Certified Chemical-Free Homegrown", value: "Homegrown Organic" },
  { label: "Classical Small-Batch Ayurvedic Method", value: "Classical Prep" },
  { label: "Artisan Handloom & Natural Dye", value: "Artisan Handloom" },
  { label: "Wildcrafted Sahyadri Harvest", value: "Wildcrafted Harvest" },
];

const EXCHANGE_MODES = [
  { id: "In-Person at SwaGrama", label: "Swap at SwaGrama" },
  { id: "Either", label: "Either Local or Courier" },
  { id: "Courier Both Sides", label: "Courier Both Sides" },
];

const FULFILLMENT_MODES = [
  { label: "Meet In Person at SwaGrama Lavale", value: "Swap at SwaGrama" },
  { label: "Public Safe Local Exchange (Pune)", value: "Pune Local Pickup" },
  {
    label: "Insured Two-Way Courier Escrow",
    value: "Courier Both Sides Escrow",
  },
];

const BARTER_CONDITION_GRADES = [
  { label: "Brand New / Factory Sealed", value: "Brand New / Sealed" },
  ...CONDITION_GRADES,
];

const BARTER_PURITY_STANDARDS = [
  ...PURITY_STANDARDS,
  { label: "Certified Retail Brand Pack", value: "Certified Brand Pack" },
];

const ONLINE_BALANCE_METHODS = [
  { id: "UPI / QR Instant Pay", label: "UPI / QR Instant Pay" },
  { id: "Debit / Credit Card", label: "Debit / Credit Card" },
  { id: "NetBanking", label: "NetBanking" },
];

const PAY_TIMING_OPTIONS = [
  { id: "now", label: "Pay Online Now (Escrow Protected)" },
  { id: "on_accept", label: "Pay Online When Seller Accepts" },
];

const FLAW_OPTIONS = [
  { id: "No", label: "No — Unopened / No Flaws" },
  { id: "Yes", label: "Yes — Opened Seal / Minor Flaw" },
];

const SUPPORTING_PROOF_TYPES = [
  { label: "Batch Label / Expiry Date Stamp", value: "Batch Label & Expiry" },
  { label: "Purchase Invoice / Bill Receipt", value: "Purchase Receipt" },
  { label: "Organic / Lab Purity Certificate", value: "Purity Certificate" },
  {
    label: "Close-Up of Packaging Seal / Flaw",
    value: "Seal / Condition Close-Up",
  },
];

const PREFERRED_TIME_SLOTS = [
  { label: "Morning (09:00 AM – 01:00 PM)", value: "Morning (9 AM - 1 PM)" },
  { label: "Afternoon (01:30 PM – 05:30 PM)", value: "Afternoon (1:30 - 5:30 PM)" },
  { label: "Flexible Seller Coordination", value: "Flexible Coordination" },
];

function compressUploadedImage(file, onSuccess, notify, maxW = 720) {
  if (!file) return;
  if (!file.type.startsWith("image/")) {
    notify?.("Please select a valid JPG, PNG, or WEBP image file");
    return;
  }
  const reader = new FileReader();
  reader.onload = () => {
    const rawDataUrl = reader.result;
    if (typeof rawDataUrl !== "string") return;
    const img = new Image();
    img.onload = () => {
      const scale = img.width > maxW ? maxW / img.width : 1;
      const canvas = document.createElement("canvas");
      canvas.width = Math.round(img.width * scale);
      canvas.height = Math.round(img.height * scale);
      const ctx = canvas.getContext("2d");
      if (ctx) {
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        onSuccess(canvas.toDataURL("image/jpeg", 0.8), file.name);
      } else {
        onSuccess(rawDataUrl, file.name);
      }
    };
    img.onerror = () => onSuccess(rawDataUrl, file.name);
    img.src = rawDataUrl;
  };
  reader.readAsDataURL(file);
}

function ProofUploadSlot({
  label,
  helperText,
  imageUrl,
  fileName,
  onSelectFile,
  onClear,
  error,
  Icon = Camera,
  badgeText,
  optional = false,
}) {
  const handleFileChange = (event) => {
    const file = event.target.files?.[0];
    if (file) onSelectFile(file);
    event.target.value = "";
  };

  return (
    <div className="space-y-2">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-xs font-bold uppercase tracking-wider text-[#0F3D26]">
          {label}{" "}
          {optional && (
            <span className="text-[10px] font-medium lowercase text-[#7A5628]">
              (optional unless flaw/bill applies)
            </span>
          )}
        </p>
        {badgeText && (
          <span className="rounded-full border border-[#C9A45C]/60 bg-[#FAF5E8] px-2.5 py-0.5 text-[10px] font-bold text-[#7A5628]">
            {badgeText}
          </span>
        )}
      </div>

      {imageUrl ? (
        <div className="rounded-2xl border border-[#C9A45C]/60 bg-[#FFFDF9] p-3 flex items-center gap-3.5">
          <img
            src={imageUrl}
            alt={label}
            className="h-20 w-24 rounded-xl object-cover border border-[#EDE5D5] shrink-0"
          />
          <div className="min-w-0 flex-1 space-y-1.5">
            <p className="text-xs font-bold text-[#0F3D26] truncate">
              {fileName || "Photo Attached"}
            </p>
            <div className="flex flex-wrap gap-2">
              <label className="cursor-pointer inline-flex items-center gap-1.5 rounded-full bg-[#0F3D26] px-3.5 py-1.5 text-[11px] font-bold text-[#FAF5E8] hover:bg-[#0B3326] transition-colors">
                <Upload aria-hidden="true" className="h-3 w-3 text-[#C9A45C]" />
                <span>Replace</span>
                <input
                  type="file"
                  accept="image/png,image/jpeg,image/webp,image/jpg"
                  onChange={handleFileChange}
                  className="hidden"
                />
              </label>
              <button
                type="button"
                onClick={onClear}
                className="inline-flex items-center gap-1 rounded-full border border-[#7A5628]/40 bg-[#FAF5E8] px-3 py-1.5 text-[11px] font-bold text-[#7A5628] hover:bg-[#EDE5D5] transition-colors cursor-pointer"
              >
                <Trash2 aria-hidden="true" className="h-3 w-3" />
                <span>Remove</span>
              </button>
            </div>
          </div>
        </div>
      ) : (
        <label className="cursor-pointer flex flex-col items-center justify-center rounded-2xl border-2 border-dashed border-[#C9A45C]/70 bg-[#FAF5E8]/60 p-4 text-center hover:border-[#0F3D26] hover:bg-[#E6EFEA]/50 transition-all">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#0F3D26] text-[#C9A45C] shadow-sm">
            <Icon aria-hidden="true" className="h-5 w-5" />
          </div>
          <p className="mt-2 text-xs font-bold text-[#0F3D26]">
            Upload Photo (JPG, PNG, WEBP)
          </p>
          <p className="mt-0.5 text-[11px] text-[#0F3D26]/70 leading-snug max-w-xs">
            {helperText}
          </p>
          <input
            type="file"
            accept="image/png,image/jpeg,image/webp,image/jpg"
            onChange={handleFileChange}
            className="hidden"
          />
        </label>
      )}
      <FieldError error={error} />
    </div>
  );
}

export function GuestPromptModal({ open, onClose, onSelectRole }) {
  return (
    <EShopModalShell
      open={open}
      onClose={onClose}
      badge="Role Required for Submission & Swap"
      title="Sign In to Submit or Exchange"
      subtitle="Switch from Guest Buyer preview to a Seller or Admin account to list products or send exchange offers."
      maxWidthClass="md"
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <button
          type="button"
          onClick={() => {
            onSelectRole("user");
            onClose();
          }}
          className="rounded-2xl border border-[#0F3D26]/20 bg-[#FAF5E8] p-4 text-left hover:border-[#7B1B28] transition-colors cursor-pointer"
        >
          <p className="text-[10px] font-bold uppercase tracking-wider text-[#7B1B28]">
            Community Member
          </p>
          <p className="font-serif text-base font-bold text-[#0F3D26] mt-0.5">
            Aarav Kulkarni (Seller / Buyer)
          </p>
          <p className="text-[11px] text-[#0F3D26]/75 mt-1">
            List items for Admin verification &amp; propose exchanges
          </p>
        </button>
        <button
          type="button"
          onClick={() => {
            onSelectRole("admin");
            onClose();
          }}
          className="rounded-2xl border border-[#C9A45C]/60 bg-[#071E14] p-4 text-left text-[#FAF5E8] hover:brightness-110 transition cursor-pointer"
        >
          <p className="text-[10px] font-bold uppercase tracking-wider text-[#E8C581]">
            Quality Reviewer
          </p>
          <p className="font-serif text-base font-bold text-[#FAF5E8] mt-0.5">
            Dr. Meera Deshmukh (Admin)
          </p>
          <p className="text-[11px] text-[#FAF5E8]/75 mt-1">
            Inspect purity specs &amp; approve/reject pending items
          </p>
        </button>
      </div>
    </EShopModalShell>
  );
}

const BARTER_STEPS = [
  { id: 1, title: "Products & Price", subtitle: "Add 1+ items & info" },
  { id: 2, title: "Photos & Proofs", subtitle: "Photo & proof per item" },
  { id: 3, title: "Pickup & Contact", subtitle: "Address & schedule" },
  { id: 4, title: "Final Preview", subtitle: "Review & submit" },
];

const BARTER_STEP_FIELDS = {
  3: [
    "pickupCity",
    "pickupPinCode",
    "contactPhone",
    "fulfillmentMode",
    "proposedDate",
    "preferredSlot",
    "message",
    "acceptSwapTerms",
  ],
};

function createEmptyOfferedProduct(suggestedPrice = 250) {
  return {
    title: "",
    category: BARTER_CATEGORIES[0],
    condition: BARTER_CONDITION_GRADES[0],
    purityStandard: BARTER_PURITY_STANDARDS[0],
    quantity: "",
    estimatedValue: suggestedPrice,
    batchDate: new Date(),
    shelfLife: "12 Months remaining",
    brandOrOrigin: "",
    itemDescription: "",
    offeredImageUrl: "",
    offeredImageName: "",
    proofPhotoUrl: "",
    proofPhotoName: "",
    hasDisclosedFlaws: "No",
    flawDetails: "",
    supportingProofType: SUPPORTING_PROOF_TYPES[0],
    supportingProofUrl: "",
    supportingProofName: "",
  };
}

export function BarterOfferModal({
  item,
  currentUser,
  onClose,
  onSubmitOffer,
  onViewExchangeDesk,
  notify,
}) {
  const [currentStep, setCurrentStep] = useState(1);
  const [submittedOffer, setSubmittedOffer] = useState(null);

  const todayIso = new Date().toISOString().slice(0, 10);
  const verificationCode = `JYA-${String(item?.id || "SWAP")
    .replace(/[^a-zA-Z0-9]/g, "")
    .slice(-4)
    .toUpperCase()}-${todayIso.slice(5, 10).replace("-", "")}`;

  const initialTargetPrice = Number(item?.price) || 499;

  const form = useForm({
    resolver: yupResolver(barterExchangeSchema),
    mode: "onTouched",
    defaultValues: {
      offeredProducts: [createEmptyOfferedProduct(initialTargetPrice)],
      settlementMode: "equal_swap",
      bonusItemsNote: "",
      settlementPaymentMethod: ONLINE_BALANCE_METHODS[0].id,
      payBalanceTiming: "now",
      pickupCity: currentUser?.city || "Pune",
      pickupPinCode: currentUser?.pinCode || "411038",
      fulfillmentMode: FULFILLMENT_MODES[0],
      proposedDate: new Date(),
      preferredSlot: PREFERRED_TIME_SLOTS[0],
      contactPhone: currentUser?.phone || "",
      message: "",
      acceptSwapTerms: false,
    },
  });

  const { fields, append, remove } = useFieldArray({
    control: form.control,
    name: "offeredProducts",
  });

  const watchedProducts = useWatch({
    control: form.control,
    name: "offeredProducts",
  });
  const watchedSettlementMode = useWatch({
    control: form.control,
    name: "settlementMode",
  });
  const watchedPayTiming = useWatch({
    control: form.control,
    name: "payBalanceTiming",
  });
  const watchedFulfillment = useWatch({
    control: form.control,
    name: "fulfillmentMode",
  });

  const targetPrice = Number(item?.price) || 0;
  const offerPrice = (watchedProducts || []).reduce(
    (sum, p) => sum + (Number(p?.estimatedValue) || 0),
    0,
  );
  const priceDiff = targetPrice - offerPrice;
  const isLowerOffer = priceDiff > 0;
  const isHigherOffer = priceDiff < 0;
  const remainingAmount = Math.abs(priceDiff);
  const priceDir = isLowerOffer ? "lower" : isHigherOffer ? "higher" : "equal";

  const prevDirRef = useRef(priceDir);
  useEffect(() => {
    if (prevDirRef.current === priceDir) return;
    prevDirRef.current = priceDir;
    const nextMode =
      priceDir === "lower"
        ? "pay_online_balance"
        : priceDir === "higher"
          ? "request_online_balance"
          : "equal_swap";
    form.setValue("settlementMode", nextMode, { shouldValidate: true });
  }, [priceDir, form]);

  const settlementOptions = isLowerOffer
    ? [
        {
          id: "pay_online_balance",
          label: `Pay Remaining ₹${remainingAmount.toLocaleString("en-IN")} Online`,
        },
        {
          id: "add_extra_items",
          label: `Describe Bonus Items Worth ₹${remainingAmount.toLocaleString("en-IN")}`,
        },
        {
          id: "mutual_straight_swap",
          label: "Request Mutual Equal Swap (₹0 Extra)",
        },
      ]
    : isHigherOffer
      ? [
          {
            id: "request_online_balance",
            label: `Request Remaining ₹${remainingAmount.toLocaleString("en-IN")} Online from Owner`,
          },
          {
            id: "mutual_straight_swap",
            label: "Waive Difference (Even Swap)",
          },
          {
            id: "ask_extra_items",
            label: `Ask Owner for Extra Goods Worth ₹${remainingAmount.toLocaleString("en-IN")}`,
          },
        ]
      : [
          {
            id: "equal_swap",
            label: "Exact Price Match (₹0 Remaining Balance)",
          },
        ];

  const handleNextStep = async () => {
    let stepFields = BARTER_STEP_FIELDS[currentStep];
    if (currentStep === 1) {
      const productFields = fields.flatMap((_, idx) => [
        `offeredProducts.${idx}.title`,
        `offeredProducts.${idx}.category`,
        `offeredProducts.${idx}.condition`,
        `offeredProducts.${idx}.purityStandard`,
        `offeredProducts.${idx}.quantity`,
        `offeredProducts.${idx}.estimatedValue`,
        `offeredProducts.${idx}.batchDate`,
        `offeredProducts.${idx}.shelfLife`,
      ]);
      stepFields = [
        ...productFields,
        "settlementMode",
        "bonusItemsNote",
        "settlementPaymentMethod",
      ];
    } else if (currentStep === 2) {
      stepFields = fields.flatMap((_, idx) => [
        `offeredProducts.${idx}.offeredImageUrl`,
        `offeredProducts.${idx}.proofPhotoUrl`,
        `offeredProducts.${idx}.hasDisclosedFlaws`,
        `offeredProducts.${idx}.flawDetails`,
        `offeredProducts.${idx}.supportingProofType`,
        `offeredProducts.${idx}.supportingProofUrl`,
      ]);
    }
    if (stepFields?.length) {
      const valid = await form.trigger(stepFields);
      if (!valid) {
        notify?.("Please complete the highlighted fields in this step");
        return;
      }
    }
    setCurrentStep((s) => Math.min(4, s + 1));
  };

  const handleAddAnotherProduct = () => {
    const suggested = Math.max(100, targetPrice - offerPrice);
    append(createEmptyOfferedProduct(suggested));
    notify?.("Added another product slot with full info & photo verification");
  };

  const handleSubmit = (values) => {
    if (!item) return;
    const normalizedProducts = (values.offeredProducts || []).map((p) => ({
      title: p.title,
      category: getDropdownValue(p.category),
      condition: getDropdownValue(p.condition),
      purityStandard: getDropdownValue(p.purityStandard),
      quantity: p.quantity,
      estimatedValue: Number(p.estimatedValue) || 0,
      batchDate: p.batchDate
        ? new Date(p.batchDate).toISOString().slice(0, 10)
        : "",
      shelfLife: p.shelfLife,
      brandOrOrigin: p.brandOrOrigin || "",
      itemDescription: p.itemDescription || "",
      offeredImageUrl: p.offeredImageUrl || "",
      offeredImageName: p.offeredImageName || `${p.title || "Product"} Photo`,
      proofPhotoUrl: p.proofPhotoUrl || "",
      proofPhotoName: p.proofPhotoName || "Verification Proof Photo",
      hasDisclosedFlaws: p.hasDisclosedFlaws === "Yes",
      flawDetails: p.hasDisclosedFlaws === "Yes" ? p.flawDetails || "" : "",
      supportingProofType: getDropdownValue(p.supportingProofType),
      supportingProofUrl: p.supportingProofUrl || "",
      supportingProofName: p.supportingProofName || "",
    }));

    const finalOfferVal = normalizedProducts.reduce(
      (sum, p) => sum + p.estimatedValue,
      0,
    );
    const finalGap = targetPrice - finalOfferVal;
    const settlementDir =
      values.settlementMode === "pay_online_balance" && finalGap > 0
        ? "proposer_pays_online"
        : values.settlementMode === "request_online_balance" && finalGap < 0
          ? "seller_pays_online"
          : "equal";

    const firstProd = normalizedProducts[0] || {};
    const anyFlaws = normalizedProducts.some((p) => p.hasDisclosedFlaws);
    const combinedFlawDetails = normalizedProducts
      .filter((p) => p.hasDisclosedFlaws && p.flawDetails)
      .map((p) => `${p.title}: ${p.flawDetails}`)
      .join(" | ");

    const created = onSubmitOffer(item, {
      offeredItem: firstProd.title || "",
      offeredProducts: normalizedProducts,
      offeredCategory: firstProd.category || "",
      offeredCondition: firstProd.condition || "",
      purityStandard: firstProd.purityStandard || "",
      offeredQuantity: firstProd.quantity || "",
      estimatedValue: finalOfferVal,
      settlementMode: values.settlementMode,
      settlementDirection: settlementDir,
      settlementAmount: settlementDir === "equal" ? 0 : Math.abs(finalGap),
      settlementPaymentMethod:
        settlementDir === "equal" ? "" : values.settlementPaymentMethod,
      payBalanceTiming:
        settlementDir === "proposer_pays_online"
          ? values.payBalanceTiming || "now"
          : "on_accept",
      bonusItemsNote: values.bonusItemsNote || "",
      offeredBatchDate: firstProd.batchDate || "",
      offeredShelfLife: firstProd.shelfLife || "",
      hasDisclosedFlaws: anyFlaws,
      flawDetails: combinedFlawDetails,
      offeredImageUrl: firstProd.offeredImageUrl || "",
      offeredImageName: firstProd.offeredImageName || "Offered Product Photo",
      proofPhotoUrl: firstProd.proofPhotoUrl || "",
      proofPhotoName: firstProd.proofPhotoName || "Verification Proof Photo",
      verificationCode,
      supportingProofType: firstProd.supportingProofType || "",
      supportingProofUrl: firstProd.supportingProofUrl || "",
      supportingProofName: firstProd.supportingProofName || "",
      pickupCity: values.pickupCity,
      pickupPinCode: values.pickupPinCode,
      fulfillmentMode: getDropdownValue(values.fulfillmentMode),
      proposedDate: values.proposedDate
        ? new Date(values.proposedDate).toISOString().slice(0, 10)
        : "",
      preferredSlot: getDropdownValue(values.preferredSlot),
      contactPhone: values.contactPhone,
      message: values.message,
    });

    if (created) {
      setSubmittedOffer(created);
    } else {
      onClose();
    }
  };

  const needsOnlinePayPanel =
    (isLowerOffer && watchedSettlementMode === "pay_online_balance") ||
    (isHigherOffer && watchedSettlementMode === "request_online_balance");

  const needsBonusInput =
    (isLowerOffer && watchedSettlementMode === "add_extra_items") ||
    (isHigherOffer && watchedSettlementMode === "ask_extra_items");

  const fulfillmentValue = getDropdownValue(watchedFulfillment);
  const allFormValues = form.getValues();

  return (
    <EShopModalShell
      open={Boolean(item)}
      onClose={onClose}
      badge={
        submittedOffer
          ? "Exchange Proposal Submitted"
          : `Step ${currentStep} of 4 · Product Exchange Wizard`
      }
      title={
        submittedOffer
          ? `Final Exchange Preview (${submittedOffer.id})`
          : `Exchange Product for ${item?.title || "Listing"}`
      }
      subtitle={
        submittedOffer
          ? "Your exchange bundle, proof photos, and balance settlement details have been sent to the listing owner."
          : `Owner (${item?.sellerName || "Member"}) prefers: ${item?.wantsInReturn || "Comparable authentic Ayurvedic goods or community harvest"}`
      }
      maxWidthClass="3xl"
    >
      {submittedOffer ? (
        <div className="space-y-4">
          <div className="rounded-2xl border border-[#DCE6CB] bg-[#EFF4E4] p-4 sm:p-5 flex items-start gap-3">
            <CheckCircle2
              aria-hidden="true"
              className="h-6 w-6 text-[#1D4E2F] shrink-0 mt-0.5"
            />
            <div className="space-y-1 text-xs text-[#14351F]">
              <p className="font-serif text-base sm:text-lg font-bold">
                Exchange Proposal Sent Successfully!
              </p>
              <p>
                Reference ID: <strong>{submittedOffer.id}</strong> · Verification
                Code: <strong className="font-mono">{submittedOffer.verificationCode}</strong>
              </p>
              <p>
                Total Value Offered:{" "}
                <strong>
                  ₹{Number(submittedOffer.estimatedValue).toLocaleString("en-IN")}
                </strong>{" "}
                for{" "}
                <strong>
                  {submittedOffer.listingTitle} (₹
                  {Number(submittedOffer.targetValue).toLocaleString("en-IN")})
                </strong>
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="rounded-2xl border border-[#EDE5D5] bg-[#FAF6EE] p-4 space-y-2.5">
              <p className="text-[11px] font-bold uppercase tracking-wider text-[#7A5628]">
                Your Exchange Product Bundle (
                {submittedOffer.offeredProducts?.length || 1})
              </p>
              <div className="space-y-2.5">
                {(submittedOffer.offeredProducts?.length
                  ? submittedOffer.offeredProducts
                  : [
                      {
                        title: submittedOffer.offeredItem,
                        quantity: submittedOffer.offeredQuantity,
                        estimatedValue: submittedOffer.estimatedValue,
                        condition: submittedOffer.offeredCondition,
                        offeredImageUrl: submittedOffer.offeredImageUrl,
                        proofPhotoUrl: submittedOffer.proofPhotoUrl,
                      },
                    ]
                ).map((prod, idx) => (
                  <div
                    key={`receipt-prod-${idx}`}
                    className="rounded-xl border border-[#E5DBC8] bg-white p-2.5 space-y-2 text-xs"
                  >
                    <div className="flex items-start justify-between gap-2.5">
                      <div className="flex items-start gap-2.5 min-w-0">
                        {prod.offeredImageUrl && (
                          <img
                            src={prod.offeredImageUrl}
                            alt={prod.title}
                            className="h-12 w-12 rounded-lg object-cover border border-[#E5DBC8] shrink-0"
                          />
                        )}
                        <div className="min-w-0">
                          <p className="font-bold text-[#14351F] truncate">
                            {idx + 1}. {prod.title}
                          </p>
                          <p className="text-[11px] text-[#5A5349]">
                            {prod.quantity} · {prod.condition}
                            {prod.purityStandard ? ` · ${prod.purityStandard}` : ""}
                          </p>
                          {prod.brandOrOrigin && (
                            <p className="text-[10px] text-[#7A5628] truncate">
                              Source: {prod.brandOrOrigin}
                            </p>
                          )}
                          {prod.itemDescription && (
                            <p className="text-[10px] text-[#4D5A4E] line-clamp-2">
                              {prod.itemDescription}
                            </p>
                          )}
                        </div>
                      </div>
                      <span className="font-bold text-[#7B1B28] shrink-0">
                        ₹{Number(prod.estimatedValue || 0).toLocaleString("en-IN")}
                      </span>
                    </div>
                    {(prod.proofPhotoUrl || prod.supportingProofUrl) && (
                      <div className="flex items-center gap-2 pt-1 border-t border-[#F4ECE0]">
                        {prod.proofPhotoUrl && (
                          <img
                            src={prod.proofPhotoUrl}
                            alt={`${prod.title} verification proof`}
                            className="h-9 w-11 rounded object-cover border border-[#3C763D]"
                          />
                        )}
                        {prod.supportingProofUrl && (
                          <img
                            src={prod.supportingProofUrl}
                            alt={`${prod.title} supporting proof`}
                            className="h-9 w-11 rounded object-cover border border-[#E5DBC8]"
                          />
                        )}
                        <span className="text-[10px] font-semibold text-[#2E6A3C]">
                          Verified Photo &amp; Proof Attached
                        </span>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-[#EDE5D5] bg-[#FAF6EE] p-4 space-y-2.5">
              <p className="text-[11px] font-bold uppercase tracking-wider text-[#7A5628]">
                Balance Settlement &amp; Handover
              </p>
              <div className="rounded-xl border border-[#E5DBC8] bg-white p-3 text-xs space-y-1.5 text-[#1D2D21]">
                <p>
                  <strong>Price Match Status:</strong>{" "}
                  {submittedOffer.settlementDirection === "equal"
                    ? "Exact Equal Value Swap (₹0 Balance)"
                    : submittedOffer.settlementDirection === "proposer_pays_online"
                      ? `Remaining ₹${Number(submittedOffer.settlementAmount).toLocaleString("en-IN")} (${submittedOffer.settlementPaymentStatus === "paid_in_escrow" ? `Paid in Escrow · ${submittedOffer.settlementTransactionId}` : "Pending Online Pay"})`
                      : `Requested ₹${Number(submittedOffer.settlementAmount).toLocaleString("en-IN")} Online from Owner`}
                </p>
                <p>
                  <strong>Pickup / Courier:</strong>{" "}
                  {submittedOffer.fulfillmentMode} · {submittedOffer.pickupCity} (
                  {submittedOffer.pickupPinCode})
                </p>
                <p>
                  <strong>Scheduled Date:</strong> {submittedOffer.proposedDate} ·{" "}
                  {submittedOffer.preferredSlot}
                </p>
                <p>
                  <strong>Contact:</strong> {submittedOffer.contactPhone}
                </p>
              </div>
              <div className="flex items-center gap-2 pt-1">
                {submittedOffer.offeredImageUrl && (
                  <img
                    src={submittedOffer.offeredImageUrl}
                    alt="Offered product"
                    className="h-14 w-16 rounded-lg object-cover border border-[#E5DBC8]"
                  />
                )}
                {submittedOffer.proofPhotoUrl && (
                  <img
                    src={submittedOffer.proofPhotoUrl}
                    alt="Verification proof"
                    className="h-14 w-16 rounded-lg object-cover border border-[#3C763D]"
                  />
                )}
                {submittedOffer.supportingProofUrl && (
                  <img
                    src={submittedOffer.supportingProofUrl}
                    alt="Supporting proof"
                    className="h-14 w-16 rounded-lg object-cover border border-[#E5DBC8]"
                  />
                )}
              </div>
            </div>
          </div>

          <div className="pt-2 flex flex-wrap justify-end gap-3">
            {onViewExchangeDesk && (
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onViewExchangeDesk();
                }}
                className="min-h-[42px] inline-flex items-center gap-2 rounded-full border border-[#1D4E2F]/30 bg-[#EFF4E4] px-5 py-2 text-xs font-bold text-[#14351F] hover:bg-[#DCEBD2] transition-colors cursor-pointer"
              >
                <span>View in Exchange Desk</span>
                <ArrowRight aria-hidden="true" className="h-3.5 w-3.5" />
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              className="min-h-[42px] rounded-full bg-gradient-to-r from-[#871B2A] to-[#6B1320] px-6 py-2 text-xs font-bold text-white hover:brightness-110 transition-all cursor-pointer"
            >
              Done &amp; Back to Product
            </button>
          </div>
        </div>
      ) : (
        <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-4">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {BARTER_STEPS.map((st) => {
              const isActive = currentStep === st.id;
              const isDone = currentStep > st.id;
              return (
                <button
                  key={st.id}
                  type="button"
                  onClick={() => {
                    if (st.id <= currentStep) setCurrentStep(st.id);
                  }}
                  className={`rounded-xl border px-3 py-2 text-left transition-all flex items-center gap-2.5 ${
                    isActive
                      ? "border-[#7B1B28] bg-[#7B1B28] text-white shadow-sm"
                      : isDone
                        ? "border-[#3C763D]/40 bg-[#EFF4E4] text-[#14351F] cursor-pointer hover:border-[#3C763D]"
                        : "border-[#E5DBC8] bg-[#FAF6EE] text-[#787066] cursor-default"
                  }`}
                >
                  <span
                    className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[11px] font-bold ${
                      isActive
                        ? "bg-white text-[#7B1B28]"
                        : isDone
                          ? "bg-[#2E6A3C] text-white"
                          : "bg-white border border-[#D4CAB7] text-[#5A5349]"
                    }`}
                  >
                    {isDone ? (
                      <Check aria-hidden="true" className="h-3.5 w-3.5" />
                    ) : (
                      st.id
                    )}
                  </span>
                  <div className="min-w-0">
                    <p className="text-[11px] font-bold leading-tight truncate">
                      {st.title}
                    </p>
                    <p
                      className={`text-[10px] truncate ${
                        isActive ? "text-white/80" : "text-[#5A5349]"
                      }`}
                    >
                      {st.subtitle}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          <div className="rounded-2xl border border-[#DCE6CB] bg-[#F5F9EE] p-3.5 sm:p-4 grid grid-cols-1 md:grid-cols-[1fr_auto_1fr] items-center gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <img
                src={item?.image}
                alt={item?.title}
                className="h-14 w-14 rounded-xl object-cover border border-[#DCE6CB] shrink-0"
              />
              <div className="min-w-0">
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#2E6A3C]">
                  You Want to Receive
                </span>
                <p className="font-serif text-sm font-bold text-[#14351F] truncate">
                  {item?.title}
                </p>
                <p className="text-[11px] font-semibold text-[#7B1B28]">
                  Target Value: ₹{targetPrice.toLocaleString("en-IN")} ·{" "}
                  <span className="text-[#4D5A4E]">
                    {item?.quantityLabel || "Listed Batch"}
                  </span>
                </p>
              </div>
            </div>

            <div className="flex flex-col items-center justify-center gap-1">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#153D23] text-white shadow-sm">
                <Repeat aria-hidden="true" className="h-4 w-4" />
              </span>
              <span
                className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold whitespace-nowrap ${
                  priceDiff === 0
                    ? "bg-[#DCEBD2] text-[#1E562E]"
                    : isHigherOffer
                      ? "bg-[#FAF5E8] text-[#7A5628] border border-[#D4B882]"
                      : "bg-[#FBEAE8] text-[#7B1B28]"
                }`}
              >
                {priceDiff === 0
                  ? "Exact Match (₹0)"
                  : isLowerOffer
                    ? `₹${remainingAmount.toLocaleString("en-IN")} Short`
                    : `+₹${remainingAmount.toLocaleString("en-IN")} Higher`}
              </span>
            </div>

            <div className="flex items-center gap-3 min-w-0">
              {watchedProducts?.[0]?.offeredImageUrl ? (
                <img
                  src={watchedProducts[0].offeredImageUrl}
                  alt="Your offered item"
                  className="h-14 w-14 rounded-xl object-cover border border-[#C9A45C] shrink-0"
                />
              ) : (
                <div className="h-14 w-14 rounded-xl border border-dashed border-[#C9A45C] bg-white flex items-center justify-center text-[#7A5628] shrink-0">
                  <Camera aria-hidden="true" className="h-5 w-5" />
                </div>
              )}
              <div className="min-w-0">
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#7B1B28]">
                  Your Exchange Bundle ({fields.length}{" "}
                  {fields.length === 1 ? "Product" : "Products"})
                </span>
                <p className="font-serif text-sm font-bold text-[#14351F] truncate">
                  {watchedProducts?.[0]?.title?.trim() ||
                    "Add your exchange product(s) below"}
                </p>
                <p className="text-[11px] font-semibold text-[#1E562E]">
                  Total Value: ₹{offerPrice.toLocaleString("en-IN")}
                </p>
              </div>
            </div>
          </div>

          {currentStep === 1 && (
            <EShopFormSection
              step="01"
              title="Add Your Exchange Product(s) & Match Price"
              hint="Add 1+ products or pay remaining online"
            >
              <div className="space-y-4">
                {fields.map((fieldItem, idx) => {
                  const prodErr = form.formState.errors.offeredProducts?.[idx];
                  return (
                    <div
                      key={fieldItem.id}
                      className="rounded-2xl border border-[#E2D6C1] bg-white p-4 space-y-3.5"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#F1E8D8] pb-2">
                        <span className="text-xs font-bold text-[#14351F]">
                          Exchange Product #{idx + 1}{" "}
                          <span className="text-[11px] font-normal text-[#5A5349]">
                            (Enter details of what you are giving)
                          </span>
                        </span>
                        {fields.length > 1 && (
                          <button
                            type="button"
                            onClick={() => remove(idx)}
                            className="inline-flex items-center gap-1 rounded-full border border-red-200 bg-red-50 px-2.5 py-1 text-[10px] font-bold text-red-700 hover:bg-red-100 cursor-pointer"
                          >
                            <Trash2 aria-hidden="true" className="h-3 w-3" />
                            <span>Remove Product</span>
                          </button>
                        )}
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 items-start">
                        <div className="sm:col-span-2">
                          <InputField
                            name={`offeredProducts.${idx}.title`}
                            label="Product Name (What are you giving?) *"
                            control={form.control}
                            shrink
                            InputLabelProps={{ shrink: true }}
                            error={prodErr?.title}
                          />
                          <FieldError error={prodErr?.title} />
                        </div>
                        <div>
                          <InputField
                            name={`offeredProducts.${idx}.estimatedValue`}
                            label="Your Product Value (₹) *"
                            type="number"
                            control={form.control}
                            shrink
                            InputLabelProps={{ shrink: true }}
                            error={prodErr?.estimatedValue}
                          />
                          <FieldError error={prodErr?.estimatedValue} />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 items-start">
                        <div>
                          <DropdownField
                            name={`offeredProducts.${idx}.category`}
                            control={form.control}
                            dataArray={BARTER_CATEGORIES}
                            placeholder="Product Category *"
                            isSearchable={false}
                            error={prodErr?.category}
                          />
                          <FieldError error={prodErr?.category} />
                        </div>
                        <div>
                          <DropdownField
                            name={`offeredProducts.${idx}.condition`}
                            control={form.control}
                            dataArray={BARTER_CONDITION_GRADES}
                            placeholder="Condition / Freshness *"
                            isSearchable={false}
                            error={prodErr?.condition}
                          />
                          <FieldError error={prodErr?.condition} />
                        </div>
                        <div>
                          <DropdownField
                            name={`offeredProducts.${idx}.purityStandard`}
                            control={form.control}
                            dataArray={BARTER_PURITY_STANDARDS}
                            placeholder="Purity Standard *"
                            isSearchable={false}
                            error={prodErr?.purityStandard}
                          />
                          <FieldError error={prodErr?.purityStandard} />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 items-start">
                        <div>
                          <InputField
                            name={`offeredProducts.${idx}.quantity`}
                            label="Quantity & Pack (e.g., 2 jars · 500g) *"
                            control={form.control}
                            shrink
                            InputLabelProps={{ shrink: true }}
                            error={prodErr?.quantity}
                          />
                          <FieldError error={prodErr?.quantity} />
                        </div>
                        <div>
                          <DatePickerField
                            name={`offeredProducts.${idx}.batchDate`}
                            label="Prep / Harvest / Buy Date *"
                            control={form.control}
                            disableFuture
                            error={prodErr?.batchDate}
                          />
                          <FieldError error={prodErr?.batchDate} />
                        </div>
                        <div>
                          <InputField
                            name={`offeredProducts.${idx}.shelfLife`}
                            label="Expiry / Shelf Life Remaining *"
                            control={form.control}
                            shrink
                            InputLabelProps={{ shrink: true }}
                            error={prodErr?.shelfLife}
                          />
                          <FieldError error={prodErr?.shelfLife} />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-start">
                        <div>
                          <InputField
                            name={`offeredProducts.${idx}.brandOrOrigin`}
                            label="Brand / Farm / Vaidya Source (Optional)"
                            control={form.control}
                            shrink
                            InputLabelProps={{ shrink: true }}
                            error={prodErr?.brandOrOrigin}
                          />
                        </div>
                        <div>
                          <InputField
                            name={`offeredProducts.${idx}.itemDescription`}
                            label="Full Product Details (Ingredients / Packaging)"
                            control={form.control}
                            shrink
                            InputLabelProps={{ shrink: true }}
                            error={prodErr?.itemDescription}
                          />
                        </div>
                      </div>
                    </div>
                  );
                })}

                <div className="rounded-xl border border-dashed border-[#2E6A3C]/40 bg-[#F2F7EC] px-4 py-3 flex flex-wrap items-center justify-between gap-3">
                  <div className="text-xs text-[#14351F]">
                    <p className="font-bold">
                      {isLowerOffer
                        ? `Your products total ₹${offerPrice.toLocaleString("en-IN")} (₹${remainingAmount.toLocaleString("en-IN")} less than ₹${targetPrice.toLocaleString("en-IN")})`
                        : isHigherOffer
                          ? `Your products total ₹${offerPrice.toLocaleString("en-IN")} (+₹${remainingAmount.toLocaleString("en-IN")} above target)`
                          : `Exact Match! Your products equal ₹${targetPrice.toLocaleString("en-IN")}`}
                    </p>
                    <p className="text-[11px] text-[#3B4C3E]">
                      Add another product (with its own full info, photo &amp; verification proof in Step 2) to match or bundle items.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={handleAddAnotherProduct}
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#153D23] px-4 py-2 text-xs font-bold text-white shadow-sm hover:bg-[#0F2E1A] transition-colors cursor-pointer"
                  >
                    <Plus aria-hidden="true" className="h-3.5 w-3.5" />
                    <span>Add Another Product</span>
                  </button>
                </div>
              </div>

              <div className="rounded-xl border border-[#EDE5D5] bg-white p-3.5 sm:p-4 space-y-2.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="text-xs font-bold text-[#0F3D26]">
                    {isLowerOffer
                      ? `How would you like to settle the remaining ₹${remainingAmount.toLocaleString("en-IN")}? *`
                      : isHigherOffer
                        ? `Your bundle is ₹${remainingAmount.toLocaleString("en-IN")} higher — how should the owner settle? *`
                        : "Price Difference Status *"}
                  </p>
                  {isLowerOffer && (
                    <button
                      type="button"
                      onClick={handleAddAnotherProduct}
                      className="inline-flex items-center gap-1 rounded-full border border-[#153D23]/30 bg-[#F2F7EC] px-3 py-1 text-[11px] font-bold text-[#14351F] hover:bg-[#DCEBD2] cursor-pointer"
                    >
                      <Plus aria-hidden="true" className="h-3 w-3" />
                      <span>Add Item Worth ₹{remainingAmount.toLocaleString("en-IN")}</span>
                    </button>
                  )}
                </div>
                <RadioField
                  name="settlementMode"
                  control={form.control}
                  dataArray={settlementOptions}
                  error={form.formState.errors.settlementMode}
                />
              </div>

              {needsBonusInput && (
                <div>
                  <InputField
                    name="bonusItemsNote"
                    label={`Describe Extra Items Covering ₹${remainingAmount.toLocaleString("en-IN")} *`}
                    control={form.control}
                    shrink
                    InputLabelProps={{ shrink: true }}
                    error={form.formState.errors.bonusItemsNote}
                  />
                  <FieldError error={form.formState.errors.bonusItemsNote} />
                </div>
              )}

              {needsOnlinePayPanel && (
                <div className="rounded-xl border border-[#DCE6CB] bg-[#EFF4E4] p-3.5 sm:p-4 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2 text-xs font-bold text-[#14351F]">
                      <CreditCard
                        aria-hidden="true"
                        className="h-4 w-4 text-[#7B1B28] shrink-0"
                      />
                      <span>
                        {isLowerOffer
                          ? `Remaining Amount to Pay Online: ₹${remainingAmount.toLocaleString("en-IN")}`
                          : `Remaining Amount Requested Online from Seller: ₹${remainingAmount.toLocaleString("en-IN")}`}
                      </span>
                    </div>
                    <span className="rounded-full bg-[#153D23] px-2.5 py-0.5 text-[10px] font-bold text-white">
                      100% Escrow Protected
                    </span>
                  </div>

                  <div className="rounded-xl border border-[#DCE6CB] bg-white p-3 space-y-1.5">
                    <p className="text-xs font-bold text-[#0F3D26]">
                      {isLowerOffer
                        ? "Choose Online Payment Method *"
                        : "Preferred Method to Receive Owner's Online Payment *"}
                    </p>
                    <RadioField
                      name="settlementPaymentMethod"
                      control={form.control}
                      dataArray={ONLINE_BALANCE_METHODS}
                      error={form.formState.errors.settlementPaymentMethod}
                    />
                  </div>

                  {isLowerOffer && (
                    <div className="rounded-xl border border-[#DCE6CB] bg-white p-3 space-y-1.5">
                      <p className="text-xs font-bold text-[#0F3D26]">
                        When should the remaining ₹
                        {remainingAmount.toLocaleString("en-IN")} be paid?
                      </p>
                      <RadioField
                        name="payBalanceTiming"
                        control={form.control}
                        dataArray={PAY_TIMING_OPTIONS}
                        error={form.formState.errors.payBalanceTiming}
                      />
                    </div>
                  )}
                </div>
              )}
            </EShopFormSection>
          )}

          {currentStep === 2 && (
            <EShopFormSection
              step="02"
              title="Upload Photos, Verification Proof & Condition for Each Product"
              hint={`${fields.length} ${fields.length === 1 ? "Product" : "Products"} to Verify`}
            >
              <div className="rounded-xl border border-[#DCE6CB] bg-[#EFF4E4] px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs text-[#1E472D]">
                <div className="flex items-center gap-2">
                  <ShieldCheck
                    aria-hidden="true"
                    className="h-4 w-4 text-[#2E6A3C] shrink-0"
                  />
                  <span>
                    Write code{" "}
                    <strong className="font-mono text-[#7B1B28] bg-white px-2 py-0.5 rounded border border-[#DCE6CB]">
                      {verificationCode}
                    </strong>{" "}
                    with today&apos;s date on paper beside each item for Photo
                    #2.
                  </span>
                </div>
              </div>

              <div className="space-y-4">
                {fields.map((fieldItem, idx) => {
                  const prod = watchedProducts?.[idx] || {};
                  const prodErr = form.formState.errors.offeredProducts?.[idx];
                  const prodTitle =
                    prod.title?.trim() || `Exchange Product #${idx + 1}`;
                  return (
                    <div
                      key={fieldItem.id}
                      className="rounded-2xl border border-[#E2D6C1] bg-white p-4 space-y-4"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#F1E8D8] pb-2">
                        <div>
                          <span className="text-xs font-bold text-[#14351F]">
                            Product #{idx + 1}: {prodTitle}
                          </span>
                          <p className="text-[11px] text-[#5A5349]">
                            Value: ₹
                            {Number(prod.estimatedValue || 0).toLocaleString(
                              "en-IN",
                            )}{" "}
                            · {prod.quantity || "Pack size"}
                          </p>
                        </div>
                        <span className="rounded-full bg-[#FAF6EE] border border-[#E5DBC8] px-2.5 py-0.5 text-[10px] font-bold text-[#7A5628]">
                          Photo &amp; Proof Verification
                        </span>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-start">
                        <ProofUploadSlot
                          label={`1. ${prodTitle} Photo *`}
                          helperText="Clear daylight photo showing this actual item."
                          imageUrl={prod.offeredImageUrl}
                          fileName={prod.offeredImageName}
                          error={prodErr?.offeredImageUrl}
                          Icon={ImagePlus}
                          badgeText="Required"
                          onSelectFile={(file) =>
                            compressUploadedImage(
                              file,
                              (dataUrl, name) => {
                                form.setValue(
                                  `offeredProducts.${idx}.offeredImageUrl`,
                                  dataUrl,
                                  { shouldValidate: true },
                                );
                                form.setValue(
                                  `offeredProducts.${idx}.offeredImageName`,
                                  name,
                                );
                                notify?.(`Photo attached for ${prodTitle}`);
                              },
                              notify,
                            )
                          }
                          onClear={() => {
                            form.setValue(
                              `offeredProducts.${idx}.offeredImageUrl`,
                              "",
                              { shouldValidate: true },
                            );
                            form.setValue(
                              `offeredProducts.${idx}.offeredImageName`,
                              "",
                            );
                          }}
                        />

                        <ProofUploadSlot
                          label="2. Live Possession Proof Photo *"
                          helperText={`Item pictured beside handwritten "${verificationCode}" note.`}
                          imageUrl={prod.proofPhotoUrl}
                          fileName={prod.proofPhotoName}
                          error={prodErr?.proofPhotoUrl}
                          Icon={ShieldCheck}
                          badgeText="Anti-Fake Proof"
                          onSelectFile={(file) =>
                            compressUploadedImage(
                              file,
                              (dataUrl, name) => {
                                form.setValue(
                                  `offeredProducts.${idx}.proofPhotoUrl`,
                                  dataUrl,
                                  { shouldValidate: true },
                                );
                                form.setValue(
                                  `offeredProducts.${idx}.proofPhotoName`,
                                  name,
                                );
                                notify?.(`Proof photo attached for ${prodTitle}`);
                              },
                              notify,
                            )
                          }
                          onClear={() => {
                            form.setValue(
                              `offeredProducts.${idx}.proofPhotoUrl`,
                              "",
                              { shouldValidate: true },
                            );
                            form.setValue(
                              `offeredProducts.${idx}.proofPhotoName`,
                              "",
                            );
                          }}
                        />
                      </div>

                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-[#7A5628]">
                          Quick Sample Photos:
                        </span>
                        {BARTER_PHOTO_PRESETS.slice(0, 3).map((preset) => (
                          <button
                            key={`${fieldItem.id}-${preset.key}`}
                            type="button"
                            onClick={() => {
                              form.setValue(
                                `offeredProducts.${idx}.offeredImageUrl`,
                                preset.image,
                                { shouldValidate: true },
                              );
                              form.setValue(
                                `offeredProducts.${idx}.offeredImageName`,
                                preset.label,
                              );
                              if (!prod.proofPhotoUrl) {
                                form.setValue(
                                  `offeredProducts.${idx}.proofPhotoUrl`,
                                  preset.image,
                                  { shouldValidate: true },
                                );
                                form.setValue(
                                  `offeredProducts.${idx}.proofPhotoName`,
                                  `${verificationCode}-${preset.key}-p${idx + 1}.jpg`,
                                );
                              }
                            }}
                            className="rounded-full border border-[#EDE5D5] bg-[#FAF6EE] px-2.5 py-1 text-[10px] font-semibold text-[#0F3D26] hover:border-[#C9A45C] cursor-pointer"
                          >
                            {preset.label}
                          </button>
                        ))}
                      </div>

                      <div className="pt-2 border-t border-[#F1E8D8] space-y-3">
                        <div className="rounded-xl border border-[#EDE5D5] bg-[#FAF6EE]/50 p-3 space-y-1.5">
                          <p className="text-xs font-bold text-[#0F3D26]">
                            Any Opened Outer Seal, Minor Dent, or Near-Expiry on{" "}
                            {prodTitle}? *
                          </p>
                          <RadioField
                            name={`offeredProducts.${idx}.hasDisclosedFlaws`}
                            control={form.control}
                            dataArray={FLAW_OPTIONS}
                            error={prodErr?.hasDisclosedFlaws}
                          />
                        </div>

                        {prod.hasDisclosedFlaws === "Yes" && (
                          <div>
                            <InputArea
                              name={`offeredProducts.${idx}.flawDetails`}
                              label="Describe Opened Seal / Minor Flaw Honestly *"
                              placeholder="Specify seal condition, remaining quantity, or packaging scuff and attach close-up below..."
                              control={form.control}
                              minRows={2}
                            />
                            <FieldError error={prodErr?.flawDetails} />
                          </div>
                        )}

                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 items-start">
                          <div>
                            <DropdownField
                              name={`offeredProducts.${idx}.supportingProofType`}
                              control={form.control}
                              dataArray={SUPPORTING_PROOF_TYPES}
                              placeholder="Supporting Proof Type"
                              isSearchable={false}
                              error={prodErr?.supportingProofType}
                            />
                            <FieldError error={prodErr?.supportingProofType} />
                          </div>
                          <div className="sm:col-span-2">
                            <ProofUploadSlot
                              label={
                                prod.hasDisclosedFlaws === "Yes"
                                  ? "3. Close-Up of Seal / Flaw (Required) *"
                                  : "3. Purchase Bill / Organic Certificate / Batch Label"
                              }
                              helperText="Upload batch expiry stamp, invoice receipt, purity certificate, or seal close-up."
                              imageUrl={prod.supportingProofUrl}
                              fileName={prod.supportingProofName}
                              error={prodErr?.supportingProofUrl}
                              Icon={FileCheck2}
                              optional={prod.hasDisclosedFlaws !== "Yes"}
                              onSelectFile={(file) =>
                                compressUploadedImage(
                                  file,
                                  (dataUrl, name) => {
                                    form.setValue(
                                      `offeredProducts.${idx}.supportingProofUrl`,
                                      dataUrl,
                                      { shouldValidate: true },
                                    );
                                    form.setValue(
                                      `offeredProducts.${idx}.supportingProofName`,
                                      name,
                                    );
                                    notify?.(
                                      `Supporting proof attached for ${prodTitle}`,
                                    );
                                  },
                                  notify,
                                )
                              }
                              onClear={() => {
                                form.setValue(
                                  `offeredProducts.${idx}.supportingProofUrl`,
                                  "",
                                  { shouldValidate: true },
                                );
                                form.setValue(
                                  `offeredProducts.${idx}.supportingProofName`,
                                  "",
                                );
                              }}
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </EShopFormSection>
          )}

          {currentStep === 3 && (
            <EShopFormSection
              step="03"
              title="Pickup / Courier Location, Date & Contact Details"
              hint="Safe Exchange Logistics"
            >
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 items-start">
                <div>
                  <InputField
                    name="pickupCity"
                    label="Your City / Village *"
                    control={form.control}
                    shrink
                    InputLabelProps={{ shrink: true }}
                    error={form.formState.errors.pickupCity}
                  />
                  <FieldError error={form.formState.errors.pickupCity} />
                </div>
                <div>
                  <InputField
                    name="pickupPinCode"
                    label="6-Digit PIN Code *"
                    control={form.control}
                    shrink
                    InputLabelProps={{ shrink: true }}
                    error={form.formState.errors.pickupPinCode}
                  />
                  <FieldError error={form.formState.errors.pickupPinCode} />
                </div>
                <div>
                  <InputField
                    name="contactPhone"
                    label="Mobile / WhatsApp Number *"
                    control={form.control}
                    dontCapitalize
                    shrink
                    InputLabelProps={{ shrink: true }}
                    error={form.formState.errors.contactPhone}
                  />
                  <FieldError error={form.formState.errors.contactPhone} />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 items-start">
                <div>
                  <DropdownField
                    name="fulfillmentMode"
                    control={form.control}
                    dataArray={FULFILLMENT_MODES}
                    placeholder="How will you exchange? *"
                    isSearchable={false}
                    error={form.formState.errors.fulfillmentMode}
                  />
                  <FieldError error={form.formState.errors.fulfillmentMode} />
                </div>
                <div>
                  <DatePickerField
                    name="proposedDate"
                    label="Preferred Exchange Date *"
                    control={form.control}
                    disablePast
                    error={form.formState.errors.proposedDate}
                  />
                  <FieldError error={form.formState.errors.proposedDate} />
                </div>
                <div>
                  <DropdownField
                    name="preferredSlot"
                    control={form.control}
                    dataArray={PREFERRED_TIME_SLOTS}
                    placeholder="Preferred Time Slot *"
                    isSearchable={false}
                    error={form.formState.errors.preferredSlot}
                  />
                  <FieldError error={form.formState.errors.preferredSlot} />
                </div>
              </div>

              <div className="rounded-xl border border-[#DFC99B] bg-[#FAF5E8] p-3 flex items-start gap-2.5 text-[11px] text-[#0F3D26]">
                <ShieldAlert
                  aria-hidden="true"
                  className="h-4 w-4 text-[#7B1B28] shrink-0 mt-0.5"
                />
                <p className="leading-relaxed">
                  {fulfillmentValue === "Courier Both Sides Escrow"
                    ? "Courier Escrow Safety: Both parties share insured courier waybills/tracking numbers before release."
                    : fulfillmentValue === "Swap at SwaGrama"
                      ? "SafeTrade Sanctuary Zone: In-person exchange is verified at the SwaGrama Lavale reception desk."
                      : "Local SafeTrade Reminder: Meet in a well-lit public place and inspect expiry/seal before confirming."}
                </p>
              </div>

              <div>
                <InputArea
                  name="message"
                  label="Message for Product Owner (Ingredients, Storage & Pickup Notes) *"
                  placeholder="Share product purity details, storage condition, and preferred meetup notes..."
                  control={form.control}
                  minRows={3}
                />
                <FieldError error={form.formState.errors.message} />
              </div>

              <div className="rounded-xl border border-[#EDE5D5] bg-white px-3 py-2">
                <CheckBoxField
                  name="acceptSwapTerms"
                  control={form.control}
                  label="I confirm I physically possess all listed items, all uploaded photos & proof are genuine, and I agree to JYA's Safe Barter Guidelines."
                  className="text-[#0F3D26] text-xs"
                />
                <FieldError error={form.formState.errors.acceptSwapTerms} />
              </div>
            </EShopFormSection>
          )}

          {currentStep === 4 && (
            <EShopFormSection
              step="04"
              title="Final Review & Preview Before Submitting"
              hint="Verify Every Detail"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="rounded-xl border border-[#E5DBC8] bg-white p-4 space-y-2.5">
                  <div className="flex items-center justify-between">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-[#7A5628]">
                      Products You Are Offering ({fields.length})
                    </p>
                    <button
                      type="button"
                      onClick={() => setCurrentStep(1)}
                      className="text-[11px] font-bold text-[#7B1B28] hover:underline cursor-pointer"
                    >
                      Edit Products
                    </button>
                  </div>
                  <div className="space-y-2.5">
                    {(allFormValues.offeredProducts || []).map((prod, idx) => (
                      <div
                        key={`preview-prod-${idx}`}
                        className="rounded-xl border border-[#F1E8D8] bg-[#FAF6EE] p-3 space-y-2 text-xs"
                      >
                        <div className="flex items-start justify-between gap-2.5">
                          <div className="flex items-start gap-2.5 min-w-0">
                            {prod.offeredImageUrl && (
                              <img
                                src={prod.offeredImageUrl}
                                alt={prod.title || `Product #${idx + 1}`}
                                className="h-12 w-12 rounded-lg object-cover border border-[#E5DBC8] shrink-0"
                              />
                            )}
                            <div className="min-w-0">
                              <p className="font-bold text-[#14351F] truncate">
                                {idx + 1}. {prod.title}
                              </p>
                              <p className="text-[11px] text-[#5A5349]">
                                {prod.quantity} ·{" "}
                                {getDropdownValue(prod.condition)} ·{" "}
                                {getDropdownValue(prod.purityStandard)}
                              </p>
                              {prod.brandOrOrigin && (
                                <p className="text-[10px] text-[#7A5628] truncate">
                                  Source: {prod.brandOrOrigin}
                                </p>
                              )}
                              {prod.itemDescription && (
                                <p className="text-[10px] text-[#4D5A4E] line-clamp-2">
                                  {prod.itemDescription}
                                </p>
                              )}
                            </div>
                          </div>
                          <span className="font-bold text-[#7B1B28] shrink-0">
                            ₹
                            {Number(prod.estimatedValue || 0).toLocaleString(
                              "en-IN",
                            )}
                          </span>
                        </div>
                        <div className="flex flex-wrap items-center gap-2 pt-1 border-t border-[#ECE2D0]">
                          {prod.proofPhotoUrl && (
                            <img
                              src={prod.proofPhotoUrl}
                              alt={`Proof ${idx + 1}`}
                              className="h-9 w-11 rounded object-cover border border-[#3C763D]"
                            />
                          )}
                          {prod.supportingProofUrl && (
                            <img
                              src={prod.supportingProofUrl}
                              alt={`Supporting ${idx + 1}`}
                              className="h-9 w-11 rounded object-cover border border-[#E5DBC8]"
                            />
                          )}
                          <span className="text-[10px] font-semibold text-[#2E6A3C]">
                            {prod.hasDisclosedFlaws === "Yes"
                              ? `Disclosed: ${prod.flawDetails}`
                              : "Unopened / Verified Photos"}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="pt-2 border-t border-[#F1E8D8] flex items-center justify-between text-xs font-bold">
                    <span className="text-[#14351F]">Total Offered Value</span>
                    <span className="text-[#1E562E]">
                      ₹{offerPrice.toLocaleString("en-IN")} (vs Target ₹
                      {targetPrice.toLocaleString("en-IN")})
                    </span>
                  </div>
                  <div className="rounded-lg bg-[#EFF4E4] px-3 py-2 text-[11px] font-semibold text-[#14351F]">
                    {priceDiff === 0
                      ? "Balance: Exact Match (₹0 Remaining)"
                      : isLowerOffer &&
                          watchedSettlementMode === "pay_online_balance"
                        ? `Online Payment: You pay remaining ₹${remainingAmount.toLocaleString("en-IN")} via ${allFormValues.settlementPaymentMethod} (${watchedPayTiming === "now" ? "Now in Escrow" : "When Owner Accepts"})`
                        : isHigherOffer &&
                            watchedSettlementMode === "request_online_balance"
                          ? `Requested Balance: Owner pays ₹${remainingAmount.toLocaleString("en-IN")} online (${allFormValues.settlementPaymentMethod})`
                          : `Balance Choice: ${settlementOptions.find((o) => o.id === watchedSettlementMode)?.label || watchedSettlementMode}`}
                  </div>
                </div>

                <div className="rounded-xl border border-[#E5DBC8] bg-white p-4 space-y-3">
                  <div className="flex items-center justify-between">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-[#7A5628]">
                      Photos, Proof &amp; Handover
                    </p>
                    <div className="flex gap-3">
                      <button
                        type="button"
                        onClick={() => setCurrentStep(2)}
                        className="text-[11px] font-bold text-[#7B1B28] hover:underline cursor-pointer"
                      >
                        Edit Photos
                      </button>
                      <button
                        type="button"
                        onClick={() => setCurrentStep(3)}
                        className="text-[11px] font-bold text-[#7B1B28] hover:underline cursor-pointer"
                      >
                        Edit Pickup
                      </button>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    {(allFormValues.offeredProducts || []).map((prod, idx) => (
                      <div
                        key={`step4-thumb-${idx}`}
                        className="flex items-center gap-2"
                      >
                        {prod.offeredImageUrl && (
                          <img
                            src={prod.offeredImageUrl}
                            alt={`Product ${idx + 1}`}
                            className="h-14 w-16 rounded-lg object-cover border border-[#E5DBC8]"
                          />
                        )}
                        {prod.proofPhotoUrl && (
                          <img
                            src={prod.proofPhotoUrl}
                            alt={`Proof ${idx + 1}`}
                            className="h-14 w-16 rounded-lg object-cover border border-[#3C763D]"
                          />
                        )}
                      </div>
                    ))}
                  </div>

                  <div className="text-xs text-[#2B372D] space-y-1">
                    <p>
                      <strong>Handover:</strong>{" "}
                      {getDropdownValue(allFormValues.fulfillmentMode)} ·{" "}
                      {allFormValues.pickupCity} ({allFormValues.pickupPinCode})
                    </p>
                    <p>
                      <strong>Date &amp; Slot:</strong>{" "}
                      {allFormValues.proposedDate
                        ? new Date(allFormValues.proposedDate)
                            .toISOString()
                            .slice(0, 10)
                        : ""}{" "}
                      · {getDropdownValue(allFormValues.preferredSlot)}
                    </p>
                    <p>
                      <strong>Contact:</strong> {allFormValues.contactPhone}
                    </p>
                    <p>
                      <strong>Items Verified:</strong>{" "}
                      {(allFormValues.offeredProducts || []).length} product(s) with individual photos &amp; possession proofs
                    </p>
                  </div>
                </div>
              </div>
            </EShopFormSection>
          )}

          <div className="pt-2 flex flex-wrap items-center justify-between gap-3">
            <div>
              {currentStep > 1 && (
                <button
                  type="button"
                  onClick={() => setCurrentStep((s) => Math.max(1, s - 1))}
                  className="min-h-[42px] inline-flex items-center gap-1.5 rounded-full border border-[#0F3D26]/25 px-5 py-2 text-xs font-bold text-[#0F3D26] hover:bg-[#FAF5E8] transition-colors cursor-pointer"
                >
                  <ArrowLeft aria-hidden="true" className="h-3.5 w-3.5" />
                  <span>Previous Step</span>
                </button>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onClose}
                className="min-h-[42px] rounded-full border border-[#0F3D26]/25 px-5 py-2 text-xs font-bold text-[#0F3D26] hover:bg-[#FAF5E8] transition-colors cursor-pointer"
              >
                Cancel
              </button>

              {currentStep < 4 ? (
                <button
                  type="button"
                  onClick={handleNextStep}
                  className="min-h-[42px] inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#871B2A] to-[#6B1320] px-6 py-2 text-xs font-bold text-white hover:brightness-110 transition-all cursor-pointer"
                >
                  <span>
                    {currentStep === 3
                      ? "Preview Proposal"
                      : "Save & Next Step"}
                  </span>
                  <ArrowRight aria-hidden="true" className="h-3.5 w-3.5" />
                </button>
              ) : (
                <button
                  type="submit"
                  className="min-h-[42px] inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#871B2A] to-[#6B1320] px-6 py-2 text-xs font-bold text-white hover:brightness-110 transition-all cursor-pointer"
                >
                  <CheckCircle2 aria-hidden="true" className="h-4 w-4" />
                  <span>
                    {isLowerOffer &&
                    watchedSettlementMode === "pay_online_balance" &&
                    watchedPayTiming === "now"
                      ? `Pay ₹${remainingAmount.toLocaleString("en-IN")} Online & Submit`
                      : isHigherOffer &&
                          watchedSettlementMode === "request_online_balance"
                        ? `Submit & Request ₹${remainingAmount.toLocaleString("en-IN")} Online`
                        : "Confirm & Submit Exchange Proposal"}
                  </span>
                </button>
              )}
            </div>
          </div>
        </form>
      )}
    </EShopModalShell>
  );
}

export function BarterBalancePaymentModal({
  offer,
  roleMode = "seller",
  onClose,
  onConfirmPayment,
}) {
  const form = useForm({
    resolver: yupResolver(barterBalancePaymentSchema),
    defaultValues: {
      paymentMethod:
        offer?.settlementPaymentMethod || ONLINE_BALANCE_METHODS[0].id,
      paymentRef: "jya.member@okicici",
    },
  });

  const watchedMethod = useWatch({
    control: form.control,
    name: "paymentMethod",
  });

  if (!offer) return null;

  const amount = Number(offer.settlementAmount) || 0;
  const isSellerPaying = roleMode === "seller";

  const handlePaySubmit = (values) => {
    onConfirmPayment(offer.id, {
      paymentMethod: values.paymentMethod,
      acceptOnPay: isSellerPaying,
    });
    onClose();
  };

  return (
    <EShopModalShell
      open={Boolean(offer)}
      onClose={onClose}
      badge="Escrow Online Balance Settlement"
      title={`Pay Remaining Balance ₹${amount.toLocaleString("en-IN")} Online`}
      subtitle={
        isSellerPaying
          ? `${offer.proposerName} offered "${offer.offeredItem}" (Est. ₹${Number(offer.estimatedValue).toLocaleString("en-IN")}) which exceeds your listing by ₹${amount.toLocaleString("en-IN")}.`
          : `Complete your remaining ₹${amount.toLocaleString("en-IN")} online balance payment for "${offer.listingTitle}".`
      }
      maxWidthClass="lg"
    >
      <form
        onSubmit={form.handleSubmit(handlePaySubmit)}
        className="space-y-4"
      >
        <div className="rounded-2xl border border-[#DCE6CB] bg-[#EFF4E4] p-4 flex items-center justify-between gap-3">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-wider text-[#2E6A3C]">
              Remaining Swap Difference
            </p>
            <p className="font-serif text-xl font-bold text-[#14351F]">
              ₹{amount.toLocaleString("en-IN")}
            </p>
          </div>
          <span className="rounded-full bg-white px-3 py-1 text-[11px] font-bold text-[#1E562E] border border-[#DCE6CB]">
            Held Safely Until Swap Handover
          </span>
        </div>

        <div className="rounded-xl border border-[#EDE5D5] bg-white p-3.5 sm:p-4 space-y-1.5">
          <p className="text-xs font-bold text-[#0F3D26]">
            Select Online Payment Method *
          </p>
          <RadioField
            name="paymentMethod"
            control={form.control}
            dataArray={ONLINE_BALANCE_METHODS}
            error={form.formState.errors.paymentMethod}
          />
        </div>

        <div>
          <InputField
            name="paymentRef"
            label={
              watchedMethod === "UPI / QR Instant Pay"
                ? "UPI ID *"
                : watchedMethod === "Debit / Credit Card"
                  ? "Cardholder / Last 4 Digits *"
                  : "Bank Reference / Account Note *"
            }
            control={form.control}
            dontCapitalize
            shrink
            InputLabelProps={{ shrink: true }}
            error={form.formState.errors.paymentRef}
          />
          <FieldError error={form.formState.errors.paymentRef} />
        </div>

        <div className="pt-2 flex justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            className="min-h-[42px] rounded-full border border-[#0F3D26]/25 px-5 py-2 text-xs font-bold text-[#0F3D26] hover:bg-[#FAF5E8] transition-colors cursor-pointer"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="min-h-[42px] inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#871B2A] to-[#6B1320] px-6 py-2 text-xs font-bold text-white hover:brightness-110 transition-all cursor-pointer"
          >
            <CreditCard aria-hidden="true" className="h-4 w-4" />
            <span>
              {isSellerPaying
                ? `Pay ₹${amount.toLocaleString("en-IN")} Online & Accept`
                : `Confirm & Pay ₹${amount.toLocaleString("en-IN")} Online`}
            </span>
          </button>
        </div>
      </form>
    </EShopModalShell>
  );
}

const LISTING_STEPS = [
  { id: 1, title: "Product Basics", subtitle: "Name, type & category" },
  { id: 2, title: "Price & Stock", subtitle: "MRP, pack & barter" },
  { id: 3, title: "Photos & Details", subtitle: "Images, benefits & use" },
  { id: 4, title: "Location & Preview", subtitle: "Pickup & live preview" },
];

const LISTING_STEP_FIELDS = {
  1: [
    "tradeType",
    "title",
    "category",
    "conditionGrade",
    "purityStandard",
  ],
  2: [
    "valueLabel",
    "mrp",
    "quantityLabel",
    "stockCount",
    "harvestDate",
    "shelfLife",
    "want",
  ],
  3: [
    "imageUrl",
    "description",
    "packagingDetails",
  ],
  4: [
    "originLocation",
    "pinCode",
    "sellerPhone",
    "exchangeMode",
    "acceptPolicy",
  ],
};

export function ListingEditorModal({
  open,
  editingItem,
  currentUser,
  onClose,
  onSubmitListing,
  onResubmitListing,
  notify,
}) {
  const [step, setStep] = useState(1);
  const [uploadedImageName, setUploadedImageName] = useState(
    editingItem?.imageName || "",
  );
  const [gallery2Name, setGallery2Name] = useState("");

  const matchedCat = editingItem
    ? BARTER_CATEGORIES.find(
        (c) =>
          c.value === editingItem.marketplaceCategory ||
          c.value === editingItem.category,
      ) || BARTER_CATEGORIES[0]
    : BARTER_CATEGORIES[0];

  const form = useForm({
    resolver: yupResolver(listingEditorSchema),
    mode: "onTouched",
    defaultValues: editingItem
      ? {
          title: editingItem.title || "",
          tagline: editingItem.tagline || "",
          category: matchedCat,
          tradeType: editingItem.tradeType || TRADE_TYPES[0].id,
          conditionGrade:
            CONDITION_GRADES.find(
              (g) => g.value === editingItem.conditionGrade,
            ) || CONDITION_GRADES[0],
          originLocation: editingItem.originLocation || "Lavale, Pune",
          pinCode: editingItem.pinCode || "412115",
          sellerPhone: editingItem.sellerPhone || currentUser?.phone || "",
          harvestDate: editingItem.harvestDate
            ? new Date(editingItem.harvestDate)
            : new Date(),
          quantityLabel: editingItem.quantityLabel || "",
          stockCount: editingItem.stockCount || 10,
          shelfLife: editingItem.shelfLife || "12 Months",
          purityStandard:
            PURITY_STANDARDS.find(
              (p) => p.value === editingItem.purityStandard,
            ) || PURITY_STANDARDS[0],
          exchangeMode: editingItem.exchangeMode || EXCHANGE_MODES[0].id,
          packagingDetails:
            editingItem.packagingDetails || "Sealed eco packaging",
          want: editingItem.wantsInReturn || "",
          valueLabel: editingItem.price || 499,
          mrp: editingItem.mrp || "",
          imageUrl: editingItem.image || "",
          galleryImage2: editingItem.galleryImages?.[0] || "",
          description: editingItem.description || "",
          keyBenefits: editingItem.keyBenefits || "",
          usageInstructions: editingItem.usageInstructions || "",
          acceptPolicy: true,
        }
      : {
          title: "",
          tagline: "Pure & Natural | 100% Ayurvedic",
          category: BARTER_CATEGORIES[0],
          tradeType: TRADE_TYPES[0].id,
          conditionGrade: CONDITION_GRADES[0],
          originLocation: currentUser?.city || "Lavale, Pune",
          pinCode: currentUser?.pinCode || "412115",
          sellerPhone: currentUser?.phone || "",
          harvestDate: new Date(),
          quantityLabel: "",
          stockCount: 10,
          shelfLife: "12 Months",
          purityStandard: PURITY_STANDARDS[0],
          exchangeMode: EXCHANGE_MODES[0].id,
          packagingDetails: "Food-grade amber jar / eco cotton pouch",
          want: "",
          valueLabel: 499,
          mrp: 699,
          imageUrl: "",
          galleryImage2: "",
          description: "",
          keyBenefits: "100% Natural & Pure, Zero Chemicals, Daily Wellness",
          usageInstructions: "",
          acceptPolicy: false,
        },
  });

  const watchedTradeType = useWatch({
    control: form.control,
    name: "tradeType",
  });
  const watchedImageUrl = useWatch({
    control: form.control,
    name: "imageUrl",
  });
  const watchedGallery2 = useWatch({
    control: form.control,
    name: "galleryImage2",
  });
  const watchedPrice = useWatch({
    control: form.control,
    name: "valueLabel",
  });
  const watchedMrp = useWatch({
    control: form.control,
    name: "mrp",
  });

  const handleImageUpload = (fieldName, setFileName) => (event) => {
    const file = event.target.files?.[0];
    compressUploadedImage(
      file,
      (dataUrl, name) => {
        form.setValue(fieldName, dataUrl, { shouldValidate: true });
        setFileName(name);
        notify?.("Product photo uploaded");
      },
      notify,
      800,
    );
    event.target.value = "";
  };

  const handleNextStep = async () => {
    const fieldsToValidate = LISTING_STEP_FIELDS[step];
    if (fieldsToValidate?.length) {
      const ok = await form.trigger(fieldsToValidate);
      if (!ok) {
        notify?.("Please complete the highlighted fields in this step");
        return;
      }
    }
    setStep((s) => Math.min(4, s + 1));
  };

  const handleFormSubmit = (values) => {
    const numPrice = Number(values.valueLabel) || 499;
    const numMrp = Number(values.mrp) || 0;
    const discountPercent =
      numMrp > numPrice ? Math.round(((numMrp - numPrice) / numMrp) * 100) : 0;

    const payload = {
      type: values.tradeType === "Direct Sale" ? "product" : "barter",
      title: values.title,
      tagline:
        values.tagline?.trim() ||
        `${getDropdownValue(values.purityStandard)} | 100% Ayurvedic`,
      category: getDropdownValue(values.category),
      tradeType: values.tradeType,
      conditionGrade: getDropdownValue(values.conditionGrade),
      originLocation: values.originLocation,
      pinCode: values.pinCode,
      sellerPhone: values.sellerPhone,
      harvestDate: values.harvestDate
        ? new Date(values.harvestDate).toISOString().slice(0, 10)
        : "",
      quantityLabel: values.quantityLabel,
      stockCount: Number(values.stockCount) || 10,
      shelfLife: values.shelfLife,
      purityStandard: getDropdownValue(values.purityStandard),
      exchangeMode: values.exchangeMode,
      packagingDetails: values.packagingDetails,
      price: numPrice,
      mrp: numMrp > numPrice ? numMrp : 0,
      discountPercent,
      wantsInReturn:
        values.tradeType === "Direct Sale"
          ? "Direct Purchase Only (No Barter Swap)"
          : values.want,
      description: values.description,
      keyBenefits: values.keyBenefits || "",
      usageInstructions: values.usageInstructions || "",
      image: values.imageUrl,
      galleryImages: [values.galleryImage2].filter(Boolean),
      imageName: uploadedImageName || "Uploaded Photo",
    };

    if (editingItem) {
      onResubmitListing(editingItem.id, payload);
    } else {
      onSubmitListing(payload);
    }
    onClose();
  };

  const previewValues = form.getValues();
  const previewPrice = Number(watchedPrice) || 0;
  const previewMrp = Number(watchedMrp) || 0;
  const previewDiscount =
    previewMrp > previewPrice
      ? Math.round(((previewMrp - previewPrice) / previewMrp) * 100)
      : 0;
  const isBarterListing = watchedTradeType !== "Direct Sale";

  return (
    <EShopModalShell
      open={open}
      onClose={onClose}
      badge={
        editingItem
          ? "Edit & Resubmit Listing"
          : `Step ${step} of 4 · Add Product to E-Shop`
      }
      title={
        editingItem
          ? `Update & Resubmit: ${editingItem.title}`
          : "Add New Product to Sell or Barter"
      }
      subtitle="Every field below directly powers your E-Shop product card and Product Details page after Admin approval."
      maxWidthClass="3xl"
    >
      <form
        onSubmit={form.handleSubmit(handleFormSubmit)}
        className="space-y-4"
      >
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          {LISTING_STEPS.map((st) => {
            const isActive = step === st.id;
            const isDone = step > st.id;
            return (
              <button
                key={st.id}
                type="button"
                onClick={() => {
                  if (st.id <= step) setStep(st.id);
                }}
                className={`rounded-xl border px-3 py-2 text-left transition-all flex items-center gap-2.5 ${
                  isActive
                    ? "border-[#7B1B28] bg-[#7B1B28] text-white shadow-sm"
                    : isDone
                      ? "border-[#3C763D]/40 bg-[#EFF4E4] text-[#14351F] cursor-pointer hover:border-[#3C763D]"
                      : "border-[#E5DBC8] bg-[#FAF6EE] text-[#787066] cursor-default"
                }`}
              >
                <span
                  className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[11px] font-bold ${
                    isActive
                      ? "bg-white text-[#7B1B28]"
                      : isDone
                        ? "bg-[#2E6A3C] text-white"
                        : "bg-white border border-[#D4CAB7] text-[#5A5349]"
                  }`}
                >
                  {isDone ? <Check aria-hidden="true" className="h-3.5 w-3.5" /> : st.id}
                </span>
                <div className="min-w-0">
                  <p className="text-[11px] font-bold leading-tight truncate">
                    {st.title}
                  </p>
                  <p
                    className={`text-[10px] truncate ${
                      isActive ? "text-white/80" : "text-[#5A5349]"
                    }`}
                  >
                    {st.subtitle}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        {editingItem?.rejectionReason && (
          <div className="rounded-2xl border border-[#C9A45C] bg-[#FAF5E8] p-4 flex items-start gap-3">
            <AlertCircle
              aria-hidden="true"
              className="h-5 w-5 text-[#7A5628] shrink-0 mt-0.5"
            />
            <div className="text-xs text-[#071E14]">
              <p className="font-bold uppercase tracking-wider text-[#7A5628]">
                Admin Feedback to Address
              </p>
              <p className="mt-1">{editingItem.rejectionReason}</p>
            </div>
          </div>
        )}

        {step === 1 && (
          <EShopFormSection
            step="01"
            title="Product Name, Listing Type & Quality"
            hint="Shown on E-Shop Card & Title"
          >
            <div className="rounded-xl border border-[#EDE5D5] bg-white p-3.5 sm:p-4 space-y-1.5">
              <p className="text-xs font-bold text-[#0F3D26]">
                How Do You Want to List This Product? *
              </p>
              <RadioField
                name="tradeType"
                control={form.control}
                dataArray={TRADE_TYPES}
                error={form.formState.errors.tradeType}
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <InputField
                  name="title"
                  label="Product Name (e.g., Organic Herbal Powder) *"
                  control={form.control}
                  shrink
                  InputLabelProps={{ shrink: true }}
                  error={form.formState.errors.title}
                />
                <FieldError error={form.formState.errors.title} />
              </div>
              <div>
                <InputField
                  name="tagline"
                  label="Short Tagline (Shown under Title on Details Page)"
                  control={form.control}
                  shrink
                  InputLabelProps={{ shrink: true }}
                  error={form.formState.errors.tagline}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 items-start">
              <div>
                <DropdownField
                  name="category"
                  control={form.control}
                  dataArray={BARTER_CATEGORIES}
                  placeholder="Product Category *"
                  isSearchable={false}
                  error={form.formState.errors.category}
                />
                <FieldError error={form.formState.errors.category} />
              </div>
              <div>
                <DropdownField
                  name="conditionGrade"
                  control={form.control}
                  dataArray={CONDITION_GRADES}
                  placeholder="Product Condition *"
                  isSearchable={false}
                  error={form.formState.errors.conditionGrade}
                />
                <FieldError error={form.formState.errors.conditionGrade} />
              </div>
              <div>
                <DropdownField
                  name="purityStandard"
                  control={form.control}
                  dataArray={PURITY_STANDARDS}
                  placeholder="Purity Standard *"
                  isSearchable={false}
                  error={form.formState.errors.purityStandard}
                />
                <FieldError error={form.formState.errors.purityStandard} />
              </div>
            </div>
          </EShopFormSection>
        )}

        {step === 2 && (
          <EShopFormSection
            step="02"
            title="Price, Discount MRP, Pack Size & Barter Preference"
            hint="Shown in Price & Stock Area"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <InputField
                  name="valueLabel"
                  label={
                    watchedTradeType === "Direct Sale"
                      ? "Selling Price (₹) *"
                      : "Selling / Estimated Barter Value (₹) *"
                  }
                  type="number"
                  control={form.control}
                  shrink
                  InputLabelProps={{ shrink: true }}
                  error={form.formState.errors.valueLabel}
                />
                <FieldError error={form.formState.errors.valueLabel} />
              </div>
              <div>
                <InputField
                  name="mrp"
                  label={
                    previewDiscount > 0
                      ? `Original MRP (₹) · Auto ${previewDiscount}% OFF Badge`
                      : "Original MRP (₹) (Optional — shows % OFF badge)"
                  }
                  type="number"
                  control={form.control}
                  shrink
                  InputLabelProps={{ shrink: true }}
                  error={form.formState.errors.mrp}
                />
                <FieldError error={form.formState.errors.mrp} />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <InputField
                  name="quantityLabel"
                  label="Pack Size / Weight per Unit (e.g., 250 g Jar) *"
                  control={form.control}
                  shrink
                  InputLabelProps={{ shrink: true }}
                  error={form.formState.errors.quantityLabel}
                />
                <FieldError error={form.formState.errors.quantityLabel} />
              </div>
              <div>
                <InputField
                  name="stockCount"
                  label="Available Stock Units *"
                  type="number"
                  control={form.control}
                  shrink
                  InputLabelProps={{ shrink: true }}
                  error={form.formState.errors.stockCount}
                />
                <FieldError error={form.formState.errors.stockCount} />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <DatePickerField
                  name="harvestDate"
                  label="Prep / Harvest / Manufacture Date *"
                  control={form.control}
                  disableFuture
                  error={form.formState.errors.harvestDate}
                />
                <FieldError error={form.formState.errors.harvestDate} />
              </div>
              <div>
                <InputField
                  name="shelfLife"
                  label="Expiry / Shelf Life (e.g., 12 Months) *"
                  control={form.control}
                  shrink
                  InputLabelProps={{ shrink: true }}
                  error={form.formState.errors.shelfLife}
                />
                <FieldError error={form.formState.errors.shelfLife} />
              </div>
            </div>

            {isBarterListing && (
              <div>
                <InputField
                  name="want"
                  label="What Products Do You Want in Exchange? *"
                  control={form.control}
                  shrink
                  InputLabelProps={{ shrink: true }}
                  error={form.formState.errors.want}
                />
                <FieldError error={form.formState.errors.want} />
              </div>
            )}
          </EShopFormSection>
        )}

        {step === 3 && (
          <EShopFormSection
            step="03"
            title="Product Photos, About Text, Benefits & Usage"
            hint="Shown on Product Details Tabs"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-start">
              <div className="space-y-2">
                <p className="text-xs font-bold text-[#0F3D26]">
                  1. Main Product Photo (Shown on Card &amp; Gallery) *
                </p>
                {watchedImageUrl ? (
                  <div className="rounded-2xl border border-[#C9A45C]/50 bg-white p-3 flex items-center gap-3">
                    <img
                      src={watchedImageUrl}
                      alt="Main product preview"
                      className="h-20 w-24 rounded-xl object-cover border border-[#EDE5D5] shrink-0"
                    />
                    <div className="space-y-2 text-xs">
                      <p className="font-bold text-[#0F3D26] truncate max-w-[170px]">
                        {uploadedImageName || "Main photo attached"}
                      </p>
                      <div className="flex flex-wrap gap-2">
                        <label className="cursor-pointer inline-flex items-center gap-1 rounded-full bg-[#0F3D26] px-3 py-1 text-[11px] font-bold text-[#FAF5E8]">
                          <Upload aria-hidden="true" className="h-3 w-3 text-[#C9A45C]" />
                          <span>Replace</span>
                          <input
                            type="file"
                            accept="image/png,image/jpeg,image/webp,image/jpg"
                            onChange={handleImageUpload("imageUrl", setUploadedImageName)}
                            className="hidden"
                          />
                        </label>
                        <button
                          type="button"
                          onClick={() => {
                            form.setValue("imageUrl", "", { shouldValidate: true });
                            setUploadedImageName("");
                          }}
                          className="inline-flex items-center gap-1 rounded-full border border-[#7A5628]/40 bg-[#FAF5E8] px-3 py-1 text-[11px] font-bold text-[#7A5628] cursor-pointer"
                        >
                          <Trash2 aria-hidden="true" className="h-3 w-3" />
                          <span>Remove</span>
                        </button>
                      </div>
                    </div>
                  </div>
                ) : (
                  <label className="cursor-pointer flex flex-col items-center justify-center rounded-2xl border-2 border-dashed border-[#C9A45C]/70 bg-white p-5 text-center hover:border-[#0F3D26] transition-all">
                    <ImagePlus aria-hidden="true" className="h-6 w-6 text-[#0F3D26]" />
                    <p className="mt-2 text-xs font-bold text-[#0F3D26]">
                      Upload Main Product Image
                    </p>
                    <input
                      type="file"
                      accept="image/png,image/jpeg,image/webp,image/jpg"
                      onChange={handleImageUpload("imageUrl", setUploadedImageName)}
                      className="hidden"
                    />
                  </label>
                )}
                <FieldError error={form.formState.errors.imageUrl} />
              </div>

              <div className="space-y-2">
                <p className="text-xs font-bold text-[#0F3D26]">
                  2. Second Gallery Photo (Optional)
                </p>
                {watchedGallery2 ? (
                  <div className="rounded-2xl border border-[#EDE5D5] bg-white p-3 flex items-center gap-3">
                    <img
                      src={watchedGallery2}
                      alt="Gallery preview"
                      className="h-20 w-24 rounded-xl object-cover border border-[#EDE5D5] shrink-0"
                    />
                    <div className="space-y-2 text-xs">
                      <p className="font-bold text-[#0F3D26] truncate max-w-[170px]">
                        {gallery2Name || "Extra photo attached"}
                      </p>
                      <button
                        type="button"
                        onClick={() => {
                          form.setValue("galleryImage2", "");
                          setGallery2Name("");
                        }}
                        className="inline-flex items-center gap-1 rounded-full border border-[#7A5628]/40 bg-[#FAF5E8] px-3 py-1 text-[11px] font-bold text-[#7A5628] cursor-pointer"
                      >
                        <Trash2 aria-hidden="true" className="h-3 w-3" />
                        <span>Remove</span>
                      </button>
                    </div>
                  </div>
                ) : (
                  <label className="cursor-pointer flex flex-col items-center justify-center rounded-2xl border-2 border-dashed border-[#D6C9B0] bg-white p-5 text-center hover:border-[#0F3D26] transition-all">
                    <Camera aria-hidden="true" className="h-6 w-6 text-[#7A5628]" />
                    <p className="mt-2 text-xs font-bold text-[#0F3D26]">
                      Add Back / Close-Up Photo (Optional)
                    </p>
                    <input
                      type="file"
                      accept="image/png,image/jpeg,image/webp,image/jpg"
                      onChange={handleImageUpload("galleryImage2", setGallery2Name)}
                      className="hidden"
                    />
                  </label>
                )}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#7A5628]">
                Quick Sample Photos:
              </span>
              {BARTER_PHOTO_PRESETS.map((preset) => (
                <button
                  key={preset.key}
                  type="button"
                  onClick={() => {
                    form.setValue("imageUrl", preset.image, {
                      shouldValidate: true,
                    });
                    setUploadedImageName(preset.label);
                  }}
                  className="rounded-full border border-[#EDE5D5] bg-white px-3 py-1 text-[10px] font-semibold text-[#0F3D26] hover:border-[#C9A45C] cursor-pointer"
                >
                  {preset.label}
                </button>
              ))}
            </div>

            <div>
              <InputArea
                name="description"
                label="About This Product (Shown on Card & Product Details Tab) *"
                placeholder="Describe ingredients, preparation method, and why buyers will love this product..."
                control={form.control}
                minRows={3}
              />
              <FieldError error={form.formState.errors.description} />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <InputField
                  name="keyBenefits"
                  label="Key Benefits (Comma separated, shown on Benefits Tab)"
                  control={form.control}
                  shrink
                  InputLabelProps={{ shrink: true }}
                />
              </div>
              <div>
                <InputField
                  name="packagingDetails"
                  label="Packaging & Eco Details *"
                  control={form.control}
                  shrink
                  InputLabelProps={{ shrink: true }}
                  error={form.formState.errors.packagingDetails}
                />
                <FieldError error={form.formState.errors.packagingDetails} />
              </div>
            </div>

            <div>
              <InputArea
                name="usageInstructions"
                label="How to Use / Usage Instructions (Shown on Usage Tab)"
                placeholder="e.g., Mix 1 teaspoon in warm water or lukewarm milk once daily before breakfast..."
                control={form.control}
                minRows={2}
              />
            </div>
          </EShopFormSection>
        )}

        {step === 4 && (
          <EShopFormSection
            step="04"
            title="Pickup Location, Contact & Live E-Shop Preview"
            hint="Verify Before Submitting"
          >
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <InputField
                  name="originLocation"
                  label="Origin City / Village *"
                  control={form.control}
                  shrink
                  InputLabelProps={{ shrink: true }}
                  error={form.formState.errors.originLocation}
                />
                <FieldError error={form.formState.errors.originLocation} />
              </div>
              <div>
                <InputField
                  name="pinCode"
                  label="6-Digit PIN Code *"
                  control={form.control}
                  shrink
                  InputLabelProps={{ shrink: true }}
                  error={form.formState.errors.pinCode}
                />
                <FieldError error={form.formState.errors.pinCode} />
              </div>
              <div>
                <InputField
                  name="sellerPhone"
                  label="Seller Mobile / WhatsApp *"
                  control={form.control}
                  dontCapitalize
                  shrink
                  InputLabelProps={{ shrink: true }}
                  error={form.formState.errors.sellerPhone}
                />
                <FieldError error={form.formState.errors.sellerPhone} />
              </div>
            </div>

            <div className="rounded-xl border border-[#EDE5D5] bg-white p-3.5 sm:p-4 space-y-1.5">
              <p className="text-xs font-bold text-[#0F3D26]">
                Delivery / Exchange Handover Mode *
              </p>
              <RadioField
                name="exchangeMode"
                control={form.control}
                dataArray={EXCHANGE_MODES}
                error={form.formState.errors.exchangeMode}
              />
            </div>

            <div className="rounded-2xl border border-[#DCE6CB] bg-[#F5F9EE] p-4 space-y-2.5">
              <p className="text-[11px] font-bold uppercase tracking-wider text-[#2E6A3C]">
                Live E-Shop Card Preview
              </p>
              <div className="rounded-xl border border-[#E5DBC8] bg-white p-3 flex flex-col sm:flex-row items-start sm:items-center gap-3.5">
                {watchedImageUrl && (
                  <img
                    src={watchedImageUrl}
                    alt={previewValues.title || "Preview"}
                    className="h-20 w-24 rounded-lg object-cover border border-[#E5DBC8] shrink-0"
                  />
                )}
                <div className="flex-1 min-w-0 space-y-1 text-xs">
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className={`rounded-full px-2 py-0.5 text-[10px] font-bold text-white ${
                        isBarterListing ? "bg-[#7B1B28]" : "bg-[#1D4E2F]"
                      }`}
                    >
                      {isBarterListing ? "For Barter" : "For Sale"}
                    </span>
                    <span className="text-[11px] text-[#7A5628] font-semibold">
                      {getDropdownValue(previewValues.category)} ·{" "}
                      {previewValues.originLocation}
                    </span>
                  </div>
                  <p className="font-serif text-sm font-bold text-[#14351F] truncate">
                    {previewValues.title || "Your Product Name"}
                  </p>
                  <p className="text-[11px] text-[#5A5349] truncate">
                    {previewValues.quantityLabel} · Stock: {previewValues.stockCount} ·{" "}
                    {previewValues.shelfLife}
                  </p>
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-[#7B1B28]">
                      ₹{previewPrice.toLocaleString("en-IN")}
                    </span>
                    {previewMrp > previewPrice && (
                      <span className="text-[11px] text-[#8C8479] line-through">
                        ₹{previewMrp.toLocaleString("en-IN")}
                      </span>
                    )}
                    {previewDiscount > 0 && (
                      <span className="rounded bg-[#E7F2E9] px-1.5 py-0.5 text-[10px] font-bold text-[#1D5B34]">
                        {previewDiscount}% OFF
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-xl border border-[#EDE5D5] bg-white px-3 py-2">
              <CheckBoxField
                name="acceptPolicy"
                control={form.control}
                label="I confirm these goods are genuine, chemical-free, and stay pending until verified by a JYA Admin before going live."
                className="text-[#0F3D26] text-xs"
              />
              <FieldError error={form.formState.errors.acceptPolicy} />
            </div>
          </EShopFormSection>
        )}

        <div className="pt-2 flex flex-wrap items-center justify-between gap-3">
          <div>
            {step > 1 && (
              <button
                type="button"
                onClick={() => setStep((s) => Math.max(1, s - 1))}
                className="min-h-[42px] inline-flex items-center gap-1.5 rounded-full border border-[#0F3D26]/25 px-5 py-2 text-xs font-bold text-[#0F3D26] hover:bg-[#FAF5E8] transition-colors cursor-pointer"
              >
                <ArrowLeft aria-hidden="true" className="h-3.5 w-3.5" />
                <span>Previous Step</span>
              </button>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={onClose}
              className="min-h-[42px] rounded-full border border-[#0F3D26]/25 px-5 py-2 text-xs font-bold text-[#0F3D26] hover:bg-[#FAF5E8] transition-colors cursor-pointer"
            >
              Cancel
            </button>

            {step < 4 ? (
              <button
                type="button"
                onClick={handleNextStep}
                className="min-h-[42px] inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#871B2A] to-[#6B1320] px-6 py-2 text-xs font-bold text-white hover:brightness-110 transition-all cursor-pointer"
              >
                <span>
                  {step === 3 ? "Preview Listing" : "Save & Next Step"}
                </span>
                <ArrowRight aria-hidden="true" className="h-3.5 w-3.5" />
              </button>
            ) : (
              <button
                type="submit"
                className="min-h-[42px] inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#871B2A] to-[#6B1320] px-6 py-2 text-xs font-bold text-white hover:brightness-110 transition-all cursor-pointer"
              >
                <CheckCircle2 aria-hidden="true" className="h-4 w-4" />
                <span>
                  {editingItem
                    ? "Resubmit to Admin Queue"
                    : "Submit for Admin Approval"}
                </span>
              </button>
            )}
          </div>
        </div>
      </form>
    </EShopModalShell>
  );
}

export function InspectListingModal({
  item,
  currentUser,
  isVerifierAdmin,
  onClose,
  onOpenRejectModal,
  onApproveListing,
  onBuyNow,
  onProposeExchange,
}) {
  const isOwnItem = currentUser && item?.ownerId === currentUser.id;
  const itemTradeType = item?.tradeType || "Direct Sale";
  const canBuy = itemTradeType !== "Barter Only" && item?.status === "approved";
  const canBarter =
    itemTradeType !== "Direct Sale" && item?.status === "approved";

  return (
    <EShopModalShell
      open={Boolean(item)}
      onClose={onClose}
      badge={
        item?.status === "approved"
          ? "Admin Verified Listing Spec"
          : "Pending Admin Verification Spec"
      }
      title={item?.title || "Item Specification"}
      subtitle={`${item?.marketplaceCategory || item?.category || "Marketplace"} · Submitted by ${item?.sellerName || "Member"}`}
      maxWidthClass="2xl"
    >
      {item && (
        <div className="space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 items-center rounded-2xl border border-[#EDE5D5] bg-[#FBF8F1] p-4">
            <img
              src={item.image}
              alt={item.title}
              className="h-32 w-full rounded-xl object-cover border border-[#EDE5D5]"
            />
            <div className="sm:col-span-2 space-y-2">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-[#0F3D26] px-3 py-1 text-[10px] font-bold uppercase text-[#FAF5E8]">
                  Status: {item.status}
                </span>
                <span className="rounded-full bg-[#FAF5E8] border border-[#C9A45C] px-3 py-1 text-[10px] font-bold uppercase text-[#7A5628]">
                  {item.tradeType || "Sell or Barter"}
                </span>
              </div>
              <p className="font-serif text-lg sm:text-xl font-bold text-[#0F3D26]">
                Listed Value: ₹{Number(item.price || 0).toLocaleString("en-IN")}
                {Number(item.mrp) > Number(item.price) && (
                  <span className="ml-2 text-xs font-normal text-[#7A5628]">
                    (MRP ₹{Number(item.mrp).toLocaleString("en-IN")} ·{" "}
                    {item.discountPercent || Math.round(((item.mrp - item.price) / item.mrp) * 100)}% OFF)
                  </span>
                )}
              </p>
              {item.tagline && (
                <p className="text-[11px] font-bold text-[#7A5628]">
                  {item.tagline}
                </p>
              )}
              <p className="text-xs text-[#0F3D26]/80 leading-relaxed">
                {item.description}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            {[
              ["Seller Contact", item.sellerPhone || "Verified Member"],
              [
                "Origin & PIN",
                `${item.originLocation || "Pune"} ${item.pinCode ? `(${item.pinCode})` : ""}`,
              ],
              ["Condition Grade", item.conditionGrade || "Fresh Batch"],
              ["Purity Standard", item.purityStandard || "Organic Verified"],
              ["Quantity", item.quantityLabel || "1 Batch"],
              ["Stock Available", `${item.stockCount ?? 10} Units`],
              ["Shelf Life", item.shelfLife || "Standard"],
              ["Harvest / Prep Date", item.harvestDate || "Current Season"],
              ["Packaging", item.packagingDetails || "Food-grade packaging"],
              ["Logistics Mode", item.exchangeMode || "Either"],
              ...(item.keyBenefits ? [["Key Benefits", item.keyBenefits]] : []),
              ...(item.usageInstructions
                ? [["Usage Instructions", item.usageInstructions]]
                : []),
            ].map(([k, v]) => (
              <div
                key={k}
                className="rounded-xl border border-[#EDE5D5] bg-[#FFFDF9] px-3.5 py-2.5"
              >
                <p className="text-[10px] font-bold uppercase tracking-wider text-[#7A5628]">
                  {k}
                </p>
                <p className="mt-0.5 font-semibold text-[#0F3D26]">{v}</p>
              </div>
            ))}
          </div>

          {item.wantsInReturn && (
            <div className="rounded-2xl bg-[#F0F6F2] border border-[#0F3D26]/15 p-4 text-xs text-[#0F3D26]">
              <strong className="uppercase tracking-wider text-[10px] block text-[#7A5628]">
                Seeking in Barter Return
              </strong>
              <p className="mt-1 font-semibold">{item.wantsInReturn}</p>
            </div>
          )}

          {item.verifiedBy && (
            <div className="rounded-2xl bg-[#E6EFEA] p-3.5 text-xs text-[#0F3D26] flex items-center gap-2">
              <BadgeCheck
                aria-hidden="true"
                className="h-4 w-4 text-[#0F3D26]"
              />
              <span>
                Verified by <strong>{item.verifiedBy}</strong> on{" "}
                {item.verifiedAt || "Review Complete"}
              </span>
            </div>
          )}

          {item.rejectionReason && (
            <div className="rounded-2xl bg-[#FAF5E8] border border-[#7A5628]/40 p-3.5 text-xs text-[#071E14]">
              <strong className="text-[#7A5628]">Returned Reason:</strong>{" "}
              {item.rejectionReason}
            </div>
          )}

          <div className="pt-2 flex flex-wrap justify-between items-center gap-3">
            <div className="flex flex-wrap gap-2">
              {item.sellerPhone && (
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FBF8F1] border border-[#EDE5D5] px-3 py-1.5 text-xs font-semibold text-[#0F3D26]">
                  <Phone
                    aria-hidden="true"
                    className="h-3.5 w-3.5 text-[#7A5628]"
                  />
                  <span>{item.sellerPhone}</span>
                </span>
              )}
            </div>
            <div className="flex flex-wrap gap-2">
              {canBuy && (
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onBuyNow(item);
                  }}
                  className="inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-full border border-[#0F3D26]/25 bg-[#FAF5E8] px-5 py-2 text-xs font-bold text-[#0F3D26] hover:bg-[#E6EFEA] transition-colors cursor-pointer"
                >
                  <ShoppingBag aria-hidden="true" className="h-3.5 w-3.5" />
                  <span>Buy Now</span>
                </button>
              )}
              {canBarter && !isOwnItem && (
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onProposeExchange(item);
                  }}
                  className="inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-full bg-gradient-to-r from-[#871B2A] to-[#6B1320] px-5 py-2 text-xs font-bold text-white hover:brightness-110 transition-all cursor-pointer"
                >
                  <Repeat aria-hidden="true" className="h-3.5 w-3.5" />
                  <span>Propose Exchange</span>
                </button>
              )}
              {isVerifierAdmin && item.status === "pending" && (
                <>
                  <button
                    type="button"
                    onClick={() => onOpenRejectModal(item)}
                    className="inline-flex min-h-[40px] items-center justify-center rounded-full border border-[#7A5628]/40 bg-[#FAF5E8] px-5 py-2 text-xs font-bold text-[#7A5628] hover:bg-[#EDE5D5] transition-colors cursor-pointer"
                  >
                    Reject with Reason
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      onApproveListing(item.id, "approved");
                      onClose();
                    }}
                    className="inline-flex min-h-[40px] items-center justify-center rounded-full bg-[#0F3D26] px-5 py-2 text-xs font-bold text-[#FAF5E8] hover:bg-[#0B3326] transition-colors cursor-pointer"
                  >
                    Verify &amp; Approve Live
                  </button>
                </>
              )}
              <button
                type="button"
                onClick={onClose}
                className="min-h-[40px] rounded-full border border-[#0F3D26]/25 px-5 py-2 text-xs font-bold text-[#0F3D26] hover:bg-[#FAF5E8] transition-colors cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </EShopModalShell>
  );
}

export function RejectListingModal({
  targetItem,
  onClose,
  onConfirmReject,
}) {
  const form = useForm({
    resolver: yupResolver(v2RejectReasonSchema),
    values: { reason: "" },
  });

  const handleSubmit = (values) => {
    if (!targetItem) return;
    onConfirmReject(targetItem.id, "rejected", values.reason);
    onClose();
  };

  return (
    <EShopModalShell
      open={Boolean(targetItem)}
      onClose={onClose}
      badge="Admin Verification Feedback"
      title={`Return "${targetItem?.title || "Item"}" to Seller`}
      subtitle="Provide clear corrective instructions so the seller can edit and resubmit this item for verification."
      maxWidthClass="lg"
    >
      <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-4">
        <div>
          <InputArea
            name="reason"
            label="Verification Feedback / Rejection Reason *"
            placeholder="e.g., Clarify packaging seal type or specify exact batch harvest weight and shelf life."
            control={form.control}
            minRows={3}
          />
          <FieldError error={form.formState.errors.reason} />
        </div>
        <div className="flex justify-end gap-3 pt-2">
          <button
            type="button"
            onClick={onClose}
            className="min-h-[42px] rounded-full border border-[#0F3D26]/25 px-5 py-2 text-xs font-bold text-[#0F3D26] hover:bg-[#FAF5E8] transition-colors cursor-pointer"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="min-h-[42px] rounded-full bg-[#7A5628] px-6 py-2 text-xs font-bold text-[#FAF5E8] hover:bg-[#0F3D26] transition-colors cursor-pointer"
          >
            Return to Seller
          </button>
        </div>
      </form>
    </EShopModalShell>
  );
}

export function WishlistModal({
  open,
  savedItems,
  onClose,
  onAddToCartAndCheckout,
  onToggleWishlist,
}) {
  return (
    <EShopModalShell
      open={open}
      onClose={onClose}
      badge="Saved Items"
      title={`Your Wishlist (${savedItems.length})`}
      subtitle="Move saved E-Shop remedies or Admin-Verified Barter listings directly into your Bag."
      maxWidthClass="xl"
    >
      {savedItems.length === 0 ? (
        <div className="py-8 text-center space-y-2">
          <Heart
            aria-hidden="true"
            className="h-8 w-8 text-[#7B1B28]/40 mx-auto"
          />
          <p className="font-serif text-base font-bold text-[#0F3D26]">
            No saved items yet
          </p>
          <p className="text-xs text-[#0F3D26]/70">
            Tap the Heart icon on any product or barter card to bookmark it
            here.
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {savedItems.map((item) => (
            <div
              key={item.id}
              className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-2xl border border-[#EDE5D5] bg-[#FBF8F1] p-3.5"
            >
              <div className="flex items-center gap-3 min-w-0">
                <img
                  src={item.image}
                  alt={item.title}
                  className="h-14 w-14 rounded-xl object-cover border border-[#EDE5D5] shrink-0"
                />
                <div className="min-w-0">
                  <p className="font-serif text-sm font-bold text-[#0F3D26] truncate">
                    {item.title}
                  </p>
                  <p className="text-[11px] text-[#7A5628]">
                    ₹{Number(item.price || 0).toLocaleString("en-IN")} ·{" "}
                    {item.tradeType || "For Sale"}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                {item.tradeType !== "Barter Only" && (
                  <button
                    type="button"
                    onClick={() => onAddToCartAndCheckout(item)}
                    className="rounded-full bg-gradient-to-r from-[#871B2A] to-[#6B1320] px-4 py-1.5 text-[11px] font-bold text-white hover:brightness-110 transition-all cursor-pointer"
                  >
                    Move to Bag
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => onToggleWishlist(item.id)}
                  aria-label={`Remove ${item.title} from saved`}
                  className="rounded-full border border-[#EDE5D5] bg-white p-2 text-[#7A5628] hover:text-red-600 transition-colors cursor-pointer"
                >
                  <Trash2 aria-hidden="true" className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </EShopModalShell>
  );
}

export function CheckoutCartModal({
  open,
  onClose,
  cart,
  currentUser,
  onUpdateCartQty,
  onRemoveFromCart,
  onPlaceOrder,
}) {
  const [confirmedOrder, setConfirmedOrder] = useState(null);
  const cartCount = cart.reduce((sum, item) => sum + item.qty, 0);
  const cartSubtotal = cart.reduce(
    (sum, item) => sum + item.price * item.qty,
    0,
  );

  const checkoutForm = useForm({
    resolver: yupResolver(v2CheckoutSchema),
    defaultValues: {
      fullName: currentUser?.name || "",
      phone: currentUser?.phone || "",
      alternatePhone: "",
      email: currentUser?.email || "",
      city: currentUser?.city || "Pune",
      state: "Maharashtra",
      landmark: "",
      pinCode: currentUser?.pinCode || "411038",
      address: "",
      deliveryWindow: DELIVERY_WINDOW_CARDS[0].value,
      paymentMethod: PAYMENT_METHODS[0].id,
      orderNotes: "",
    },
  });

  const watchedDeliveryWindow = useWatch({
    control: checkoutForm.control,
    name: "deliveryWindow",
  });

  const onSubmitCheckout = (values) => {
    const order = onPlaceOrder({
      customerName: values.fullName,
      customerPhone: values.phone,
      email: values.email,
      address: `${values.address}, Near ${values.landmark}, ${values.city}, ${values.state} - ${values.pinCode}`,
      deliveryWindow: values.deliveryWindow,
      paymentMethod: values.paymentMethod,
      orderNotes: values.orderNotes,
    });
    if (order) {
      setConfirmedOrder(order);
    }
  };

  return (
    <EShopModalShell
      open={open}
      onClose={() => {
        setConfirmedOrder(null);
        onClose();
      }}
      badge={confirmedOrder ? "Order Confirmed" : "E-Shop & Barter Checkout"}
      title={
        confirmedOrder
          ? `Order ${confirmedOrder.id} Confirmed`
          : `Your Bag (${cartCount} item${cartCount === 1 ? "" : "s"})`
      }
      subtitle={
        confirmedOrder
          ? "Your provisions and verified purchases are scheduled for dispatch."
          : "Adjust quantities or complete delivery details below."
      }
      maxWidthClass="3xl"
    >
      {confirmedOrder ? (
        <div className="space-y-4">
          <div className="rounded-2xl border border-[#C9A45C]/50 bg-[#FAF5E8] p-5 flex items-start gap-3">
            <CheckCircle2
              aria-hidden="true"
              className="h-6 w-6 text-[#0F3D26] shrink-0 mt-0.5"
            />
            <div className="space-y-1 text-xs text-[#0F3D26]">
              <p className="font-serif text-base font-bold">
                Thank you, {confirmedOrder.customerName}
              </p>
              <p>
                Delivery Window:{" "}
                <strong>{confirmedOrder.deliveryWindow}</strong> · Payment:{" "}
                <strong>{confirmedOrder.paymentMethod}</strong>
              </p>
              <p>Address: {confirmedOrder.address}</p>
            </div>
          </div>
          <div className="flex justify-end">
            <button
              type="button"
              onClick={() => {
                setConfirmedOrder(null);
                onClose();
              }}
              className="min-h-[42px] rounded-full bg-gradient-to-r from-[#871B2A] to-[#6B1320] px-6 py-2 text-xs font-bold text-white hover:brightness-110 transition-all cursor-pointer"
            >
              Continue Exploring
            </button>
          </div>
        </div>
      ) : cart.length === 0 ? (
        <div className="py-8 text-center space-y-2">
          <p className="font-serif text-base font-bold text-[#0F3D26]">
            Your Bag is currently empty
          </p>
          <p className="text-xs text-[#0F3D26]/70">
            Click Buy Now on any product card to add it to your Bag and checkout
            here.
          </p>
        </div>
      ) : (
        <form
          onSubmit={checkoutForm.handleSubmit(onSubmitCheckout)}
          className="space-y-4"
        >
          <div className="space-y-2.5 max-h-56 overflow-y-auto pr-1">
            {cart.map((item) => (
              <div
                key={item.id}
                className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#EDE5D5] bg-[#FBF8F1] p-3"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="h-12 w-12 rounded-xl object-cover border border-[#EDE5D5] shrink-0"
                  />
                  <div className="min-w-0">
                    <p className="font-serif text-xs sm:text-sm font-bold text-[#0F3D26] truncate">
                      {item.title}
                    </p>
                    <p className="text-[11px] font-semibold text-[#7A5628]">
                      ₹{item.price.toLocaleString("en-IN")} each
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => onUpdateCartQty(item.id, -1)}
                    aria-label={`Decrease quantity of ${item.title}`}
                    className="flex h-7 w-7 items-center justify-center rounded-lg border border-[#EDE5D5] bg-white text-[#0F3D26] cursor-pointer"
                  >
                    <Minus aria-hidden="true" className="h-3 w-3" />
                  </button>
                  <span className="min-w-[1.5rem] text-center font-mono text-xs font-bold">
                    {item.qty}
                  </span>
                  <button
                    type="button"
                    onClick={() => onUpdateCartQty(item.id, 1)}
                    aria-label={`Increase quantity of ${item.title}`}
                    className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#0F3D26] text-[#FAF5E8] cursor-pointer"
                  >
                    <Plus aria-hidden="true" className="h-3 w-3" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onRemoveFromCart(item.id)}
                    aria-label={`Remove ${item.title}`}
                    className="ml-1 rounded-lg p-1.5 text-[#7A5628] hover:text-red-600 cursor-pointer"
                  >
                    <Trash2 aria-hidden="true" className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="rounded-xl bg-[#071E14] px-4 py-3 text-[#FAF5E8] flex items-center justify-between">
            <span className="text-xs font-semibold text-[#FAF5E8]/80">
              Total Payable
            </span>
            <span className="font-serif text-lg sm:text-xl font-bold text-[#E8C581]">
              ₹{cartSubtotal.toLocaleString("en-IN")}
            </span>
          </div>

          <EShopFormSection
            step="01"
            title="Recipient Contact & Shipping Address"
            hint="Courier Verification"
          >
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <InputField
                  name="fullName"
                  label="Recipient Name *"
                  control={checkoutForm.control}
                  shrink
                  InputLabelProps={{ shrink: true }}
                  error={checkoutForm.formState.errors.fullName}
                />
                <FieldError error={checkoutForm.formState.errors.fullName} />
              </div>
              <div>
                <InputField
                  name="phone"
                  label="Primary Mobile *"
                  control={checkoutForm.control}
                  dontCapitalize
                  shrink
                  InputLabelProps={{ shrink: true }}
                  error={checkoutForm.formState.errors.phone}
                />
                <FieldError error={checkoutForm.formState.errors.phone} />
              </div>
              <div>
                <InputField
                  name="email"
                  label="Email Address *"
                  control={checkoutForm.control}
                  dontCapitalize
                  shrink
                  InputLabelProps={{ shrink: true }}
                  error={checkoutForm.formState.errors.email}
                />
                <FieldError error={checkoutForm.formState.errors.email} />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <InputField
                  name="city"
                  label="City *"
                  control={checkoutForm.control}
                  shrink
                  InputLabelProps={{ shrink: true }}
                  error={checkoutForm.formState.errors.city}
                />
                <FieldError error={checkoutForm.formState.errors.city} />
              </div>
              <div>
                <InputField
                  name="state"
                  label="State *"
                  control={checkoutForm.control}
                  shrink
                  InputLabelProps={{ shrink: true }}
                  error={checkoutForm.formState.errors.state}
                />
                <FieldError error={checkoutForm.formState.errors.state} />
              </div>
              <div>
                <InputField
                  name="pinCode"
                  label="6-Digit PIN Code *"
                  control={checkoutForm.control}
                  shrink
                  InputLabelProps={{ shrink: true }}
                  error={checkoutForm.formState.errors.pinCode}
                />
                <FieldError error={checkoutForm.formState.errors.pinCode} />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <InputField
                  name="address"
                  label="Full Street & House Address *"
                  control={checkoutForm.control}
                  shrink
                  InputLabelProps={{ shrink: true }}
                  error={checkoutForm.formState.errors.address}
                />
                <FieldError error={checkoutForm.formState.errors.address} />
              </div>
              <div>
                <InputField
                  name="landmark"
                  label="Nearby Landmark *"
                  control={checkoutForm.control}
                  shrink
                  InputLabelProps={{ shrink: true }}
                  error={checkoutForm.formState.errors.landmark}
                />
                <FieldError error={checkoutForm.formState.errors.landmark} />
              </div>
            </div>
          </EShopFormSection>

          <EShopFormSection
            step="02"
            title="Delivery Slot & Settlement"
            hint="Dispatched by JYA"
          >
            <EShopSlotSelector
              label="Preferred Delivery Window *"
              value={watchedDeliveryWindow}
              onChange={(val) =>
                checkoutForm.setValue("deliveryWindow", val, {
                  shouldValidate: true,
                })
              }
              slots={DELIVERY_WINDOW_CARDS}
              error={checkoutForm.formState.errors.deliveryWindow}
            />

            <div className="rounded-xl border border-[#EDE5D5] bg-white p-3.5 sm:p-4 space-y-1.5">
              <p className="text-xs font-bold text-[#0F3D26]">
                Payment Method *
              </p>
              <RadioField
                name="paymentMethod"
                control={checkoutForm.control}
                dataArray={PAYMENT_METHODS}
                error={checkoutForm.formState.errors.paymentMethod}
              />
            </div>

            <InputArea
              name="orderNotes"
              label="Order / Delivery Notes (Optional)"
              placeholder="Any specific gate or dispensary instructions..."
              control={checkoutForm.control}
              minRows={2}
            />
          </EShopFormSection>

          <div className="pt-2 flex justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="min-h-[42px] rounded-full border border-[#0F3D26]/25 px-5 py-2 text-xs font-bold text-[#0F3D26] hover:bg-[#FAF5E8] transition-colors cursor-pointer"
            >
              Continue Shopping
            </button>
            <button
              type="submit"
              className="min-h-[42px] rounded-full bg-gradient-to-r from-[#871B2A] to-[#6B1320] px-6 py-2 text-xs font-bold text-white hover:brightness-110 transition-all cursor-pointer"
            >
              Place Order (₹{cartSubtotal.toLocaleString("en-IN")})
            </button>
          </div>
        </form>
      )}
    </EShopModalShell>
  );
}
