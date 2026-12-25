import { useLocation } from "react-router-dom";
import { Bell, ChevronDown } from "lucide-react";
import { PageLocation } from "./PageLocation";
import '../../styles/layout/Header.css';

export function Header() {
  const location = useLocation();

  const pageNames = {
    "/": "Dashboard",
    "/experiments": "Experiments",
    "/monitoring": "Cell Monitoring",
    "/analytics": "Analytics",
    "/data-management": "Data Management",
    "/settings": "Settings",
  };

  const currentPage = location.pathname.startsWith("/experiments/")
    ? "Experiment Details"
    : pageNames[location.pathname] || "Dashboard";

  return (
    <header className="header">
      <PageLocation
        section="Research Workspace"
        page={currentPage}
      />

      <div className="header-actions">
        <button
          className="header-notification"
          aria-label="Notifications"
        >
          <Bell size={23} />
          <span className="header-notification-dot"></span>
        </button>

        <div className="header-divider"></div>

        <button className="header-profile">
          <div className="header-profile-avatar">RM</div>

          <div className="header-profile-info">
            <span className="header-profile-name">Rounil Mahato</span>
            <span className="header-profile-role">Student</span>
          </div>

          <ChevronDown size={16} />
        </button>
      </div>
    </header>
  );
}

