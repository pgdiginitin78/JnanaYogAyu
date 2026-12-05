import { Route, Routes } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import { flattenNavbarRoutes } from "./components/Navbar/navbarMenu";
import V3HomePage from "./pages/V3HomePage";
import V3AboutPage from "./pages/V3AboutPage";
import V3MembershipPage from "./pages/V3MembershipPage";
import V3HeadingPage from "./pages/V3HeadingPage";

const V3_ROUTES = flattenNavbarRoutes();

function V3App() {
  return (
    <div className="min-h-screen bg-[#FDFBF7] relative overflow-x-clip flex flex-col">
      <Navbar />
      <div className="relative z-10 pt-16 sm:pt-[72px] flex-1">
        <Routes>
          <Route index element={<V3HomePage />} />
          <Route path="about-us" element={<V3AboutPage />} />
          <Route path="membership" element={<V3MembershipPage />} />
          {V3_ROUTES.map((item) => {
            const relativePath = item.path.replace(/^\/v3\/?/, "");
            if (
              !relativePath ||
              relativePath === "about-us" ||
              relativePath === "membership"
            )
              return null;
            return (
              <Route
                key={item.path}
                path={relativePath}
                element={<V3HeadingPage heading={item.label} />}
              />
            );
          })}
          <Route path="wishlist" element={<V3HeadingPage heading="Wishlist" />} />
          <Route path="cart" element={<V3HeadingPage heading="Cart" />} />
          <Route path="login" element={<V3HeadingPage heading="Login" />} />
          <Route
            path="privacy-policy"
            element={<V3HeadingPage heading="Privacy Policy" />}
          />
          <Route path="*" element={<V3HomePage />} />
        </Routes>
      </div>
      <Footer />
    </div>
  );
}

export default V3App;
