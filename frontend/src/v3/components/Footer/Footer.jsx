import { Link } from "react-router-dom";
import {
  ArrowRight,
  ExternalLink,
  Heart,
  LogIn,
  Mail,
  MapPin,
  Phone,
  ShoppingCart,
} from "lucide-react";
import { FiFacebook, FiInstagram, FiYoutube } from "react-icons/fi";
import verticalLogo from "../../../assets/images/brand/vertical-logo.webp";
import { CONTACT_DETAILS } from "../../../v2/data/v2Data";
import {
  flattenNavbarRoutes,
  navbarMenuWithPaths,
} from "../Navbar/navbarMenu";

const SOCIAL_ICON_MAP = {
  Instagram: FiInstagram,
  Facebook: FiFacebook,
  YouTube: FiYoutube,
};

const QUICK_PROGRAMME_LINKS = flattenNavbarRoutes().filter((item) => {
  const depth = item.path.split("/").filter(Boolean).length;
  return depth >= 3;
});

function Footer() {
  return (
    <footer className="bg-gradient-to-b from-[#0f3d26] to-[#071E14] text-ivory relative overflow-hidden">
      <div className="h-1 w-full bg-gradient-to-r from-transparent via-[#C9A45C] to-transparent" />

      <div className="w-full px-4 sm:px-6 lg:px-8 2xl:px-14 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-[#C9A45C]/20">
          {/* Column 1: Brand & Social */}
          <div className="flex flex-col items-start gap-4">
            <div className="rounded-2xl border border-[#C9A45C]/25 bg-white/5 p-5 flex flex-col items-center gap-3 w-full sm:w-64">
              <img
                src={verticalLogo}
                alt="JnanaYogAyu Logo"
                className="w-36 h-auto object-contain"
              />
              <p className="font-sans text-[10px] tracking-[0.18em] uppercase text-[#C9A45C] text-center">
                Ayurveda · Yoga · Nature · Wisdom for Wellbeing
              </p>
            </div>
            <p className="font-sans text-xs text-ivory/75 leading-relaxed">
              Rooted in Bharatiya Chikitsa, living the Swagrama natural rhythm,
              and guiding conscious preventive wellbeing.
            </p>
            <div className="flex items-center gap-2.5">
              {(CONTACT_DETAILS.socials || []).map((soc) => {
                const IconComp = SOCIAL_ICON_MAP[soc.label] || ExternalLink;
                return (
                  <a
                    key={soc.label}
                    href={soc.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={soc.label}
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-[#C9A45C]/35 bg-white/5 text-[#E7D7B5] hover:bg-[#C9A45C] hover:text-[#071E14] transition-colors"
                  >
                    <IconComp className="h-4 w-4" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Column 2: Explore JYA (Driven by navbarMenu) */}
          <div>
            <h4 className="font-serif text-base font-bold text-white mb-4">
              Explore JYA
            </h4>
            <ul className="space-y-2.5">
              {navbarMenuWithPaths.map((item) => (
                <li key={item.path}>
                  <Link
                    to={item.path}
                    className="font-sans text-xs text-ivory/75 hover:text-[#C9A45C] transition-colors inline-flex items-center gap-1.5"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Services & Programmes (Driven by nested navbarMenu) */}
          <div>
            <h4 className="font-serif text-base font-bold text-white mb-4">
              Services &amp; Programmes
            </h4>
            <ul className="space-y-2 font-sans text-xs text-ivory/75">
              {QUICK_PROGRAMME_LINKS.slice(0, 8).map((item) => (
                <li key={item.path}>
                  <Link
                    to={item.path}
                    className="hover:text-[#C9A45C] transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>

            <div className="mt-5 pt-4 border-t border-[#C9A45C]/20 flex flex-wrap gap-2">
              <Link
                to="/v3/wishlist"
                className="inline-flex items-center gap-1.5 rounded-full border border-[#C9A45C]/35 bg-white/5 px-3 py-1.5 text-[11px] font-semibold text-[#E7D7B5] hover:bg-[#C9A45C] hover:text-[#071E14] transition-colors"
              >
                <Heart className="h-3 w-3" />
                <span>Wishlist</span>
              </Link>
              <Link
                to="/v3/cart"
                className="inline-flex items-center gap-1.5 rounded-full border border-[#C9A45C]/35 bg-white/5 px-3 py-1.5 text-[11px] font-semibold text-[#E7D7B5] hover:bg-[#C9A45C] hover:text-[#071E14] transition-colors"
              >
                <ShoppingCart className="h-3 w-3" />
                <span>Cart</span>
              </Link>
            </div>
          </div>

          {/* Column 4: Reach SwaGrama & Office + CTAs */}
          <div>
            <h4 className="font-serif text-base font-bold text-white mb-4">
              Reach SwaGrama &amp; Office
            </h4>
            <div className="space-y-3 font-sans text-xs text-ivory/75">
              <div className="flex items-start gap-2.5">
                <Phone className="h-4 w-4 text-[#C9A45C] shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-ivory">
                    WhatsApp ({CONTACT_DETAILS.whatsappHours})
                  </p>
                  <p>{CONTACT_DETAILS.whatsappNumbers}</p>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <Phone className="h-4 w-4 text-[#C9A45C] shrink-0 mt-0.5" />
                <p>{CONTACT_DETAILS.helplineText}</p>
              </div>
              <div className="flex items-start gap-2.5">
                <Mail className="h-4 w-4 text-[#C9A45C] shrink-0 mt-0.5" />
                <a
                  href={`mailto:${CONTACT_DETAILS.email}`}
                  className="hover:text-[#C9A45C] transition-colors"
                >
                  {CONTACT_DETAILS.email}
                </a>
              </div>
              <div className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 text-[#C9A45C] shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-ivory">Community Village</p>
                  <p>{CONTACT_DETAILS.communityAddress}</p>
                  <a
                    href={CONTACT_DETAILS.mapsLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 inline-flex items-center gap-1 text-[11px] font-semibold text-[#C9A45C] hover:text-white"
                  >
                    <ExternalLink className="h-3 w-3" /> View on Maps
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 text-[#C9A45C] shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-ivory">Office</p>
                  <p>{CONTACT_DETAILS.officeAddress}</p>
                  <a
                    href={CONTACT_DETAILS.officeMapLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 inline-flex items-center gap-1 text-[11px] font-semibold text-[#C9A45C] hover:text-white"
                  >
                    <ExternalLink className="h-3 w-3" /> View Office &amp; Parking Map
                  </a>
                </div>
              </div>
            </div>

            <div className="mt-5 pt-4 border-t border-[#C9A45C]/20 flex flex-col gap-2">
              <Link
                to="/v3/membership"
                className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full bg-[#C9A45C] px-6 py-2.5 font-sans text-xs font-bold text-[#071E14] hover:bg-[#E7D7B5] transition-colors"
              >
                <span>Membership Plans</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <Link
                to="/v3/login"
                className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full border border-[#C9A45C]/45 bg-[#C9A45C]/15 px-6 py-2.5 font-sans text-xs font-bold text-[#FAF5E8] hover:bg-[#C9A45C] hover:text-[#071E14] transition-colors"
              >
                <LogIn className="h-3.5 w-3.5" />
                <span>Login</span>
              </Link>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] font-sans text-ivory/55">
          <p>© {new Date().getFullYear()} JnanaYogAyu Pvt. Ltd. All rights reserved.</p>
          <div className="flex items-center gap-5">
            <Link to="/v3/privacy-policy" className="hover:text-[#C9A45C] transition-colors">
              Privacy Policy
            </Link>
            <Link to="/v3/contact-us" className="hover:text-[#C9A45C] transition-colors">
              Contact Us
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
