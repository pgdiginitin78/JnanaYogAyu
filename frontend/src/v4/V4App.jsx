import { Route, Routes, useLocation } from "react-router-dom";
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
    
function V4App() {
  const { pathname } = useLocation();
  const isDashboardRoute =
    pathname.endsWith("/dashboard") || pathname.includes("/e-shop/dashboard");

  return (
    <div className="min-h-screen bg-[#FDFBF7] relative overflow-x-clip flex flex-col">
      <Navbar />
      <div className="relative z-10 pt-16 sm:pt-[72px] flex-1">
        <Routes>
          <Route index element={<Home />} />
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

export default V4App;
