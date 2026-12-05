import { useEffect, useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import Modal from "@mui/material/Modal";
import {
  ArrowRight,
  BriefcaseMedical,
  Calendar,
  Check,
  CheckCircle2,
  ClipboardCheck,
  Compass,
  CreditCard,
  ShieldCheck,
  Sparkles,
  User,
} from "lucide-react";
import {
  defaultHealersFormValues,
  healersSchema,
} from "../../../validation/healersSchema";
import CommonButton from "../../../components/common/buttons/CommonButton";
import CancelButtonModal from "../../../components/common/buttons/CancelButtonModal";
import InputField from "../../../components/common/forms/InputField";
import DatePickerField from "../../../components/common/forms/DatePickerField";
import DropdownField from "../../../components/common/forms/DropdownField";
import CheckBoxField from "../../../components/common/forms/CheckBoxField";
import RadioField from "../../../components/common/forms/RadioField";
import InputArea from "../../../components/common/forms/InputArea";
import openRazorpayPayment from "../../../services/razorpay";
import {
  ADDITIONAL_USER_RATE,
  FOUNDERS_PLANS,
  GLOBALAYURX_LIFE_MEMBERSHIP,
  HEALERS_EVENTS,
  HOSPITAL_WORKFLOW_DATA,
  MEDICAL_SYSTEMS,
} from "./healersData";

const GENDER_OPTIONS = [
  { value: "Male", label: "Male" },
  { value: "Female", label: "Female" },
  { value: "Other", label: "Other" },
  { value: "Prefer not to say", label: "Prefer not to say" },
];

const ROLE_OPTIONS = [
  { value: "Doctor / Vaidya / Healer", label: "Doctor / Vaidya / Healer" },
  { value: "Clinic Director / Admin", label: "Clinic Director / Admin" },
  { value: "RMO / Resident Physician", label: "RMO / Resident Physician" },
  { value: "Yoga & Naturopathy Specialist", label: "Yoga & Naturopathy Specialist" },
  { value: "Panchakarma Therapist / Nurse", label: "Panchakarma Therapist / Nurse" },
  { value: "Reception / Insurance / Billing", label: "Reception / Insurance / Billing" },
  { value: "Medical Student / Root Healer", label: "Medical Student / Root Healer" },
  { value: "Institution / Ecosystem Leader", label: "Institution / Ecosystem Leader" },
];

const PARTICIPATION_MODES = [
  { id: "Online", value: "Online", label: "Online" },
  { id: "Clinic / In-Person", value: "Clinic / In-Person", label: "Clinic / In-Person" },
  { id: "Hybrid", value: "Hybrid", label: "Hybrid / Both" },
];

const DISCIPLINE_OPTIONS = MEDICAL_SYSTEMS.map((sys) => ({
  value: sys.name,
  label: sys.name,
}));

const SETUP_FORMAT_OPTIONS = HOSPITAL_WORKFLOW_DATA.environments.map((env) => ({
  value: env,
  label: env,
}));

const OFFERING_OPTIONS = [
  ...FOUNDERS_PLANS.map((plan) => ({
    id: plan.id,
    kind: "healos",
    baseAmount: plan.totalAmount,
    value: `AyurMitra HealOS — ${plan.name} (${plan.coverage}) · ${plan.displayTotal}`,
    label: `AyurMitra HealOS — ${plan.name} (${plan.coverage}) · ${plan.displayTotal}`,
    sub: plan.subName,
  })),
  {
    id: GLOBALAYURX_LIFE_MEMBERSHIP.id,
    kind: "membership",
    baseAmount: GLOBALAYURX_LIFE_MEMBERSHIP.fee,
    value: `${GLOBALAYURX_LIFE_MEMBERSHIP.title} · ${GLOBALAYURX_LIFE_MEMBERSHIP.feeDisplay}`,
    label: `${GLOBALAYURX_LIFE_MEMBERSHIP.title} · ${GLOBALAYURX_LIFE_MEMBERSHIP.feeDisplay}`,
    sub: GLOBALAYURX_LIFE_MEMBERSHIP.audience,
  },
  ...HEALERS_EVENTS.map((ev) => ({
    id: ev.id,
    kind: "event",
    baseAmount: ev.feeAmount,
    value: `${ev.title} (${ev.schedule}) · ${ev.feeLabel}`,
    label: `${ev.title} (${ev.schedule}) · ${ev.feeLabel}`,
    sub: `${ev.timing} · ${ev.audience}`,
  })),
];

const STEP_DEFINITIONS = [
  {
    step: 1,
    label: "Practitioner Details",
    desc: "Identity & contact info",
    icon: User,
  },
  {
    step: 2,
    label: "Practice & Discipline",
    desc: "Clinical setup & role",
    icon: BriefcaseMedical,
  },
  {
    step: 3,
    label: "Package & Preferences",
    desc: "Selection, seats & schedule",
    icon: Compass,
  },
  {
    step: 4,
    label: "Review & Confirm",
    desc: "Summary & declarations",
    icon: ClipboardCheck,
  },
];

function getOptionText(val) {
  if (!val) return "";
  if (typeof val === "string") return val;
  if (typeof val === "object") return val.value || val.label || "";
  return String(val);
}

function findMatchedOffering(offeringVal) {
  const txt = getOptionText(offeringVal);
  return (
    OFFERING_OPTIONS.find(
      (opt) => opt.id === offeringVal || opt.value === txt || opt.label === txt,
    ) || OFFERING_OPTIONS[3]
  );
}

export default function HealersBookingModal({
  open,
  onClose,
  initialSelectionId = "annual-smart",
  initialExtraUsers = 0,
}) {
  const [modalStep, setModalStep] = useState(1);
  const [submissionResult, setSubmissionResult] = useState(null);
  const [isPaying, setIsPaying] = useState(false);

  const {
    control,
    handleSubmit,
    trigger,
    setValue,
    reset,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(healersSchema),
    defaultValues: defaultHealersFormValues,
    mode: "onChange",
  });

  const watchedValues = useWatch({ control });
  const selectedOffering = findMatchedOffering(watchedValues?.selectedOffering);
  const isHealOS = selectedOffering.kind === "healos";
  const parsedExtraUsers = isHealOS
    ? Math.max(0, Number(watchedValues?.extraUsers || 0))
    : 0;
  const totalAmount =
    selectedOffering.baseAmount + parsedExtraUsers * ADDITIONAL_USER_RATE;

  useEffect(() => {
    if (!open) return;
    const matched =
      OFFERING_OPTIONS.find((opt) => opt.id === initialSelectionId) ||
      OFFERING_OPTIONS[3];
    setValue("selectedOffering", matched, { shouldValidate: true });
    setValue("extraUsers", Math.max(0, Number(initialExtraUsers || 0)), {
      shouldValidate: true,
    });
  }, [open, initialSelectionId, initialExtraUsers, setValue]);

  const handleClose = () => {
    reset(defaultHealersFormValues);
    setModalStep(1);
    setSubmissionResult(null);
    setIsPaying(false);
    onClose();
  };

  const handleNext = async () => {
    const stepFields = {
      1: ["firstName", "lastName", "email", "mobile", "city"],
      2: ["discipline", "roleTitle", "setupFormat", "participationMode"],
      3: ["selectedOffering", "extraUsers"],
    };
    const fieldsToValidate = stepFields[modalStep];
    const valid = fieldsToValidate ? await trigger(fieldsToValidate) : true;
    if (valid) {
      setModalStep((prev) => Math.min(4, prev + 1));
    }
  };

  const handlePrev = () => {
    setModalStep((prev) => Math.max(1, prev - 1));
  };

  const formatDateDisplay = (dateVal) => {
    if (!dateVal) return "—";
    try {
      const d = new Date(dateVal);
      if (isNaN(d.getTime())) return String(dateVal);
      return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
    } catch {
      return String(dateVal);
    }
  };

  const onSubmit = async (formData) => {
    if (modalStep < 4) {
      await handleNext();
      return;
    }
    const validAll = await trigger(["declaration1", "declaration2"]);
    if (!validAll) return;

    const fullName = [formData.firstName, formData.lastName]
      .filter(Boolean)
      .join(" ");
    const offeringObj = findMatchedOffering(formData.selectedOffering);
    const addOnUsers =
      offeringObj.kind === "healos"
        ? Math.max(0, Number(formData.extraUsers || 0))
        : 0;
    const payable =
      offeringObj.baseAmount + addOnUsers * ADDITIONAL_USER_RATE;

    const finalizeRegistration = (paymentRef) => {
      const code = `JYA-HEAL-${Math.floor(100000 + Math.random() * 900000)}`;
      setSubmissionResult({
        applicationId: code,
        paymentId: paymentRef,
        applicant: fullName,
        offeringLabel: offeringObj.label,
        discipline: getOptionText(formData.discipline),
        setupFormat: getOptionText(formData.setupFormat),
        setupName: formData.setupName || "Independent Practitioner",
        amountPaid: payable,
      });
    };

    if (payable === 0) {
      finalizeRegistration("Free Programme Registration");
      return;
    }

    setIsPaying(true);
    await openRazorpayPayment({
      amount: payable,
      name: "JnanaYogAyu — Healers",
      description: offeringObj.label,
      prefill: {
        name: fullName,
        email: formData.email,
        contact: formData.mobile,
      },
      notes: {
        offering: offeringObj.value,
        discipline: getOptionText(formData.discipline),
        roleTitle: getOptionText(formData.roleTitle),
        setupFormat: getOptionText(formData.setupFormat),
        setupName: formData.setupName || "",
        extraUsers: String(addOnUsers),
        city: formData.city,
      },
      onSuccess: (response) => {
        setIsPaying(false);
        finalizeRegistration(
          response?.razorpay_payment_id || "Confirmed Online",
        );
      },
      onFailure: () => {
        setIsPaying(false);
      },
    });
  };

  const fullNamePreview = [
    watchedValues?.firstName,
    watchedValues?.lastName,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <Modal
      open={open}
      onClose={handleClose}
      className="flex items-center justify-center p-2 sm:p-4 z-50 overflow-y-auto"
      closeAfterTransition
      data-lenis-prevent="true"
    >
      <div
        data-lenis-prevent="true"
        className="relative w-full max-w-5xl max-h-[92vh] rounded-xl shadow-2xl overflow-y-auto lg:overflow-hidden flex flex-col my-auto border border-[#EADFC7] bg-[#FBF8F1] focus:outline-none"
      >
        <CancelButtonModal onClick={handleClose} />

        {submissionResult ? (
          <div className="w-full p-6 sm:p-10 bg-gradient-to-b from-[#FCFAF3] via-[#F8F4E8] to-[#F2EDDB] text-[#0F3D26] flex flex-col items-center text-center space-y-6">
            <div className="w-16 h-16 rounded-full bg-gradient-to-b from-[#0F5A2F] to-[#06401F] border-[3px] border-[#C9A45C] shadow-lg flex items-center justify-center">
              <Check className="w-8 h-8 text-white" strokeWidth={3} />
            </div>

            <div className="space-y-1.5 max-w-xl">
              <p className="text-[11px] font-bold uppercase tracking-[0.26em] text-[#8B6534]">
                HEALERS REGISTRATION CONFIRMED
              </p>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#0F3D26]">
                Welcome to AYURMITRA JYA HEALOS &amp; GlobalAyurX
              </h2>
              <p className="text-xs sm:text-sm text-[#0F3D26]/80 leading-relaxed">
                Thank you, <strong>{submissionResult.applicant}</strong>. Your
                registration and onboarding details have been recorded for our
                coordination team.
              </p>
            </div>

            <div className="w-full max-w-2xl rounded-2xl border border-[#C9A45C]/45 bg-white p-5 sm:p-6 text-left shadow-sm grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs sm:text-sm">
              <div>
                <span className="block text-[10px] font-bold uppercase tracking-wider text-[#8B6534]">
                  Reference ID
                </span>
                <span className="font-mono font-bold text-[#0F3D26]">
                  {submissionResult.applicationId}
                </span>
              </div>
              <div>
                <span className="block text-[10px] font-bold uppercase tracking-wider text-[#8B6534]">
                  Payment / Pass Reference
                </span>
                <span className="font-mono font-semibold text-[#0F3D26]">
                  {submissionResult.paymentId}
                </span>
              </div>
              <div className="sm:col-span-2 border-t border-[#EDE5D5] pt-3">
                <span className="block text-[10px] font-bold uppercase tracking-wider text-[#8B6534]">
                  Selected Package / Programme
                </span>
                <span className="font-serif font-bold text-[#0F3D26]">
                  {submissionResult.offeringLabel}
                </span>
              </div>
              <div>
                <span className="block text-[10px] font-bold uppercase tracking-wider text-[#8B6534]">
                  Discipline &amp; Setup
                </span>
                <span className="text-[#0F3D26]">
                  {submissionResult.discipline} · {submissionResult.setupFormat}
                </span>
              </div>
              <div>
                <span className="block text-[10px] font-bold uppercase tracking-wider text-[#8B6534]">
                  Amount Settled
                </span>
                <span className="font-serif text-base font-bold text-[#0F3D26]">
                  {submissionResult.amountPaid > 0
                    ? `₹${submissionResult.amountPaid.toLocaleString("en-IN")}`
                    : "Free Registration"}
                </span>
              </div>
            </div>

            <CommonButton
              label="RETURN TO HEALERS PAGE"
              onClick={handleClose}
              icon={<ArrowRight className="w-4 h-4 ml-1 text-white" />}
              className="!h-11 !px-8 bg-[#0F3D26] hover:bg-[#0B3326] text-white border border-[#C9A45C] !rounded-full font-semibold shadow-md"
            />
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 min-h-0 lg:min-h-[620px] max-h-none lg:max-h-[90vh] overflow-visible lg:overflow-hidden">
            <div className="lg:col-span-4 bg-[#071E14] text-[#FAF5E8] p-6 lg:p-8 flex flex-col justify-between border-r border-[#1B5137]/40">
              <div>
                <div className="flex items-center space-x-2 text-[#C9A45C] text-xs font-semibold tracking-widest uppercase mb-3">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>HEALERS ENROLMENT</span>
                </div>
                <h2 className="font-serif text-2xl sm:text-3xl font-bold text-white leading-tight mb-2">
                  Complete Your Onboarding
                </h2>
                <p className="text-white/75 text-xs leading-relaxed mb-7">
                  Fill out practitioner, setup, and participation preferences to
                  activate HealOS, GlobalAyurX Membership, or event registration.
                </p>

                <div className="space-y-3">
                  {STEP_DEFINITIONS.map((item) => {
                    const isCompleted = modalStep > item.step;
                    const isCurrent = modalStep === item.step;
                    const StepIcon = item.icon;
                    return (
                      <div
                        key={item.step}
                        onClick={() => {
                          if (item.step < modalStep) setModalStep(item.step);
                        }}
                        className={`flex items-start space-x-3 p-2.5 rounded-lg transition-all ${
                          isCurrent
                            ? "bg-white/10 border border-[#C9A45C]/50 shadow-sm"
                            : item.step < modalStep
                              ? "opacity-90 cursor-pointer hover:bg-white/5"
                              : "opacity-65"
                        }`}
                      >
                        <div
                          className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold shrink-0 mt-0.5 ${
                            isCompleted
                              ? "bg-[#C9A45C] text-[#071E14]"
                              : isCurrent
                                ? "border-2 border-[#C9A45C] text-[#C9A45C] bg-[#071E14]"
                                : "border border-white/30 text-white/60"
                          }`}
                        >
                          {isCompleted ? (
                            "✓"
                          ) : (
                            <StepIcon className="w-3.5 h-3.5" />
                          )}
                        </div>
                        <div className="min-w-0">
                          <p
                            className={`text-xs font-semibold leading-tight ${
                              isCurrent ? "text-white" : "text-white/85"
                            }`}
                          >
                            {item.label}
                          </p>
                          <p className="text-[11px] text-white/55 truncate">
                            {item.desc}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="pt-5 mt-6 border-t border-white/15 space-y-2">
                <div className="flex items-center justify-between">
                  <p className="text-[10px] uppercase tracking-wider text-[#C9A45C] font-bold">
                    ACTIVE SELECTION
                  </p>
                  {modalStep !== 3 && (
                    <button
                      type="button"
                      onClick={() => setModalStep(3)}
                      className="text-[10px] font-semibold uppercase tracking-wider text-[#C9A45C] underline underline-offset-2 hover:text-white cursor-pointer"
                    >
                      Change
                    </button>
                  )}
                </div>
                <p className="font-serif text-sm text-white font-semibold leading-snug">
                  {selectedOffering.label}
                </p>
                {isHealOS && parsedExtraUsers > 0 && (
                  <p className="text-[11px] text-[#E8C581]">
                    Includes +{parsedExtraUsers} extra user seat(s) (+₹
                    {(parsedExtraUsers * ADDITIONAL_USER_RATE).toLocaleString(
                      "en-IN",
                    )}
                    )
                  </p>
                )}
                <div className="pt-1 flex items-baseline justify-between">
                  <span className="text-[11px] text-white/70">Total Payable:</span>
                  <span className="font-serif text-xl font-bold text-[#C9A45C]">
                    {totalAmount > 0
                      ? `₹${totalAmount.toLocaleString("en-IN")}`
                      : "Free"}
                  </span>
                </div>
              </div>
            </div>

            <div
              data-lenis-prevent="true"
              className="lg:col-span-8 p-6 lg:p-9 flex flex-col justify-between overflow-y-auto bg-[#FBF8F1] max-h-[85vh] lg:max-h-[90vh]"
            >
              <form
                onSubmit={handleSubmit(onSubmit)}
                className="flex flex-col h-full justify-between"
              >
                <div>
                  <div className="mb-6 pr-8">
                    <span className="text-[11px] font-bold text-[#C9A45C] uppercase tracking-wider">
                      STEP {modalStep} OF 4
                    </span>
                    <h3 className="font-serif text-2xl text-[#0F3D26] font-bold mt-1 mb-1">
                      {STEP_DEFINITIONS[modalStep - 1].label}
                    </h3>
                    <p className="text-xs text-[#1B5137]/80">
                      {modalStep === 1 &&
                        "Enter practitioner personal details and primary contact information."}
                      {modalStep === 2 &&
                        "Specify your clinical discipline, professional role, and practice format."}
                      {modalStep === 3 &&
                        "Verify your selected HealOS plan, user seats, or GlobalAyurX event details."}
                      {modalStep === 4 &&
                        "Review your details carefully and confirm policy declarations to proceed."}
                    </p>
                  </div>

                  {modalStep === 1 && (
                    <div className="space-y-4">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <InputField
                            name="firstName"
                            label="First Name *"
                            control={control}
                            error={errors.firstName}
                          />
                          {errors.firstName && (
                            <p className="text-red-600 text-[11px] mt-1">
                              {errors.firstName.message}
                            </p>
                          )}
                        </div>
                        <div>
                          <InputField
                            name="lastName"
                            label="Last Name *"
                            control={control}
                            error={errors.lastName}
                          />
                          {errors.lastName && (
                            <p className="text-red-600 text-[11px] mt-1">
                              {errors.lastName.message}
                            </p>
                          )}
                        </div>
                        <div>
                          <InputField
                            name="email"
                            label="Email Address *"
                            type="email"
                            dontCapitalize
                            control={control}
                            error={errors.email}
                          />
                          {errors.email && (
                            <p className="text-red-600 text-[11px] mt-1">
                              {errors.email.message}
                            </p>
                          )}
                        </div>
                        <div>
                          <InputField
                            name="mobile"
                            label="Mobile Number *"
                            type="tel"
                            control={control}
                            error={errors.mobile}
                          />
                          {errors.mobile && (
                            <p className="text-red-600 text-[11px] mt-1">
                              {errors.mobile.message}
                            </p>
                          )}
                        </div>
                        <div>
                          <InputField
                            name="whatsapp"
                            label="WhatsApp Number (optional)"
                            type="tel"
                            control={control}
                            error={errors.whatsapp}
                          />
                        </div>
                        <div>
                          <DatePickerField
                            name="dob"
                            label="Date of Birth"
                            control={control}
                            error={errors.dob}
                            dob={true}
                          />
                        </div>
                        <div>
                          <DropdownField
                            name="gender"
                            placeholder="Gender"
                            control={control}
                            dataArray={GENDER_OPTIONS}
                            isSearchable={false}
                            error={errors.gender}
                          />
                        </div>
                        <div>
                          <InputField
                            name="country"
                            label="Country"
                            control={control}
                            error={errors.country}
                          />
                        </div>
                        <div>
                          <InputField
                            name="city"
                            label="City *"
                            control={control}
                            error={errors.city}
                          />
                          {errors.city && (
                            <p className="text-red-600 text-[11px] mt-1">
                              {errors.city.message}
                            </p>
                          )}
                        </div>
                        <div>
                          <InputField
                            name="state"
                            label="State"
                            control={control}
                            error={errors.state}
                          />
                        </div>
                        <div>
                          <InputField
                            name="pincode"
                            label="Pin-Code"
                            control={control}
                            error={errors.pincode}
                          />
                        </div>
                      </div>
                    </div>
                  )}

                  {modalStep === 2 && (
                    <div className="space-y-4">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <DropdownField
                            name="discipline"
                            placeholder="Primary Healing System *"
                            control={control}
                            dataArray={DISCIPLINE_OPTIONS}
                            isSearchable={false}
                            error={errors.discipline}
                          />
                          {errors.discipline && (
                            <p className="text-red-600 text-[11px] mt-1">
                              {errors.discipline.message}
                            </p>
                          )}
                        </div>
                        <div>
                          <DropdownField
                            name="roleTitle"
                            placeholder="Primary Role *"
                            control={control}
                            dataArray={ROLE_OPTIONS}
                            isSearchable={false}
                            error={errors.roleTitle}
                          />
                          {errors.roleTitle && (
                            <p className="text-red-600 text-[11px] mt-1">
                              {errors.roleTitle.message}
                            </p>
                          )}
                        </div>
                        <div>
                          <DropdownField
                            name="setupFormat"
                            placeholder="Practice / Hospital Format *"
                            control={control}
                            dataArray={SETUP_FORMAT_OPTIONS}
                            isSearchable={false}
                            error={errors.setupFormat}
                          />
                          {errors.setupFormat && (
                            <p className="text-red-600 text-[11px] mt-1">
                              {errors.setupFormat.message}
                            </p>
                          )}
                        </div>
                        <div>
                          <InputField
                            name="experienceYears"
                            label="Years in Practice (optional)"
                            type="number"
                            control={control}
                            error={errors.experienceYears}
                          />
                        </div>
                        <div className="md:col-span-2">
                          <InputField
                            name="setupName"
                            label="Clinic / Hospital / Institution Name (optional)"
                            control={control}
                            error={errors.setupName}
                          />
                        </div>
                      </div>

                      <div className="bg-white p-4 rounded-xl border border-[#E5DAC1]">
                        <p className="text-xs font-semibold text-[#0F3D26] mb-1">
                          Preferred Engagement Mode:
                        </p>
                        <RadioField
                          name="participationMode"
                          control={control}
                          dataArray={PARTICIPATION_MODES}
                          error={errors.participationMode}
                        />
                      </div>
                    </div>
                  )}

                  {modalStep === 3 && (
                    <div className="space-y-4">
                      <div>
                        <p className="text-xs font-bold uppercase tracking-wider text-[#8B6534] mb-1.5">
                          Selected Plan / Programme *
                        </p>
                        <DropdownField
                          name="selectedOffering"
                          placeholder="Choose HealOS Plan, Life Membership or Event"
                          control={control}
                          dataArray={OFFERING_OPTIONS}
                          isSearchable={false}
                          error={errors.selectedOffering}
                        />
                        {errors.selectedOffering && (
                          <p className="text-red-600 text-[11px] mt-1">
                            {errors.selectedOffering.message}
                          </p>
                        )}
                      </div>

                      <div className="rounded-xl border border-[#E5DAC1] bg-white p-4 text-xs text-[#0F3D26]/85 space-y-1">
                        <p className="font-semibold text-[#0F3D26]">
                          {selectedOffering.label}
                        </p>
                        <p>{selectedOffering.sub}</p>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {isHealOS && (
                          <div>
                            <InputField
                              name="extraUsers"
                              label="Additional User Seats (₹500 each)"
                              type="number"
                              control={control}
                              error={errors.extraUsers}
                            />
                            {errors.extraUsers && (
                              <p className="text-red-600 text-[11px] mt-1">
                                {errors.extraUsers.message}
                              </p>
                            )}
                          </div>
                        )}
                        <div className={isHealOS ? "" : "md:col-span-2"}>
                          <InputField
                            name="preferredBatchOrDate"
                            label="Preferred Start Date / Session (optional)"
                            control={control}
                            error={errors.preferredBatchOrDate}
                          />
                        </div>
                      </div>

                      <div>
                        <InputArea
                          name="requirementsNote"
                          label="Customisation, Modules or Onboarding Notes"
                          placeholder="Share specific clinical, IPD, Panchakarma, branding, or training goals"
                          control={control}
                          minRows={3}
                        />
                      </div>
                    </div>
                  )}

                  {modalStep === 4 && (
                    <div className="space-y-4">
                      <div className="bg-white rounded-xl p-4 sm:p-5 border border-[#E5DAC1] shadow-sm space-y-3">
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#F0E6D2] pb-3">
                          <div>
                            <span className="text-[11px] font-bold uppercase tracking-wider text-[#8B6534]">
                              Selected Package / Event
                            </span>
                            <p className="font-serif text-sm font-bold text-[#0F3D26]">
                              {selectedOffering.label}
                            </p>
                          </div>
                          <span className="font-serif text-xl font-bold text-[#C9A45C]">
                            {totalAmount > 0
                              ? `₹${totalAmount.toLocaleString("en-IN")}`
                              : "Free"}
                          </span>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 text-xs">
                          <div className="flex">
                            <span className="w-24 shrink-0 font-medium text-[#1B5137]/70">
                              Applicant:
                            </span>
                            <span className="font-semibold text-[#0F3D26]">
                              {fullNamePreview || "—"}
                            </span>
                          </div>
                          <div className="flex">
                            <span className="w-24 shrink-0 font-medium text-[#1B5137]/70">
                              Mobile:
                            </span>
                            <span className="font-semibold text-[#0F3D26]">
                              {watchedValues?.mobile || "—"}
                            </span>
                          </div>
                          <div className="flex">
                            <span className="w-24 shrink-0 font-medium text-[#1B5137]/70">
                              Email:
                            </span>
                            <span className="text-[#0F3D26] truncate">
                              {watchedValues?.email || "—"}
                            </span>
                          </div>
                          <div className="flex">
                            <span className="w-24 shrink-0 font-medium text-[#1B5137]/70">
                              City:
                            </span>
                            <span className="text-[#0F3D26]">
                              {watchedValues?.city || "—"}
                            </span>
                          </div>
                          <div className="flex">
                            <span className="w-24 shrink-0 font-medium text-[#1B5137]/70">
                              Date of Birth:
                            </span>
                            <span className="text-[#0F3D26]">
                              {formatDateDisplay(watchedValues?.dob)}
                            </span>
                          </div>
                          <div className="flex">
                            <span className="w-24 shrink-0 font-medium text-[#1B5137]/70">
                              Discipline:
                            </span>
                            <span className="text-[#0F3D26]">
                              {getOptionText(watchedValues?.discipline) || "—"}
                            </span>
                          </div>
                          <div className="flex">
                            <span className="w-24 shrink-0 font-medium text-[#1B5137]/70">
                              Role:
                            </span>
                            <span className="text-[#0F3D26]">
                              {getOptionText(watchedValues?.roleTitle) || "—"}
                            </span>
                          </div>
                          <div className="flex">
                            <span className="w-24 shrink-0 font-medium text-[#1B5137]/70">
                              Setup:
                            </span>
                            <span className="text-[#0F3D26]">
                              {getOptionText(watchedValues?.setupFormat) || "—"}
                            </span>
                          </div>
                        </div>
                      </div>

                      <div className="space-y-2">
                        <p className="text-[11px] font-bold text-[#8B6534] uppercase tracking-wider">
                          REQUIRED DECLARATIONS
                        </p>
                        <div className="bg-[#F5EEDC] border border-[#E7DDCA] rounded px-3 py-2">
                          <CheckBoxField
                            name="declaration1"
                            label="I confirm that all practitioner and clinic setup details entered above are accurate."
                            control={control}
                            className="text-xs text-[#0F3D26]"
                          />
                          {errors.declaration1 && (
                            <p className="text-red-600 text-[11px] mt-1">
                              {errors.declaration1.message}
                            </p>
                          )}
                        </div>
                        <div className="bg-[#F5EEDC] border border-[#E7DDCA] rounded px-3 py-2">
                          <CheckBoxField
                            name="declaration2"
                            label="I agree to JnanaYogAyu onboarding guidelines, programme schedules, and applicable policy terms."
                            control={control}
                            className="text-xs text-[#0F3D26]"
                          />
                          {errors.declaration2 && (
                            <p className="text-red-600 text-[11px] mt-1">
                              {errors.declaration2.message}
                            </p>
                          )}
                        </div>
                      </div>

                      <div className="flex items-center gap-2 text-xs text-[#0F3D26]/75">
                        <ShieldCheck className="w-4 h-4 text-[#0F3D26]" />
                        <span>
                          {totalAmount > 0
                            ? "Secure payment processed via Razorpay checkout."
                            : "Complimentary programme pass — instant confirmation."}
                        </span>
                      </div>
                    </div>
                  )}
                </div>

                <div className="pt-6 mt-6 border-t border-[#E5DAC1] flex items-center justify-between gap-3">
                  {modalStep > 1 ? (
                    <CommonButton
                      label="< BACK"
                      onClick={handlePrev}
                      className="!h-10 !px-5 bg-white hover:bg-[#F3EFE6] text-[#0F3D26] border border-[#E5DAC1] !rounded font-medium shadow-sm"
                    />
                  ) : (
                    <div className="inline-flex items-center gap-1.5 text-xs text-[#8B6534]">
                      <Calendar className="w-3.5 h-3.5" />
                      <span>Office-hours support included</span>
                    </div>
                  )}

                  {modalStep < 4 ? (
                    <CommonButton
                      label="CONTINUE"
                      onClick={handleNext}
                      className="!h-10 !px-7 bg-[#C9A45C] hover:bg-[#B89248] text-[#071E14] font-semibold !rounded shadow-md tracking-wide"
                    />
                  ) : (
                    <CommonButton
                      type="submit"
                      disabled={isPaying}
                      label={
                        isPaying
                          ? "OPENING CHECKOUT..."
                          : totalAmount > 0
                            ? `PAY ₹${totalAmount.toLocaleString("en-IN")} & SUBMIT`
                            : "CONFIRM REGISTRATION"
                      }
                      icon={
                        totalAmount > 0 ? (
                          <CreditCard className="w-4 h-4 text-[#071E14]" />
                        ) : (
                          <CheckCircle2 className="w-4 h-4 text-[#071E14]" />
                        )
                      }
                      className="!h-11 !px-6 bg-[#C9A45C] hover:bg-[#B89248] text-[#071E14] font-bold !rounded shadow-md tracking-wider text-xs sm:text-sm"
                    />
                  )}
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </Modal>
  );
}
