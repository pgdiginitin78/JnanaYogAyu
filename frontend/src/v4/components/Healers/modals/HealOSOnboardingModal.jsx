import { useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import {
  Building2,
  ClipboardCheck,
  CreditCard,
  ShieldCheck,
  User,
} from "lucide-react";
import InputField from "../../../../components/common/forms/InputField";
import DropdownField from "../../../../components/common/forms/DropdownField";
import DatePickerField from "../../../../components/common/forms/DatePickerField";
import CheckBoxField from "../../../../components/common/forms/CheckBoxField";
import InputArea from "../../../../components/common/forms/InputArea";
import {
  defaultHealosOnboardingValues,
  extractOptionValue,
  healosOnboardingSchema,
  HOSPITAL_SCALE_FORMATS,
} from "../../../../validation/healersSchema";
import {
  ADDITIONAL_USER_RATE,
  FOUNDERS_PLANS,
  HOSPITAL_WORKFLOW_DATA,
  MEDICAL_SYSTEMS,
  OPERATIONAL_ROLES,
} from "../healersData";
import HealersModalShell, {
  ChipToggleGroup,
  FieldError,
} from "./HealersModalShell";
import { formatIsoDate, submitHealersFlow } from "./healersBookingService";

const STEPS = [
  {
    step: 1,
    label: "Coordinator Contact",
    desc: "Owner / Authorized signatory",
    icon: User,
  },
  {
    step: 2,
    label: "Clinic / Hospital Profile",
    desc: "Format, discipline & modules",
    icon: Building2,
  },
  {
    step: 3,
    label: "HealOS Plan & Seats",
    desc: "Plan tier & staff add-ons",
    icon: CreditCard,
  },
  {
    step: 4,
    label: "Review & Activate",
    desc: "Summary & settlement",
    icon: ClipboardCheck,
  },
];

const STEP_SUBTITLES = {
  1: "Enter details of the Founder, Medical Director, or Clinic Admin coordinating onboarding.",
  2: "Configure your healthcare environment. Hospital & stay formats automatically reveal IPD & insurance options.",
  3: "Pick your Early Bird tier, configure extra staff seats (₹500 each), and select role permissions.",
  4: "Confirm your clinic configuration and proceed to Razorpay settlement.",
};

const PRIORITY_MODULES = [
  "Digital Case Paper & EHR",
  "AyurMitra Patient App & Muktikhela",
  "Panchakarma & Therapy Suite",
  "Hospital IPD, Beds & Diet",
  "Insurance Desk (CGHS / ECHS / CSMA)",
  "Billing, Pharmacy & Inventory",
];

const DISCIPLINE_OPTIONS = MEDICAL_SYSTEMS.map((sys) => ({
  value: sys.name,
  label: sys.name,
}));

const SETUP_FORMAT_OPTIONS = HOSPITAL_WORKFLOW_DATA.environments.map((env) => ({
  value: env,
  label: env,
}));

const ROLE_OPTIONS = [
  { value: "Founder / Clinic Director", label: "Founder / Clinic Director" },
  { value: "Doctor / Vaidya / Healer", label: "Doctor / Vaidya / Healer" },
  { value: "Medical Superintendent / RMO", label: "Medical Superintendent / RMO" },
  { value: "Clinic Operations Manager", label: "Clinic Operations Manager" },
  { value: "IT / Digital Coordinator", label: "IT / Digital Coordinator" },
];

export default function HealOSOnboardingModal({
  open,
  onClose,
  initialPlanId = "annual-smart",
  initialExtraUsers = 0,
  initialDiscipline = "Ayurveda",
  initialSetupFormat = "OPD Clinics",
}) {
  if (!open) return null;
  return (
    <HealOSOnboardingContent
      onClose={onClose}
      initialPlanId={initialPlanId}
      initialExtraUsers={initialExtraUsers}
      initialDiscipline={initialDiscipline}
      initialSetupFormat={initialSetupFormat}
    />
  );
}

function HealOSOnboardingContent({
  onClose,
  initialPlanId,
  initialExtraUsers,
  initialDiscipline,
  initialSetupFormat,
}) {
  const [step, setStep] = useState(1);
  const [isPaying, setIsPaying] = useState(false);
  const [confirmation, setConfirmation] = useState(null);

  const matchedPlan =
    FOUNDERS_PLANS.find((p) => p.id === initialPlanId) || FOUNDERS_PLANS[3];
  const matchedDiscipline =
    DISCIPLINE_OPTIONS.find((d) => d.value === initialDiscipline) ||
    DISCIPLINE_OPTIONS[0];
  const matchedFormat =
    SETUP_FORMAT_OPTIONS.find((f) => f.value === initialSetupFormat) ||
    SETUP_FORMAT_OPTIONS[1] ||
    SETUP_FORMAT_OPTIONS[0];

  const {
    control,
    handleSubmit,
    trigger,
    setValue,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(healosOnboardingSchema),
    defaultValues: {
      ...defaultHealosOnboardingValues,
      selectedPlanId: matchedPlan.id,
      extraUsers: Math.max(0, Number(initialExtraUsers || 0)),
      discipline: matchedDiscipline,
      setupFormat: matchedFormat,
    },
    mode: "onChange",
  });

  const watched = useWatch({ control });
  const activePlan =
    FOUNDERS_PLANS.find((p) => p.id === watched?.selectedPlanId) ||
    FOUNDERS_PLANS[3];
  const parsedExtraUsers = Math.max(0, Number(watched?.extraUsers || 0));
  const extraUsersCost = parsedExtraUsers * ADDITIONAL_USER_RATE;
  const totalPayable = activePlan.totalAmount + extraUsersCost;

  const selectedFormatText = extractOptionValue(watched?.setupFormat);
  const requiresHospitalCapacity =
    HOSPITAL_SCALE_FORMATS.includes(selectedFormatText);

  const handleClose = () => {
    onClose();
  };

  const handleNext = async () => {
    const stepFields = {
      1: ["firstName", "lastName", "email", "mobile", "city"],
      2: requiresHospitalCapacity
        ? [
            "setupName",
            "setupFormat",
            "discipline",
            "roleTitle",
            "branchesCount",
            "bedsOrRoomsCount",
          ]
        : ["setupName", "setupFormat", "discipline", "roleTitle"],
      3:
        parsedExtraUsers > 0
          ? ["selectedPlanId", "extraUsers", "extraUserRoles"]
          : ["selectedPlanId", "extraUsers"],
    };
    const fields = stepFields[step];
    const ok = fields ? await trigger(fields) : true;
    if (ok) setStep((prev) => Math.min(4, prev + 1));
  };

  const onSubmit = async (formData) => {
    if (step < 4) {
      await handleNext();
      return;
    }
    const ok = await trigger(["declaration1", "declaration2"]);
    if (!ok) return;

    const chosenPlan =
      FOUNDERS_PLANS.find((p) => p.id === formData.selectedPlanId) ||
      activePlan;
    const seatAddOns = Math.max(0, Number(formData.extraUsers || 0));
    const finalAmount = chosenPlan.totalAmount + seatAddOns * ADDITIONAL_USER_RATE;

    await submitHealersFlow({
      flowKey: "healos",
      referencePrefix: "JYA-HEALOS",
      amount: finalAmount,
      paymentTitle: "AyurMitra JYA HealOS",
      paymentDescription: `${chosenPlan.name} (${chosenPlan.coverage})`,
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
        setupName: formData.setupName,
        setupFormat: extractOptionValue(formData.setupFormat),
        discipline: extractOptionValue(formData.discipline),
        coordinatorRole: extractOptionValue(formData.roleTitle),
        branchesCount: requiresHospitalCapacity
          ? Number(formData.branchesCount || 1)
          : 1,
        bedsOrRoomsCount: requiresHospitalCapacity
          ? Number(formData.bedsOrRoomsCount || 0)
          : 0,
        insuranceDeskRequired: requiresHospitalCapacity
          ? Boolean(formData.insuranceDeskRequired)
          : false,
        priorityModules: formData.priorityModules || [],
        planId: chosenPlan.id,
        planName: chosenPlan.name,
        coverage: chosenPlan.coverage,
        extraUsers: seatAddOns,
        extraUserRoles: seatAddOns > 0 ? formData.extraUserRoles || [] : [],
        preferredGoLiveDate: formatIsoDate(formData.preferredGoLiveDate),
        requirementsNote: formData.requirementsNote || "",
      },
      razorpayNotes: {
        planId: chosenPlan.id,
        setupName: formData.setupName,
        setupFormat: extractOptionValue(formData.setupFormat),
        extraUsers: String(seatAddOns),
      },
      onStartPayment: () => setIsPaying(true),
      onEndPayment: () => setIsPaying(false),
      onComplete: (res) => {
        setConfirmation({
          eyebrow: "HEALOS SETUP REGISTERED",
          title: "Welcome to AyurMitra JYA HealOS",
          description: `Thank you, ${res.applicantName}. Your ${chosenPlan.name} onboarding request for ${formData.setupName} is recorded for demo & workspace provisioning.`,
          referenceId: res.referenceId,
          paymentRef: res.paymentRef,
          rows: [
            {
              label: "Organisation & Format",
              value: `${formData.setupName} · ${extractOptionValue(formData.setupFormat)}`,
              fullSpan: true,
            },
            {
              label: "Selected Plan",
              value: `${chosenPlan.name} (${chosenPlan.coverage})`,
            },
            {
              label: "Discipline & Extra Seats",
              value: `${extractOptionValue(formData.discipline)} · +${seatAddOns} seats`,
            },
            {
              label: "Amount Settled",
              value: `₹${res.amountPaid.toLocaleString("en-IN")}`,
            },
            {
              label: "Target Go-Live Date",
              value: formatIsoDate(formData.preferredGoLiveDate) || "To be scheduled",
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
      eyebrow="AYURMITRA HEALOS SETUP"
      railTitle="Digitise Your Practice & Hospital"
      railDescription="Tailored onboarding for solo healers, clinics, IPD hospitals, and multi-branch healthcare organisations."
      steps={STEPS}
      currentStep={step}
      onStepSelect={setStep}
      stepSubtitle={STEP_SUBTITLES[step]}
      onBack={() => setStep((prev) => Math.max(1, prev - 1))}
      onNext={handleNext}
      onSubmit={handleSubmit(onSubmit)}
      isPaying={isPaying}
      payableAmount={totalPayable}
      confirmation={confirmation}
      summarySlot={
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold uppercase tracking-wider text-[#C9A45C]">
              ACTIVE PLAN SUMMARY
            </span>
            {step !== 3 && (
              <button
                type="button"
                onClick={() => setStep(3)}
                className="text-[10px] font-semibold uppercase tracking-wider text-[#E8C581] underline cursor-pointer"
              >
                Change
              </button>
            )}
          </div>
          <p className="font-serif text-xs sm:text-[13px] 2xl:text-sm font-bold text-white leading-snug">
            {activePlan.name} — {activePlan.coverage}
          </p>
          <p className="text-[10px] 2xl:text-[11px] text-white/75">{activePlan.subName}</p>
          {parsedExtraUsers > 0 && (
            <p className="text-[10px] 2xl:text-[11px] text-[#E8C581]">
              +{parsedExtraUsers} extra user seat(s): +₹
              {extraUsersCost.toLocaleString("en-IN")}
            </p>
          )}
          <div className="pt-1 flex items-baseline justify-between">
            <span className="text-[10px] 2xl:text-[11px] text-white/70">Total Setup:</span>
            <span className="font-serif text-base sm:text-lg 2xl:text-xl font-bold text-[#C9A45C]">
              ₹{totalPayable.toLocaleString("en-IN")}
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
              label="Official Email *"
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
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="md:col-span-2">
              <InputField
                name="setupName"
                label="Clinic / Hospital / Practice Name *"
                control={control}
                error={errors.setupName}
              />
              <FieldError error={errors.setupName} />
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
              <FieldError error={errors.setupFormat} />
            </div>

            <div>
              <DropdownField
                name="discipline"
                placeholder="Primary Medical System *"
                control={control}
                dataArray={DISCIPLINE_OPTIONS}
                isSearchable={false}
                error={errors.discipline}
              />
              <FieldError error={errors.discipline} />
            </div>

            <div className="md:col-span-2">
              <DropdownField
                name="roleTitle"
                placeholder="Your Role in Organisation *"
                control={control}
                dataArray={ROLE_OPTIONS}
                isSearchable={false}
                error={errors.roleTitle}
              />
              <FieldError error={errors.roleTitle} />
            </div>
          </div>

          {requiresHospitalCapacity && (
            <div className="rounded-xl border border-[#C9A45C]/60 bg-[#FAF5E8] p-4 space-y-3">
              <p className="text-xs font-bold uppercase tracking-wider text-[#7A5628]">
                IPD / Multi-Branch Scale Requirements ({selectedFormatText})
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <InputField
                    name="branchesCount"
                    label="Number of Branches / Locations *"
                    type="number"
                    control={control}
                    error={errors.branchesCount}
                  />
                  <FieldError error={errors.branchesCount} />
                </div>
                <div>
                  <InputField
                    name="bedsOrRoomsCount"
                    label="Inpatient Beds / Therapy Suites *"
                    type="number"
                    control={control}
                    error={errors.bedsOrRoomsCount}
                  />
                  <FieldError error={errors.bedsOrRoomsCount} />
                </div>
              </div>
              <div className="bg-white rounded-lg border border-[#E5DAC1] px-3 py-1.5">
                <CheckBoxField
                  name="insuranceDeskRequired"
                  label="Include Insurance / TPA / CGHS / ECHS / CSMA Desk configuration"
                  control={control}
                  className="text-xs font-medium text-[#0F3D26]"
                />
              </div>
            </div>
          )}

          <ChipToggleGroup
            label="Modules Needed on Day One"
            hint="Select core digital modules your staff will start using first."
            options={PRIORITY_MODULES}
            selected={watched?.priorityModules || []}
            onChange={(next) => setValue("priorityModules", next)}
          />
        </div>
      )}

      {step === 3 && (
        <div className="space-y-4">
          <div className="space-y-2">
            <p className="text-xs font-bold uppercase tracking-wider text-[#7A5628]">
              Choose Early Bird Founders Plan *
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {FOUNDERS_PLANS.map((plan) => {
                const active = plan.id === activePlan.id;
                return (
                  <button
                    key={plan.id}
                    type="button"
                    onClick={() =>
                      setValue("selectedPlanId", plan.id, {
                        shouldValidate: true,
                      })
                    }
                    className={`rounded-xl border p-3.5 text-left transition-all cursor-pointer flex items-center justify-between gap-2 ${
                      active
                        ? "border-2 border-[#0F3D26] bg-[#FAF5E8] shadow-sm"
                        : "border-[#E5DAC1] bg-white hover:border-[#C9A45C]"
                    }`}
                  >
                    <div className="min-w-0">
                      <span className="block font-serif text-sm font-bold text-[#0F3D26]">
                        {plan.name}
                      </span>
                      <span className="block text-[11px] text-[#7A5628]">
                        {plan.coverage} · {plan.continuationLabel}
                      </span>
                    </div>
                    <span className="font-serif text-sm sm:text-[15px] 2xl:text-base font-bold text-[#0F3D26] shrink-0">
                      {plan.displayTotal}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <InputField
                name="extraUsers"
                label="Extra Team Users (₹500 each)"
                type="number"
                control={control}
                error={errors.extraUsers}
              />
              <FieldError error={errors.extraUsers} />
            </div>
            <div>
              <DatePickerField
                name="preferredGoLiveDate"
                label="Preferred Onboarding / Demo Date"
                control={control}
                disablePast
                error={errors.preferredGoLiveDate}
              />
            </div>
          </div>

          {parsedExtraUsers > 0 && (
            <ChipToggleGroup
              label={`Assign Operational Roles for +${parsedExtraUsers} Additional User(s) *`}
              hint="Standard pack already includes 2 Doctors, 5 Front-Desk, and 10 Therapists/Nurses."
              options={OPERATIONAL_ROLES}
              selected={watched?.extraUserRoles || []}
              onChange={(next) =>
                setValue("extraUserRoles", next, { shouldValidate: true })
              }
              error={errors.extraUserRoles}
            />
          )}

          <InputArea
            name="requirementsNote"
            label="Workflow Customisation or Training Notes"
            placeholder="E.g. Need Sunday staff orientation, Hindi/Marathi training, or legacy data migration"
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
                  AYURMITRA HEALOS SUBSCRIPTION
                </span>
                <p className="font-serif text-sm sm:text-[15px] 2xl:text-base font-bold text-[#0F3D26]">
                  {activePlan.name} ({activePlan.coverage})
                  {parsedExtraUsers > 0
                    ? ` + ${parsedExtraUsers} Extra Seats`
                    : ""}
                </p>
              </div>
              <span className="font-serif text-lg sm:text-xl 2xl:text-2xl font-bold text-[#7A5628]">
                ₹{totalPayable.toLocaleString("en-IN")}
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
              <div>
                <span className="text-[#0F3D26]/65">Clinic / Setup: </span>
                <strong className="text-[#0F3D26]">
                  {watched?.setupName || "—"}
                </strong>
              </div>
              <div>
                <span className="text-[#0F3D26]/65">Format: </span>
                <strong className="text-[#0F3D26]">
                  {selectedFormatText || "—"}
                </strong>
              </div>
              <div>
                <span className="text-[#0F3D26]/65">System: </span>
                <strong className="text-[#0F3D26]">
                  {extractOptionValue(watched?.discipline) || "—"}
                </strong>
              </div>
              <div>
                <span className="text-[#0F3D26]/65">Coordinator: </span>
                <strong className="text-[#0F3D26]">
                  {[watched?.firstName, watched?.lastName]
                    .filter(Boolean)
                    .join(" ")}
                </strong>
              </div>
              {requiresHospitalCapacity && (
                <div className="sm:col-span-2">
                  <span className="text-[#0F3D26]/65">Scale Config: </span>
                  <strong className="text-[#0F3D26]">
                    {watched?.branchesCount || 1} branch(es),{" "}
                    {watched?.bedsOrRoomsCount || 0} beds/suites
                    {watched?.insuranceDeskRequired
                      ? ", Insurance/TPA Desk included"
                      : ""}
                  </strong>
                </div>
              )}
              {parsedExtraUsers > 0 && watched?.extraUserRoles?.length > 0 && (
                <div className="sm:col-span-2">
                  <span className="text-[#0F3D26]/65">Extra Seat Roles: </span>
                  <strong className="text-[#0F3D26]">
                    {watched.extraUserRoles.join(", ")}
                  </strong>
                </div>
              )}
            </div>
          </div>

          <div className="space-y-2">
            <div className="bg-[#F5EEDC] border border-[#E7DDCA] rounded-lg px-3 py-2">
              <CheckBoxField
                name="declaration1"
                label="I confirm that our organisation and setup specifications entered above are accurate."
                control={control}
                className="text-xs text-[#0F3D26]"
              />
              <FieldError error={errors.declaration1} />
            </div>
            <div className="bg-[#F5EEDC] border border-[#E7DDCA] rounded-lg px-3 py-2">
              <CheckBoxField
                name="declaration2"
                label="I agree to AyurMitra JYA HealOS onboarding schedule, office-hours support, and Early Bird 6-year protection terms."
                control={control}
                className="text-xs text-[#0F3D26]"
              />
              <FieldError error={errors.declaration2} />
            </div>
          </div>

          <div className="flex items-center gap-2 text-xs text-[#0F3D26]/75">
            <ShieldCheck aria-hidden="true" className="w-4 h-4 text-[#0F3D26]" />
            <span>
              Pay ₹{totalPayable.toLocaleString("en-IN")} securely via Razorpay
              checkout to initiate workspace provisioning.
            </span>
          </div>
        </div>
      )}
    </HealersModalShell>
  );
}
