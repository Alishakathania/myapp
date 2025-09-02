// src/AppLayout.js
import { Outlet, useLocation } from "react-router-dom";
import Footer from "./components/Footer";

export default function AppLayout() {
  const location = useLocation();
  const hideFooterRoutes = ["/login", "/signup"];
  const shouldHideFooter = hideFooterRoutes.includes(location.pathname);

  return (
    <div className="app-layout">
      <Outlet />
      {!shouldHideFooter && <Footer />}
    </div>
  );
}

