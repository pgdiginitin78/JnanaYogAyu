import * as yup from "yup";

const phoneRegex = /^[0-9+\-\s()]{10,15}$/;

export const getDropdownValue = (value) => {
  if (!value) return "";
  if (typeof value === "string") return value;
  return value.value || value.label || "";
};

export const checkoutSchema = yup.object().shape({
  fullName: yup
    .string()
    .trim()
    .min(2, "Enter recipient full name")
    .required("Recipient name is required"),
  phone: yup
    .string()
    .trim()
    .matches(phoneRegex, "Enter a valid delivery contact number")
    .required("Primary mobile is required"),
  alternatePhone: yup
    .string()
    .trim()
    .test(
      "alt-phone",
      "Enter a valid alternate number or leave blank",
      (val) => !val || phoneRegex.test(val),
    ),
  email: yup
    .string()
    .trim()
    .email("Enter a valid email for GST invoice & tracking")
    .required("Email address is required"),
  address: yup
    .string()
    .trim()
    .min(10, "Enter complete house no., street, and locality")
    .required("Delivery address is required"),
  landmark: yup
    .string()
    .trim()
    .min(2, "Enter nearby landmark")
    .required("Landmark is required"),
  city: yup
    .string()
    .trim()
    .min(2, "Enter city or village")
    .required("City is required"),
  state: yup
    .string()
    .trim()
    .min(2, "Enter state")
    .required("State is required"),
  pinCode: yup
    .string()
    .trim()
    .matches(/^[1-9][0-9]{5}$/, "Enter valid 6-digit Indian PIN code")
    .required("PIN code is required"),
  deliveryWindow: yup
    .string()
    .trim()
    .required("Select preferred delivery window"),
  paymentMethod: yup.string().required("Select a payment method"),
  orderNotes: yup.string().trim().notRequired(),
});

export const rejectReasonSchema = yup.object().shape({
  reason: yup
    .string()
    .trim()
    .min(8, "Enter a clear verification reason (at least 8 characters) for the seller")
    .required("Rejection reason is required before returning to seller"),
});
