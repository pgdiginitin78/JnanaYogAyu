import { useEffect, useState } from "react";

export const USER_BOOKINGS_STORAGE_KEY = "jya_v4_user_bookings_v2";
const BOOKINGS_SYNC_EVENT = "jya_user_bookings_sync";

const SEED_USER_BOOKINGS = [
  {
    id: "OPD-482190",
    category: "opd",
    categoryLabel: "OPD Appointment",
    title: "Vaidya Nadi Pariksha & Prakriti OPD Consultation",
    subtitle: "In-Person Pulse & Dosha Assessment",
    personName: "Aarav Kulkarni",
    doctorName: "Vaidya Raghavendra Kulkarni",
    dateLabel: "2026-12-10 · 10:30 AM",
    location: "Lavale, Pune",
    amountPaid: 650,
    status: "confirmed",
    paymentRef: "pay_opd_98120",
    details: {
      patient: "Aarav Kulkarni",
      doctor: "Vaidya Raghavendra Kulkarni (BAMS, MD Ayur)",
      visitType: "In-Person Pulse & Dosha Assessment",
    },
    createdAt: "2026-12-03",
  },
  {
    id: "OPD-482245",
    category: "opd",
    categoryLabel: "OPD Appointment",
    title: "Chronic Gut & Agni Balancing Consultation",
    subtitle: "Vaidya Follow-up & Herbal Prescription",
    personName: "Priya Deshpande",
    doctorName: "Dr. Meera Deshmukh",
    dateLabel: "2026-12-11 · 11:15 AM",
    location: "SwaGrama OPD Wing, Pune",
    amountPaid: 850,
    status: "confirmed",
    paymentRef: "pay_opd_98344",
    details: {
      patient: "Priya Deshpande",
      doctor: "Dr. Meera Deshmukh (Ayurveda Acharya)",
      visitType: "Gastro-Metabolic OPD",
    },
    createdAt: "2026-12-04",
  },
  {
    id: "THP-719304",
    category: "therapy",
    categoryLabel: "Panchakarma Therapy",
    title: "Shirodhara & Abhyanga Restorative Therapy",
    subtitle: "60-Minute Classical Warm Herbal Oil Session",
    personName: "Aarav Kulkarni",
    doctorName: "Vaidya Ananya Joshi",
    dateLabel: "2026-12-12 · 04:00 PM",
    location: "SwaGrama Therapy Suite, Pune",
    amountPaid: 2200,
    status: "upcoming",
    paymentRef: "pay_thp_55201",
    details: {
      patient: "Aarav Kulkarni",
      supervisingDoctor: "Vaidya Ananya Joshi",
      therapySuite: "Suite 04 · Calm Vatika Wing",
      oilFormulation: "Brahmi-Ksheerabala Taila",
    },
    createdAt: "2026-12-04",
  },
  {
    id: "THP-719518",
    category: "therapy",
    categoryLabel: "Panchakarma Therapy",
    title: "Nasya & Basti Detoxification Protocol",
    subtitle: "5-Day Supervised Panchakarma Regimen",
    personName: "Rohan Patwardhan",
    doctorName: "Vaidya Raghavendra Kulkarni",
    dateLabel: "2026-12-14 · 09:00 AM",
    location: "SwaGrama Panchakarma Wing",
    amountPaid: 4800,
    status: "confirmed",
    paymentRef: "pay_thp_55990",
    details: {
      patient: "Rohan Patwardhan",
      supervisingDoctor: "Vaidya Raghavendra Kulkarni",
      therapySuite: "Suite 02 · Detox Wing",
    },
    createdAt: "2026-12-05",
  },
  {
    id: "STAY-309112",
    category: "stay",
    categoryLabel: "Wellness Stay",
    title: "3-Night SwaGrama Residential Wellness Immersion",
    subtitle: "Earth Cottage · Satvik Ahara & Morning Yoga",
    personName: "Aarav Kulkarni",
    doctorName: "Swami Ananda & Vaidya Team",
    dateLabel: "2026-12-18 to 2026-12-21",
    location: "SwaGrama Sanctuary, Lavale Valley",
    amountPaid: 12500,
    status: "confirmed",
    paymentRef: "pay_stay_31890",
    details: {
      guest: "Aarav Kulkarni",
      roomType: "Organic Mud & Bamboo Garden Cottage",
      inclusions: "Daily Vaidya check-in, 3 Satvik meals, Agnihotra & Yoga",
    },
    createdAt: "2026-12-02",
  },
  {
    id: "STAY-309410",
    category: "stay",
    categoryLabel: "Wellness Stay",
    title: "5-Night Rejuvenation & Silence Retreat Stay",
    subtitle: "Bamboo Courtyard Suite · Guided Dinacharya",
    personName: "Sneha Gokhale",
    doctorName: "Dr. Meera Deshmukh",
    dateLabel: "2026-12-22 to 2026-12-27",
    location: "SwaGrama Sanctuary, Lavale Valley",
    amountPaid: 18500,
    status: "confirmed",
    paymentRef: "pay_stay_32011",
    details: {
      guest: "Sneha Gokhale",
      roomType: "Bamboo Courtyard Suite",
    },
    createdAt: "2026-12-05",
  },
  {
    id: "MEM-104882",
    category: "membership",
    categoryLabel: "Membership",
    title: "JYA Conscious Living Annual Membership",
    subtitle: "10% Privilege on E-Shop, OPD & Residential Stays",
    personName: "Aarav Kulkarni",
    doctorName: "Community Privilege",
    dateLabel: "Valid till 2027-12-01",
    location: "All JYA Centers & E-Shop",
    amountPaid: 5000,
    status: "active",
    paymentRef: "pay_mem_77410",
    details: {
      member: "Aarav Kulkarni",
      tier: "Annual Sanctuary & GlobalAyurX Privilege",
      benefits: "Priority OPD slots, 10% E-Shop discount, Seasonal Camps",
    },
    createdAt: "2026-12-01",
  },
  {
    id: "MEM-104919",
    category: "membership",
    categoryLabel: "Membership",
    title: "GlobalAyurX Lifetime Vaidya Membership",
    subtitle: "Lifetime Healer Network & Clinic Privileges",
    personName: "Dr. Vikramaditya Sharma",
    doctorName: "GlobalAyurX Council",
    dateLabel: "Lifetime Validity",
    location: "Nashik & Pune Network",
    amountPaid: 5000,
    status: "active",
    paymentRef: "pay_mem_77902",
    details: {
      member: "Dr. Vikramaditya Sharma (BAMS)",
      tier: "GlobalAyurX Life Membership",
    },
    createdAt: "2026-12-03",
  },
  {
    id: "EVT-901201",
    category: "event_doctor",
    categoryLabel: "Doctor Event",
    title: "GlobalAyurX Clinical Panchakarma Training",
    subtitle: "Joined as Keynote Vaidya & Clinical Mentor",
    personName: "Dr. Meera Deshmukh",
    doctorName: "Dr. Meera Deshmukh",
    dateLabel: "2026-12-20 · 09:30 AM",
    location: "SwaGrama Gurukul Hall, Pune",
    amountPaid: 0,
    status: "confirmed",
    paymentRef: "Complimentary Practitioner Pass",
    details: {
      doctor: "Dr. Meera Deshmukh (MD Ayurveda)",
      event: "Clinical Panchakarma & Nadi Training",
      specialty: "Kayachikitsa & Panchakarma",
    },
    createdAt: "2026-12-02",
  },
  {
    id: "EVT-901340",
    category: "event_doctor",
    categoryLabel: "Doctor Event",
    title: "Swagrama Darshan & Integrated Healers Conclave",
    subtitle: "Joined as Visiting Root Healer",
    personName: "Dr. Siddharth Patankar",
    doctorName: "Dr. Siddharth Patankar",
    dateLabel: "2026-12-28 · 10:00 AM",
    location: "Lavale Sanctuary Campus",
    amountPaid: 0,
    status: "confirmed",
    paymentRef: "Complimentary Practitioner Pass",
    details: {
      doctor: "Dr. Siddharth Patankar (BAMS, Yoga Acharya)",
      event: "Swagrama Darshan Conclave",
      specialty: "Marma Chikitsa & Pranayama",
    },
    createdAt: "2026-12-04",
  },
];

