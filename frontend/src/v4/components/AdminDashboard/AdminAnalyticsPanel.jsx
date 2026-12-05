import { useMemo, useState } from "react";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  LabelList,
  Pie,
  PieChart,
  RadialBar,
  RadialBarChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import {
  ArrowUpRight,
  IndianRupee,
  Stethoscope,
  TrendingUp,
  Users,
} from "lucide-react";

const STREAM_COLORS = {
  eshop: "#153D23",
  barter: "#7B1B28",
  opd: "#2E6A3C",
  therapy: "#C9A45C",
  stay: "#4F843F",
  membership: "#8E4A2F",
};

const STREAM_DOT_CLASSES = {
  eshop: "bg-[#153D23]",
  barter: "bg-[#7B1B28]",
  opd: "bg-[#2E6A3C]",
  therapy: "bg-[#C9A45C]",
  stay: "bg-[#4F843F]",
  membership: "bg-[#8E4A2F]",
};

const STREAM_BAR_CLASSES = {
  eshop: "bg-[#153D23]",
  barter: "bg-[#7B1B28]",
  opd: "bg-[#2E6A3C]",
  therapy: "bg-[#C9A45C]",
  stay: "bg-[#4F843F]",
  membership: "bg-[#8E4A2F]",
};

function getWidthClass(pct) {
  if (pct >= 85) return "w-full";
  if (pct >= 68) return "w-4/5";
  if (pct >= 52) return "w-3/5";
  if (pct >= 35) return "w-2/5";
  if (pct >= 18) return "w-1/4";
  if (pct >= 8) return "w-1/6";
  return "w-1/12";
}

const SPARK_INCOME = [
  { v: 18 },
  { v: 26 },
  { v: 22 },
  { v: 35 },
  { v: 31 },
  { v: 49 },
];
const SPARK_TOP = [
  { v: 12 },
  { v: 15 },
  { v: 19 },
  { v: 17 },
  { v: 28 },
  { v: 31 },
];
const SPARK_USERS = [
  { v: 1 },
  { v: 2 },
  { v: 2 },
  { v: 3 },
  { v: 3 },
  { v: 4 },
];
const SPARK_DOCS = [{ v: 1 }, { v: 1 }, { v: 2 }, { v: 1 }, { v: 2 }, { v: 3 }];

function matchesDateRange(dateStr, period) {
  if (period === "all" || !dateStr) return true;
  const target = new Date(dateStr);
  if (Number.isNaN(target.getTime())) return true;
  const now = new Date("2026-12-05T23:59:59");
  const diffDays = (now.getTime() - target.getTime()) / (1000 * 60 * 60 * 24);
  if (period === "7d") return diffDays <= 7;
  if (period === "30d") return diffDays <= 30;
  return true;
}

function CustomCurrencyTooltip({ active, payload }) {
  if (!active || !payload?.length) return null;
  const row = payload[0]?.payload;
  return (
    <div className="rounded-lg border border-stone-200 bg-white/95 backdrop-blur-sm px-2.5 py-1.5 shadow-md text-[11px]">
      <p className="font-semibold text-[#14351F]">{row.name || row.day}</p>
      <p className="font-bold text-[#7B1B28] tabular-nums">
        ₹{Number(row.amount ?? row.revenue ?? 0).toLocaleString("en-IN")}
      </p>
      {typeof row.count === "number" && (
        <p className="text-[10px] text-stone-500">
          {row.count} {row.count === 1 ? "transaction" : "transactions"}
        </p>
      )}
      {typeof row.wellness === "number" && (
        <p className="text-[10px] text-[#2E6A3C] tabular-nums">
          Wellness: ₹{Number(row.wellness).toLocaleString("en-IN")} · E-Shop: ₹
          {Number(row.eshop || 0).toLocaleString("en-IN")}
        </p>
      )}
    </div>
  );
}

