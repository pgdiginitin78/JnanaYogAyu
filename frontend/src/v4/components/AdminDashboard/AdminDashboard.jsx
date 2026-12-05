import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  BadgeCheck,
  BarChart3,
  BedDouble,
  Bell,
  CalendarDays,
  Download,
  Eye,
  FileText,
  HeartPulse,
  LayoutDashboard,
  LogOut,
  Menu,
  Package,
  Plus,
  Repeat,
  Search,
  Settings,
  ShieldAlert,
  ShoppingBag,
  Stethoscope,
  User,
  Users,
  X,
} from "lucide-react";
import {
  InspectListingModal,
  ListingEditorModal,
  RejectListingModal,
} from "../EShop/MarketplaceModals";
import {
  BookingDetailModal,
  ProposalCard,
  ProposalDetailModal,
  StatusPill,
} from "../Dashboard/DashboardShared";
import { matchesStatusFilter } from "../Dashboard/dashboardUtils";
import AdminAnalyticsPanel from "./AdminAnalyticsPanel";
import CommonPaginationTable from "../../../components/common/table/CommonPaginationTable";

export default function AdminDashboard({ store, v4Bookings }) {
  const navigate = useNavigate();
  const {
    state,
    currentUser,
    toastMessage,
    notify,
    switchRoleQuick,
    submitListing,
    resubmitListing,
    decideListingByAdmin,
  } = store;

  const [categoryFilter, setCategoryFilter] = useState("all");
  const [statusFilter] = useState("all");
  const [periodFilter, setPeriodFilter] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [productTypeFilter, setProductTypeFilter] = useState("all");
  const [escrowEnabled, setEscrowEnabled] = useState(true);
  const [adminApprovalRequired, setAdminApprovalRequired] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [listingsPage, setListingsPage] = useState(0);
  const [bookingsPage, setBookingsPage] = useState(0);
  const [usersPage, setUsersPage] = useState(0);
  const [userRoleFilter, setUserRoleFilter] = useState("all");

  const [editorOpen, setEditorOpen] = useState(false);
  const [editingListing, setEditingListing] = useState(null);
  const [inspectItem, setInspectItem] = useState(null);
  const [rejectItem, setRejectItem] = useState(null);
  const [inspectProposal, setInspectProposal] = useState(null);
  const [inspectBooking, setInspectBooking] = useState(null);
  const [inspectUser, setInspectUser] = useState(null);

  const allListings = state.listings;
  const allOffers = state.barterOffers;
  const allOrders = useMemo(() => state.orders || [], [state.orders]);
  const pendingListings = useMemo(
    () => allListings.filter((item) => item.status === "pending"),
    [allListings],
  );

  const opdBookings = useMemo(
    () => v4Bookings.filter((b) => b.category === "opd"),
    [v4Bookings],
  );
  const therapyBookings = useMemo(
    () => v4Bookings.filter((b) => b.category === "therapy"),
    [v4Bookings],
  );
  const stayBookings = useMemo(
    () => v4Bookings.filter((b) => b.category === "stay"),
    [v4Bookings],
  );
  const membershipBookings = useMemo(
    () => v4Bookings.filter((b) => b.category === "membership"),
    [v4Bookings],
  );
  const eventDoctorBookings = useMemo(
    () => v4Bookings.filter((b) => b.category === "event_doctor"),
    [v4Bookings],
  );

  const q = searchQuery.trim().toLowerCase();

  const filteredPendingAdmin = useMemo(
    () =>
      pendingListings.filter((item) => {
        if (!q) return true;
        return (
          item.title?.toLowerCase().includes(q) ||
          item.sellerName?.toLowerCase().includes(q) ||
          item.category?.toLowerCase().includes(q)
        );
      }),
    [pendingListings, q],
  );

  const filteredListings = useMemo(
    () =>
      allListings.filter((item) => {
        if (categoryFilter === "pending_admin" && item.status !== "pending") {
          return false;
        }
        if (productTypeFilter === "sale" && item.tradeType !== "Direct Sale") {
          return false;
        }
        if (
          productTypeFilter === "barter" &&
          item.tradeType === "Direct Sale"
        ) {
          return false;
        }
        if (productTypeFilter === "approved" && item.status !== "approved") {
          return false;
        }
        if (productTypeFilter === "pending" && item.status !== "pending") {
          return false;
        }
        if (!matchesStatusFilter(item.status, statusFilter)) return false;
        if (!q) return true;
        return (
          item.title?.toLowerCase().includes(q) ||
          item.category?.toLowerCase().includes(q) ||
          item.sellerName?.toLowerCase().includes(q) ||
          item.originLocation?.toLowerCase().includes(q)
        );
      }),
    [allListings, categoryFilter, productTypeFilter, statusFilter, q],
  );

  const filteredOffers = useMemo(
    () =>
      allOffers.filter((o) => {
        if (!matchesStatusFilter(o.status, statusFilter)) return false;
        if (!q) return true;
        return (
          o.listingTitle?.toLowerCase().includes(q) ||
          o.offeredItem?.toLowerCase().includes(q) ||
          o.proposerName?.toLowerCase().includes(q) ||
          o.targetOwnerName?.toLowerCase().includes(q) ||
          o.id?.toLowerCase().includes(q)
        );
      }),
    [allOffers, statusFilter, q],
  );

  const filteredOrders = useMemo(
    () =>
      allOrders.filter((ord) => {
        if (!matchesStatusFilter(ord.status, statusFilter)) return false;
        if (!q) return true;
        return (
          ord.id?.toLowerCase().includes(q) ||
          ord.customerName?.toLowerCase().includes(q) ||
          ord.city?.toLowerCase().includes(q)
        );
      }),
    [allOrders, statusFilter, q],
  );

  const filteredBookings = useMemo(
    () =>
      v4Bookings.filter((b) => {
        if (categoryFilter === "opd_therapy") {
          if (b.category !== "opd" && b.category !== "therapy") return false;
        } else if (categoryFilter === "stay_membership") {
          if (b.category !== "stay" && b.category !== "membership")
            return false;
        } else if (
          categoryFilter === "event_doctor" &&
          b.category !== "event_doctor"
        ) {
          return false;
        }
        if (!matchesStatusFilter(b.status, statusFilter)) return false;
        if (!q) return true;
        return (
          b.title?.toLowerCase().includes(q) ||
          b.subtitle?.toLowerCase().includes(q) ||
          b.personName?.toLowerCase().includes(q) ||
          b.doctorName?.toLowerCase().includes(q) ||
          b.id?.toLowerCase().includes(q) ||
          b.location?.toLowerCase().includes(q)
        );
      }),
    [v4Bookings, categoryFilter, statusFilter, q],
  );

  const rowsPerPage = 5;

  const listingsTableRows = useMemo(
    () =>
      filteredListings.map((item) => ({
        id: item.id,
        _raw: item,
        "Product Name": item.title,
        Seller: item.sellerName,
        "Trade Type": item.tradeType,
        Price: `₹${Number(item.price || 0).toLocaleString("en-IN")}`,
        Status: item.status,
      })),
    [filteredListings],
  );

  const bookingsTableRows = useMemo(
    () =>
      filteredBookings.map((booking) => ({
        id: booking.id,
        _raw: booking,
        "Date & Time": booking.dateLabel,
        "Service / Event": booking.title,
        Category: booking.categoryLabel,
        Person: booking.personName || "Member",
        "Doctor / Host": booking.doctorName || "JYA Vaidya Team",
        Fee: `₹${Number(booking.amountPaid || 0).toLocaleString("en-IN")}`,
      })),
    [filteredBookings],
  );

  const safeListingsPage =
    listingsPage * rowsPerPage >= listingsTableRows.length ? 0 : listingsPage;
  const safeBookingsPage =
    bookingsPage * rowsPerPage >= bookingsTableRows.length ? 0 : bookingsPage;

  const wholeUsersDirectory = useMemo(() => {
    const map = new Map();
    const getOrCreate = (rawName, defaults = {}) => {
      const cleanName = String(rawName || "").trim();
      if (!cleanName) return null;
      const key = cleanName.toLowerCase();
      if (!map.has(key)) {
        map.set(key, {
          id: defaults.id || `u-${key.replace(/[^a-z0-9]+/g, "-")}`,
          name: cleanName,
          email: defaults.email || "Registered via JYA Portal",
          phone: defaults.phone || "—",
          city: defaults.city || "Pune",
          role: defaults.role || "member",
          listings: [],
          offers: [],
          bookings: [],
          orders: [],
          totalSpent: 0,
        });
      }
      const entry = map.get(key);
      if (defaults.email && entry.email === "Registered via JYA Portal") {
        entry.email = defaults.email;
      }
      if (defaults.phone && entry.phone === "—") {
        entry.phone = defaults.phone;
      }
      if (defaults.city) {
        entry.city = defaults.city;
      }
      if (defaults.role) {
        entry.role = defaults.role;
      }
      return entry;
    };

    state.users.forEach((u) => {
      getOrCreate(u.name, {
        id: u.id,
        email: u.email,
        phone: u.phone,
        city: u.city,
        role: u.role === "user" ? "member" : u.role,
      });
    });

    allListings.forEach((item) => {
      const entry = getOrCreate(item.sellerName, {
        city: item.originLocation || "Pune",
        role: "member",
      });
      if (entry) entry.listings.push(item);
    });

    allOffers.forEach((offer) => {
      const proposer = getOrCreate(offer.proposerName, {
        city: offer.pickupCity || "Pune",
        phone: offer.contactPhone || "—",
      });
      if (proposer) proposer.offers.push(offer);
      const target = getOrCreate(offer.targetOwnerName, {});
      if (target) target.offers.push(offer);
    });

    v4Bookings.forEach((b) => {
      if (b.personName) {
        const person = getOrCreate(b.personName, {
          city: b.location || "Pune",
          role: "member",
        });
        if (person) {
          person.bookings.push(b);
          person.totalSpent += Number(b.amountPaid || 0);
        }
      }
      if (b.doctorName && !b.doctorName.toLowerCase().includes("team")) {
        const doc = getOrCreate(b.doctorName, {
          city: b.location || "Pune",
          role: "doctor",
        });
        if (doc && doc.role === "member") {
          doc.role = "doctor";
        }
        if (doc) doc.bookings.push(b);
      }
    });

    allOrders.forEach((ord) => {
      const cust = getOrCreate(ord.customerName, {
        phone: ord.phone || "—",
        city: ord.city || "Pune",
        role: "member",
      });
      if (cust) {
        cust.orders.push(ord);
        cust.totalSpent += Number(ord.total || 0);
      }
    });

    return Array.from(map.values());
  }, [state.users, allListings, allOffers, v4Bookings, allOrders]);

  const filteredWholeUsers = useMemo(
    () =>
      wholeUsersDirectory.filter((u) => {
        if (userRoleFilter === "members" && u.role !== "member") return false;
        if (userRoleFilter === "doctors" && u.role !== "doctor") return false;
        if (
          userRoleFilter === "admins" &&
          u.role !== "admin" &&
          u.role !== "super_admin"
        ) {
          return false;
        }
        if (!q) return true;
        return (
          u.name.toLowerCase().includes(q) ||
          u.email.toLowerCase().includes(q) ||
          u.city.toLowerCase().includes(q) ||
          u.role.toLowerCase().includes(q)
        );
      }),
    [wholeUsersDirectory, userRoleFilter, q],
  );

  const usersTableRows = useMemo(
    () =>
      filteredWholeUsers.map((u) => ({
        id: u.id,
        _raw: u,
        User: u.name,
        Role: u.role,
        City: u.city,
        Products: u.listings.length,
        Barter: u.offers.length,
        Bookings: u.bookings.length + u.orders.length,
        "Total Spend": `₹${u.totalSpent.toLocaleString("en-IN")}`,
      })),
    [filteredWholeUsers],
  );

  const safeUsersPage =
    usersPage * rowsPerPage >= usersTableRows.length ? 0 : usersPage;

  const sidebarItems = [
    { id: "all", label: "Overview", Icon: LayoutDashboard },
    { id: "analytics", label: "Revenue & Analytics", Icon: BarChart3 },
    {
      id: "listings",
      label: "Products & E-Shop",
      count: allListings.length,
      Icon: Package,
    },
    {
      id: "barter",
      label: "Barter Exchange",
      count: allOffers.length,
      Icon: Repeat,
    },
    {
      id: "orders",
      label: "Orders",
      count: allOrders.length,
      Icon: ShoppingBag,
    },
    {
      id: "opd_therapy",
      label: "OPD & Therapy",
      count: opdBookings.length + therapyBookings.length,
      Icon: HeartPulse,
    },
    {
      id: "stay_membership",
      label: "Stays & Memberships",
      count: stayBookings.length + membershipBookings.length,
      Icon: BedDouble,
    },
    {
      id: "event_doctor",
      label: "Doctor Events",
      count: eventDoctorBookings.length,
      Icon: Stethoscope,
    },
    {
      id: "users",
      label: "All Users & Members",
      count: wholeUsersDirectory.length,
      Icon: Users,
    },
    {
      id: "pending_admin",
      label: "Approvals",
      count: pendingListings.length,
      Icon: ShieldAlert,
    },
    { id: "reports", label: "Reports", Icon: FileText },
    { id: "settings", label: "Settings", Icon: Settings },
  ];

  const activeNavLabel =
    sidebarItems.find((i) => i.id === categoryFilter)?.label || "Overview";
  const showSection = (id) => categoryFilter === "all" || categoryFilter === id;

  const handleSelectNav = (id) => {
    setCategoryFilter(id);
    setMobileMenuOpen(false);
  };

  const handleExportCsv = () => {
    const rows = [
      [
        "Type",
        "ID",
        "Title",
        "Person",
        "Doctor/Seller",
        "Amount (INR)",
        "Status",
      ],
      ...allOrders.map((o) => [
        "E-Shop Order",
        o.id,
        "Cart Order",
        o.customerName,
        o.city,
        o.total,
        o.status || "confirmed",
      ]),
      ...v4Bookings.map((b) => [
        b.categoryLabel,
        b.id,
        b.title,
        b.personName || "Member",
        b.doctorName || "JYA",
        b.amountPaid,
        b.status,
      ]),
    ];
    const csv = rows
      .map((r) =>
        r.map((c) => `"${String(c ?? "").replace(/"/g, '""')}"`).join(","),
      )
      .join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", "jya-admin-platform-report.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    notify?.("Platform CSV report exported");
  };

  return (
    <main className="min-h-[calc(100vh-4.5rem)] bg-[#F6F4EF] text-stone-900 font-sans antialiased">
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-4 right-4 z-50 rounded-xl border border-[#C9A45C] bg-[#0F2C1B] px-3.5 py-2.5 text-xs font-semibold text-[#FAF5E8] shadow-xl flex items-center gap-2"
        >
          <BadgeCheck aria-hidden="true" className="h-4 w-4 text-[#C9A45C]" />
          <span>{toastMessage}</span>
        </div>
      )}

      {mobileMenuOpen && (
        <div
          onClick={() => setMobileMenuOpen(false)}
          className="fixed inset-0 z-40 bg-black/40 backdrop-blur-[1px] lg:hidden"
        />
      )}

      <div className="w-full">
        <aside
          className={`fixed top-[72px] bottom-0 left-0 z-50 w-[232px] bg-[#0F2C1B] border-r border-white/10 text-[#FAF5E8] p-3 flex flex-col justify-between gap-2 transition-transform duration-200 lg:translate-x-0 lg:z-30 ${
            mobileMenuOpen ? "translate-x-0" : "-translate-x-full"
          }`}
        >
          <div className="flex items-center justify-between gap-2 px-1.5 py-1 shrink-0">
            <div className="min-w-0">
              <p className="font-serif text-base font-bold tracking-tight text-white truncate">
                JnanaYogAyu
              </p>
              <p className="text-[9px] uppercase tracking-[0.16em] text-[#C9A45C] font-semibold">
                Admin
              </p>
            </div>
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => navigate("/v4/e-shop")}
                title="Back to E-Shop"
                className="rounded-lg border border-white/15 bg-white/10 p-1.5 text-white hover:bg-white/20 cursor-pointer"
              >
                <ArrowLeft aria-hidden="true" className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                aria-label="Close navigation"
                className="lg:hidden rounded-lg border border-white/15 bg-white/10 p-1.5 text-white hover:bg-white/20 cursor-pointer"
              >
                <X aria-hidden="true" className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          <nav
            aria-label="Admin Navigation"
            className="flex flex-col gap-0.5 overflow-y-auto flex-1 pr-0.5"
          >
            {sidebarItems.map((nav) => {
              const Icon = nav.Icon;
              const active = categoryFilter === nav.id;
              return (
                <button
                  key={nav.id}
                  type="button"
                  onClick={() => handleSelectNav(nav.id)}
                  className={`flex items-center justify-between gap-2 rounded-lg px-2.5 py-1.5 text-[11px] font-semibold transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? "bg-white text-[#0F2C1B] shadow-xs"
                      : "text-white/75 hover:bg-white/10 hover:text-white"
                  }`}
                >
                  <span className="inline-flex items-center gap-2 truncate">
                    <Icon
                      aria-hidden="true"
                      className={`h-3.5 w-3.5 shrink-0 ${
                        active ? "text-[#7B1B28]" : "text-[#C9A45C]"
                      }`}
                    />
                    <span className="truncate">{nav.label}</span>
                  </span>
                  {typeof nav.count === "number" && (
                    <span
                      className={`rounded-full px-1.5 py-0.5 text-[9px] font-bold tabular-nums ${
                        active
                          ? "bg-[#153D23] text-white"
                          : "bg-white/15 text-white/90"
                      }`}
                    >
                      {nav.count}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>

          <div className="space-y-2 border-t border-white/10 pt-2.5 shrink-0">
            <div className="rounded-lg bg-white/10 p-2 flex items-center gap-2">
              <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#C9A45C] text-[#0F2C1B] shrink-0">
                <User aria-hidden="true" className="h-3.5 w-3.5" />
              </span>
              <div className="min-w-0">
                <p className="text-[11px] font-bold text-white truncate">
                  {currentUser.name}
                </p>
                <p className="text-[9px] text-[#C9A45C] truncate">
                  Full Platform Admin
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-1.5">
              <button
                type="button"
                onClick={() => switchRoleQuick("user")}
                className="rounded-lg border border-[#C9A45C]/40 bg-[#C9A45C]/15 px-2 py-1.5 text-[10px] font-semibold text-[#FAF5E8] hover:bg-[#C9A45C]/25 cursor-pointer"
              >
                Member View
              </button>
              <button
                type="button"
                onClick={() => switchRoleQuick("guest")}
                className="inline-flex items-center justify-center gap-1 rounded-lg border border-white/15 px-2 py-1.5 text-[10px] font-semibold text-white/80 hover:bg-white/10 cursor-pointer"
              >
                <LogOut aria-hidden="true" className="h-3 w-3" />
                <span>Logout</span>
              </button>
            </div>
          </div>
        </aside>

        <div className="lg:pl-[232px] min-w-0">
          <div className="mx-auto max-w-[1440px] p-3 sm:p-4 lg:p-5 space-y-3.5">
            <div className="rounded-xl border border-stone-200/90 bg-white px-3 py-2 flex flex-wrap items-center justify-between gap-2.5 shadow-[0_1px_2px_rgba(16,48,28,0.04)]">
              <div className="flex items-center gap-2 text-xs font-semibold text-stone-500">
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(true)}
                  aria-label="Open admin menu"
                  className="lg:hidden inline-flex h-8 w-8 items-center justify-center rounded-lg border border-stone-200 bg-stone-50 text-[#14351F] cursor-pointer"
                >
                  <Menu aria-hidden="true" className="h-4 w-4" />
                </button>
                <span className="text-[#153D23]">Admin</span>
                <span className="text-stone-300">/</span>
                <span className="text-stone-900 font-bold">
                  {activeNavLabel}
                </span>
              </div>

              <div className="relative flex-1 min-w-[180px] max-w-sm order-last sm:order-none w-full sm:w-auto">
                <Search
                  aria-hidden="true"
                  className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-stone-400"
                />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search products, users, orders, doctors..."
                  aria-label="Search admin dashboard"
                  className="w-full h-8 rounded-lg border border-stone-200 bg-stone-50/80 pl-8 pr-3 text-xs text-stone-900 placeholder:text-stone-400 focus:border-[#153D23] focus:bg-white focus:outline-none"
                />
              </div>

              <div className="flex items-center gap-1.5">
                {pendingListings.length > 0 && (
                  <button
                    type="button"
                    onClick={() => setCategoryFilter("pending_admin")}
                    className="relative inline-flex h-8 w-8 items-center justify-center rounded-lg border border-stone-200 bg-stone-50 text-stone-700 hover:border-[#7B1B28] cursor-pointer"
                    title="Pending Product Approvals"
                  >
                    <Bell aria-hidden="true" className="h-3.5 w-3.5" />
                    <span className="absolute -top-1 -right-1 inline-flex h-4 min-w-[16px] items-center justify-center rounded-full bg-[#7B1B28] px-1 text-[9px] font-bold text-white">
                      {pendingListings.length}
                    </span>
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => switchRoleQuick("user")}
                  className="lg:hidden rounded-lg border border-stone-200 bg-stone-50 px-2.5 h-8 text-[11px] font-semibold text-[#14351F] cursor-pointer"
                >
                  Member
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setEditingListing(null);
                    setEditorOpen(true);
                  }}
                  className="inline-flex h-8 items-center gap-1.5 rounded-lg bg-[#7B1B28] px-3 text-[11px] font-semibold text-white shadow-xs hover:bg-[#651520] transition-colors cursor-pointer"
                >
                  <Plus aria-hidden="true" className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">Add Product / Barter</span>
                  <span className="sm:hidden">Add</span>
                </button>
              </div>
            </div>

            <div className="rounded-xl border border-stone-200/90 bg-gradient-to-r from-[#EFF5EC] via-white to-[#FAF6EE] px-4 py-3 flex items-center justify-between gap-3 shadow-[0_1px_2px_rgba(16,48,28,0.03)]">
              <div className="min-w-0 space-y-0.5">
                <h1 className="font-serif text-lg sm:text-xl font-bold text-[#14351F] truncate">
                  Good afternoon, {currentUser.name}
                </h1>
                <p className="text-[11px] sm:text-xs text-stone-600 line-clamp-1">
                  Monitor marketplace income, approve products before they go
                  live, and track doctors, appointments, stays &amp;
                  memberships.
                </p>
              </div>
            </div>

            {(categoryFilter === "all" || categoryFilter === "analytics") && (
              <AdminAnalyticsPanel
                orders={allOrders}
                barterOffers={allOffers}
                bookings={v4Bookings}
                users={state.users}
                periodFilter={periodFilter}
                onChangePeriod={setPeriodFilter}
              />
            )}

            {categoryFilter === "all" && (
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5">
                {[
                  {
                    id: "pending_admin",
                    label: "Pending Approvals",
                    count: pendingListings.length,
                    Icon: ShieldAlert,
                    accent: true,
                  },
                  {
                    id: "listings",
                    label: "All Products",
                    count: allListings.length,
                    Icon: Package,
                  },
                  {
                    id: "barter",
                    label: "Barter Swaps",
                    count: allOffers.length,
                    Icon: Repeat,
                  },
                  {
                    id: "orders",
                    label: "All Orders",
                    count: allOrders.length,
                    Icon: ShoppingBag,
                  },
                  {
                    id: "opd_therapy",
                    label: "OPD & Therapy",
                    count: opdBookings.length + therapyBookings.length,
                    Icon: HeartPulse,
                  },
                  {
                    id: "stay_membership",
                    label: "Stays & Members",
                    count: stayBookings.length + membershipBookings.length,
                    Icon: BedDouble,
                  },
                ].map((pill) => {
                  const Icon = pill.Icon;
                  return (
                    <button
                      key={pill.id}
                      type="button"
                      onClick={() => setCategoryFilter(pill.id)}
                      className={`rounded-xl border px-3 py-2 flex items-center gap-2 text-left transition-all cursor-pointer ${
                        pill.accent
                          ? "border-[#7B1B28] bg-[#7B1B28] text-white shadow-xs"
                          : "border-stone-200/90 bg-white text-[#14351F] hover:border-[#153D23]/40"
                      }`}
                    >
                      <Icon
                        aria-hidden="true"
                        className={`h-3.5 w-3.5 shrink-0 ${
                          pill.accent ? "text-white" : "text-[#153D23]"
                        }`}
                      />
                      <div className="min-w-0">
                        <p
                          className={`text-[10px] font-semibold truncate ${
                            pill.accent ? "text-white/85" : "text-stone-500"
                          }`}
                        >
                          {pill.label}
                        </p>
                        <p className="text-sm font-bold leading-tight tabular-nums">
                          {pill.count}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            )}

            {(categoryFilter === "all" ||
              categoryFilter === "pending_admin" ||
              categoryFilter === "barter") && (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
                {(categoryFilter === "all" ||
                  categoryFilter === "pending_admin") && (
                  <section className="rounded-xl border border-stone-200/90 bg-white p-3.5 shadow-[0_1px_2px_rgba(16,48,28,0.04)] flex flex-col">
                    <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-stone-100">
                      <h2 className="text-sm font-bold text-[#7B1B28] flex items-center gap-1.5">
                        <ShieldAlert aria-hidden="true" className="h-4 w-4" />
                        <span>
                          Pending Product Approvals (
                          {filteredPendingAdmin.length})
                        </span>
                      </h2>
                    </div>

                    <div className="mt-2.5 space-y-2.5">
                      {filteredPendingAdmin.length === 0 ? (
                        <div className="rounded-lg border border-dashed border-stone-200 bg-stone-50 p-5 text-center text-xs text-stone-500">
                          All submitted products have been reviewed.
                        </div>
                      ) : (
                        filteredPendingAdmin.map((item) => (
                          <div
                            key={item.id}
                            className="rounded-lg border border-amber-200/80 bg-amber-50/30 p-2.5 space-y-2"
                          >
                            <div className="flex items-start gap-2.5">
                              <img
                                src={item.image}
                                alt={item.title}
                                className="h-11 w-11 rounded-lg object-cover border border-stone-200 shrink-0"
                              />
                              <div className="min-w-0 flex-1">
                                <div className="flex items-center justify-between gap-2">
                                  <h3 className="text-xs font-bold text-[#14351F] truncate">
                                    {item.title}
                                  </h3>
                                  <StatusPill status={item.status} />
                                </div>
                                <p className="text-[11px] text-stone-600">
                                  By <strong>{item.sellerName}</strong> · ₹
                                  {Number(item.price || 0).toLocaleString(
                                    "en-IN",
                                  )}{" "}
                                  · {item.tradeType}
                                </p>
                              </div>
                            </div>
                            <div className="flex flex-wrap gap-1.5">
                              <button
                                type="button"
                                onClick={() => setInspectItem(item)}
                                className="inline-flex items-center gap-1 rounded-md border border-stone-200 bg-white px-2.5 py-1 text-[10px] font-semibold text-stone-700 hover:bg-stone-50 cursor-pointer"
                              >
                                <Eye aria-hidden="true" className="h-3 w-3" />
                                <span>Inspect</span>
                              </button>
                              <button
                                type="button"
                                onClick={() =>
                                  decideListingByAdmin(item.id, "approved")
                                }
                                className="rounded-md bg-[#153D23] px-2.5 py-1 text-[10px] font-semibold text-white hover:bg-[#0F2C1B] cursor-pointer"
                              >
                                Approve &amp; Publish
                              </button>
                              <button
                                type="button"
                                onClick={() => setRejectItem(item)}
                                className="rounded-md border border-[#7B1B28]/30 bg-white px-2.5 py-1 text-[10px] font-semibold text-[#7B1B28] hover:bg-rose-50 cursor-pointer"
                              >
                                Reject
                              </button>
                            </div>
                          </div>
                        ))
                      )}
                    </div>
                  </section>
                )}

                {(categoryFilter === "all" || categoryFilter === "barter") && (
                  <section
                    className={`rounded-xl border border-stone-200/90 bg-white p-3.5 shadow-[0_1px_2px_rgba(16,48,28,0.04)] flex flex-col ${
                      categoryFilter === "barter" ? "lg:col-span-2" : ""
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-stone-100">
                      <h2 className="text-sm font-bold text-[#14351F] flex items-center gap-1.5">
                        <Repeat
                          aria-hidden="true"
                          className="h-4 w-4 text-[#7B1B28]"
                        />
                        <span>
                          Barter Exchange Requests ({filteredOffers.length})
                        </span>
                      </h2>
                    </div>

                    <div className="mt-2.5 space-y-2.5">
                      {filteredOffers.length === 0 ? (
                        <div className="rounded-lg border border-dashed border-stone-200 bg-stone-50 p-5 text-center text-xs text-stone-500">
                          No barter exchange proposals match the current filter.
                        </div>
                      ) : (
                        filteredOffers.map((offer) => (
                          <ProposalCard
                            key={offer.id}
                            offer={offer}
                            direction="incoming"
                            isAdmin
                            onInspect={setInspectProposal}
                          />
                        ))
                      )}
                    </div>
                  </section>
                )}
              </div>
            )}

            {showSection("listings") && (
              <section className="rounded-xl border border-stone-200/90 bg-white p-3.5 sm:p-4 shadow-[0_1px_2px_rgba(16,48,28,0.04)] space-y-2.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h2 className="text-sm font-bold text-[#14351F]">
                      Marketplace Products ({filteredListings.length})
                    </h2>
                    <p className="text-[11px] text-stone-500">
                      Live &amp; pending E-Shop and Barter inventory
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-1">
                    {[
                      { id: "all", label: "All" },
                      { id: "sale", label: "Direct Sale" },
                      { id: "barter", label: "Sell or Barter" },
                      { id: "approved", label: "Approved" },
                      { id: "pending", label: "Pending" },
                    ].map((pt) => (
                      <button
                        key={pt.id}
                        type="button"
                        onClick={() => setProductTypeFilter(pt.id)}
                        className={`rounded-md px-2.5 py-1 text-[10px] font-semibold transition-colors cursor-pointer ${
                          productTypeFilter === pt.id
                            ? "bg-[#153D23] text-white"
                            : "bg-stone-100 text-stone-600 hover:bg-stone-200/70"
                        }`}
                      >
                        {pt.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="md:hidden space-y-2">
                  {listingsTableRows
                    .slice(
                      safeListingsPage * rowsPerPage,
                      safeListingsPage * rowsPerPage + rowsPerPage,
                    )
                    .map(({ _raw: item }) => (
                      <div
                        key={`m-${item.id}`}
                        className="rounded-lg border border-stone-200 bg-stone-50/60 p-2.5 space-y-2"
                      >
                        <div className="flex items-center gap-2.5">
                          <img
                            src={item.image}
                            alt={item.title}
                            className="h-10 w-10 rounded-lg object-cover border border-stone-200 shrink-0"
                          />
                          <div className="min-w-0 flex-1">
                            <p className="text-xs font-bold text-[#14351F] truncate">
                              {item.title}
                            </p>
                            <p className="text-[10px] text-stone-500 truncate">
                              {item.sellerName} · {item.tradeType}
                            </p>
                          </div>
                          <span className="text-xs font-bold text-[#7B1B28] tabular-nums shrink-0">
                            ₹{Number(item.price || 0).toLocaleString("en-IN")}
                          </span>
                        </div>
                        <div className="flex items-center justify-between gap-2">
                          <StatusPill status={item.status} />
                          <div className="flex items-center gap-1.5">
                            <button
                              type="button"
                              onClick={() => setInspectItem(item)}
                              className="rounded-md border border-stone-200 bg-white px-2.5 py-1 text-[10px] font-semibold text-stone-700 cursor-pointer"
                            >
                              Inspect
                            </button>
                            {item.status !== "approved" && (
                              <button
                                type="button"
                                onClick={() =>
                                  decideListingByAdmin(item.id, "approved")
                                }
                                className="rounded-md bg-[#153D23] px-2.5 py-1 text-[10px] font-semibold text-white cursor-pointer"
                              >
                                Approve
                              </button>
                            )}
                          </div>
                        </div>
                      </div>
                    ))}
                </div>

                <div className="hidden md:block">
                  {listingsTableRows.length === 0 ? (
                    <div className="rounded-lg border border-dashed border-stone-200 bg-stone-50 p-5 text-center text-xs text-stone-500">
                      No marketplace products match your filter.
                    </div>
                  ) : (
                    <CommonPaginationTable
                      dataResult={listingsTableRows}
                      page={safeListingsPage}
                      setPage={setListingsPage}
                      rowsPerPage={rowsPerPage}
                      count={listingsTableRows.length}
                      removeHeaders={["id", "_raw"]}
                      tableClass="w-full"
                      highlightRow={false}
                      populateTable={() => {}}
                      editableColumns={["Product Name", "Price", "Status"]}
                      renderInput={(row, _idx, header) => {
                        const item = row._raw;
                        if (header === "Product Name") {
                          return (
                            <div className="flex items-center gap-2.5 max-w-[260px]">
                              <img
                                src={item.image}
                                alt={item.title}
                                className="h-7 w-7 rounded-md object-cover border border-stone-200 shrink-0"
                              />
                              <span className="font-semibold text-[#14351F] truncate">
                                {item.title}
                              </span>
                            </div>
                          );
                        }
                        if (header === "Price") {
                          return (
                            <span className="font-bold text-[#7B1B28] tabular-nums">
                              ₹{Number(item.price || 0).toLocaleString("en-IN")}
                            </span>
                          );
                        }
                        if (header === "Status") {
                          return <StatusPill status={item.status} />;
                        }
                        return row[header];
                      }}
                      renderActions={(row) => {
                        const item = row._raw;
                        return (
                          <div className="inline-flex items-center gap-1.5">
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                setInspectItem(item);
                              }}
                              className="rounded-md border border-stone-200 bg-white px-2.5 py-1 text-[11px] font-semibold text-stone-700 hover:bg-stone-50 cursor-pointer"
                            >
                              Inspect
                            </button>
                            {item.status !== "approved" && (
                              <button
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  decideListingByAdmin(item.id, "approved");
                                }}
                                className="rounded-md bg-[#153D23] px-2.5 py-1 text-[11px] font-semibold text-white hover:bg-[#0F2C1B] cursor-pointer"
                              >
                                Approve
                              </button>
                            )}
                          </div>
                        );
                      }}
                    />
                  )}
                </div>
              </section>
            )}

            {(showSection("opd_therapy") ||
              showSection("stay_membership") ||
              showSection("event_doctor")) && (
              <section className="rounded-xl border border-stone-200/90 bg-white p-3.5 sm:p-4 shadow-[0_1px_2px_rgba(16,48,28,0.04)] space-y-2.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h2 className="text-sm font-bold text-[#14351F]">
                      Appointments, Therapies, Stays &amp; Doctor Events (
                      {filteredBookings.length})
                    </h2>
                    <p className="text-[11px] text-stone-500">
                      Complete ledger of member bookings, doctors &amp; event
                      registrations
                    </p>
                  </div>
                </div>

                <div className="md:hidden space-y-2">
                  {bookingsTableRows
                    .slice(
                      safeBookingsPage * rowsPerPage,
                      safeBookingsPage * rowsPerPage + rowsPerPage,
                    )
                    .map(({ _raw: booking }) => (
                      <div
                        key={`mb-${booking.id}`}
                        className="rounded-lg border border-stone-200 bg-stone-50/60 p-2.5 space-y-1.5"
                      >
                        <div className="flex items-start justify-between gap-2">
                          <div className="min-w-0">
                            <p className="text-xs font-bold text-[#14351F] truncate">
                              {booking.title}
                            </p>
                            <p className="text-[10px] text-amber-800 font-medium">
                              {booking.categoryLabel} · {booking.dateLabel}
                            </p>
                          </div>
                          <span className="text-xs font-bold text-[#7B1B28] tabular-nums shrink-0">
                            ₹
                            {Number(booking.amountPaid || 0).toLocaleString(
                              "en-IN",
                            )}
                          </span>
                        </div>
                        <div className="flex items-center justify-between gap-2 text-[11px] text-stone-600">
                          <span className="truncate">
                            {booking.personName || "Member"} ·{" "}
                            {booking.doctorName || "JYA Vaidya Team"}
                          </span>
                          <button
                            type="button"
                            onClick={() => setInspectBooking(booking)}
                            className="rounded-md border border-stone-200 bg-white px-2.5 py-1 text-[10px] font-semibold text-stone-700 shrink-0 cursor-pointer"
                          >
                            View
                          </button>
                        </div>
                      </div>
                    ))}
                </div>

                <div className="hidden md:block">
                  {bookingsTableRows.length === 0 ? (
                    <div className="rounded-lg border border-dashed border-stone-200 bg-stone-50 p-5 text-center text-xs text-stone-500">
                      No bookings or events match your filter.
                    </div>
                  ) : (
                    <CommonPaginationTable
                      dataResult={bookingsTableRows}
                      page={safeBookingsPage}
                      setPage={setBookingsPage}
                      rowsPerPage={rowsPerPage}
                      count={bookingsTableRows.length}
                      removeHeaders={["id", "_raw"]}
                      tableClass="w-full"
                      highlightRow={false}
                      populateTable={() => {}}
                      editableColumns={["Date & Time", "Category", "Fee"]}
                      renderInput={(row, _idx, header) => {
                        const booking = row._raw;
                        if (header === "Date & Time") {
                          return (
                            <span className="inline-flex items-center gap-1.5 text-stone-600">
                              <CalendarDays
                                aria-hidden="true"
                                className="h-3.5 w-3.5 text-[#2E6A3C] shrink-0"
                              />
                              <span>{booking.dateLabel}</span>
                            </span>
                          );
                        }
                        if (header === "Category") {
                          return (
                            <span className="inline-flex rounded-full bg-amber-50 border border-amber-200/70 px-2 py-0.5 text-[10px] font-semibold text-amber-800">
                              {booking.categoryLabel}
                            </span>
                          );
                        }
                        if (header === "Fee") {
                          return (
                            <span className="font-bold text-[#7B1B28] tabular-nums">
                              ₹
                              {Number(booking.amountPaid || 0).toLocaleString(
                                "en-IN",
                              )}
                            </span>
                          );
                        }
                        return row[header];
                      }}
                      renderActions={(row) => (
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setInspectBooking(row._raw);
                          }}
                          className="rounded-md border border-stone-200 bg-white px-2.5 py-1 text-[11px] font-semibold text-stone-700 hover:bg-stone-50 cursor-pointer"
                        >
                          View
                        </button>
                      )}
                    />
                  )}
                </div>
              </section>
            )}

            {categoryFilter === "reports" && (
              <section className="rounded-xl border border-stone-200/90 bg-white p-4 shadow-[0_1px_2px_rgba(16,48,28,0.04)] flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="text-sm font-bold text-[#14351F]">
                    Platform Revenue &amp; Operations Report
                  </h2>
                  <p className="text-xs text-stone-500">
                    Export segregated CSV report across E-Shop, Barter, OPD,
                    Therapies, Stays &amp; Memberships.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleExportCsv}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#153D23] px-4 py-2 text-xs font-semibold text-white hover:bg-[#0F2C1B] cursor-pointer"
                >
                  <Download aria-hidden="true" className="h-3.5 w-3.5" />
                  <span>Download CSV Report</span>
                </button>
              </section>
            )}

            {categoryFilter === "settings" && (
              <section className="rounded-xl border border-stone-200/90 bg-white p-4 shadow-[0_1px_2px_rgba(16,48,28,0.04)] space-y-3">
                <h2 className="text-sm font-bold text-[#14351F]">
                  Admin &amp; Marketplace Settings
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                  <div className="rounded-lg border border-stone-200 bg-stone-50/70 p-3 flex items-center justify-between gap-3">
                    <div>
                      <p className="font-semibold text-[#14351F]">
                        Require Admin Approval for New Listings
                      </p>
                      <p className="text-[11px] text-stone-500">
                        New Sell or Barter items stay pending until verified.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setAdminApprovalRequired((v) => !v)}
                      className={`rounded-md px-3 py-1.5 text-[11px] font-semibold cursor-pointer ${
                        adminApprovalRequired
                          ? "bg-[#153D23] text-white"
                          : "bg-white border border-stone-200 text-stone-600"
                      }`}
                    >
                      {adminApprovalRequired ? "Enabled" : "Disabled"}
                    </button>
                  </div>
                  <div className="rounded-lg border border-stone-200 bg-stone-50/70 p-3 flex items-center justify-between gap-3">
                    <div>
                      <p className="font-semibold text-[#14351F]">
                        Escrow Protection for Barter Balance
                      </p>
                      <p className="text-[11px] text-stone-500">
                        Hold remaining online balance in escrow until swap
                        handover.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setEscrowEnabled((v) => !v)}
                      className={`rounded-md px-3 py-1.5 text-[11px] font-semibold cursor-pointer ${
                        escrowEnabled
                          ? "bg-[#153D23] text-white"
                          : "bg-white border border-stone-200 text-stone-600"
                      }`}
                    >
                      {escrowEnabled ? "Enabled" : "Disabled"}
                    </button>
                  </div>
                </div>
              </section>
            )}

            {showSection("users") && (
              <section className="rounded-xl border border-stone-200/90 bg-white p-3.5 sm:p-4 shadow-[0_1px_2px_rgba(16,48,28,0.04)] space-y-2.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h2 className="text-sm font-bold text-[#14351F]">
                      All Platform Users, Members &amp; Doctors (
                      {filteredWholeUsers.length})
                    </h2>
                    <p className="text-[11px] text-stone-500">
                      Complete directory across E-Shop, Barter, OPD, Therapies,
                      Stays &amp; Memberships
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-1">
                    {[
                      { id: "all", label: "All" },
                      { id: "members", label: "Members" },
                      { id: "doctors", label: "Doctors" },
                      { id: "admins", label: "Admins" },
                    ].map((rf) => (
                      <button
                        key={rf.id}
                        type="button"
                        onClick={() => setUserRoleFilter(rf.id)}
                        className={`rounded-md px-2.5 py-1 text-[10px] font-semibold transition-colors cursor-pointer ${
                          userRoleFilter === rf.id
                            ? "bg-[#153D23] text-white"
                            : "bg-stone-100 text-stone-600 hover:bg-stone-200/70"
                        }`}
                      >
                        {rf.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="md:hidden space-y-2">
                  {usersTableRows
                    .slice(
                      safeUsersPage * rowsPerPage,
                      safeUsersPage * rowsPerPage + rowsPerPage,
                    )
                    .map(({ _raw: usr }) => (
                      <div
                        key={`mu-${usr.id}`}
                        className="rounded-lg border border-stone-200 bg-stone-50/70 p-2.5 space-y-1.5 text-xs"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <div className="flex items-center gap-2 min-w-0">
                            <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#153D23] text-white shrink-0">
                              <User
                                aria-hidden="true"
                                className="h-3.5 w-3.5"
                              />
                            </span>
                            <div className="min-w-0">
                              <p className="font-semibold text-[#14351F] truncate">
                                {usr.name}
                              </p>
                              <p className="text-[10px] text-stone-500 truncate">
                                {usr.city} · {usr.email}
                              </p>
                            </div>
                          </div>
                          <span className="rounded-full bg-emerald-50 border border-emerald-200/70 px-2 py-0.5 text-[10px] font-bold uppercase text-[#153D23] shrink-0">
                            {usr.role}
                          </span>
                        </div>
                        <div className="flex items-center justify-between gap-2 text-[11px] text-stone-600 pt-1">
                          <span>
                            {usr.listings.length} items ·{" "}
                            {usr.bookings.length + usr.orders.length} bookings ·
                            ₹{usr.totalSpent.toLocaleString("en-IN")}
                          </span>
                          <button
                            type="button"
                            onClick={() => setInspectUser(usr)}
                            className="rounded-md border border-stone-200 bg-white px-2.5 py-1 text-[10px] font-semibold text-stone-700 cursor-pointer"
                          >
                            View
                          </button>
                        </div>
                      </div>
                    ))}
                </div>

                <div className="hidden md:block">
                  {usersTableRows.length === 0 ? (
                    <div className="rounded-lg border border-dashed border-stone-200 bg-stone-50 p-5 text-center text-xs text-stone-500">
                      No users match the current filter.
                    </div>
                  ) : (
                    <CommonPaginationTable
                      dataResult={usersTableRows}
                      page={safeUsersPage}
                      setPage={setUsersPage}
                      rowsPerPage={rowsPerPage}
                      count={usersTableRows.length}
                      removeHeaders={["id", "_raw"]}
                      tableClass="w-full"
                      highlightRow={false}
                      populateTable={() => {}}
                      editableColumns={["User", "Role", "Total Spend"]}
                      renderInput={(row, _idx, header) => {
                        const usr = row._raw;
                        if (header === "User") {
                          return (
                            <div className="flex items-center gap-2.5 max-w-[240px]">
                              <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#153D23] text-white shrink-0">
                                <User
                                  aria-hidden="true"
                                  className="h-3.5 w-3.5"
                                />
                              </span>
                              <div className="min-w-0">
                                <p className="font-semibold text-[#14351F] truncate">
                                  {usr.name}
                                </p>
                                <p className="text-[10px] text-stone-500 truncate">
                                  {usr.email}
                                </p>
                              </div>
                            </div>
                          );
                        }
                        if (header === "Role") {
                          return (
                            <span
                              className={`inline-flex rounded-full px-2 py-0.5 text-[10px] font-bold uppercase ${
                                usr.role === "super_admin" ||
                                usr.role === "admin"
                                  ? "bg-rose-50 text-[#7B1B28] border border-rose-200"
                                  : usr.role === "doctor"
                                    ? "bg-amber-50 text-amber-800 border border-amber-200"
                                    : "bg-emerald-50 text-[#153D23] border border-emerald-200"
                              }`}
                            >
                              {usr.role}
                            </span>
                          );
                        }
                        if (header === "Total Spend") {
                          return (
                            <span className="font-bold text-[#7B1B28] tabular-nums">
                              ₹{usr.totalSpent.toLocaleString("en-IN")}
                            </span>
                          );
                        }
                        return row[header];
                      }}
                      renderActions={(row) => (
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setInspectUser(row._raw);
                          }}
                          className="rounded-md border border-stone-200 bg-white px-2.5 py-1 text-[11px] font-semibold text-stone-700 hover:bg-stone-50 cursor-pointer"
                        >
                          View Details
                        </button>
                      )}
                    />
                  )}
                </div>
              </section>
            )}

            {showSection("orders") && (
              <section className="rounded-xl border border-stone-200/90 bg-white p-3.5 shadow-[0_1px_2px_rgba(16,48,28,0.04)] flex flex-col">
                <div className="flex items-center justify-between pb-2.5 border-b border-stone-100">
                  <h2 className="text-sm font-bold text-[#14351F]">
                    All Platform E-Shop Orders ({filteredOrders.length})
                  </h2>
                </div>
                <div className="mt-2.5 space-y-2">
                  {filteredOrders.length === 0 ? (
                    <div className="rounded-lg border border-dashed border-stone-200 bg-stone-50 p-5 text-center text-xs text-stone-500">
                      No E-Shop orders placed yet.
                    </div>
                  ) : (
                    filteredOrders.map((ord) => (
                      <div
                        key={ord.id}
                        className="rounded-lg border border-stone-200/80 bg-stone-50/70 p-2.5 flex items-center justify-between gap-2.5 text-xs"
                      >
                        <div className="min-w-0">
                          <p className="font-semibold text-[#14351F] truncate">
                            {ord.id} · {ord.customerName}
                          </p>
                          <p className="text-[11px] text-stone-500 truncate">
                            {ord.city} ({ord.pinCode}) · {ord.paymentMethod}
                          </p>
                        </div>
                        <div className="text-right space-y-1 shrink-0">
                          <p className="font-bold text-[#7B1B28] tabular-nums">
                            ₹{Number(ord.total || 0).toLocaleString("en-IN")}
                          </p>
                          <StatusPill status={ord.status || "confirmed"} />
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </section>
            )}

            {categoryFilter === "all" && (
              <section className="rounded-xl border border-stone-200/90 bg-white p-3.5 shadow-[0_1px_2px_rgba(16,48,28,0.04)] space-y-2.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h2 className="text-sm font-bold text-[#14351F]">
                    Recent Product &amp; Verification Photos
                  </h2>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-2.5">
                  {allListings.slice(0, 6).map((item) => (
                    <button
                      key={`gallery-${item.id}`}
                      type="button"
                      onClick={() => setInspectItem(item)}
                      className="group rounded-lg border border-stone-200/80 bg-stone-50/60 p-1.5 text-left hover:border-[#7B1B28]/40 transition-all cursor-pointer"
                    >
                      <div className="aspect-[4/3] w-full overflow-hidden rounded-md bg-white mb-1.5">
                        <img
                          src={item.image}
                          alt={item.title}
                          className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                      </div>
                      <p className="text-[11px] font-semibold text-[#14351F] truncate">
                        {item.title}
                      </p>
                      <p className="text-[10px] text-stone-500 truncate tabular-nums">
                        ₹{Number(item.price || 0).toLocaleString("en-IN")} ·{" "}
                        {item.status}
                      </p>
                    </button>
                  ))}
                </div>
              </section>
            )}
          </div>
        </div>
      </div>

      <ListingEditorModal
        key={
          editingListing?.id ||
          (editorOpen ? "new-listing" : "closed-admin-listing")
        }
        open={editorOpen}
        editingItem={editingListing}
        currentUser={currentUser}
        onClose={() => {
          setEditorOpen(false);
          setEditingListing(null);
        }}
        onSubmitListing={submitListing}
        onResubmitListing={resubmitListing}
        notify={notify}
      />

      <InspectListingModal
        item={inspectItem}
        currentUser={currentUser}
        isVerifierAdmin
        onClose={() => setInspectItem(null)}
        onOpenRejectModal={(target) => {
          setInspectItem(null);
          setRejectItem(target);
        }}
        onApproveListing={(id) => {
          decideListingByAdmin(id, "approved");
          setInspectItem(null);
        }}
        onBuyNow={() => navigate(`/v4/e-shop/${inspectItem?.id}`)}
        onProposeBarter={() => navigate(`/v4/e-shop/${inspectItem?.id}`)}
      />

      <RejectListingModal
        key={rejectItem?.id || "closed-admin-reject"}
        targetItem={rejectItem}
        onClose={() => setRejectItem(null)}
        onConfirmReject={decideListingByAdmin}
      />

      <ProposalDetailModal
        offer={inspectProposal}
        onClose={() => setInspectProposal(null)}
      />

      <BookingDetailModal
        booking={inspectBooking}
        onClose={() => setInspectBooking(null)}
      />

      {inspectUser && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs"
          onClick={() => setInspectUser(null)}
        >
          <div
            className="w-full max-w-lg rounded-2xl border border-stone-200 bg-white p-5 shadow-2xl space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3 border-b border-stone-100 pb-3">
              <div className="flex items-center gap-3 min-w-0">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#153D23] text-white shrink-0">
                  <User aria-hidden="true" className="h-5 w-5" />
                </span>
                <div className="min-w-0">
                  <h3 className="font-serif text-base font-bold text-[#14351F] truncate">
                    {inspectUser.name}
                  </h3>
                  <p className="text-xs text-stone-500 truncate">
                    {inspectUser.email} · {inspectUser.phone} ·{" "}
                    {inspectUser.city}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setInspectUser(null)}
                aria-label="Close user details"
                className="rounded-lg border border-stone-200 p-1.5 text-stone-500 hover:bg-stone-50 cursor-pointer"
              >
                <X aria-hidden="true" className="h-4 w-4" />
              </button>
            </div>

            <div className="grid grid-cols-4 gap-2 text-center">
              <div className="rounded-lg bg-stone-50 p-2 border border-stone-200/70">
                <p className="text-[10px] text-stone-500 font-semibold">
                  Products
                </p>
                <p className="text-sm font-bold text-[#14351F] tabular-nums">
                  {inspectUser.listings.length}
                </p>
              </div>
              <div className="rounded-lg bg-stone-50 p-2 border border-stone-200/70">
                <p className="text-[10px] text-stone-500 font-semibold">
                  Barter
                </p>
                <p className="text-sm font-bold text-[#14351F] tabular-nums">
                  {inspectUser.offers.length}
                </p>
              </div>
              <div className="rounded-lg bg-stone-50 p-2 border border-stone-200/70">
                <p className="text-[10px] text-stone-500 font-semibold">
                  Bookings
                </p>
                <p className="text-sm font-bold text-[#14351F] tabular-nums">
                  {inspectUser.bookings.length + inspectUser.orders.length}
                </p>
              </div>
              <div className="rounded-lg bg-rose-50 p-2 border border-rose-200/70">
                <p className="text-[10px] text-[#7B1B28] font-semibold">
                  Total Spend
                </p>
                <p className="text-sm font-bold text-[#7B1B28] tabular-nums">
                  ₹{inspectUser.totalSpent.toLocaleString("en-IN")}
                </p>
              </div>
            </div>

            {inspectUser.bookings.length > 0 && (
              <div className="space-y-1.5">
                <p className="text-xs font-bold text-[#14351F]">
                  Appointments, Therapies, Stays &amp; Memberships
                </p>
                <div className="space-y-1.5">
                  {inspectUser.bookings.map((b) => (
                    <div
                      key={b.id}
                      className="rounded-lg border border-stone-200 bg-stone-50/70 px-3 py-2 flex items-center justify-between gap-2 text-xs"
                    >
                      <div className="min-w-0">
                        <p className="font-semibold text-[#14351F] truncate">
                          {b.title}
                        </p>
                        <p className="text-[10px] text-stone-500">
                          {b.categoryLabel} · {b.dateLabel}
                        </p>
                      </div>
                      <span className="font-bold text-[#7B1B28] tabular-nums shrink-0">
                        ₹{Number(b.amountPaid || 0).toLocaleString("en-IN")}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {inspectUser.listings.length > 0 && (
              <div className="space-y-1.5">
                <p className="text-xs font-bold text-[#14351F]">
                  Listed Products ({inspectUser.listings.length})
                </p>
                <div className="space-y-1.5">
                  {inspectUser.listings.slice(0, 4).map((l) => (
                    <div
                      key={l.id}
                      className="rounded-lg border border-stone-200 bg-stone-50/70 px-3 py-2 flex items-center justify-between gap-2 text-xs"
                    >
                      <span className="font-semibold text-[#14351F] truncate">
                        {l.title}
                      </span>
                      <span className="font-bold text-[#7B1B28] tabular-nums shrink-0">
                        ₹{Number(l.price || 0).toLocaleString("en-IN")}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </main>
  );
}
