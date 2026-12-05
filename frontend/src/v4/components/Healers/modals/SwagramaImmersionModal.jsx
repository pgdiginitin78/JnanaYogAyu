import { useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import {
  BadgePercent,
  ClipboardCheck,
  Compass,
  ShieldCheck,
  User,
} from "lucide-react";
import InputField from "../../../../components/common/forms/InputField";
import DropdownField from "../../../../components/common/forms/DropdownField";
import DatePickerField from "../../../../components/common/forms/DatePickerField";
import CheckBoxField from "../../../../components/common/forms/CheckBoxField";
import InputArea from "../../../../components/common/forms/InputArea";
import {
  defaultSwagramaImmersionValues,
  extractOptionValue,
  swagramaImmersionSchema,
} from "../../../../validation/healersSchema";
import { HEALERS_EVENTS, MEDICAL_SYSTEMS } from "../healersData";
import HealersModalShell, { FieldError } from "./HealersModalShell";
import { formatIsoDate, submitHealersFlow } from "./healersBookingService";

const CAMPUS_EVENTS = HEALERS_EVENTS.filter((ev) => ev.feeAmount > 0);

const STEPS = [
  {
    step: 1,
    label: "Participant Contact",
    desc: "Primary guest details",
    icon: User,
  },
  {
    step: 2,
    label: "Visit / Stay Setup",
    desc: "Date, group & Gurukul stay",
    icon: Compass,
  },
  {
    step: 3,
    label: "Member Privilege & Notes",
    desc: "Optional 10% pass & expectations",
    icon: BadgePercent,
  },
  {
    step: 4,
    label: "Confirm & Settle",
    desc: "Campus booking & Razorpay",
    icon: ClipboardCheck,
  },
];

const STEP_SUBTITLES = {
  1: "Primary coordinator or visitor contact details for campus entry & arrival directions.",
  2: "Residential Gurukul (1N/2D) automatically activates stay, sattvic meal & emergency contact fields.",
  3: "GlobalAyurX Life Members may enter their Member ID for server-side 10% benefit verification.",
  4: "Confirm participant headcount, campus norms, and settle your booking via Razorpay.",
};

const ARRIVAL_OPTIONS = [
  { value: "Own Vehicle", label: "Own Vehicle" },
  {
    value: "Need Campus Route & Transit Guidance",
    label: "Need Campus Route & Transit Guidance",
  },
  { value: "Arriving With Healer Group", label: "Arriving With Healer Group" },
];

const ACCOMMODATION_OPTIONS = [
  { value: "Shared Eco Cottage", label: "Shared Eco Cottage" },
  {
    value: "Private Eco Room Request",
    label: "Private Eco Room Request (subject to availability)",
  },
];

const DIETARY_OPTIONS = [
  { value: "Standard Sattvic", label: "Standard Sattvic Campus Meals" },
  { value: "Light / Pathya Friendly", label: "Light / Pathya Friendly" },
  {
    value: "Special Allergy / Medical Diet (see notes)",
    label: "Special Allergy / Medical Diet (specify in notes)",
  },
];

const DISCIPLINE_OPTIONS = MEDICAL_SYSTEMS.map((sys) => ({
  value: sys.name,
  label: sys.name,
}));

export default function SwagramaImmersionModal({
  open,
  onClose,
  initialProgrammeId = "darshan-visit",
}) {
  if (!open) return null;
  return (
    <SwagramaImmersionContent
      onClose={onClose}
      initialProgrammeId={initialProgrammeId}
    />
  );
}

function SwagramaImmersionContent({ onClose, initialProgrammeId }) {
  const [step, setStep] = useState(1);
  const [isPaying, setIsPaying] = useState(false);
  const [confirmation, setConfirmation] = useState(null);

  const validId = CAMPUS_EVENTS.some((ev) => ev.id === initialProgrammeId)
    ? initialProgrammeId
    : "darshan-visit";

  const {
    control,
    handleSubmit,
    trigger,
    setValue,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(swagramaImmersionSchema),
    defaultValues: {
      ...defaultSwagramaImmersionValues,
      programmeId: validId,
    },
    mode: "onChange",
  });

  const watched = useWatch({ control });
  const activeProgramme =
    CAMPUS_EVENTS.find((ev) => ev.id === watched?.programmeId) ||
    CAMPUS_EVENTS[0];
  const isResidential = activeProgramme.id === "residential-gurukul";
  const count = Math.min(10, Math.max(1, Number(watched?.participantCount || 1)));
  const grossAmount = activeProgramme.feeAmount * count;
  const hasMemberFlag = Boolean(watched?.isLifeMember);
  const memberDiscountPreview = hasMemberFlag
    ? Math.round(grossAmount * 0.1)
    : 0;
  const netPayablePreview = grossAmount - memberDiscountPreview;

  const handleClose = () => {
    onClose();
  };

  const handleNext = async () => {
    const stepFields = {
      1: ["firstName", "lastName", "email", "mobile", "city"],
      2: isResidential
        ? [
            "programmeId",
            "participantCount",
            "preferredCohortDate",
            "arrivalMode",
            "accommodationType",
            "dietaryPreference",
            "emergencyContactName",
            "emergencyContactPhone",
            "checkInConfirmed",
          ]
        : [
            "programmeId",
            "participantCount",
            "preferredCohortDate",
            "arrivalMode",
          ],
      3: hasMemberFlag ? ["memberCode"] : [],
    };
    const fields = stepFields[step] || [];
    const ok = fields.length > 0 ? await trigger(fields) : true;
    if (ok) setStep((prev) => Math.min(4, prev + 1));
  };

  const onSubmit = async (formData) => {
    if (step < 4) {
      await handleNext();
      return;
    }
    const ok = await trigger(["declaration1", "declaration2"]);
    if (!ok) return;

    const prog =
      CAMPUS_EVENTS.find((ev) => ev.id === formData.programmeId) ||
      activeProgramme;
    const headCount = Math.min(
      10,
      Math.max(1, Number(formData.participantCount || 1)),
    );
    const gross = prog.feeAmount * headCount;
    const discountEstimate = formData.isLifeMember ? Math.round(gross * 0.1) : 0;
    const payable = gross - discountEstimate;

    await submitHealersFlow({
      flowKey: "immersion",
      referencePrefix: "JYA-SWG",
      amount: payable,
      paymentTitle: prog.title,
      paymentDescription: `${headCount} Participant(s) · ${prog.schedule}`,
      applicant: {
        firstName: formData.firstName,
        lastName: formData.lastName,
        email: formData.email,
        mobile: formData.mobile,
        whatsapp: formData.whatsapp,
        city: formData.city,
        state: formData.state,
      },
      domainPayload: {
        programmeId: prog.id,
        programmeTitle: prog.title,
        participantCount: headCount,
        preferredCohortDate: formatIsoDate(formData.preferredCohortDate),
        arrivalMode: extractOptionValue(formData.arrivalMode),
        discipline: extractOptionValue(formData.discipline),
        residentialStay:
          prog.id === "residential-gurukul"
            ? {
                accommodationType: extractOptionValue(
                  formData.accommodationType,
                ),
                dietaryPreference: extractOptionValue(formData.dietaryPreference),
                emergencyContactName: formData.emergencyContactName,
                emergencyContactPhone: formData.emergencyContactPhone,
                checkInConfirmed: Boolean(formData.checkInConfirmed),
              }
            : null,
        membershipBenefitClaim: {
          claimed: Boolean(formData.isLifeMember),
          memberCode: formData.isLifeMember ? formData.memberCode : "",
          serverVerificationRequired: true,
        },
        grossAmount: gross,
        indicativeDiscountAmount: discountEstimate,
        notes: formData.notes || "",
      },
      razorpayNotes: {
        programmeId: prog.id,
        participants: String(headCount),
        cohortDate: formatIsoDate(formData.preferredCohortDate),
        memberCode: formData.isLifeMember ? formData.memberCode || "" : "",
      },
      onStartPayment: () => setIsPaying(true),
      onEndPayment: () => setIsPaying(false),
      onComplete: (res) => {
        setConfirmation({
          eyebrow: "SWAGRAMA CAMPUS BOOKING CONFIRMED",
          title: `Booked: ${prog.title}`,
          description: `Thank you, ${res.applicantName}. Your SwaGrama slot for ${headCount} participant(s) has been recorded.`,
          referenceId: res.referenceId,
          paymentRef: res.paymentRef,
          rows: [
            {
              label: "Campus Programme",
              value: `${prog.title} · ${prog.schedule} (${prog.timing})`,
              fullSpan: true,
            },
            {
              label: "Preferred Date & Group",
              value: `${formatIsoDate(formData.preferredCohortDate)} · ${headCount} participant(s)`,
            },
            {
              label: isResidential ? "Stay & Dietary" : "Arrival Preference",
              value: isResidential
                ? `${extractOptionValue(formData.accommodationType)} · ${extractOptionValue(formData.dietaryPreference)}`
                : extractOptionValue(formData.arrivalMode),
            },
            {
              label: "Amount Settled",
              value: `₹${res.amountPaid.toLocaleString("en-IN")}${formData.isLifeMember ? " (includes 10% member preview)" : ""}`,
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
      eyebrow="SWAGRAMA ECOLOGICAL CAMPUS"
      railTitle={activeProgramme.title}
      railDescription="On-campus field immersion connecting clinical science, natural living, sattvic food, and community ecosystem."
      steps={STEPS}
      currentStep={step}
      onStepSelect={setStep}
      stepSubtitle={STEP_SUBTITLES[step]}
      onBack={() => setStep((prev) => Math.max(1, prev - 1))}
      onNext={handleNext}
      onSubmit={handleSubmit(onSubmit)}
      isPaying={isPaying}
      payableAmount={netPayablePreview}
      footerNote="Campus reporting details sent post-booking"
      confirmation={confirmation}
      summarySlot={
        <div className="space-y-2">
          <span className="block text-[10px] font-bold uppercase tracking-wider text-[#C9A45C]">
            CAMPUS BOOKING QUOTE
          </span>
          <p className="font-serif text-sm font-bold text-white leading-snug">
            {activeProgramme.title}
          </p>
          <p className="text-[11px] text-[#E8C581]">
            {activeProgramme.schedule} · ₹
            {activeProgramme.feeAmount.toLocaleString("en-IN")} × {count}{" "}
            participant{count > 1 ? "s" : ""}
          </p>
          {memberDiscountPreview > 0 && (
            <p className="text-[11px] text-emerald-300">
              10% Member Benefit Preview: −₹
              {memberDiscountPreview.toLocaleString("en-IN")}
            </p>
          )}
          <div className="pt-1 flex items-baseline justify-between">
            <span className="text-[10px] 2xl:text-[11px] text-white/70">Total Payable:</span>
            <span className="font-serif text-base sm:text-lg 2xl:text-xl font-bold text-[#C9A45C]">
              ₹{netPayablePreview.toLocaleString("en-IN")}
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
              label="Primary Guest First Name *"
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
              label="WhatsApp Number (for location pin)"
              type="tel"
              control={control}
              error={errors.whatsapp}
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
              name="state"
              label="State (optional)"
              control={control}
              error={errors.state}
            />
          </div>
        </div>
      )}

      {step === 2 && (
        <div className="space-y-4">
          <div className="space-y-2">
            <p className="text-xs font-bold uppercase tracking-wider text-[#7A5628]">
              Choose SwaGrama Immersion *
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {CAMPUS_EVENTS.map((ev) => {
                const active = ev.id === activeProgramme.id;
                return (
                  <button
                    key={ev.id}
                    type="button"
                    onClick={() => {
                      setValue("programmeId", ev.id, { shouldValidate: true });
                      setValue("preferredCohortDate", null);
                    }}
                    className={`rounded-xl border p-3.5 text-left transition-all cursor-pointer ${
                      active
                        ? "border-2 border-[#0F3D26] bg-[#FAF5E8] shadow-sm"
                        : "border-[#E5DAC1] bg-white hover:border-[#C9A45C]"
                    }`}
                  >
                    <span className="inline-block rounded-full bg-[#C9A45C]/25 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#7A5628]">
                      {ev.feeLabel}
                    </span>
                    <span className="mt-1.5 block font-serif text-sm font-bold text-[#0F3D26]">
                      {ev.title}
                    </span>
                    <span className="mt-0.5 block text-[11px] text-[#0F3D26]/75">
                      {ev.schedule} · {ev.timing}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <InputField
                name="participantCount"
                label="Number of Participants (1–10) *"
                type="number"
                control={control}
                error={errors.participantCount}
              />
              <FieldError error={errors.participantCount} />
            </div>
            <div>
              <DatePickerField
                name="preferredCohortDate"
                label={
                  isResidential
                    ? "Preferred Check-in Friday *"
                    : "Preferred 4th Sunday Visit Date *"
                }
                control={control}
                disablePast
                weekDays={isResidential ? "Fri" : "Sun"}
                error={errors.preferredCohortDate}
              />
              <FieldError error={errors.preferredCohortDate} />
            </div>
            <div>
              <DropdownField
                name="arrivalMode"
                placeholder="Arrival / Transit Preference *"
                control={control}
                dataArray={ARRIVAL_OPTIONS}
                isSearchable={false}
                error={errors.arrivalMode}
              />
              <FieldError error={errors.arrivalMode} />
            </div>
            <div>
              <DropdownField
                name="discipline"
                placeholder="Healing / Practice Background"
                control={control}
                dataArray={DISCIPLINE_OPTIONS}
                isSearchable={false}
                error={errors.discipline}
              />
            </div>
          </div>

          {isResidential && (
            <div className="rounded-xl border border-[#C9A45C]/65 bg-[#FAF5E8] p-4 space-y-4">
              <p className="text-xs font-bold uppercase tracking-wider text-[#7A5628]">
                Overnight Residential Gurukul Logistics (1 Night • 2 Days)
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <DropdownField
                    name="accommodationType"
                    placeholder="Cottage / Stay Preference *"
                    control={control}
                    dataArray={ACCOMMODATION_OPTIONS}
                    isSearchable={false}
                    error={errors.accommodationType}
                  />
                  <FieldError error={errors.accommodationType} />
                </div>
                <div>
                  <DropdownField
                    name="dietaryPreference"
                    placeholder="Sattvic Dining Preference *"
                    control={control}
                    dataArray={DIETARY_OPTIONS}
                    isSearchable={false}
                    error={errors.dietaryPreference}
                  />
                  <FieldError error={errors.dietaryPreference} />
                </div>
                <div>
                  <InputField
                    name="emergencyContactName"
                    label="Emergency Contact Name *"
                    control={control}
                    error={errors.emergencyContactName}
                  />
                  <FieldError error={errors.emergencyContactName} />
                </div>
                <div>
                  <InputField
                    name="emergencyContactPhone"
                    label="Emergency Contact Number *"
                    type="tel"
                    control={control}
                    error={errors.emergencyContactPhone}
                  />
                  <FieldError error={errors.emergencyContactPhone} />
                </div>
              </div>
              <div className="bg-white rounded-lg border border-[#E5DAC1] px-3 py-1.5">
                <CheckBoxField
                  name="checkInConfirmed"
                  label="I acknowledge standard Check-in at 2:15 PM (Friday) & Check-out at 11:15 AM (Saturday)."
                  control={control}
                  className="text-xs font-medium text-[#0F3D26]"
                />
                <FieldError error={errors.checkInConfirmed} />
              </div>
            </div>
          )}
        </div>
      )}

      {step === 3 && (
        <div className="space-y-4">
          <div className="rounded-xl border border-[#E5DAC1] bg-white p-4 space-y-3">
            <CheckBoxField
              name="isLifeMember"
              label="I hold an active GlobalAyurX Life Membership (10% Eligible Programme Privilege)"
              control={control}
              className="text-xs font-bold text-[#0F3D26]"
            />

            {hasMemberFlag && (
              <div className="pt-2 space-y-2 border-t border-[#EDE5D5]">
                <InputField
                  name="memberCode"
                  label="GlobalAyurX Member ID (e.g. JYA-102488) *"
                  control={control}
                  error={errors.memberCode}
                />
                <FieldError error={errors.memberCode} />
                <p className="text-[11px] text-[#7A5628]">
                  Indicative preview (−₹{memberDiscountPreview.toLocaleString("en-IN")})
                  will be cross-verified server-side against your active membership record.
                </p>
              </div>
            )}
          </div>

          <InputArea
            name="notes"
            label="Guest Co-Participants, Dietary Allergies, or Learning Goals"
            placeholder="Share companion names, senior accessibility requests, or agriculture/clinical focus"
            control={control}
            minRows={4}
          />
        </div>
      )}

      {step === 4 && (
        <div className="space-y-4">
          <div className="bg-white rounded-xl p-5 border border-[#E5DAC1] shadow-sm space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#EDE5D5] pb-3">
              <div>
                <span className="text-[9px] 2xl:text-[10px] font-bold uppercase tracking-wider text-[#7A5628]">
                  SWAGRAMA IMMERSION BOOKING
                </span>
                <p className="font-serif text-sm sm:text-[15px] 2xl:text-base font-bold text-[#0F3D26]">
                  {activeProgramme.title} ({count} participant{count > 1 ? "s" : ""})
                </p>
              </div>
              <span className="font-serif text-lg sm:text-xl 2xl:text-2xl font-bold text-[#7A5628]">
                ₹{netPayablePreview.toLocaleString("en-IN")}
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
              <div>
                <span className="text-[#0F3D26]/65">Lead Participant: </span>
                <strong className="text-[#0F3D26]">
                  {[watched?.firstName, watched?.lastName]
                    .filter(Boolean)
                    .join(" ")}
                </strong>
              </div>
              <div>
                <span className="text-[#0F3D26]/65">Preferred Date: </span>
                <strong className="text-[#0F3D26]">
                  {formatIsoDate(watched?.preferredCohortDate) || "—"}
                </strong>
              </div>
              <div>
                <span className="text-[#0F3D26]/65">Arrival Mode: </span>
                <strong className="text-[#0F3D26]">
                  {extractOptionValue(watched?.arrivalMode)}
                </strong>
              </div>
              {isResidential && (
                <div>
                  <span className="text-[#0F3D26]/65">Stay &amp; Meals: </span>
                  <strong className="text-[#0F3D26]">
                    {extractOptionValue(watched?.accommodationType)} ·{" "}
                    {extractOptionValue(watched?.dietaryPreference)}
                  </strong>
                </div>
              )}
            </div>
          </div>

          <div className="space-y-2">
            <div className="bg-[#F5EEDC] border border-[#E7DDCA] rounded-lg px-3 py-2">
              <CheckBoxField
                name="declaration1"
                label="I confirm all participant details and health/dietary notes entered above are accurate."
                control={control}
                className="text-xs text-[#0F3D26]"
              />
              <FieldError error={errors.declaration1} />
            </div>
            <div className="bg-[#F5EEDC] border border-[#E7DDCA] rounded-lg px-3 py-2">
              <CheckBoxField
                name="declaration2"
                label="I agree to SwaGrama ecological campus etiquette, timings, and cancellation guidelines."
                control={control}
                className="text-xs text-[#0F3D26]"
              />
              <FieldError error={errors.declaration2} />
            </div>
          </div>

          <div className="flex items-center gap-2 text-xs text-[#0F3D26]/75">
            <ShieldCheck aria-hidden="true" className="w-4 h-4 text-[#0F3D26]" />
            <span>
              Secure Razorpay checkout. Bed/slot inventory and member discount
              codes are finalized with campus coordination.
            </span>
          </div>
        </div>
      )}
    </HealersModalShell>
  );
}