function readBookings() {
  try {
    const raw = window.localStorage.getItem(USER_BOOKINGS_STORAGE_KEY);
    if (!raw) {
      window.localStorage.setItem(
        USER_BOOKINGS_STORAGE_KEY,
        JSON.stringify(SEED_USER_BOOKINGS),
      );
      return SEED_USER_BOOKINGS;
    }
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : SEED_USER_BOOKINGS;
  } catch {
    return SEED_USER_BOOKINGS;
  }
}

function classifyBookingCategory(flowKey, title = "") {
  const lower = String(title).toLowerCase();
  if (flowKey === "membership") {
    return { category: "membership", categoryLabel: "Membership" };
  }
  if (flowKey === "gathering" || lower.includes("gathering") || lower.includes("event")) {
    return { category: "event_doctor", categoryLabel: "Doctor Event" };
  }
  if (lower.includes("stay") || lower.includes("immersion") || lower.includes("retreat")) {
    return { category: "stay", categoryLabel: "Wellness Stay" };
  }
  if (lower.includes("therapy") || lower.includes("panchakarma") || lower.includes("shirodhara")) {
    return { category: "therapy", categoryLabel: "Panchakarma Therapy" };
  }
  if (flowKey === "immersion" || lower.includes("opd") || lower.includes("consult")) {
    return { category: "opd", categoryLabel: "OPD Appointment" };
  }
  return { category: "opd", categoryLabel: "Wellness Booking" };
}

export function saveUserBooking(entry) {
  try {
    const current = readBookings();
    const { category, categoryLabel } = classifyBookingCategory(
      entry.flowKey,
      entry.title,
    );
    const record = {
      id: entry.referenceId || `JYA-${Date.now().toString().slice(-6)}`,
      category,
      categoryLabel,
      title: entry.title || "JYA Wellness Booking",
      subtitle: entry.subtitle || "Confirmed JYA Booking",
      personName: entry.personName || "Community Member",
      doctorName: entry.doctorName || "JYA Vaidya Team",
      dateLabel: entry.dateLabel || new Date().toISOString().slice(0, 10),
      location: entry.location || "SwaGrama, Pune",
      amountPaid: Number(entry.amountPaid) || 0,
      status: "confirmed",
      paymentRef: entry.paymentRef || "Confirmed",
      details: entry.details || {},
      createdAt: new Date().toISOString().slice(0, 10),
    };
    const next = [record, ...current.filter((item) => item.id !== record.id)];
    window.localStorage.setItem(USER_BOOKINGS_STORAGE_KEY, JSON.stringify(next));
    window.dispatchEvent(new CustomEvent(BOOKINGS_SYNC_EVENT));
  } catch {
    // Ignore storage errors
  }
}

export default function useUserBookings() {
  const [bookings, setBookings] = useState(() => readBookings());

  useEffect(() => {
    const sync = () => setBookings(readBookings());
    window.addEventListener("storage", sync);
    window.addEventListener(BOOKINGS_SYNC_EVENT, sync);
    return () => {
      window.removeEventListener("storage", sync);
      window.removeEventListener(BOOKINGS_SYNC_EVENT, sync);
    };
  }, []);

  return bookings;
}
