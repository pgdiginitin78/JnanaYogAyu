import { useEffect, useState } from "react";
import {
  BrowserRouter as Router,
  Route,
  Routes,
  useLocation,
} from "react-router-dom";
import Lenis from "lenis";
import "lenis/dist/lenis.css";
import { LenisContext } from "./context/LenisContext";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./components/Home";
import WellnessMovement from "./components/WellnessMovement";
import Healers from "./components/Healers";
import OfferingsAndSolutions, {
  ConsultancySolutions,
  DigitalSolutions,
} from "./components/OfferingsAndSolutions";
import JnanaGurukul from "./components/JnanaGurukul";
import Activities from "./components/Activities";
import EShop, {
  CartPage,
  ProductDetails,
  WishlistPage,
} from "./components/EShop";
import { DashboardPage } from "./components/Dashboard";
import About from "./components/About";
import Membership from "./components/Membership";

function EmptyUtilityView({ label }) {
  return (
    <main
      aria-label={label}
      className="min-h-[calc(100vh-4.5rem)] bg-[#FDFBF7]"
    />
  );
}

function AppRoutes() {
  const { pathname } = useLocation();
  const isDashboardRoute =
    pathname.endsWith("/dashboard") || pathname.includes("/e-shop/dashboard");

  return (
    <div
      className="min-h-screen bg-[#FDFBF7] relative overflow-x-clip flex flex-col"
      data-lenis-prevent={pathname === "/activities" ? "true" : undefined}
    >
      <Navbar />
      <div className="relative z-10 pt-16 sm:pt-[72px] flex-1 min-w-0">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="wellness-movement" element={<WellnessMovement />} />
          <Route path="healers" element={<Healers />} />
          <Route
            path="offerings-and-solutions"
            element={<OfferingsAndSolutions />}
          />
          <Route
            path="offerings-and-solutions/digital-solutions"
            element={<DigitalSolutions />}
          />
          <Route
            path="offerings-and-solutions/consultancy-solutions"
            element={<ConsultancySolutions />}
          />
          <Route path="jnana-gurukul" element={<JnanaGurukul />} />
          <Route path="activities" element={<Activities />} />
          <Route path="e-shop" element={<EShop />} />
          <Route path="e-shop/dashboard" element={<DashboardPage />} />
          <Route path="dashboard" element={<DashboardPage />} />
          <Route path="e-shop/:productId" element={<ProductDetails />} />
          <Route path="about" element={<About />} />
          <Route path="membership" element={<Membership />} />
          <Route path="wishlist" element={<WishlistPage />} />
          <Route path="cart" element={<CartPage />} />
          <Route path="login" element={<EmptyUtilityView label="Login" />} />
          <Route
            path="privacy-policy"
            element={<EmptyUtilityView label="Privacy Policy" />}
          />
          <Route
            path="contact-us"
            element={<EmptyUtilityView label="Contact Us" />}
          />
          <Route path="*" element={<Home />} />
        </Routes>
      </div>
      {!isDashboardRoute && <Footer />}
    </div>
  );
}

function App() {
  const [lenisInstance, setLenisInstance] = useState(null);

  useEffect(() => {
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    const lenis = new Lenis({
      autoRaf: true,
      lerp: prefersReducedMotion ? 1 : 0.18,
      orientation: "vertical",
      gestureOrientation: "vertical",
      smoothWheel: !prefersReducedMotion,
      wheelMultiplier: 1.05,
      syncTouch: false,
      touchMultiplier: 1.4,
      anchors: false,
    });

    let cancelled = false;
    Promise.resolve().then(() => {
      if (!cancelled) setLenisInstance(lenis);
    });

    lenis.scrollTo(0, {
      immediate: true,
      force: true,
    });

    return () => {
      cancelled = true;
      setLenisInstance(null);
      lenis.destroy();
    };
  }, []);

  return (
    <LenisContext.Provider value={lenisInstance}>
      <Router>
        <AppRoutes />
      </Router>
    </LenisContext.Provider>
  );
}

export default App;
