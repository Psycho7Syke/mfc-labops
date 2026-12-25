import { NavigationItem } from "./NavigationItem";

import '../../styles/layout/NavigationSection.css';


export function NavigationSection({ title, items }) {
  return (
    <div className="navigation-section">
      <p className="navigation-section-title">{title}</p>

      <div className="navigation-section-items">
        {items.map((item) => (
          <NavigationItem
            key={item.path}
            title={item.title}
            path={item.path}
            icon={item.icon}
          />
        ))}
      </div>
    </div>
  );
}

