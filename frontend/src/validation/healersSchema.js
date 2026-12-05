import * as yup from "yup";

const dropdownNullable = yup.mixed().nullable();
const dropdownRequired = (message) =>
  yup
    .mixed()
    .nullable()
    .test("required", message, (val) => {
      if (!val) return false;
      if (typeof val === "string") return val.trim().length > 0;
      if (typeof val === "object") {
        return Boolean(val.value || val.label);
      }
      return true;
    });

export function extractOptionValue(val) {
  if (!val) return "";
  if (typeof val === "string") return val;
  if (typeof val === "object") return val.value || val.label || "";
  return String(val);
}

const baseApplicantShape = {
  firstName: yup
    .string()
    .trim()
    .required("First name is required")
    .min(2, "First name must be at least 2 characters"),
  lastName: yup.string().trim().required("Last name is required"),
  mobile: yup
    .string()
    .trim()
    .required("Mobile number is required")
    .min(8, "Enter a valid mobile number"),
  whatsapp: yup.string().nullable(),
  email: yup
    .string()
    .trim()
    .email("Enter a valid email address")
    .required("Email address is required"),
  city: yup.string().trim().required("City is required"),
};

export const HOSPITAL_SCALE_FORMATS = [
  "Hospitals & IPD",
  "Wellness & Healing Stays",
  "Multi-Branch Healthcare Organisations",
];

export const PRACTITIONER_CATEGORIES = [
  "Ayurveda Vaidya",
  "Doctor / Physician",
  "Yoga & Naturopathy Expert",
];

export const healosOnboardingSchema = yup.object({
  ...baseApplicantShape,
  state: yup.string().nullable(),

  setupName: yup
    .string()
    .trim()
    .required("Clinic / hospital / practice name is required"),
  discipline: dropdownRequired("Please select your primary healing system"),
  roleTitle: dropdownRequired("Please select your primary role"),
  setupFormat: dropdownRequired("Please select your practice or hospital format"),
  branchesCount: yup.mixed().when("setupFormat", {
    is: (val) => HOSPITAL_SCALE_FORMATS.includes(extractOptionValue(val)),
    then: () =>
      yup
        .number()
        .typeError("Enter branch count")
        .min(1, "At least 1 branch required")
        .required("Branch count is required for hospital/multi-branch formats"),
    otherwise: () => yup.mixed().nullable(),
  }),
  bedsOrRoomsCount: yup.mixed().when("setupFormat", {
    is: (val) => HOSPITAL_SCALE_FORMATS.includes(extractOptionValue(val)),
    then: () =>
      yup
        .number()
        .typeError("Enter bed or therapy suite count")
        .min(1, "At least 1 bed/room required")
        .required("Bed / room count helps configure IPD & suite modules"),
    otherwise: () => yup.mixed().nullable(),
  }),
  insuranceDeskRequired: yup.boolean().default(false),
  priorityModules: yup.array().of(yup.string()).default([]),

  selectedPlanId: yup.string().required("Please select a HealOS setup plan"),
  extraUsers: yup
    .number()
    .transform((v, orig) =>
      orig === "" || orig === null || Number.isNaN(Number(orig))
        ? 0
        : Number(orig),
    )
    .min(0, "Cannot be negative")
    .default(0),
  extraUserRoles: yup.array().when("extraUsers", {
    is: (count) => Number(count) > 0,
    then: (schema) =>
      schema
        .of(yup.string())
        .min(1, "Select at least one operational role for additional user seats"),
    otherwise: (schema) => schema.of(yup.string()).default([]),
  }),
  preferredGoLiveDate: yup.mixed().nullable(),
  requirementsNote: yup.string().nullable(),

  declaration1: yup
    .boolean()
    .oneOf([true], "Please confirm accuracy of clinic & coordinator details"),
  declaration2: yup
    .boolean()
    .oneOf([true], "Please accept AyurMitra JYA HealOS onboarding terms"),
});

