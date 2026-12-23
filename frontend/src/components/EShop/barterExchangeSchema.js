import * as yup from "yup";

const dropdownRequired = (message) =>
  yup
    .mixed()
    .nullable()
    .test("dropdown-required", message, (val) => {
      if (!val) return false;
      if (typeof val === "string") return val.trim().length > 0;
      if (typeof val === "object") {
        return Boolean(val.value || val.label);
      }
      return false;
    });

const phoneRegex = /^[0-9+\-\s()]{10,15}$/;

export const offeredProductItemSchema = yup.object().shape({
  title: yup
    .string()
    .trim()
    .min(3, "Enter the product name you are giving in exchange")
    .required("Product name is required"),
  category: dropdownRequired("Choose a product category"),
  condition: dropdownRequired("Select product condition"),
  purityStandard: dropdownRequired("Select purity standard"),
  quantity: yup
    .string()
    .trim()
    .min(2, "Enter quantity or pack size (e.g., 2 jars · 500 g)")
    .required("Quantity & pack size are required"),
  estimatedValue: yup
    .number()
    .typeError("Enter numeric price in ₹")
    .min(50, "Minimum product value ₹50")
    .max(500000, "Enter a realistic value under ₹5,00,000")
    .required("Product value (₹) is required"),
  batchDate: yup
    .date()
    .nullable()
    .typeError("Select prep, harvest, or purchase date")
    .required("Prep / harvest date is required"),
  shelfLife: yup
    .string()
    .trim()
    .min(2, "Specify expiry or remaining life (e.g., 12 Months)")
    .required("Expiry / remaining life is required"),
  brandOrOrigin: yup.string().trim().notRequired(),
  itemDescription: yup.string().trim().notRequired(),
  offeredImageUrl: yup
    .string()
    .trim()
    .required("Upload a clear photo for this product"),
  proofPhotoUrl: yup
    .string()
    .trim()
    .required(
      "Upload a live proof photo for this product beside the verification code"
    ),
  hasDisclosedFlaws: yup
    .string()
    .oneOf(["No", "Yes"], "Confirm whether this item has any opened seal or flaw")
    .required("Please answer the seal & condition check"),
  flawDetails: yup
    .string()
    .trim()
    .when("hasDisclosedFlaws", {
      is: "Yes",
      then: (schema) =>
        schema
          .min(8, "Describe the opened seal, flaw, or near-expiry honestly")
          .required("Condition details are required"),
      otherwise: (schema) => schema.notRequired(),
    }),
  supportingProofType: dropdownRequired("Select supporting proof type"),
  supportingProofUrl: yup
    .string()
    .trim()
    .when("hasDisclosedFlaws", {
      is: "Yes",
      then: (schema) =>
        schema.required("Upload a close-up photo showing the seal or flaw"),
      otherwise: (schema) => schema.notRequired(),
    }),
});

export const barterExchangeSchema = yup.object().shape({
  offeredProducts: yup
    .array()
    .of(offeredProductItemSchema)
    .min(1, "Add at least 1 product to exchange")
    .required("At least 1 exchange product is required"),
  settlementMode: yup
    .string()
    .trim()
    .required("Select how any price difference should be settled"),
  bonusItemsNote: yup
    .string()
    .trim()
    .when("settlementMode", {
      is: (val) => val === "add_extra_items" || val === "ask_extra_items",
      then: (schema) =>
        schema
          .min(6, "Describe the extra goods to balance the price")
          .required("Extra goods note is required"),
      otherwise: (schema) => schema.notRequired(),
    }),
  settlementPaymentMethod: yup
    .string()
    .trim()
    .when("settlementMode", {
      is: (val) =>
        val === "pay_online_balance" || val === "request_online_balance",
      then: (schema) =>
        schema.required("Select your online payment option"),
      otherwise: (schema) => schema.notRequired(),
    }),
  payBalanceTiming: yup.string().trim().notRequired(),
  pickupCity: yup
    .string()
    .trim()
    .min(2, "Enter your city or village")
    .required("City is required"),
  pickupPinCode: yup
    .string()
    .trim()
    .matches(/^[1-9][0-9]{5}$/, "Enter valid 6-digit Indian PIN code")
    .required("6-digit PIN code is required"),
  fulfillmentMode: dropdownRequired("Choose handover or courier method"),
  proposedDate: yup
    .date()
    .nullable()
    .typeError("Select proposed exchange date")
    .required("Proposed exchange date is required"),
  preferredSlot: dropdownRequired("Select preferred time slot"),
  contactPhone: yup
    .string()
    .trim()
    .matches(phoneRegex, "Enter valid 10-digit mobile / WhatsApp number")
    .required("Mobile / WhatsApp number is required"),
  message: yup
    .string()
    .trim()
    .min(12, "Share product notes & handover instructions (min 12 chars)")
    .required("Notes & coordination message is required"),
  acceptSwapTerms: yup
    .boolean()
    .oneOf(
      [true],
      "Confirm physical possession, genuine photos, and safe barter rules"
    ),
});

