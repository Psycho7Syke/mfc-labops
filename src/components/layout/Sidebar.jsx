
import {
  LayoutDashboard,
  FlaskConical,
  Activity,
  ChartNoAxesCombined,
  Microscope,
} from "lucide-react";

import { NavigationSection } from "./NavigationSection";
import '../../styles/layout/Sidebar.css';

const navigationData = [
  {
    title: "Overview",
    items: [
      { title: "Dashboard", path: "/", icon: LayoutDashboard },
    ],
  },
  {
    title: "Workspace",
    items: [
      { title: "Experiments", path: "/experiments", icon: FlaskConical },
      { title: "Cell Monitoring", path: "/monitoring", icon: Activity },
      { title: "Analytics", path: "/analytics", icon: ChartNoAxesCombined },
    ],
  },
];

export function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="sidebar-brand">
        <div className="sidebar-brand-icon">
          <Microscope size={35} />
        </div>

        <div className="sidebar-brand-text">
          <h2>MFC LabOps</h2>
          <span>Research Workspace</span>
        </div>
      </div>

      <nav className="navigation">
        {navigationData.map((section) => (
          <NavigationSection
            key={section.title}
            title={section.title}
            items={section.items}
          />
        ))}
      </nav>
    </aside>
  );
}

