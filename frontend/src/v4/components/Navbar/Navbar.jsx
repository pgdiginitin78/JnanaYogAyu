import { useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  BriefcaseMedical,
  ChevronDown,
  Compass,
  Heart,
  Laptop,
  LayoutDashboard,
  LogIn,
  LogOut,
  ShieldCheck,
  ShoppingCart,
  Sparkles,
  User,
} from "lucide-react";
import logo from "../../../assets/images/brand/horizontal-logo.webp";
import imgAyurXHero from "../../../assets/images/v2/ayurx-healthcare-hero.jpg";
import imgServiceDigital from "../../../assets/images/home/services/service-digital.webp";
import imgServiceConsultancy from "../../../assets/images/home/services/service-consultancy.webp";
import imgSwagramaMain from "../../../assets/images/home/swagrama-main.webp";
import MegaMenu from "./MegaMenu";
import { getMegaMenuSections, navbarMenuWithPaths } from "./navbarMenu";
import useEShopBarterStore, { useEShopCounts } from "../EShop/useEShopBarterStore";

const ICON_MAP = {
  "Offerings & Solutions": Compass,
  "Digital Solutions": Laptop,
  "Consultancy Solutions": BriefcaseMedical,
};

const MENU_META = {
  "Offerings & Solutions": {
    badge: "JYA Solutions",
    description:
      "Digital infrastructure and strategic consultancy designed for practitioners, institutions, and holistic communities.",
    image: imgAyurXHero,
  },
  "Digital Solutions": {
    badge: "Technology Suite",
    description:
      "Modern practice management, booking platforms, and digital transformation tools for healing centers.",
    image: imgServiceDigital,
  },
  "Consultancy Solutions": {
    badge: "Clinical & Growth",
    description:
      "Expert operational setup, SOP design, staff training, and clinical consultancy built for scale.",
    image: imgServiceConsultancy,
  },
};

function getMenuIcon(label) {
  return ICON_MAP[label] || Sparkles;
}

function getMenuMeta(label) {
  return (
    MENU_META[label] || {
      badge: "JnanaYogAyu",
      description: `Explore dedicated pathways within ${label}.`,
      image: imgSwagramaMain,
    }
  );
}

