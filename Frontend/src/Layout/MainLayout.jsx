import { Outlet, useLocation } from "react-router-dom";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import Footer from "../components/Footer";
import "./MainLayout.css";

function MainLayout() {
  const location = useLocation();
  const isHomePage = location.pathname === "/";

  return (
    <div className="app-shell">
      <div className="shell-bg-decor" aria-hidden="true">
        <span className="bg-orb bg-orb-top" />
        <span className="bg-orb bg-orb-bottom" />
        <img
          src="/Staycation-logo.png"
          alt=""
          className="bg-logo-watermark bg-logo-left"
        />
        <img
          src="/Staycation-logo.png"
          alt=""
          className="bg-logo-watermark bg-logo-right"
        />
      </div>

      <Navbar />

      <div className="main-scroll-area">
        <div className="main-container">
          {isHomePage && <Sidebar />}

          <main className="content">
            <img
              src="/Staycation-logo.png"
              alt=""
              aria-hidden="true"
              className="content-corner-watermark"
            />
            <div className="content-inner">
              <Outlet />
            </div>
          </main>
        </div>

        <Footer />
      </div>
    </div>
  );
}

export default MainLayout;