export const defaultHealosOnboardingValues = {
  firstName: "",
  lastName: "",
  mobile: "",
  whatsapp: "",
  email: "",
  city: "",
  state: "",
  setupName: "",
  discipline: { value: "Ayurveda", label: "Ayurveda" },
  roleTitle: {
    value: "Doctor / Vaidya / Healer",
    label: "Doctor / Vaidya / Healer",
  },
  setupFormat: { value: "OPD Clinics", label: "OPD Clinics" },
  branchesCount: 1,
  bedsOrRoomsCount: 10,
  insuranceDeskRequired: false,
  priorityModules: [
    "Digital Case Paper & EHR",
    "AyurMitra Patient App & Muktikhela",
  ],
  selectedPlanId: "annual-smart",
  extraUsers: 0,
  extraUserRoles: [],
  preferredGoLiveDate: null,
  requirementsNote: "",
  declaration1: true,
  declaration2: true,
};

export const globalAyurxMembershipSchema = yup.object({
  ...baseApplicantShape,
  dob: yup.mixed().nullable(),
  gender: dropdownNullable,
  country: yup.string().default("India"),

  applicantCategory: dropdownRequired("Please select your applicant category"),
  discipline: dropdownRequired("Please select your healing discipline"),
  degreeQualification: yup.string().when("applicantCategory", {
    is: (val) => PRACTITIONER_CATEGORIES.includes(extractOptionValue(val)),
    then: (schema) =>
      schema.trim().required("Medical / clinical qualification is required"),
    otherwise: (schema) => schema.nullable(),
  }),
  councilRegNo: yup.string().when("applicantCategory", {
    is: (val) => PRACTITIONER_CATEGORIES.includes(extractOptionValue(val)),
    then: (schema) =>
      schema
        .trim()
        .required("Medical Council / AYUSH registration number is required"),
    otherwise: (schema) => schema.nullable(),
  }),
  experienceYears: yup.string().when("applicantCategory", {
    is: (val) => PRACTITIONER_CATEGORIES.includes(extractOptionValue(val)),
    then: (schema) =>
      schema.trim().required("Years of clinical practice is required"),
    otherwise: (schema) => schema.nullable(),
  }),
  clinicOrInstitution: yup.string().nullable(),
  collegeName: yup.string().when("applicantCategory", {
    is: (val) => extractOptionValue(val) === "Medical Student / Intern",
    then: (schema) =>
      schema.trim().required("College / institution name is required"),
    otherwise: (schema) => schema.nullable(),
  }),
  studyYear: yup.string().when("applicantCategory", {
    is: (val) => extractOptionValue(val) === "Medical Student / Intern",
    then: (schema) =>
      schema.trim().required("Current year / batch is required"),
    otherwise: (schema) => schema.nullable(),
  }),
  communityArea: yup.string().nullable(),

  learningTracks: yup.array().of(yup.string()).default([]),
  preferredMode: yup
    .string()
    .required("Please select preferred participation mode")
    .default("Hybrid"),
  motivationNote: yup.string().nullable(),

  declaration1: yup
    .boolean()
    .oneOf([true], "Please confirm accuracy of credential details"),
  declaration2: yup
    .boolean()
    .oneOf([true], "Please accept GlobalAyurX Life Membership policy terms"),
});

export const defaultGlobalAyurxMembershipValues = {
  firstName: "",
  lastName: "",
  dob: null,
  gender: null,
  mobile: "",
  whatsapp: "",
  email: "",
  city: "",
  country: "India",
  applicantCategory: {
    value: "Ayurveda Vaidya",
    label: "Ayurveda Vaidya",
  },
  discipline: { value: "Ayurveda", label: "Ayurveda" },
  degreeQualification: "",
  councilRegNo: "",
  experienceYears: "",
  clinicOrInstitution: "",
  collegeName: "",
  studyYear: "",
  communityArea: "",
  learningTracks: [
    "120+ Days Online & Offline Academy",
    "Sunday Clinical Learning Access",
  ],
  preferredMode: "Hybrid",
  motivationNote: "",
  declaration1: true,
  declaration2: true,
};