function Navbar() {
  const navigate = useNavigate();
  const { cartCount, wishlistCount } = useEShopCounts();
  const { currentUser, isVerifierAdmin, switchRoleQuick } =
    useEShopBarterStore();
  const [profileOpen, setProfileOpen] = useState(false);
  const profileRef = useRef(null);

  useEffect(() => {
    const handleOutside = (e) => {
      if (profileRef.current && !profileRef.current.contains(e.target)) {
        setProfileOpen(false);
      }
    };
    document.addEventListener("mousedown", handleOutside);
    return () => document.removeEventListener("mousedown", handleOutside);
  }, []);

  const firstName = currentUser?.name?.split(" ")[0] || "Account";

  return (
    <MegaMenu
      navItems={navbarMenuWithPaths}
      logoSrc={logo}
      logoAlt="JnanaYogAyu"
      logoPath="/v4"
      getSubMenuSections={getMegaMenuSections}
      getIcon={getMenuIcon}
      getMeta={getMenuMeta}
      renderRightActions={(closeAll) => (
        <>
          <Link
            to="/v4/wishlist"
            onClick={closeAll}
            aria-label={`Wishlist (${wishlistCount})`}
            title="Wishlist"
            className="relative inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#0f3d26]/15 bg-[#FBF8F1] text-[#0f3d26] hover:border-[#C9A45C] hover:bg-[#e6efea] hover:scale-105 transition-all"
          >
            <Heart className="h-[18px] w-[18px]" />
            {wishlistCount > 0 && (
              <span className="absolute -top-1 -right-1 inline-flex h-4 min-w-[16px] items-center justify-center rounded-full bg-[#7B1B28] px-1 text-[10px] font-bold text-white shadow-sm">
                {wishlistCount}
              </span>
            )}
          </Link>

          <Link
            to="/v4/cart"
            onClick={closeAll}
            aria-label={`Cart (${cartCount})`}
            title="Cart"
            className="relative inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#0f3d26]/15 bg-[#FBF8F1] text-[#0f3d26] hover:border-[#C9A45C] hover:bg-[#e6efea] hover:scale-105 transition-all"
          >
            <ShoppingCart className="h-[18px] w-[18px]" />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 inline-flex h-4 min-w-[16px] items-center justify-center rounded-full bg-[#7B1B28] px-1 text-[10px] font-bold text-white shadow-sm">
                {cartCount}
              </span>
            )}
          </Link>

          {currentUser ? (
            <div ref={profileRef} className="relative">
              <button
                type="button"
                onClick={() => setProfileOpen((prev) => !prev)}
                aria-expanded={profileOpen}
                aria-label="Open User Profile Menu"
                className="inline-flex h-10 items-center gap-2 rounded-full border border-[#0f3d26]/20 bg-[#FBF8F1] pl-1.5 pr-3 text-xs font-bold text-[#0f3d26] shadow-sm hover:border-[#C9A45C] hover:bg-[#e6efea] transition-all cursor-pointer"
              >
                <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#0f3d26] text-[#FAF5E8]">
                  <User className="h-4 w-4 text-[#C9A45C]" />
                </span>
                <span className="max-w-[90px] truncate">{firstName}</span>
                <ChevronDown className="h-3.5 w-3.5 text-[#0f3d26]/70" />
              </button>

              {profileOpen && (
                <div className="absolute right-0 mt-2 w-64 rounded-2xl border border-[#E5DBC8] bg-white p-2 shadow-2xl z-50">
                  <div className="rounded-xl bg-[#FAF6EE] px-3 py-2.5 mb-1.5 border border-[#EDE5D5]">
                    <p className="text-xs font-bold text-[#14351F] truncate">
                      {currentUser.name}
                    </p>
                    <p className="text-[11px] text-[#7A5628]">
                      {isVerifierAdmin
                        ? "Admin Verifier · Pune"
                        : `Member · ${currentUser.city || "Pune"}`}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      setProfileOpen(false);
                      closeAll();
                      navigate("/v4/dashboard");
                    }}
                    className="w-full flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-left text-xs font-bold text-[#14351F] hover:bg-[#EFF4E4] transition-colors cursor-pointer"
                  >
                    <LayoutDashboard className="h-4 w-4 text-[#1D4E2F] shrink-0" />
                    <div>
                      <p>My Dashboard</p>
                      <p className="text-[10px] font-normal text-[#5A5349]">
                        Orders, Barter, OPD, Therapy, Stay &amp; Membership
                      </p>
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      switchRoleQuick(isVerifierAdmin ? "user" : "admin");
                      setProfileOpen(false);
                      closeAll();
                      navigate("/v4/dashboard");
                    }}
                    className="w-full flex items-center gap-2.5 rounded-xl px-3 py-2 text-left text-xs font-semibold text-[#1D4E2F] hover:bg-[#FAF6EE] transition-colors cursor-pointer"
                  >
                    <ShieldCheck className="h-4 w-4 text-[#7A5628] shrink-0" />
                    <span>
                      {isVerifierAdmin
                        ? "Switch to Member (Aarav)"
                        : "Switch to Admin (Dr. Meera)"}
                    </span>
                  </button>

                  <div className="my-1 border-t border-[#F1E8D8]" />

                  <button
                    type="button"
                    onClick={() => {
                      switchRoleQuick("guest");
                      setProfileOpen(false);
                    }}
                    className="w-full flex items-center gap-2.5 rounded-xl px-3 py-2 text-left text-xs font-bold text-[#7B1B28] hover:bg-[#FBEAE8] transition-colors cursor-pointer"
                  >
                    <LogOut className="h-4 w-4 shrink-0" />
                    <span>Logout</span>
                  </button>
                </div>
              )}
            </div>
          ) : (
            <button
              type="button"
              onClick={() => {
                switchRoleQuick("member_aarav");
                closeAll();
              }}
              className="inline-flex h-10 items-center justify-center gap-1.5 rounded-full bg-gradient-to-r from-[#0f3d26] to-[#1a5c3a] px-4 2xl:px-5 text-xs font-bold tracking-wide text-[#FAF5E8] shadow-sm ring-1 ring-[#C9A45C]/30 hover:shadow-md hover:ring-[#C9A45C] transition-all whitespace-nowrap cursor-pointer"
            >
              <LogIn className="h-3.5 w-3.5 text-[#C9A45C]" />
              <span>Login</span>
            </button>
          )}
        </>
      )}
      renderMobileActions={(closeAll) => (
        <>
          <Link
            to="/v4/wishlist"
            onClick={closeAll}
            className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-full border border-[#0f3d26]/20 bg-white px-4 py-2 text-xs font-bold text-[#0f3d26] hover:bg-[#e6efea]"
          >
            <Heart className="h-4 w-4 text-[#8b6534]" />
            <span>Wishlist ({wishlistCount})</span>
          </Link>
          <Link
            to="/v4/cart"
            onClick={closeAll}
            className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-full border border-[#0f3d26]/20 bg-white px-4 py-2 text-xs font-bold text-[#0f3d26] hover:bg-[#e6efea]"
          >
            <ShoppingCart className="h-4 w-4 text-[#8b6534]" />
            <span>Cart ({cartCount})</span>
          </Link>
          {currentUser ? (
            <>
              <Link
                to="/v4/dashboard"
                onClick={closeAll}
                className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#0f3d26] to-[#1a5c3a] px-5 py-2.5 text-xs font-bold text-[#FAF5E8] hover:brightness-110"
              >
                <LayoutDashboard className="h-4 w-4 text-[#C9A45C]" />
                <span>My Dashboard ({firstName})</span>
              </Link>
              <button
                type="button"
                onClick={() => {
                  switchRoleQuick("guest");
                  closeAll();
                }}
                className="inline-flex min-h-[40px] w-full items-center justify-center gap-2 rounded-full border border-[#7B1B28]/30 bg-white px-5 py-2 text-xs font-bold text-[#7B1B28]"
              >
                <LogOut className="h-4 w-4" />
                <span>Logout</span>
              </button>
            </>
          ) : (
            <button
              type="button"
              onClick={() => {
                switchRoleQuick("member_aarav");
                closeAll();
              }}
              className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#0f3d26] to-[#1a5c3a] px-5 py-2.5 text-xs font-bold text-[#FAF5E8] hover:brightness-110 cursor-pointer"
            >
              <LogIn className="h-4 w-4 text-[#C9A45C]" />
              <span>Login</span>
            </button>
          )}
        </>
      )}
    />
  );
}

export default Navbar;
