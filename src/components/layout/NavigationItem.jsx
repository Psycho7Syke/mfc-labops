import { NavLink } from "react-router-dom";

import '../../styles/layout/NavigationItem.css';

export function NavigationItem({ title, path, icon: Icon }) {
  return (
    <NavLink
      to={path}
      end={path === "/"}
      className={({ isActive }) =>
        `navigation-item ${isActive ? "navigation-item-active" : ""}`
      }
    >
      <Icon size={25} />
      <span>{title}</span>
    </NavLink>
  );
}