function MiniSparkline({ data, color, gradId }) {
  return (
    <div className="h-9 w-16 shrink-0">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart
          data={data}
          margin={{ top: 2, right: 2, left: 2, bottom: 2 }}
        >
          <defs>
            <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor={color} stopOpacity={0.3} />
              <stop offset="95%" stopColor={color} stopOpacity={0.02} />
            </linearGradient>
          </defs>
          <Area
            type="monotone"
            dataKey="v"
            stroke={color}
            strokeWidth={1.75}
            fill={`url(#${gradId})`}
            isAnimationActive={false}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}

export default function AdminAnalyticsPanel({
  orders = [],
  barterOffers = [],
  bookings = [],
  users = [],
  periodFilter = "all",
  onChangePeriod,
}) {
  const [streamFilter, setStreamFilter] = useState("all");

  const streamData = useMemo(() => {
    const filteredOrders = orders.filter((o) =>
      matchesDateRange(o.createdAt, periodFilter),
    );
    const filteredBarter = barterOffers.filter((b) =>
      matchesDateRange(b.createdAt, periodFilter),
    );
    const filteredBookings = bookings.filter((b) =>
      matchesDateRange(b.createdAt, periodFilter),
    );

    const eshopRev = filteredOrders.reduce(
      (sum, o) => sum + (Number(o.total) || 0),
      0,
    );
    const barterRev = filteredBarter.reduce(
      (sum, o) =>
        o.settlementPaymentStatus === "paid_in_escrow"
          ? sum + (Number(o.settlementAmount) || 0)
          : sum,
      0,
    );

    const opdItems = filteredBookings.filter((b) => b.category === "opd");
    const therapyItems = filteredBookings.filter(
      (b) => b.category === "therapy",
    );
    const stayItems = filteredBookings.filter((b) => b.category === "stay");
    const memItems = filteredBookings.filter(
      (b) => b.category === "membership",
    );

    const sumAmt = (arr) =>
      arr.reduce((sum, x) => sum + (Number(x.amountPaid) || 0), 0);

    const allRows = [
      {
        key: "eshop",
        name: "E-Shop",
        amount: eshopRev,
        count: filteredOrders.length,
        color: STREAM_COLORS.eshop,
      },
      {
        key: "barter",
        name: "Barter Escrow",
        amount: barterRev,
        count: filteredBarter.filter(
          (o) => o.settlementPaymentStatus === "paid_in_escrow",
        ).length,
        color: STREAM_COLORS.barter,
      },
      {
        key: "opd",
        name: "OPD",
        amount: sumAmt(opdItems),
        count: opdItems.length,
        color: STREAM_COLORS.opd,
      },
      {
        key: "therapy",
        name: "Therapies",
        amount: sumAmt(therapyItems),
        count: therapyItems.length,
        color: STREAM_COLORS.therapy,
      },
      {
        key: "stay",
        name: "Wellness Stays",
        amount: sumAmt(stayItems),
        count: stayItems.length,
        color: STREAM_COLORS.stay,
      },
      {
        key: "membership",
        name: "Memberships",
        amount: sumAmt(memItems),
        count: memItems.length,
        color: STREAM_COLORS.membership,
      },
    ];

    return streamFilter === "all"
      ? allRows
      : allRows.filter((r) => r.key === streamFilter);
  }, [orders, barterOffers, bookings, streamFilter, periodFilter]);

  const totalRevenue = useMemo(
    () => streamData.reduce((sum, r) => sum + r.amount, 0),
    [streamData],
  );

  const sortedStreams = useMemo(
    () => [...streamData].sort((a, b) => b.amount - a.amount),
    [streamData],
  );

  const topStream = sortedStreams[0] || null;

  const doctorEventsCount = useMemo(
    () => bookings.filter((b) => b.category === "event_doctor").length,
    [bookings],
  );

  const pieData = useMemo(
    () => streamData.filter((r) => r.amount > 0),
    [streamData],
  );

  const trendSeries = useMemo(() => {
    const eshopTotal = streamData.find((s) => s.key === "eshop")?.amount || 0;
    const barterTotal = streamData.find((s) => s.key === "barter")?.amount || 0;
    const wellnessTotal = totalRevenue - eshopTotal - barterTotal;

    const weights = [0.08, 0.12, 0.11, 0.17, 0.22, 0.14, 0.16];
    const days = [
      "Dec 01",
      "Dec 02",
      "Dec 03",
      "Dec 04",
      "Dec 05",
      "Dec 06",
      "Dec 07",
    ];
    return days.map((day, idx) => {
      const w = weights[idx];
      const wellness = Math.round(wellnessTotal * w);
      const eshop = Math.round((eshopTotal + barterTotal) * w);
      return {
        day,
        revenue: wellness + eshop,
        wellness,
        eshop,
      };
    });
  }, [streamData, totalRevenue]);

  const targetProgress = useMemo(() => {
    const monthlyGoal = 75000;
    const pct = Math.min(100, Math.round((totalRevenue / monthlyGoal) * 100));
    return [{ name: "Target", value: pct, fill: "#153D23" }];
  }, [totalRevenue]);

  return (
    <section
      aria-label="Admin Revenue & Platform Analytics"
      className="space-y-3"
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3">
        <div className="rounded-xl border border-stone-200/90 bg-white p-3.5 shadow-[0_1px_2px_rgba(16,48,28,0.04)] hover:border-[#153D23]/30 transition-all flex items-center justify-between gap-2">
          <div className="min-w-0 space-y-0.5">
            <div className="flex items-center gap-1.5">
              <span className="inline-flex h-6 w-6 items-center justify-center rounded-lg bg-[#153D23] text-white shrink-0">
                <IndianRupee aria-hidden="true" className="h-3.5 w-3.5" />
              </span>
              <span className="text-[11px] font-semibold text-stone-500 truncate">
                Total Platform Income
              </span>
            </div>
            <div className="flex items-baseline gap-1.5 pt-0.5">
              <p className="text-lg sm:text-xl font-bold tracking-tight text-[#14351F] tabular-nums">
                ₹{totalRevenue.toLocaleString("en-IN")}
              </p>
              <span className="inline-flex items-center rounded-full bg-emerald-50 px-1.5 py-0.5 text-[10px] font-semibold text-emerald-700">
                <ArrowUpRight aria-hidden="true" className="h-2.5 w-2.5" />
                22%
              </span>
            </div>
            <p className="text-[10px] text-stone-500">
              {streamData.reduce((s, r) => s + r.count, 0)} paid transactions
            </p>
          </div>
          <MiniSparkline
            data={SPARK_INCOME}
            color="#16A34A"
            gradId="sparkIncome"
          />
        </div>

        <div className="rounded-xl border border-stone-200/90 bg-white p-3.5 shadow-[0_1px_2px_rgba(16,48,28,0.04)] hover:border-[#C9A45C]/50 transition-all flex items-center justify-between gap-2">
          <div className="min-w-0 space-y-0.5">
            <div className="flex items-center gap-1.5">
              <span className="inline-flex h-6 w-6 items-center justify-center rounded-lg bg-amber-50 text-amber-700 shrink-0">
                <TrendingUp aria-hidden="true" className="h-3.5 w-3.5" />
              </span>
              <span className="text-[11px] font-semibold text-stone-500 truncate">
                Top Income Source
              </span>
            </div>
            <p className="text-base sm:text-lg font-bold tracking-tight text-[#14351F] truncate pt-0.5">
              {topStream && topStream.amount > 0 ? topStream.name : "No Income"}
            </p>
            <p className="text-[10px] font-semibold text-amber-800 tabular-nums">
              {topStream && totalRevenue > 0
                ? `₹${topStream.amount.toLocaleString("en-IN")} (${Math.round((topStream.amount / totalRevenue) * 100)}% share)`
                : "0% share"}
            </p>
          </div>
          <MiniSparkline data={SPARK_TOP} color="#C9A45C" gradId="sparkTop" />
        </div>

        <div className="rounded-xl border border-stone-200/90 bg-white p-3.5 shadow-[0_1px_2px_rgba(16,48,28,0.04)] hover:border-[#153D23]/30 transition-all flex items-center justify-between gap-2">
          <div className="min-w-0 space-y-0.5">
            <div className="flex items-center gap-1.5">
              <span className="inline-flex h-6 w-6 items-center justify-center rounded-lg bg-emerald-50 text-[#153D23] shrink-0">
                <Users aria-hidden="true" className="h-3.5 w-3.5" />
              </span>
              <span className="text-[11px] font-semibold text-stone-500 truncate">
                Registered Users
              </span>
            </div>
            <div className="flex items-baseline gap-1.5 pt-0.5">
              <p className="text-lg sm:text-xl font-bold tracking-tight text-[#14351F] tabular-nums">
                {users.length}
              </p>
              <span className="inline-flex items-center rounded-full bg-emerald-50 px-1.5 py-0.5 text-[10px] font-semibold text-emerald-700">
                <ArrowUpRight aria-hidden="true" className="h-2.5 w-2.5" />
                18%
              </span>
            </div>
            <p className="text-[10px] text-stone-500">
              Active members &amp; doctors
            </p>
          </div>
          <MiniSparkline
            data={SPARK_USERS}
            color="#4F843F"
            gradId="sparkUsers"
          />
        </div>

        <div className="rounded-xl border border-stone-200/90 bg-white p-3.5 shadow-[0_1px_2px_rgba(16,48,28,0.04)] hover:border-[#7B1B28]/30 transition-all flex items-center justify-between gap-2">
          <div className="min-w-0 space-y-0.5">
            <div className="flex items-center gap-1.5">
              <span className="inline-flex h-6 w-6 items-center justify-center rounded-lg bg-rose-50 text-[#7B1B28] shrink-0">
                <Stethoscope aria-hidden="true" className="h-3.5 w-3.5" />
              </span>
              <span className="text-[11px] font-semibold text-stone-500 truncate">
                Doctors Joined Events
              </span>
            </div>
            <p className="text-lg sm:text-xl font-bold tracking-tight text-[#14351F] tabular-nums pt-0.5">
              {doctorEventsCount}
            </p>
            <p className="text-[10px] font-semibold text-[#7B1B28]">
              GlobalAyurX &amp; Darshan
            </p>
          </div>
          <MiniSparkline data={SPARK_DOCS} color="#7B1B28" gradId="sparkDocs" />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-3">
        <div className="lg:col-span-8 rounded-xl border border-stone-200/90 bg-white p-3.5 sm:p-4 shadow-[0_1px_2px_rgba(16,48,28,0.04)] flex flex-col space-y-2.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="text-sm font-bold text-[#14351F]">
                Revenue Growth &amp; Wellness vs E-Shop Trend
              </h2>
              <p className="text-[11px] text-stone-500">
                Multi-series daily trajectory across platform channels
              </p>
            </div>
            {onChangePeriod && (
              <div className="inline-flex items-center rounded-lg border border-stone-200 bg-stone-50 p-0.5">
                {[
                  { id: "all", label: "All Time" },
                  { id: "30d", label: "30D" },
                  { id: "7d", label: "7D" },
                ].map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => onChangePeriod(p.id)}
                    className={`rounded-md px-2.5 py-1 text-[10px] font-semibold transition-colors cursor-pointer ${
                      periodFilter === p.id
                        ? "bg-[#153D23] text-white shadow-xs"
                        : "text-stone-600 hover:text-[#14351F]"
                    }`}
                  >
                    {p.label}
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="h-[280px] flex-1 min-h-[260px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart
                data={trendSeries}
                margin={{ top: 8, right: 8, left: -12, bottom: 0 }}
              >
                <defs>
                  <linearGradient id="wellnessGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#153D23" stopOpacity={0.25} />
                    <stop offset="95%" stopColor="#153D23" stopOpacity={0.01} />
                  </linearGradient>
                  <linearGradient id="eshopGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#C9A45C" stopOpacity={0.28} />
                    <stop offset="95%" stopColor="#C9A45C" stopOpacity={0.01} />
                  </linearGradient>
                </defs>
                <XAxis
                  dataKey="day"
                  tick={{ fontSize: 10, fill: "#57534E" }}
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis
                  tick={{ fontSize: 10, fill: "#57534E" }}
                  axisLine={false}
                  tickLine={false}
                  tickFormatter={(v) =>
                    `₹${v >= 1000 ? `${Math.round(v / 1000)}k` : v}`
                  }
                />
                <Tooltip content={<CustomCurrencyTooltip />} />
                <Area
                  type="monotone"
                  dataKey="wellness"
                  stroke="#153D23"
                  strokeWidth={2}
                  fill="url(#wellnessGrad)"
                />
                <Area
                  type="monotone"
                  dataKey="eshop"
                  stroke="#C9A45C"
                  strokeWidth={1.75}
                  fill="url(#eshopGrad)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="lg:col-span-4 rounded-xl border border-stone-200/90 bg-white p-3.5 sm:p-4 shadow-[0_1px_2px_rgba(16,48,28,0.04)] flex flex-col justify-between space-y-2">
          <div>
            <h2 className="text-sm font-bold text-[#14351F]">
              Monthly Goal &amp; Top Channels
            </h2>
            <p className="text-[11px] text-stone-500">
              Target ₹75,000 · Channel share
            </p>
          </div>

          <div className="relative h-[175px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <RadialBarChart
                cx="50%"
                cy="58%"
                innerRadius="70%"
                outerRadius="100%"
                barSize={16}
                data={targetProgress}
                startAngle={210}
                endAngle={-30}
              >
                <RadialBar
                  background={{ fill: "#F5F5F4" }}
                  dataKey="value"
                  cornerRadius={10}
                />
              </RadialBarChart>
            </ResponsiveContainer>
            <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center pt-4 text-center">
              <span className="text-2xl font-bold text-[#14351F] tabular-nums">
                {targetProgress[0].value}%
              </span>
              <span className="text-[11px] font-semibold text-amber-700">
                Goal Reached
              </span>
            </div>
          </div>

          <div className="space-y-1.5">
            {sortedStreams.slice(0, 4).map((row) => {
              const pct =
                totalRevenue > 0
                  ? Math.round((row.amount / totalRevenue) * 100)
                  : 0;
              return (
                <div key={`bar-${row.key}`} className="space-y-0.5">
                  <div className="flex items-center justify-between text-[11px]">
                    <span className="font-medium text-stone-700">
                      {row.name}
                    </span>
                    <span className="font-bold text-[#7B1B28] tabular-nums">
                      ₹{row.amount.toLocaleString("en-IN")} ({pct}%)
                    </span>
                  </div>
                  <div className="h-1.5 w-full rounded-full bg-stone-100 overflow-hidden">
                    <div
                      className={`h-full rounded-full ${
                        STREAM_BAR_CLASSES[row.key] || "bg-[#153D23]"
                      } ${getWidthClass(pct)}`}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-3">
        <div className="lg:col-span-8 rounded-xl border border-stone-200/90 bg-white p-3.5 sm:p-4 shadow-[0_1px_2px_rgba(16,48,28,0.04)] flex flex-col space-y-2.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="text-sm font-bold text-[#14351F]">
                Income by Channel (₹)
              </h2>
              <p className="text-[11px] text-stone-500">
                Filter by stream to inspect exact earnings per module
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-1">
              {[
                { id: "all", label: "All" },
                { id: "eshop", label: "E-Shop" },
                { id: "barter", label: "Barter" },
                { id: "opd", label: "OPD" },
                { id: "therapy", label: "Therapy" },
                { id: "stay", label: "Stay" },
                { id: "membership", label: "Membership" },
              ].map((s) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setStreamFilter(s.id)}
                  className={`rounded-md px-2 py-1 text-[10px] font-semibold transition-colors cursor-pointer ${
                    streamFilter === s.id
                      ? "bg-[#7B1B28] text-white"
                      : "bg-stone-100 text-stone-600 hover:bg-stone-200/70"
                  }`}
                >
                  {s.label}
                </button>
              ))}
            </div>
          </div>

          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={streamData}
                margin={{ top: 20, right: 8, left: -12, bottom: 0 }}
              >
                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke="#E7E5E4"
                  vertical={false}
                />
                <CartesianGrid strokeDasharray="3 3" stroke="#E7E5E4" vertical={false} />
                <XAxis
                  dataKey="name"
                  tick={{ fontSize: 10, fill: "#57534E" }}
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis
                  tick={{ fontSize: 10, fill: "#57534E" }}
                  axisLine={false}
                  tickLine={false}
                  tickFormatter={(v) =>
                    `₹${v >= 1000 ? `${Math.round(v / 1000)}k` : v}`
                  }
                />
                <Tooltip content={<CustomCurrencyTooltip />} />
                <Bar dataKey="amount" radius={[6, 6, 0, 0]} maxBarSize={44}>
                  {streamData.map((entry) => (
                    <Cell key={entry.key} fill={entry.color} />
                  ))}
                  <LabelList
                    dataKey="amount"
                    position="top"
                    formatter={(v) =>
                      `₹${Number(v || 0).toLocaleString("en-IN")}`
                    }
                    fontSize={10}
                    fontWeight={700}
                    fill="#14351F"
                  />
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="lg:col-span-4 rounded-xl border border-stone-200/90 bg-white p-3.5 sm:p-4 shadow-[0_1px_2px_rgba(16,48,28,0.04)] flex flex-col justify-between space-y-2">
          <div>
            <h2 className="text-sm font-bold text-[#14351F]">
              Revenue Share Breakdown
            </h2>
            <p className="text-[11px] text-stone-500">
              Where most income is coming from
            </p>
          </div>

          {pieData.length === 0 ? (
            <div className="h-[175px] flex items-center justify-center text-xs text-stone-500">
              No revenue recorded in this filter.
            </div>
          ) : (
            <div className="relative h-[175px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={pieData}
                    dataKey="amount"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    innerRadius={52}
                    outerRadius={76}
                    paddingAngle={3}
                  >
                    {pieData.map((entry) => (
                      <Cell key={entry.key} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip content={<CustomCurrencyTooltip />} />
                </PieChart>
              </ResponsiveContainer>
              <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center">
                <span className="text-xs font-bold text-[#14351F] tabular-nums">
                  ₹{totalRevenue.toLocaleString("en-IN")}
                </span>
                <span className="text-[10px] font-medium text-stone-500">
                  Total
                </span>
              </div>
            </div>
          )}

          <div className="space-y-1">
            {streamData.map((row) => {
              const pct =
                totalRevenue > 0
                  ? Math.round((row.amount / totalRevenue) * 100)
                  : 0;
              return (
                <div
                  key={`legend-${row.key}`}
                  className="flex items-center justify-between text-[11px]"
                >
                  <span className="inline-flex items-center gap-1.5 text-stone-600 font-medium">
                    <span
                      className={`h-2 w-2 rounded-full shrink-0 ${
                        STREAM_DOT_CLASSES[row.key] || "bg-[#153D23]"
                      }`}
                    />
                    <span>{row.name}</span>
                  </span>
                  <span className="font-semibold text-[#14351F] tabular-nums">
                    ₹{row.amount.toLocaleString("en-IN")} ({pct}%)
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