export const gatheringRegistrationSchema = yup.object({
  ...baseApplicantShape,
  country: yup.string().default("India"),
  programmeId: yup
    .string()
    .oneOf(["online-meet", "clinical-training"])
    .required("Please select a gathering session"),
  alsoRegisterOther: yup.boolean().default(false),
  participantType: dropdownRequired("Please select your participant profile"),
  discipline: dropdownRequired("Please select your primary discipline"),

  timeZone: yup.string().nullable(),
  onlineFocusTopics: yup.array().of(yup.string()).default([]),
  whatsappReminder: yup.boolean().default(true),

  preferredSundayDate: yup.mixed().when("programmeId", {
    is: "clinical-training",
    then: () => yup.mixed().required("Please choose a preferred Sunday date"),
    otherwise: () => yup.mixed().nullable(),
  }),
  institutionOrPractice: yup.string().nullable(),
  clinicalFocusAreas: yup.array().of(yup.string()).default([]),
  questionsOrNote: yup.string().nullable(),

  declaration1: yup
    .boolean()
    .oneOf([true], "Please confirm attendance guidelines"),
});

export const defaultGatheringRegistrationValues = {
  firstName: "",
  lastName: "",
  mobile: "",
  whatsapp: "",
  email: "",
  city: "",
  country: "India",
  programmeId: "clinical-training",
  alsoRegisterOther: false,
  participantType: {
    value: "Doctor / Vaidya / Healer",
    label: "Doctor / Vaidya / Healer",
  },
  discipline: { value: "Ayurveda", label: "Ayurveda" },
  timeZone: "IST (UTC+05:30)",
  onlineFocusTopics: ["GlobalAyurX Philosophy", "Clinical Ecosystem"],
  whatsappReminder: true,
  preferredSundayDate: null,
  institutionOrPractice: "",
  clinicalFocusAreas: ["Clinical Observation", "Case Understanding"],
  questionsOrNote: "",
  declaration1: true,
};

export const swagramaImmersionSchema = yup.object({
  ...baseApplicantShape,
  state: yup.string().nullable(),
  programmeId: yup
    .string()
    .oneOf(["darshan-visit", "residential-gurukul"])
    .required("Please choose a campus programme"),
  participantCount: yup
    .number()
    .typeError("Enter participant count")
    .min(1, "At least 1 participant")
    .max(10, "Maximum 10 participants per booking")
    .default(1),
  preferredCohortDate: yup
    .mixed()
    .required("Please choose your preferred visit / immersion date"),
  arrivalMode: dropdownRequired("Please select arrival preference"),
  discipline: dropdownNullable,

  accommodationType: yup.mixed().when("programmeId", {
    is: "residential-gurukul",
    then: () => dropdownRequired("Select stay preference for overnight Gurukul"),
    otherwise: () => dropdownNullable,
  }),
  dietaryPreference: yup.mixed().when("programmeId", {
    is: "residential-gurukul",
    then: () => dropdownRequired("Select sattvic dining preference"),
    otherwise: () => dropdownNullable,
  }),
  emergencyContactName: yup.string().when("programmeId", {
    is: "residential-gurukul",
    then: (schema) =>
      schema
        .trim()
        .required("Emergency contact name is required for residential stays"),
    otherwise: (schema) => schema.nullable(),
  }),
  emergencyContactPhone: yup.string().when("programmeId", {
    is: "residential-gurukul",
    then: (schema) =>
      schema
        .trim()
        .min(8, "Enter a valid phone number")
        .required("Emergency contact number is required for residential stays"),
    otherwise: (schema) => schema.nullable(),
  }),
  checkInConfirmed: yup.boolean().when("programmeId", {
    is: "residential-gurukul",
    then: (schema) =>
      schema.oneOf(
        [true],
        "Please acknowledge Check-in (2:15 PM) & Check-out (11:15 AM) schedule",
      ),
    otherwise: (schema) => schema.default(true),
  }),

  isLifeMember: yup.boolean().default(false),
  memberCode: yup.string().when("isLifeMember", {
    is: true,
    then: (schema) =>
      schema
        .trim()
        .min(4, "Enter your JYA Member ID for 10% eligibility check")
        .required("Enter Member ID or uncheck GlobalAyurX Life Member"),
    otherwise: (schema) => schema.nullable(),
  }),
  notes: yup.string().nullable(),

  declaration1: yup
    .boolean()
    .oneOf([true], "Please confirm participant & health details"),
  declaration2: yup
    .boolean()
    .oneOf([true], "Please agree to SwaGrama campus norms & schedule"),
});

