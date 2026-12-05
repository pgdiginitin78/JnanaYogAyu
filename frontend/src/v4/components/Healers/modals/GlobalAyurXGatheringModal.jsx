import { useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { Calendar, CheckCircle2, ClipboardCheck, User } from "lucide-react";
import InputField from "../../../../components/common/forms/InputField";
import DropdownField from "../../../../components/common/forms/DropdownField";
import DatePickerField from "../../../../components/common/forms/DatePickerField";
import CheckBoxField from "../../../../components/common/forms/CheckBoxField";
import InputArea from "../../../../components/common/forms/InputArea";
import {
  defaultGatheringRegistrationValues,
  extractOptionValue,
  gatheringRegistrationSchema,
} from "../../../../validation/healersSchema";
import { HEALERS_EVENTS, MEDICAL_SYSTEMS } from "../healersData";
import HealersModalShell, {
  ChipToggleGroup,
  FieldError,
} from "./HealersModalShell";
import { formatIsoDate, submitHealersFlow } from "./healersBookingService";

const FREE_GATHERINGS = HEALERS_EVENTS.filter((ev) => ev.feeAmount === 0);

const STEPS = [
  {
    step: 1,
    label: "Participant Details",
    desc: "Name, phone & city",
    icon: User,
  },
  {
    step: 2,
    label: "Session & Focus",
    desc: "Online meet or clinic Sunday",
    icon: Calendar,
  },
  {
    step: 3,
    label: "Instant Free Pass",
    desc: "Confirm complimentary RSVP",
    icon: ClipboardCheck,
  },
];

const STEP_SUBTITLES = {
  1: "No payment required — share your contact details so we can send meeting links or JYA Clinic reporting instructions.",
  2: "Fields adapt dynamically: choose an upcoming Sunday date for JYA Clinic immersion, or your time zone for the 4th Saturday Online Meet.",
  3: "Review your complimentary registration and claim your instant pass.",
};

const PARTICIPANT_TYPES = [
  { value: "Doctor / Vaidya / Healer", label: "Doctor / Vaidya / Healer" },
  { value: "Medical Student / Intern", label: "Medical Student / Intern" },
  {
    value: "Yoga / Naturopathy Practitioner",
    label: "Yoga / Naturopathy Practitioner",
  },
  { value: "Root Healer", label: "Root Healer" },
  { value: "JYA Ecosystem Runner", label: "JYA Ecosystem Runner" },
];

const DISCIPLINE_OPTIONS = MEDICAL_SYSTEMS.map((sys) => ({
  value: sys.name,
  label: sys.name,
}));

const ONLINE_TOPICS = [
  "GlobalAyurX Philosophy",
  "Clinical Ecosystem",
  "Healer Networking",
  "Multidisciplinary Knowledge",
  "AyurMitra HealOS Walkthrough",
];

const CLINICAL_FOCUS = [
  "Clinical Observation",
  "Case Understanding",
  "Pre-Consult Case Paper",
  "Patient Camp Volunteering",
  "Treatment Planning & Follow-Up",
];

export default function GlobalAyurXGatheringModal({
  open,
  onClose,
  initialEventId = "clinical-training",
  contextTag = null,
}) {
  if (!open) return null;
  return (
    <GlobalAyurXGatheringContent
      onClose={onClose}
      initialEventId={initialEventId}
      contextTag={contextTag}
    />
  );
}

function GlobalAyurXGatheringContent({
  onClose,
  initialEventId,
  contextTag,
}) {
  const [step, setStep] = useState(1);
  const [confirmation, setConfirmation] = useState(null);

  const validId = FREE_GATHERINGS.some((ev) => ev.id === initialEventId)
    ? initialEventId
    : "clinical-training";

  const {
    control,
    handleSubmit,
    trigger,
    setValue,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(gatheringRegistrationSchema),
    defaultValues: {
      ...defaultGatheringRegistrationValues,
      programmeId: validId,
    },
    mode: "onChange",
  });

  const watched = useWatch({ control });
  const activeEvent =
    FREE_GATHERINGS.find((ev) => ev.id === watched?.programmeId) ||
    FREE_GATHERINGS[1];
  const isClinicTraining = activeEvent.id === "clinical-training";

  const handleClose = () => {
    onClose();
  };

  const handleNext = async () => {
    const stepFields = {
      1: ["firstName", "lastName", "email", "mobile", "city"],
      2: isClinicTraining
        ? ["programmeId", "participantType", "discipline", "preferredSundayDate"]
        : ["programmeId", "participantType", "discipline"],
    };
    const ok = stepFields[step] ? await trigger(stepFields[step]) : true;
    if (ok) setStep((prev) => Math.min(3, prev + 1));
  };

  const onSubmit = async (formData) => {
    if (step < 3) {
      await handleNext();
      return;
    }
    const ok = await trigger(["declaration1"]);
    if (!ok) return;

    const chosenEvent =
      FREE_GATHERINGS.find((ev) => ev.id === formData.programmeId) ||
      activeEvent;

    await submitHealersFlow({
      flowKey: "gathering",
      referencePrefix: "JYA-RSVP",
      amount: 0,
      paymentTitle: chosenEvent.title,
      paymentDescription: chosenEvent.schedule,
      applicant: {
        firstName: formData.firstName,
        lastName: formData.lastName,
        email: formData.email,
        mobile: formData.mobile,
        whatsapp: formData.whatsapp,
        city: formData.city,
        country: formData.country || "India",
      },
      domainPayload: {
        programmeId: chosenEvent.id,
        programmeTitle: chosenEvent.title,
        contextTag: contextTag || chosenEvent.category,
        alsoRegisterOther: Boolean(formData.alsoRegisterOther),
        participantType: extractOptionValue(formData.participantType),
        discipline: extractOptionValue(formData.discipline),
        onlineSessionPrefs:
          chosenEvent.id === "online-meet"
            ? {
                timeZone: formData.timeZone || "IST",
                onlineFocusTopics: formData.onlineFocusTopics || [],
                whatsappReminder: Boolean(formData.whatsappReminder),
              }
            : null,
        clinicTrainingPrefs:
          chosenEvent.id === "clinical-training"
            ? {
                preferredSundayDate: formatIsoDate(formData.preferredSundayDate),
                institutionOrPractice: formData.institutionOrPractice || "",
                clinicalFocusAreas: formData.clinicalFocusAreas || [],
              }
            : null,
        questionsOrNote: formData.questionsOrNote || "",
      },
      onComplete: (res) => {
        setConfirmation({
          eyebrow: "COMPLIMENTARY RSVP CONFIRMED",
          title: `Confirmed: ${chosenEvent.title}`,
          description: `Thank you, ${res.applicantName}. Your free registration pass is confirmed with ${chosenEvent.schedule} (${chosenEvent.timing}).`,
          referenceId: res.referenceId,
          paymentRef: res.paymentRef,
          rows: [
            {
              label: "Programme & Timing",
              value: `${chosenEvent.title} · ${chosenEvent.schedule} (${chosenEvent.timing})`,
              fullSpan: true,
            },
            {
              label: "Profile & Discipline",
              value: `${extractOptionValue(formData.participantType)} · ${extractOptionValue(formData.discipline)}`,
            },
            {
              label:
                chosenEvent.id === "clinical-training"
                  ? "Target Sunday Date"
                  : "Time Zone / Reminder",
              value:
                chosenEvent.id === "clinical-training"
                  ? formatIsoDate(formData.preferredSundayDate) || "Next Sunday"
                  : `${formData.timeZone || "IST"} · ${formData.whatsappReminder ? "WhatsApp Reminder On" : "Email Only"}`,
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
      eyebrow={contextTag ? `RSVP · ${contextTag.toUpperCase()}` : "FREE ECOSYSTEM GATHERING"}
      railTitle={activeEvent.title}
      railDescription="Complimentary fellowship registration — skips payment checkout cleanly and sends direct session confirmation."
      steps={STEPS}
      currentStep={step}
      onStepSelect={setStep}
      stepSubtitle={STEP_SUBTITLES[step]}
      onBack={() => setStep((prev) => Math.max(1, prev - 1))}
      onNext={handleNext}
      onSubmit={handleSubmit(onSubmit)}
      payableAmount={0}
      freeSubmitLabel="CLAIM FREE PASS"
      footerNote="Complimentary pass — zero checkout required"
      confirmation={confirmation}
      summarySlot={
        <div className="space-y-2">
          <span className="block text-[10px] font-bold uppercase tracking-wider text-[#C9A45C]">
            COMPLIMENTARY SESSION
          </span>
          <p className="font-serif text-xs sm:text-[13px] 2xl:text-sm font-bold text-white leading-snug">
            {activeEvent.title}
          </p>
          <p className="text-[10px] 2xl:text-[11px] text-[#E8C581]">
            {activeEvent.schedule} · {activeEvent.timing}
          </p>
          <div className="pt-1 flex items-baseline justify-between">
            <span className="text-[10px] 2xl:text-[11px] text-white/70">Entry Fee:</span>
            <span className="font-serif text-base 2xl:text-lg font-bold text-[#C9A45C]">
              Free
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
              label="WhatsApp Number (for Zoom/Clinic ping)"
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
          <div className="space-y-2">
            <p className="text-xs font-bold uppercase tracking-wider text-[#7A5628]">
              Select Gathering Track *
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {FREE_GATHERINGS.map((ev) => {
                const active = ev.id === activeEvent.id;
                return (
                  <button
                    key={ev.id}
                    type="button"
                    onClick={() =>
                      setValue("programmeId", ev.id, { shouldValidate: true })
                    }
                    className={`rounded-xl border p-3.5 text-left transition-all cursor-pointer ${
                      active
                        ? "border-2 border-[#0F3D26] bg-[#FAF5E8] shadow-sm"
                        : "border-[#E5DAC1] bg-white hover:border-[#C9A45C]"
                    }`}
                  >
                    <span className="inline-block rounded-full bg-[#E6EFEA] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#0F3D26]">
                      {ev.feeLabel}
                    </span>
                    <span className="mt-1.5 block font-serif text-sm font-bold text-[#0F3D26]">
                      {ev.title}
                    </span>
                    <span className="mt-0.5 block text-[11px] text-[#7A5628]">
                      {ev.schedule} · {ev.timing}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <DropdownField
                name="participantType"
                placeholder="Your Role / Background *"
                control={control}
                dataArray={PARTICIPANT_TYPES}
                isSearchable={false}
                error={errors.participantType}
              />
              <FieldError error={errors.participantType} />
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
          </div>

          {isClinicTraining ? (
            <div className="rounded-xl border border-[#C9A45C]/60 bg-[#FAF5E8] p-4 space-y-4">
              <p className="text-xs font-bold uppercase tracking-wider text-[#7A5628]">
                Sunday Clinic Immersion &amp; Patient Camp Slot (JYA Clinic)
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <DatePickerField
                    name="preferredSundayDate"
                    label="Preferred Sunday Date *"
                    control={control}
                    disablePast
                    weekDays="Sun"
                    error={errors.preferredSundayDate}
                  />
                  <FieldError error={errors.preferredSundayDate} />
                </div>
                <div>
                  <InputField
                    name="institutionOrPractice"
                    label="College or Clinic Affiliation (optional)"
                    control={control}
                    error={errors.institutionOrPractice}
                  />
                </div>
              </div>
              <ChipToggleGroup
                label="Clinical Exposure Focus"
                options={CLINICAL_FOCUS}
                selected={watched?.clinicalFocusAreas || []}
                onChange={(next) => setValue("clinicalFocusAreas", next)}
              />
            </div>
          ) : (
            <div className="rounded-xl border border-[#C9A45C]/60 bg-[#FAF5E8] p-4 space-y-4">
              <p className="text-xs font-bold uppercase tracking-wider text-[#7A5628]">
                Online Global Meet Link Preferences (4th Saturday · 8:45 PM)
              </p>
              <InputField
                name="timeZone"
                label="Your Local Time Zone (e.g. IST, GST, GMT)"
                control={control}
                error={errors.timeZone}
              />
              <ChipToggleGroup
                label="Discussion Topics You're Most Interested In"
                options={ONLINE_TOPICS}
                selected={watched?.onlineFocusTopics || []}
                onChange={(next) => setValue("onlineFocusTopics", next)}
              />
              <div className="bg-white rounded-lg border border-[#E5DAC1] px-3 py-1.5">
                <CheckBoxField
                  name="whatsappReminder"
                  label="Send Zoom join link & reminder 1 hour before Saturday session via WhatsApp"
                  control={control}
                  className="text-xs font-medium text-[#0F3D26]"
                />
              </div>
            </div>
          )}

          <div className="bg-white rounded-lg border border-[#E5DAC1] px-3 py-1.5">
            <CheckBoxField
              name="alsoRegisterOther"
              label={
                isClinicTraining
                  ? "Also send me calendar invites for the monthly Online Global Awareness Meet"
                  : "Also notify me about weekly Sunday Root Healers Clinical Training"
              }
              control={control}
              className="text-xs font-medium text-[#0F3D26]"
            />
          </div>

          <InputArea
            name="questionsOrNote"
            label="Questions for the Host / Senior Vaidya (optional)"
            placeholder="Any clinical topic, case theme, or networking goal you wish to share beforehand"
            control={control}
            minRows={2}
          />
        </div>
      )}

      {step === 3 && (
        <div className="space-y-4">
          <div className="bg-white rounded-xl p-5 border border-[#E5DAC1] shadow-sm space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#EDE5D5] pb-3">
              <div>
                <span className="text-[9px] 2xl:text-[10px] font-bold uppercase tracking-wider text-[#7A5628]">
                  COMPLIMENTARY REGISTRATION SUMMARY
                </span>
                <p className="font-serif text-sm sm:text-[15px] 2xl:text-base font-bold text-[#0F3D26]">
                  {activeEvent.title}
                </p>
              </div>
              <span className="rounded-full bg-[#E6EFEA] px-3 py-1 text-[11px] 2xl:text-xs font-bold text-[#0F3D26]">
                Free · No Payment Needed
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
              <div>
                <span className="text-[#0F3D26]/65">Participant: </span>
                <strong className="text-[#0F3D26]">
                  {[watched?.firstName, watched?.lastName]
                    .filter(Boolean)
                    .join(" ")}
                </strong>
              </div>
              <div>
                <span className="text-[#0F3D26]/65">Schedule: </span>
                <strong className="text-[#0F3D26]">
                  {activeEvent.schedule} ({activeEvent.timing})
                </strong>
              </div>
              <div>
                <span className="text-[#0F3D26]/65">Role: </span>
                <strong className="text-[#0F3D26]">
                  {extractOptionValue(watched?.participantType)}
                </strong>
              </div>
              <div>
                <span className="text-[#0F3D26]/65">Discipline: </span>
                <strong className="text-[#0F3D26]">
                  {extractOptionValue(watched?.discipline)}
                </strong>
              </div>
            </div>
          </div>

          <div className="bg-[#F5EEDC] border border-[#E7DDCA] rounded-lg px-3 py-2">
            <CheckBoxField
              name="declaration1"
              label="I confirm attendance etiquette and respectful participation during patient-facing clinic / live sessions."
              control={control}
              className="text-xs text-[#0F3D26]"
            />
            <FieldError error={errors.declaration1} />
          </div>

          <div className="flex items-center gap-2 text-xs text-[#0F3D26]/75">
            <CheckCircle2 aria-hidden="true" className="w-4 h-4 text-[#0F3D26]" />
            <span>
              Instant pass confirmation — zero gateway step for complimentary gatherings.
            </span>
          </div>
        </div>
      )}
    </HealersModalShell>
  );
}
