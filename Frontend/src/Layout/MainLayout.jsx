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
      <Navbar />

      <div className="main-scroll-area">
        <div className="main-container">
          {isHomePage && <Sidebar />}

          <main className="content">
            <Outlet />
          </main>
        </div>

        <Footer />
      </div>
    </div>
  );
}

export default MainLayout;
