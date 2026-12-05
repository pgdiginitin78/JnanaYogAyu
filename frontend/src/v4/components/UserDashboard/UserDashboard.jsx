import {
  ArrowLeft,
  BadgeCheck,
  BedDouble,
  CalendarDays,
  HeartPulse,
  LayoutDashboard,
  LogOut,
  Menu,
  Package,
  Pencil,
  Plus,
  Repeat,
  Search,
  Settings,
  ShoppingBag,
  Sparkles,
  User,
  X,
} from "lucide-react";
import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import CommonPaginationTable from "../../../components/common/table/CommonPaginationTable";
import {
  BookingDetailModal,
  ProposalCard,
  ProposalDetailModal,
  StatusPill,
} from "../Dashboard/DashboardShared";
import { matchesStatusFilter } from "../Dashboard/dashboardUtils";
import {
  BarterBalancePaymentModal,
  ListingEditorModal,
} from "../EShop/MarketplaceModals";

export default function UserDashboard({ store, v4Bookings }) {
  const navigate = useNavigate();
  const {
    state,
    currentUser,
    toastMessage,
    notify,
    switchRoleQuick,
    submitListing,
    resubmitListing,
    decideBarterOffer,
    completeBarterSettlement,
  } = store;

  const [categoryFilter, setCategoryFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [escrowAlerts, setEscrowAlerts] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [listingsPage, setListingsPage] = useState(0);
  const [bookingsPage, setBookingsPage] = useState(0);

  const [editorOpen, setEditorOpen] = useState(false);
  const [editingListing, setEditingListing] = useState(null);
  const [settlingCtx, setSettlingCtx] = useState(null);
  const [inspectProposal, setInspectProposal] = useState(null);
  const [inspectBooking, setInspectBooking] = useState(null);

  const mySubmittedListings = useMemo(
    () => state.listings.filter((item) => item.ownerId === currentUser.id),
    [currentUser.id, state.listings],
  );
  const myIncomingOffers = useMemo(
    () => state.barterOffers.filter((o) => o.targetOwnerId === currentUser.id),
    [currentUser.id, state.barterOffers],
  );
  const mySentOffers = useMemo(
    () => state.barterOffers.filter((o) => o.proposerUserId === currentUser.id),
    [currentUser.id, state.barterOffers],
  );
  const myOrders = useMemo(() => state.orders || [], [state.orders]);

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

  const q = searchQuery.trim().toLowerCase();

  const filteredListings = useMemo(
    () =>
      mySubmittedListings.filter((item) => {
        if (!matchesStatusFilter(item.status, statusFilter)) return false;
        if (!q) return true;
        return (
          item.title?.toLowerCase().includes(q) ||
          item.category?.toLowerCase().includes(q)
        );
      }),
    [mySubmittedListings, statusFilter, q],
  );

  const filteredIncoming = useMemo(
    () =>
      myIncomingOffers.filter((o) => {
        if (!matchesStatusFilter(o.status, statusFilter)) return false;
        if (!q) return true;
        return (
          o.listingTitle?.toLowerCase().includes(q) ||
          o.offeredItem?.toLowerCase().includes(q) ||
          o.proposerName?.toLowerCase().includes(q)
        );
      }),
    [myIncomingOffers, statusFilter, q],
  );

  const filteredSent = useMemo(
    () =>
      mySentOffers.filter((o) => {
        if (!matchesStatusFilter(o.status, statusFilter)) return false;
        if (!q) return true;
        return (
          o.listingTitle?.toLowerCase().includes(q) ||
          o.offeredItem?.toLowerCase().includes(q) ||
          o.targetOwnerName?.toLowerCase().includes(q)
        );
      }),
    [mySentOffers, statusFilter, q],
  );

  const filteredOrders = useMemo(
    () =>
      myOrders.filter((ord) => {
        if (!matchesStatusFilter(ord.status, statusFilter)) return false;
        if (!q) return true;
        return (
          ord.id?.toLowerCase().includes(q) ||
          ord.customerName?.toLowerCase().includes(q)
        );
      }),
    [myOrders, statusFilter, q],
  );

  const filteredBookings = useMemo(
    () =>
      v4Bookings.filter((b) => {
        if (b.category === "event_doctor") return false;
        if (categoryFilter === "opd_therapy") {
          if (b.category !== "opd" && b.category !== "therapy") return false;
        } else if (categoryFilter === "stay" && b.category !== "stay") {
          return false;
        } else if (
          categoryFilter === "membership" &&
          b.category !== "membership"
        ) {
          return false;
        }
        if (!matchesStatusFilter(b.status, statusFilter)) return false;
        if (!q) return true;
        return (
          b.title?.toLowerCase().includes(q) ||
          b.doctorName?.toLowerCase().includes(q) ||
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
        Product: item.title,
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
        Date: booking.dateLabel,
        Service: booking.title,
        Category: booking.categoryLabel,
        "Doctor / Host": booking.doctorName,
        Fee: `₹${Number(booking.amountPaid || 0).toLocaleString("en-IN")}`,
      })),
    [filteredBookings],
  );

  const safeListingsPage =
    listingsPage * rowsPerPage >= listingsTableRows.length ? 0 : listingsPage;
  const safeBookingsPage =
    bookingsPage * rowsPerPage >= bookingsTableRows.length ? 0 : bookingsPage;

  const sidebarItems = [
    { id: "all", label: "Dashboard", Icon: LayoutDashboard },
    {
      id: "barter",
      label: "Barter Exchanges",
      count: myIncomingOffers.length + mySentOffers.length,
      Icon: Repeat,
    },
    {
      id: "orders",
      label: "E-Shop Orders",
      count: myOrders.length,
      Icon: ShoppingBag,
    },
    {
      id: "listings",
      label: "My Listed Products",
      count: mySubmittedListings.length,
      Icon: Package,
    },
    {
      id: "opd_therapy",
      label: "OPD & Therapy",
      count: opdBookings.length + therapyBookings.length,
      Icon: HeartPulse,
    },
    {
      id: "stay",
      label: "Wellness Stays",
      count: stayBookings.length,
      Icon: BedDouble,
    },
    {
      id: "membership",
      label: "Membership",
      count: membershipBookings.length,
      Icon: BadgeCheck,
    },
    { id: "settings", label: "Settings", Icon: Settings },
  ];

  const activeNavLabel =
    sidebarItems.find((i) => i.id === categoryFilter)?.label || "Dashboard";
  const showSection = (id) => categoryFilter === "all" || categoryFilter === id;

  const handleSelectNav = (id) => {
    setCategoryFilter(id);
    setMobileMenuOpen(false);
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
                User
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
            aria-label="Member Navigation"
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
                  Community Member
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-1.5">
              <button
                type="button"
                onClick={() => switchRoleQuick("admin")}
                className="rounded-lg border border-[#C9A45C]/40 bg-[#C9A45C]/15 px-2 py-1.5 text-[10px] font-semibold text-[#FAF5E8] hover:bg-[#C9A45C]/25 cursor-pointer"
              >
                Admin View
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
                  aria-label="Open member menu"
                  className="lg:hidden inline-flex h-8 w-8 items-center justify-center rounded-lg border border-stone-200 bg-stone-50 text-[#14351F] cursor-pointer"
                >
                  <Menu aria-hidden="true" className="h-4 w-4" />
                </button>
                <span className="text-[#153D23]">Member</span>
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
                  placeholder="Search your products, exchanges, doctors..."
                  aria-label="Search user dashboard"
                  className="w-full h-8 rounded-lg border border-stone-200 bg-stone-50/80 pl-8 pr-3 text-xs text-stone-900 placeholder:text-stone-400 focus:border-[#153D23] focus:bg-white focus:outline-none"
                />
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => switchRoleQuick("admin")}
                  className="lg:hidden rounded-lg border border-stone-200 bg-stone-50 px-2.5 h-8 text-[11px] font-semibold text-[#14351F] cursor-pointer"
                >
                  Admin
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
                  Welcome Back, {currentUser.name}
                </h1>
                <p className="text-[11px] sm:text-xs text-stone-600 line-clamp-1">
                  Track your E-Shop orders, barter exchanges, listed products,
                  OPD appointments, therapies, stays &amp; membership.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              {[
                { id: "all", label: "All Status" },
                { id: "active", label: "Active / Approved" },
                { id: "pending", label: "Pending" },
                { id: "rejected", label: "Declined / Edit" },
              ].map((st) => (
                <button
                  key={st.id}
                  type="button"
                  onClick={() => setStatusFilter(st.id)}
                  className={`rounded-md px-2.5 py-1 text-[10px] font-semibold transition-colors cursor-pointer ${
                    statusFilter === st.id
                      ? "bg-[#7B1B28] text-white"
                      : "bg-white border border-stone-200 text-stone-600 hover:bg-stone-50"
                  }`}
                >
                  {st.label}
                </button>
              ))}
            </div>

            {categoryFilter === "all" && (
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
                {[
                  {
                    id: "barter",
                    title: "Barter Exchanges",
                    count: myIncomingOffers.length + mySentOffers.length,
                    sub: `${myIncomingOffers.length} incoming · ${mySentOffers.length} sent`,
                    Icon: Repeat,
                  },
                  {
                    id: "orders",
                    title: "E-Shop Orders",
                    count: myOrders.length,
                    sub: "Direct purchases",
                    Icon: ShoppingBag,
                  },
                  {
                    id: "listings",
                    title: "My Listed Products",
                    count: mySubmittedListings.length,
                    sub: "Sell or barter items",
                    Icon: Package,
                  },
                  {
                    id: "opd_therapy",
                    title: "OPD, Therapy & Stays",
                    count:
                      opdBookings.length +
                      therapyBookings.length +
                      stayBookings.length +
                      membershipBookings.length,
                    sub: "Appointments & passes",
                    Icon: Sparkles,
                  },
                ].map((card) => {
                  const Icon = card.Icon;
                  return (
                    <button
                      key={card.id}
                      type="button"
                      onClick={() => setCategoryFilter(card.id)}
                      className="rounded-xl border border-stone-200/90 bg-white p-3.5 text-left hover:border-[#153D23]/40 transition-all shadow-[0_1px_2px_rgba(16,48,28,0.04)] cursor-pointer"
                    >
                      <div className="flex items-center justify-between">
                        <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-emerald-50 text-[#153D23]">
                          <Icon aria-hidden="true" className="h-3.5 w-3.5" />
                        </span>
                        <span className="text-lg sm:text-xl font-bold text-[#14351F] tabular-nums">
                          {card.count}
                        </span>
                      </div>
                      <p className="text-xs font-bold text-[#14351F] mt-2">
                        {card.title}
                      </p>
                      <p className="text-[10px] text-stone-500">{card.sub}</p>
                    </button>
                  );
                })}
              </div>
            )}

            {showSection("barter") && (
              <section className="rounded-xl border border-stone-200/90 bg-white p-3.5 shadow-[0_1px_2px_rgba(16,48,28,0.04)] space-y-2.5">
                <h2 className="text-sm font-bold text-[#14351F] flex items-center gap-1.5">
                  <Repeat
                    aria-hidden="true"
                    className="h-4 w-4 text-[#7B1B28]"
                  />
                  <span>
                    My Barter Exchanges (
                    {filteredIncoming.length + filteredSent.length})
                  </span>
                </h2>
                {filteredIncoming.length + filteredSent.length === 0 ? (
                  <div className="rounded-lg border border-dashed border-stone-200 bg-stone-50 p-5 text-center text-xs text-stone-500">
                    No barter exchange proposals match the current filter.
                  </div>
                ) : (
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-2.5">
                    {filteredIncoming.map((offer) => (
                      <ProposalCard
                        key={offer.id}
                        offer={offer}
                        direction="incoming"
                        onInspect={setInspectProposal}
                        onAccept={(id) => decideBarterOffer(id, "accepted")}
                        onDecline={(id) => decideBarterOffer(id, "declined")}
                        onSettle={setSettlingCtx}
                      />
                    ))}
                    {filteredSent.map((offer) => (
                      <ProposalCard
                        key={offer.id}
                        offer={offer}
                        direction="sent"
                        onInspect={setInspectProposal}
                        onSettle={setSettlingCtx}
                      />
                    ))}
                  </div>
                )}
              </section>
            )}

            {showSection("listings") && (
              <section className="rounded-xl border border-stone-200/90 bg-white p-3.5 sm:p-4 shadow-[0_1px_2px_rgba(16,48,28,0.04)] space-y-2.5">
                <h2 className="text-sm font-bold text-[#14351F]">
                  My Listed Products ({filteredListings.length})
                </h2>

                <div className="md:hidden space-y-2">
                  {listingsTableRows
                    .slice(
                      safeListingsPage * rowsPerPage,
                      safeListingsPage * rowsPerPage + rowsPerPage,
                    )
                    .map(({ _raw: item }) => (
                      <div
                        key={`mu-${item.id}`}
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
                            <p className="text-[10px] text-stone-500">
                              {item.tradeType}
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
                              onClick={() => navigate(`/v4/e-shop/${item.id}`)}
                              className="rounded-md border border-stone-200 bg-white px-2.5 py-1 text-[10px] font-semibold text-stone-700 cursor-pointer"
                            >
                              View
                            </button>
                            {item.status === "rejected" && (
                              <button
                                type="button"
                                onClick={() => {
                                  setEditingListing(item);
                                  setEditorOpen(true);
                                }}
                                className="inline-flex items-center gap-1 rounded-md bg-[#7B1B28] px-2.5 py-1 text-[10px] font-semibold text-white cursor-pointer"
                              >
                                <Pencil
                                  aria-hidden="true"
                                  className="h-3 w-3"
                                />
                                <span>Edit</span>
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
                      No listed products match your filter.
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
                      editableColumns={["Product", "Price", "Status"]}
                      renderInput={(row, _idx, header) => {
                        const item = row._raw;
                        if (header === "Product") {
                          return (
                            <div className="flex items-center gap-2.5 max-w-[280px]">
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
                                navigate(`/v4/e-shop/${item.id}`);
                              }}
                              className="rounded-md border border-stone-200 bg-white px-2.5 py-1 text-[11px] font-semibold text-stone-700 hover:bg-stone-50 cursor-pointer"
                            >
                              View
                            </button>
                            {item.status === "rejected" && (
                              <button
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  setEditingListing(item);
                                  setEditorOpen(true);
                                }}
                                className="inline-flex items-center gap-1 rounded-md bg-[#7B1B28] px-2.5 py-1 text-[11px] font-semibold text-white cursor-pointer"
                              >
                                <Pencil
                                  aria-hidden="true"
                                  className="h-3 w-3"
                                />
                                <span>Edit</span>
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
              showSection("stay") ||
              showSection("membership")) && (
              <section className="rounded-xl border border-stone-200/90 bg-white p-3.5 sm:p-4 shadow-[0_1px_2px_rgba(16,48,28,0.04)] space-y-2.5">
                <h2 className="text-sm font-bold text-[#14351F]">
                  My OPD, Therapies, Stays &amp; Membership (
                  {filteredBookings.length})
                </h2>

                <div className="md:hidden space-y-2">
                  {bookingsTableRows
                    .slice(
                      safeBookingsPage * rowsPerPage,
                      safeBookingsPage * rowsPerPage + rowsPerPage,
                    )
                    .map(({ _raw: booking }) => (
                      <div
                        key={`mub-${booking.id}`}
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
                          <span className="truncate">{booking.doctorName}</span>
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
                      No bookings match your filter.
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
                      editableColumns={["Date", "Category", "Fee"]}
                      renderInput={(row, _idx, header) => {
                        const booking = row._raw;
                        if (header === "Date") {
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

            {showSection("orders") && (
              <section className="rounded-xl border border-stone-200/90 bg-white p-3.5 shadow-[0_1px_2px_rgba(16,48,28,0.04)] space-y-2.5">
                <h2 className="text-sm font-bold text-[#14351F]">
                  My E-Shop Orders ({filteredOrders.length})
                </h2>
                {filteredOrders.length === 0 ? (
                  <div className="rounded-lg border border-dashed border-stone-200 bg-stone-50 p-5 text-center text-xs text-stone-500">
                    No E-Shop orders placed yet.
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                    {filteredOrders.map((ord) => (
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
                    ))}
                  </div>
                )}
              </section>
            )}

            {categoryFilter === "settings" && (
              <section className="rounded-xl border border-stone-200/90 bg-white p-4 shadow-[0_1px_2px_rgba(16,48,28,0.04)] space-y-3">
                <h2 className="text-sm font-bold text-[#14351F]">
                  Member Preferences
                </h2>
                <div className="rounded-lg border border-stone-200 bg-stone-50/70 p-3 flex items-center justify-between gap-3 text-xs">
                  <div>
                    <p className="font-semibold text-[#14351F]">
                      Escrow &amp; Barter Proposal Notifications
                    </p>
                    <p className="text-[11px] text-stone-500">
                      Notify me immediately when a member sends or accepts an
                      exchange offer.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setEscrowAlerts((v) => !v)}
                    className={`rounded-md px-3 py-1.5 text-[11px] font-semibold cursor-pointer ${
                      escrowAlerts
                        ? "bg-[#153D23] text-white"
                        : "bg-white border border-stone-200 text-stone-600"
                    }`}
                  >
                    {escrowAlerts ? "Enabled" : "Disabled"}
                  </button>
                </div>
              </section>
            )}
          </div>
        </div>
      </div>

      <ListingEditorModal
        key={
          editingListing?.id ||
          (editorOpen ? "new-listing" : "closed-user-listing")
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

      <BarterBalancePaymentModal
        key={settlingCtx?.offer?.id || "closed-user-settle"}
        offer={settlingCtx?.offer || null}
        roleMode={settlingCtx?.roleMode || "seller"}
        onClose={() => setSettlingCtx(null)}
        onConfirmPayment={(offerId, payload) => {
          completeBarterSettlement(offerId, payload);
        }}
      />

      <ProposalDetailModal
        offer={inspectProposal}
        onClose={() => setInspectProposal(null)}
      />

      <BookingDetailModal
        booking={inspectBooking}
        onClose={() => setInspectBooking(null)}
      />
    </main>
  );
}