export const barterBalancePaymentSchema = yup.object().shape({
  paymentMethod: yup.string().trim().required("Select online payment method"),
  paymentRef: yup
    .string()
    .trim()
    .min(4, "Enter valid UPI ID, card last 4 digits, or bank reference")
    .required("Payment reference is required"),
});

export const listingEditorSchema = yup.object().shape({
  tradeType: yup
    .string()
    .trim()
    .required("Choose whether you want to sell, barter, or both"),
  title: yup
    .string()
    .trim()
    .min(3, "Enter a clear product name (at least 3 characters)")
    .required("Product name is required"),
  tagline: yup.string().trim().notRequired(),
  category: dropdownRequired("Select a marketplace category"),
  conditionGrade: dropdownRequired("Select product condition"),
  purityStandard: dropdownRequired("Select purity / quality standard"),
  valueLabel: yup
    .number()
    .typeError("Enter numeric price in ₹")
    .min(20, "Minimum price / value is ₹20")
    .max(500000, "Enter a realistic value under ₹5,00,000")
    .required("Selling price / barter value is required"),
  mrp: yup
    .number()
    .nullable()
    .transform((val, orig) => (orig === "" || orig === null ? null : val))
    .typeError("Enter numeric MRP in ₹")
    .min(20, "MRP should be at least ₹20")
    .notRequired(),
  quantityLabel: yup
    .string()
    .trim()
    .min(2, "Specify pack size (e.g., 250 g Amber Jar)")
    .required("Pack size / unit is required"),
  stockCount: yup
    .number()
    .typeError("Enter available stock quantity")
    .min(1, "At least 1 unit must be available")
    .max(10000, "Enter valid stock count")
    .required("Stock count is required"),
  harvestDate: yup
    .date()
    .nullable()
    .typeError("Select prep / harvest date")
    .required("Prep / harvest date is required"),
  shelfLife: yup
    .string()
    .trim()
    .min(2, "Specify expiry or shelf life (e.g., 12 Months)")
    .required("Shelf life is required"),
  want: yup
    .string()
    .trim()
    .when("tradeType", {
      is: (val) => val !== "Direct Sale",
      then: (schema) =>
        schema
          .min(4, "Describe what products you want in exchange")
          .required("Preferred exchange goods are required for barter"),
      otherwise: (schema) => schema.notRequired(),
    }),
  imageUrl: yup
    .string()
    .trim()
    .required("Upload a clear main photo of your product"),
  galleryImage2: yup.string().trim().notRequired(),
  description: yup
    .string()
    .trim()
    .min(15, "Write a clear description (min 15 characters) for buyers")
    .required("Product description is required"),
  keyBenefits: yup.string().trim().notRequired(),
  usageInstructions: yup.string().trim().notRequired(),
  packagingDetails: yup
    .string()
    .trim()
    .min(3, "Describe packaging (e.g., Sealed amber glass jar)")
    .required("Packaging details are required"),
  originLocation: yup
    .string()
    .trim()
    .min(2, "Enter your city or village")
    .required("Origin city / village is required"),
  pinCode: yup
    .string()
    .trim()
    .matches(/^[1-9][0-9]{5}$/, "Enter valid 6-digit Indian PIN code")
    .required("6-digit PIN code is required"),
  sellerPhone: yup
    .string()
    .trim()
    .matches(phoneRegex, "Enter valid 10-digit mobile / WhatsApp number")
    .required("Mobile / WhatsApp number is required"),
  exchangeMode: yup
    .string()
    .trim()
    .required("Select delivery or handover mode"),
  acceptPolicy: yup
    .boolean()
    .oneOf([true], "Confirm product authenticity and JYA listing rules"),
});
