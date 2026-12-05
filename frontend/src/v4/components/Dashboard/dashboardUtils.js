export function matchesStatusFilter(status, statusFilter) {
  if (statusFilter === "all") return true;
  const s = String(status || "").toLowerCase();
  if (statusFilter === "active") {
    return ["approved", "accepted", "confirmed", "active"].includes(s);
  }
  if (statusFilter === "pending") {
    return ["pending", "upcoming"].includes(s);
  }
  if (statusFilter === "rejected") {
    return ["rejected", "declined"].includes(s);
  }
  return true;
}
