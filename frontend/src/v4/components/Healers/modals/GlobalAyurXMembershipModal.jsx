import { useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import {
  Award,
  ClipboardCheck,
  GraduationCap,
  ShieldCheck,
  User,
} from "lucide-react";
import InputField from "../../../../components/common/forms/InputField";
import DropdownField from "../../../../components/common/forms/DropdownField";
import DatePickerField from "../../../../components/common/forms/DatePickerField";
import RadioField from "../../../../components/common/forms/RadioField";
import CheckBoxField from "../../../../components/common/forms/CheckBoxField";
import InputArea from "../../../../components/common/forms/InputArea";
import {
  defaultGlobalAyurxMembershipValues,
  extractOptionValue,
  globalAyurxMembershipSchema,
  PRACTITIONER_CATEGORIES,
} from "../../../../validation/healersSchema";
import {
  GLOBALAYURX_LIFE_MEMBERSHIP,
  MEDICAL_SYSTEMS,
} from "../healersData";
import HealersModalShell, {
  ChipToggleGroup,
  FieldError,
} from "./HealersModalShell";
import { formatIsoDate, submitHealersFlow } from "./healersBookingService";

const STEPS = [
  {
    step: 1,
    label: "Personal Identity",
    desc: "Practitioner or seeker contact",
    icon: User,
  },
  {
    step: 2,
    label: "Credentials & Discipline",
    desc: "AYUSH reg. no. or study track",
    icon: GraduationCap,
  },
  {
    step: 3,
    label: "Academy & Access",
    desc: "120+ days learning & mode",
    icon: Award,
  },
  {
    step: 4,
    label: "Review & Activate Pass",
    desc: "10% privilege & ₹5,000 fee",
    icon: ClipboardCheck,
  },
];

const STEP_SUBTITLES = {
  1: "Provide your personal identity details for generating your lifetime GlobalAyurX Member ID.",
  2: "Fields adapt dynamically: licensed physicians enter Council Registration details while students enter college batch info.",
  3: "Choose your preferred academy programmes, residential preferences, and learning format.",
  4: "Review your lifetime pass details and complete the one-time ₹5,000 Razorpay registration.",
};

const CATEGORY_OPTIONS = [
  { value: "Ayurveda Vaidya", label: "Ayurveda Vaidya" },
  { value: "Doctor / Physician", label: "Doctor / Physician" },
  {
    value: "Yoga & Naturopathy Expert",
    label: "Yoga & Naturopathy Expert",
  },
  { value: "Medical Student / Intern", label: "Medical Student / Intern" },
  { value: "Root Healer", label: "Root Healer" },
  {
    value: "JYA Ecosystem Leader / Runner",
    label: "JYA Ecosystem Leader / Runner",
  },
];

const GENDER_OPTIONS = [
  { value: "Male", label: "Male" },
  { value: "Female", label: "Female" },
  { value: "Other", label: "Other" },
  { value: "Prefer not to say", label: "Prefer not to say" },
];

const DISCIPLINE_OPTIONS = MEDICAL_SYSTEMS.map((sys) => ({
  value: sys.name,
  label: sys.name,
}));

const PREFERRED_MODES = [
  { id: "Online", value: "Online", label: "Online Academy" },
  {
    id: "In-Person / Residential",
    value: "In-Person / Residential",
    label: "In-Person / Residential",
  },
  { id: "Hybrid", value: "Hybrid", label: "Hybrid / Both" },
];

const LEARNING_TRACKS = [
  "120+ Days Online & Offline Academy",
  "Sunday Clinical Learning Access",
  "Residential Gurukul Experiences",
  "Non-Residential Campus Immersions",
  "Regular Weekly / Monthly Meets",
  "10% Eligible Programme & Product Privilege",
];

export default function GlobalAyurXMembershipModal({
  open,
  onClose,
  initialFocusTrack = null,
}) {
  if (!open) return null;
  return (
    <GlobalAyurXMembershipContent
      onClose={onClose}
      initialFocusTrack={initialFocusTrack}
    />
  );
}

function GlobalAyurXMembershipContent({ onClose, initialFocusTrack }) {
  const [step, setStep] = useState(1);
  const [isPaying, setIsPaying] = useState(false);
  const [confirmation, setConfirmation] = useState(null);

  const categoryPreset =
    initialFocusTrack === "Root Healer"
      ? { value: "Root Healer", label: "Root Healer" }
      : defaultGlobalAyurxMembershipValues.applicantCategory;

  const {
    control,
    handleSubmit,
    trigger,
    setValue,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(globalAyurxMembershipSchema),
    defaultValues: {
      ...defaultGlobalAyurxMembershipValues,
      applicantCategory: categoryPreset,
    },
    mode: "onChange",
  });

  const watched = useWatch({ control });
  const categoryText = extractOptionValue(watched?.applicantCategory);
  const isPractitioner = PRACTITIONER_CATEGORIES.includes(categoryText);
  const isStudent = categoryText === "Medical Student / Intern";

  const handleClose = () => {
    onClose();
  };

  const handleNext = async () => {
    const credentialFields = isPractitioner
      ? [
          "applicantCategory",
          "discipline",
          "degreeQualification",
          "councilRegNo",
          "experienceYears",
        ]
      : isStudent
        ? ["applicantCategory", "discipline", "collegeName", "studyYear"]
        : ["applicantCategory", "discipline"];

    const stepFields = {
      1: ["firstName", "lastName", "email", "mobile", "city"],
      2: credentialFields,
      3: ["preferredMode"],
    };
    const ok = stepFields[step] ? await trigger(stepFields[step]) : true;
    if (ok) setStep((prev) => Math.min(4, prev + 1));
  };

  const onSubmit = async (formData) => {
    if (step < 4) {
      await handleNext();
      return;
    }
    const ok = await trigger(["declaration1", "declaration2"]);
    if (!ok) return;

    await submitHealersFlow({
      flowKey: "membership",
      referencePrefix: "JYA-LIFE",
      amount: GLOBALAYURX_LIFE_MEMBERSHIP.fee,
      paymentTitle: "GlobalAyurX Life Membership",
      paymentDescription: `${GLOBALAYURX_LIFE_MEMBERSHIP.title} — One-Time Registration`,
      applicant: {
        firstName: formData.firstName,
        lastName: formData.lastName,
        dob: formatIsoDate(formData.dob),
        gender: extractOptionValue(formData.gender),
        email: formData.email,
        mobile: formData.mobile,
        whatsapp: formData.whatsapp,
        city: formData.city,
        country: formData.country || "India",
      },
      domainPayload: {
        planCode: GLOBALAYURX_LIFE_MEMBERSHIP.id,
        discountRatePct: 10,
        applicantCategory: extractOptionValue(formData.applicantCategory),
        discipline: extractOptionValue(formData.discipline),
        credentials: isPractitioner
          ? {
              degreeQualification: formData.degreeQualification,
              councilRegNo: formData.councilRegNo,
              experienceYears: formData.experienceYears,
              clinicOrInstitution: formData.clinicOrInstitution || "",
            }
          : isStudent
            ? {
                collegeName: formData.collegeName,
                studyYear: formData.studyYear,
              }
            : {
                communityArea: formData.communityArea || "",
              },
        learningTracks: formData.learningTracks || [],
        preferredMode: formData.preferredMode,
        motivationNote: formData.motivationNote || "",
      },
      razorpayNotes: {
        planCode: GLOBALAYURX_LIFE_MEMBERSHIP.id,
        category: extractOptionValue(formData.applicantCategory),
        discipline: extractOptionValue(formData.discipline),
      },
      onStartPayment: () => setIsPaying(true),
      onEndPayment: () => setIsPaying(false),
      onComplete: (res) => {
        setConfirmation({
          eyebrow: "MEMBERSHIP APPLICATION RECORDED",
          title: "Welcome to GlobalAyurX Life Membership",
          description: `Thank you, ${res.applicantName}. Your lifetime ecosystem pass application is recorded with 10% eligible member benefits.`,
          referenceId: res.referenceId,
          paymentRef: res.paymentRef,
          rows: [
            {
              label: "Membership Tier",
              value: `${GLOBALAYURX_LIFE_MEMBERSHIP.title} · 10% Eligible Member Discount`,
              fullSpan: true,
            },
            {
              label: "Profile & Discipline",
              value: `${extractOptionValue(formData.applicantCategory)} · ${extractOptionValue(formData.discipline)}`,
            },
            {
              label: "Verification Info",
              value: isPractitioner
                ? `${formData.degreeQualification} (${formData.councilRegNo})`
                : isStudent
                  ? `${formData.collegeName} (${formData.studyYear})`
                  : formData.communityArea || "Ecosystem Community",
            },
            {
              label: "Participation Mode",
              value: formData.preferredMode,
            },
            {
              label: "One-Time Registration",
              value: `₹${res.amountPaid.toLocaleString("en-IN")}`,
            },
          ],
        });
      },
    });
  };

  return (
    <HealersModalShell
      open
      onClose={handleClose}
      eyebrow="GLOBALAYURX LIFE MEMBERSHIP"
      railTitle="Join the Professional Ecosystem"
      railDescription="One-time ₹5,000 lifetime membership for Ayurveda Vaidyas, Doctors, Root Healers, and JYA Ecosystem Runners."
      steps={STEPS}
      currentStep={step}
      onStepSelect={setStep}
      stepSubtitle={STEP_SUBTITLES[step]}
      onBack={() => setStep((prev) => Math.max(1, prev - 1))}
      onNext={handleNext}
      onSubmit={handleSubmit(onSubmit)}
      isPaying={isPaying}
      payableAmount={GLOBALAYURX_LIFE_MEMBERSHIP.fee}
      footerNote="Includes 10% eligible workshop & product benefit"
      confirmation={confirmation}
      summarySlot={
        <div className="space-y-2">
          <span className="block text-[10px] font-bold uppercase tracking-wider text-[#C9A45C]">
            MEMBERSHIP PASS SUMMARY
          </span>
          <p className="font-serif text-xs sm:text-[13px] 2xl:text-sm font-bold text-white leading-snug">
            {GLOBALAYURX_LIFE_MEMBERSHIP.title}
          </p>
          <p className="text-[10px] 2xl:text-[11px] text-[#E8C581]">
            {GLOBALAYURX_LIFE_MEMBERSHIP.discountLabel}
          </p>
          <div className="pt-1 flex items-baseline justify-between">
            <span className="text-[10px] 2xl:text-[11px] text-white/70">One-Time Fee:</span>
            <span className="font-serif text-base sm:text-lg 2xl:text-xl font-bold text-[#C9A45C]">
              {GLOBALAYURX_LIFE_MEMBERSHIP.feeDisplay}
            </span>
          </div>
        </div>
      }
    >
      {step === 1 && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <InputField
              name="firstName"
              label="First Name *"
              control={control}
              error={errors.firstName}
            />
            <FieldError error={errors.firstName} />
          </div>
          <div>
            <InputField
              name="lastName"
              label="Last Name *"
              control={control}
              error={errors.lastName}
            />
            <FieldError error={errors.lastName} />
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
            <FieldError error={errors.email} />
          </div>
          <div>
            <InputField
              name="mobile"
              label="Mobile Number *"
              type="tel"
              control={control}
              error={errors.mobile}
            />
            <FieldError error={errors.mobile} />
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
              dob
              error={errors.dob}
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
              name="city"
              label="City *"
              control={control}
              error={errors.city}
            />
            <FieldError error={errors.city} />
          </div>
          <div className="md:col-span-2">
            <InputField
              name="country"
              label="Country"
              control={control}
              error={errors.country}
            />
          </div>
        </div>
      )}

      {step === 2 && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <DropdownField
                name="applicantCategory"
                placeholder="Applicant Category *"
                control={control}
                dataArray={CATEGORY_OPTIONS}
                isSearchable={false}
                error={errors.applicantCategory}
              />
              <FieldError error={errors.applicantCategory} />
            </div>
            <div>
              <DropdownField
                name="discipline"
                placeholder="Primary Discipline *"
                control={control}
                dataArray={DISCIPLINE_OPTIONS}
                isSearchable={false}
                error={errors.discipline}
              />
              <FieldError error={errors.discipline} />
            </div>
          </div>

          {isPractitioner && (
            <div className="rounded-xl border border-[#C9A45C]/60 bg-[#FAF5E8] p-4 space-y-3">
              <p className="text-xs font-bold uppercase tracking-wider text-[#7A5628]">
                Licensed Practitioner Verification ({categoryText})
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <InputField
                    name="degreeQualification"
                    label="Degree / Qualification (e.g. BAMS, MD, MBBS) *"
                    control={control}
                    error={errors.degreeQualification}
                  />
                  <FieldError error={errors.degreeQualification} />
                </div>
                <div>
                  <InputField
                    name="councilRegNo"
                    label="AYUSH / Medical Council Reg. No. *"
                    control={control}
                    error={errors.councilRegNo}
                  />
                  <FieldError error={errors.councilRegNo} />
                </div>
                <div>
                  <InputField
                    name="experienceYears"
                    label="Years in Clinical Practice *"
                    type="number"
                    control={control}
                    error={errors.experienceYears}
                  />
                  <FieldError error={errors.experienceYears} />
                </div>
                <div>
                  <InputField
                    name="clinicOrInstitution"
                    label="Clinic / Hospital Affiliation (optional)"
                    control={control}
                    error={errors.clinicOrInstitution}
                  />
                </div>
              </div>
            </div>
          )}

          {isStudent && (
            <div className="rounded-xl border border-[#C9A45C]/60 bg-[#FAF5E8] p-4 space-y-3">
              <p className="text-xs font-bold uppercase tracking-wider text-[#7A5628]">
                Academic & Student Verification
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <InputField
                    name="collegeName"
                    label="Medical College / University Name *"
                    control={control}
                    error={errors.collegeName}
                  />
                  <FieldError error={errors.collegeName} />
                </div>
                <div>
                  <InputField
                    name="studyYear"
                    label="Current Year / Internship Batch *"
                    control={control}
                    error={errors.studyYear}
                  />
                  <FieldError error={errors.studyYear} />
                </div>
              </div>
            </div>
          )}

          {!isPractitioner && !isStudent && (
            <div className="rounded-xl border border-[#E5DAC1] bg-white p-4">
              <InputField
                name="communityArea"
                label="Root Healing / Ecosystem Focus Area (optional)"
                control={control}
                error={errors.communityArea}
              />
            </div>
          )}
        </div>
      )}

      {step === 3 && (
        <div className="space-y-4">
          <ChipToggleGroup
            label="Academy & Ecosystem Interests"
            hint="Select the programmes and member areas you look forward to using."
            options={LEARNING_TRACKS}
            selected={watched?.learningTracks || []}
            onChange={(next) => setValue("learningTracks", next)}
          />

          <div className="bg-white p-4 rounded-xl border border-[#E5DAC1]">
            <p className="text-xs font-bold text-[#0F3D26] mb-1">
              Preferred Mode of Participation:
            </p>
            <RadioField
              name="preferredMode"
              control={control}
              dataArray={PREFERRED_MODES}
              error={errors.preferredMode}
            />
          </div>

          <InputArea
            name="motivationNote"
            label="What draws you to GlobalAyurX Fellowship?"
            placeholder="Share your clinical focus, mentorship goals, or community interests"
            control={control}
            minRows={3}
          />
        </div>
      )}

      {step === 4 && (
        <div className="space-y-4">
          <div className="bg-white rounded-xl p-5 border border-[#E5DAC1] shadow-sm space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#EDE5D5] pb-3">
              <div>
                <span className="text-[9px] 2xl:text-[10px] font-bold uppercase tracking-wider text-[#7A5628]">
                  LIFETIME MEMBERSHIP APPLICATION
                </span>
                <p className="font-serif text-sm sm:text-[15px] 2xl:text-base font-bold text-[#0F3D26]">
                  {GLOBALAYURX_LIFE_MEMBERSHIP.title} (10% Eligible Member Benefit)
                </p>
              </div>
              <span className="font-serif text-lg sm:text-xl 2xl:text-2xl font-bold text-[#7A5628]">
                {GLOBALAYURX_LIFE_MEMBERSHIP.feeDisplay}
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
              <div>
                <span className="text-[#0F3D26]/65">Applicant: </span>
                <strong className="text-[#0F3D26]">
                  {[watched?.firstName, watched?.lastName]
                    .filter(Boolean)
                    .join(" ")}
                </strong>
              </div>
              <div>
                <span className="text-[#0F3D26]/65">Category: </span>
                <strong className="text-[#0F3D26]">{categoryText}</strong>
              </div>
              <div>
                <span className="text-[#0F3D26]/65">Discipline: </span>
                <strong className="text-[#0F3D26]">
                  {extractOptionValue(watched?.discipline)}
                </strong>
              </div>
              <div>
                <span className="text-[#0F3D26]/65">Mode: </span>
                <strong className="text-[#0F3D26]">
                  {watched?.preferredMode}
                </strong>
              </div>
              {isPractitioner && (
                <div className="sm:col-span-2">
                  <span className="text-[#0F3D26]/65">Credentials: </span>
                  <strong className="text-[#0F3D26]">
                    {watched?.degreeQualification} · Reg. {watched?.councilRegNo}{" "}
                    ({watched?.experienceYears} yrs)
                  </strong>
                </div>
              )}
              {isStudent && (
                <div className="sm:col-span-2">
                  <span className="text-[#0F3D26]/65">Institution: </span>
                  <strong className="text-[#0F3D26]">
                    {watched?.collegeName} · {watched?.studyYear}
                  </strong>
                </div>
              )}
            </div>
          </div>

          <div className="space-y-2">
            <div className="bg-[#F5EEDC] border border-[#E7DDCA] rounded-lg px-3 py-2">
              <CheckBoxField
                name="declaration1"
                label="I confirm that my personal and credential information entered above is accurate."
                control={control}
                className="text-xs text-[#0F3D26]"
              />
              <FieldError error={errors.declaration1} />
            </div>
            <div className="bg-[#F5EEDC] border border-[#E7DDCA] rounded-lg px-3 py-2">
              <CheckBoxField
                name="declaration2"
                label="I agree to GlobalAyurX Life Membership guidelines and prevailing JYA renewal/access policy."
                control={control}
                className="text-xs text-[#0F3D26]"
              />
              <FieldError error={errors.declaration2} />
            </div>
          </div>

          <div className="flex items-center gap-2 text-xs text-[#0F3D26]/75">
            <ShieldCheck aria-hidden="true" className="w-4 h-4 text-[#0F3D26]" />
            <span>
              One-time ₹5,000 fee settled securely via Razorpay; credential KYC
              reviewed by JYA Admissions team.
            </span>
          </div>
        </div>
      )}
    </HealersModalShell>
  );
}
