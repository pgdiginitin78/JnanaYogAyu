import { LogIn, ShieldCheck } from "lucide-react";
import useEShopBarterStore from "../EShop/useEShopBarterStore";
import useV4UserBookings from "../../hooks/useV4UserBookings";
import AdminDashboard from "../AdminDashboard";
import UserDashboard from "../UserDashboard";

export default function DashboardPage() {
  const store = useEShopBarterStore();
  const v4Bookings = useV4UserBookings();
  const { currentUser, isVerifierAdmin, switchRoleQuick } = store;

  if (!currentUser) {
    return (
      <main className="min-h-[calc(100vh-4.5rem)] bg-[#FAF6EE] px-4 py-16">
        <div className="mx-auto max-w-lg rounded-2xl border border-[#E5DBC8] bg-white p-8 text-center space-y-4 shadow-sm">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#EFF4E4] text-[#153D23]">
            <LogIn aria-hidden="true" className="h-6 w-6" />
          </div>
          <h1 className="font-serif text-2xl font-bold text-[#14351F]">
            Sign In to Open Your JYA Dashboard
          </h1>
          <p className="text-xs sm:text-sm text-[#4E5A50]">
            Choose Member or Admin view to access your E-Shop orders, barter
            exchanges, product approvals, OPD appointments, therapies, stays,
            and membership.
          </p>
          <div className="flex flex-wrap justify-center gap-3 pt-2">
            <button
              type="button"
              onClick={() => switchRoleQuick("user")}
              className="inline-flex items-center gap-2 rounded-full bg-[#153D23] px-6 py-2.5 text-xs font-bold text-white hover:bg-[#0F2E1A] cursor-pointer"
            >
              <LogIn aria-hidden="true" className="h-4 w-4" />
              <span>Sign In as Member (Aarav)</span>
            </button>
            <button
              type="button"
              onClick={() => switchRoleQuick("admin")}
              className="inline-flex items-center gap-2 rounded-full border border-[#7B1B28]/30 bg-white px-5 py-2.5 text-xs font-bold text-[#7B1B28] hover:bg-[#FBEAE8] cursor-pointer"
            >
              <ShieldCheck aria-hidden="true" className="h-4 w-4" />
              <span>Sign In as Admin</span>
            </button>
          </div>
        </div>
      </main>
    );
  }

  if (isVerifierAdmin) {
    return <AdminDashboard store={store} v4Bookings={v4Bookings} />;
  }

  return <UserDashboard store={store} v4Bookings={v4Bookings} />;
}
