import { useMemo, useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import {
  CalendarDays,
  CheckCircle2,
  ClipboardList,
  MapPin,
  UserRound,
} from "lucide-react";
import HealersModalShell from "../Healers/modals/HealersModalShell";
import { submitHealersFlow } from "../Healers/modals/healersBookingService";
import CheckBoxField from "../common/forms/CheckBoxField";
import InputArea from "../common/forms/InputArea";
import InputField from "../common/forms/InputField";

const bookingSteps = [
  {
    step: 1,
    label: "Visitor information",
    desc: "Your contact details",
    icon: UserRound,
  },
  {
    step: 2,
    label: "Visit details",
    desc: "Date, guests and request",
    icon: CalendarDays,
  },
];

function getNumericPrice(price) {
  if (!price || String(price).toLowerCase() === "free") return 0;
  return Number(String(price).replace(/[^0-9]/g, "")) || 0;
}

function getSuggestedDate(date) {
  const match = String(date || "").match(/(\d{1,2})\/(\d{1,2})\/(\d{4})/);
  if (!match) {
    const now = new Date();
    return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
  }
  const [, day, month, year] = match;
  return `${year}-${month.padStart(2, "0")}-${day.padStart(2, "0")}`;
}

function Field({ error, className = "", children }) {
  return (
    <div className={`block ${className}`}>
      {children}
      {error?.message && (
        <span className="mt-1 block text-[11px] text-red-700" role="alert">
          {error.message}
        </span>
      )}
    </div>
  );
}

export default function ActivitiesBookingModal({ service, onClose }) {
  const [step, setStep] = useState(1);
  const {
    control,
    getValues,
    setValue,
    setError,
    clearErrors,
    formState: { errors },
  } = useForm({
    defaultValues: {
      fullName: "",
      email: "",
      mobileNumber: "",
      city: "",
      appointmentDate: getSuggestedDate(service.date),
      noOfPerson: "1",
      specialRequests: "",
      termsAccepted: false,
    },
  });
  const values = useWatch({ control });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [confirmation, setConfirmation] = useState(null);
  const isPriceVariable = /varies/i.test(String(service.price || ""));
  const unitPrice = useMemo(() => getNumericPrice(service.price), [service.price]);
  const people = Math.min(20, Math.max(1, Number(values.noOfPerson) || 1));
  const total = unitPrice * people;

  const updateValue = (name, value) => {
    const nextValue =
      name === "mobileNumber" ? value.replace(/\D/g, "").slice(0, 10) : value;
    setValue(name, nextValue, { shouldDirty: true });
    clearErrors(name);
    setSubmitError("");
  };

  const validateStep = (currentStep) => {
    const nextErrors = {};
    const currentValues = getValues();
    if (currentStep === 1) {
      if (currentValues.fullName.trim().length < 3) {
        nextErrors.fullName = "Enter your full name (at least 3 characters).";
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(currentValues.email.trim())) {
        nextErrors.email = "Enter a valid email address.";
      }
      if (!/^[0-9]{10}$/.test(currentValues.mobileNumber.trim())) {
        nextErrors.mobileNumber = "Enter a 10-digit mobile number.";
      }
      if (!currentValues.city.trim()) nextErrors.city = "Enter your city.";
    } else {
      if (!currentValues.appointmentDate) {
        nextErrors.appointmentDate = "Choose a visit date.";
      }
      if (
        !Number.isInteger(Number(currentValues.noOfPerson)) ||
        Number(currentValues.noOfPerson) < 1 ||
        Number(currentValues.noOfPerson) > 20
      ) {
        nextErrors.noOfPerson = "Choose between 1 and 20 people.";
      }
      if (currentValues.specialRequests.length > 500) {
        nextErrors.specialRequests = "Use 500 characters or fewer.";
      }
      if (!currentValues.termsAccepted) {
        nextErrors.termsAccepted =
          "Please acknowledge the booking request and community guidelines.";
      }
    }

    const fields =
      currentStep === 1
        ? ["fullName", "email", "mobileNumber", "city"]
        : [
            "appointmentDate",
            "noOfPerson",
            "specialRequests",
            "termsAccepted",
          ];
    clearErrors(fields);
    Object.entries(nextErrors).forEach(([name, message]) => {
      setError(name, { type: "manual", message });
    });
    return Object.keys(nextErrors).length === 0;
  };

  const handleNext = () => {
    if (validateStep(1)) setStep(2);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (step === 1) {
      handleNext();
      return;
    }
    if (!validateStep(2)) return;

    setIsSubmitting(true);
    setSubmitError("");
    try {
      await submitHealersFlow({
        flowKey: "community",
        referencePrefix: "JYA-ACT",
        amount: total,
        paymentTitle: service.serviceName || "Community Activity",
        paymentDescription: `${people} participant${people === 1 ? "" : "s"} · ${values.appointmentDate}`,
        applicant: {
          firstName: values.fullName.trim(),
          lastName: "",
          email: values.email.trim(),
          mobile: values.mobileNumber.trim(),
          city: values.city.trim(),
        },
        domainPayload: {
          serviceName: service.serviceName || "General Visit Inquiry",
          serviceHindiName: service.nameHindi || "",
          origin: service.origin,
          preferredDate: values.appointmentDate,
          checkIn: service.checkIn || "",
          checkOut: service.checkOut || "",
          participantCount: people,
          unitPrice,
          totalAmount: total,
          specialRequests: values.specialRequests.trim(),
        },
        razorpayNotes: {
          serviceName: service.serviceName || "General Visit Inquiry",
          origin: service.origin || "Community Activities",
          visitDate: values.appointmentDate,
          participantCount: String(people),
        },
        onStartPayment: () => setIsSubmitting(true),
        onEndPayment: () => setIsSubmitting(false),
        onPaymentFailure: (failure) => {
          setSubmitError(
            failure?.message || "Payment was cancelled or could not be completed.",
          );
        },
        onComplete: (result) => {
          setIsSubmitting(false);
          const wasSynced = Boolean(result.syncResult?.synced);
          setConfirmation({
            eyebrow: wasSynced
              ? "COMMUNITY BOOKING REQUEST RECEIVED"
              : "BOOKING REQUEST SAVED LOCALLY",
            title: wasSynced
              ? "Your request has been received"
              : "Your request is saved on this device",
            description: wasSynced
              ? `Thank you, ${result.applicantName}. SwaGrama has received your booking details.`
              : "The request is saved in this browser, but the booking service has not confirmed receipt. Please contact SwaGrama to confirm your visit.",
            referenceId: result.referenceId,
            paymentRef: result.paymentRef,
            rows: [
              {
                label: "Activity",
                value: service.serviceName || "General Visit Inquiry",
                fullSpan: true,
              },
              {
                label: "Visit date",
                value: values.appointmentDate,
              },
              {
                label: "Guests",
                value: String(people),
              },
              {
                label: "Amount",
                value: isPriceVariable
                  ? "To be confirmed"
                  : `₹${result.amountPaid.toLocaleString("en-IN")}`,
              },
              ...(isPriceVariable
                ? [
                    {
                      label: "Payment",
                      value: "No payment collected with this enquiry",
                    },
                  ]
                : []),
            ],
          });
        },
      });
    } catch (error) {
      setIsSubmitting(false);
      setSubmitError(
        error instanceof Error
          ? error.message
          : "We could not submit this booking request. Please try again.",
      );
    }
  };

  return (
    <HealersModalShell
      open
      onClose={onClose}
      eyebrow="SWAGRAMA COMMUNITY"
      railTitle={service.serviceName || "General Visit Inquiry"}
      railDescription={
        service.description ||
        "Share your details to enquire about a visit to SwaGrama."
      }
      steps={bookingSteps}
      currentStep={step}
      onStepSelect={setStep}
      stepSubtitle={
        step === 1
          ? "Tell us how to reach you about this activity."
          : "Choose the date and group size for your visit."
      }
      onBack={() => setStep(1)}
      onNext={handleNext}
      onSubmit={handleSubmit}
      isPaying={isSubmitting}
      payableAmount={total}
      freeSubmitLabel="SEND BOOKING REQUEST"
      paidSubmitLabel={`PAY ₹${total.toLocaleString("en-IN")} & SUBMIT`}
      footerNote="SwaGrama · Community Activities"
      confirmation={confirmation}
      summarySlot={
        <div className="space-y-2">
          <span className="block text-[10px] font-bold uppercase tracking-wider text-[#C9A45C]">
            VISIT SUMMARY
          </span>
          <p className="font-serif text-sm font-bold text-white">
            {service.serviceName || "General Visit Inquiry"}
          </p>
          {service.checkIn && service.checkOut && (
            <p className="flex items-center gap-1.5 text-[11px] text-[#E8C581]">
              <CalendarDays aria-hidden="true" className="h-3.5 w-3.5" />
              {service.checkIn} – {service.checkOut}
            </p>
          )}
          <p className="flex items-center gap-1.5 text-[11px] text-white/75">
            <MapPin aria-hidden="true" className="h-3.5 w-3.5" />
            SwaGrama Center
          </p>
          <p className="border-t border-white/15 pt-2 text-[11px] text-[#E8C581]">
            {people} guest{people === 1 ? "" : "s"} ·{" "}
            {isPriceVariable
              ? "Pricing to be confirmed"
              : `₹${total.toLocaleString("en-IN")}`}
          </p>
        </div>
      }
    >
      {step === 1 ? (
        <div className="grid gap-4 sm:grid-cols-2">
          <Field
            error={errors.fullName}
            className="sm:col-span-2"
          >
            <InputField
              name="fullName"
              label="Full Name *"
              control={control}
              error={errors.fullName}
              autoComplete="name"
              inputProps={{ maxLength: 120 }}
              onChange={(event) =>
                updateValue("fullName", event.target.value)
              }
            />
          </Field>
          <Field error={errors.mobileNumber}>
            <InputField
              name="mobileNumber"
              label="Contact No. *"
              control={control}
              error={errors.mobileNumber}
              type="tel"
              autoComplete="tel"
              dontCapitalize
              inputProps={{ inputMode: "numeric", maxLength: 10 }}
              onChange={(event) =>
                updateValue("mobileNumber", event.target.value)
              }
            />
          </Field>
          <Field error={errors.email}>
            <InputField
              name="email"
              label="Email Address *"
              control={control}
              error={errors.email}
              type="email"
              autoComplete="email"
              dontCapitalize
              onChange={(event) => updateValue("email", event.target.value)}
            />
          </Field>
          <Field error={errors.city} className="sm:col-span-2">
            <InputField
              name="city"
              label="City *"
              control={control}
              error={errors.city}
              autoComplete="address-level2"
              onChange={(event) => updateValue("city", event.target.value)}
            />
          </Field>
          <div className="sm:col-span-2 rounded-lg border border-[#E5DAC1] bg-white p-4">
            <p className="flex items-center gap-2 text-xs font-bold text-[#0F3D26]">
              <ClipboardList
                aria-hidden="true"
                className="h-4 w-4 text-[#8A642D]"
              />
              {service.serviceName || "General Visit Inquiry"}
            </p>
            {service.nameHindi && (
              <p className="mt-1 text-xs text-[#8A642D]">
                {service.nameHindi}
              </p>
            )}
            {service.description && (
              <p className="mt-2 text-xs leading-relaxed text-[#385843]/80">
                {service.description}
              </p>
            )}
          </div>
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2">
          <Field error={errors.appointmentDate}>
            <InputField
              name="appointmentDate"
              label="Visit Date *"
              control={control}
              error={errors.appointmentDate}
              type="date"
              shrink
              autoComplete="off"
              onChange={(event) =>
                updateValue("appointmentDate", event.target.value)
              }
            />
          </Field>
          <Field error={errors.noOfPerson}>
            <InputField
              name="noOfPerson"
              label="Number of Persons *"
              control={control}
              error={errors.noOfPerson}
              type="number"
              autoComplete="off"
              inputProps={{ max: 20, min: 1, step: 1 }}
              onChange={(event) =>
                updateValue("noOfPerson", event.target.value)
              }
            />
          </Field>
          <Field
            error={errors.specialRequests}
            className="sm:col-span-2"
          >
            <InputArea
              name="specialRequests"
              label="Additional Requirements"
              control={control}
              minRows={3}
              maxRows={6}
              placeholder="Any specific requests or information we should know?"
              onChange={(event) =>
                updateValue("specialRequests", event.target.value)
              }
            />
            <span className="mt-1 block text-right text-[10px] text-[#385843]/60">
              {values.specialRequests.length}/500
            </span>
          </Field>
          <div className="rounded-lg border border-[#D8C9AA] bg-white p-4 sm:col-span-2">
            <CheckBoxField
              name="termsAccepted"
              control={control}
              label="I acknowledge my booking request and agree to follow community guidelines."
              className="text-xs leading-relaxed text-[#31563E]"
              onChange={(event, checked) =>
                updateValue("termsAccepted", checked ?? event.target.checked)
              }
            />
            {errors.termsAccepted && (
              <p className="mt-1 text-[11px] text-red-700" role="alert">
                {errors.termsAccepted.message}
              </p>
            )}
          </div>
          {submitError && (
            <p
              className="rounded-lg border border-red-200 bg-red-50 p-3 text-xs text-red-800 sm:col-span-2"
              role="alert"
            >
              {submitError}
            </p>
          )}
          <p className="flex items-center gap-2 text-[11px] text-[#385843]/75 sm:col-span-2">
            <CheckCircle2
              aria-hidden="true"
              className="h-4 w-4 shrink-0 text-[#8A642D]"
            />
            {isPriceVariable
              ? "This is a visit enquiry; the SwaGrama team can confirm pricing."
              : total > 0
              ? "Payment is handled securely through the site's payment checkout."
              : "This request has no listed fee."}
          </p>
        </div>
      )}
    </HealersModalShell>
  );
}