export const defaultSwagramaImmersionValues = {
  firstName: "",
  lastName: "",
  mobile: "",
  whatsapp: "",
  email: "",
  city: "",
  state: "",
  programmeId: "darshan-visit",
  participantCount: 1,
  preferredCohortDate: null,
  arrivalMode: { value: "Own Vehicle", label: "Own Vehicle" },
  discipline: { value: "Ayurveda", label: "Ayurveda" },
  accommodationType: {
    value: "Shared Eco Cottage",
    label: "Shared Eco Cottage",
  },
  dietaryPreference: {
    value: "Standard Sattvic",
    label: "Standard Sattvic",
  },
  emergencyContactName: "",
  emergencyContactPhone: "",
  checkInConfirmed: true,
  isLifeMember: false,
  memberCode: "",
  notes: "",
  declaration1: true,
  declaration2: true,
};

export const healersSchema = yup.object({
  ...baseApplicantShape,
  dob: yup.mixed().nullable(),
  gender: dropdownNullable,
  state: yup.string().nullable(),
  pincode: yup.string().nullable(),
  country: yup.string().default("India"),
  discipline: dropdownRequired("Please select your medical or healing system"),
  roleTitle: dropdownRequired("Please select your primary role"),
  setupFormat: dropdownRequired("Please select your practice or setup format"),
  setupName: yup.string().nullable(),
  experienceYears: yup.string().nullable(),
  participationMode: yup
    .string()
    .required("Please select preferred engagement mode")
    .default("Hybrid"),
  selectedOffering: dropdownRequired(
    "Please select a HealOS plan, membership, or programme",
  ),
  extraUsers: yup
    .number()
    .transform((v, orig) => (orig === "" || orig === null ? 0 : Number(orig)))
    .min(0, "Cannot be negative")
    .default(0),
  preferredBatchOrDate: yup.string().nullable(),
  requirementsNote: yup.string().nullable(),
  declaration1: yup
    .boolean()
    .oneOf([true], "Please confirm accuracy of submitted information"),
  declaration2: yup
    .boolean()
    .oneOf([true], "Please accept JYA coordination & policy terms"),
});

export const defaultHealersFormValues = {
  firstName: "",
  lastName: "",
  dob: null,
  gender: null,
  mobile: "",
  whatsapp: "",
  email: "",
  city: "",
  state: "",
  pincode: "",
  country: "India",
  discipline: { value: "Ayurveda", label: "Ayurveda" },
  roleTitle: {
    value: "Doctor / Vaidya / Healer",
    label: "Doctor / Vaidya / Healer",
  },
  setupFormat: { value: "OPD Clinics", label: "OPD Clinics" },
  setupName: "",
  experienceYears: "",
  participationMode: "Hybrid",
  selectedOffering: null,
  extraUsers: 0,
  preferredBatchOrDate: "",
  requirementsNote: "",
  declaration1: true,
  declaration2: true,
};
