// src/components/layout/Sidebar.jsx
import React from "react";
import { SIDEBAR_MENU } from "../../data/mockData";

const Sidebar = ({ activeItem = "knowledge" }) => {
  return (
    <aside className="sidebar">
      {SIDEBAR_MENU.map((group) => (
        <div key={group.section}>
          <p className="sidebar-section-label">{group.section}</p>
          {group.items.map((item) => (
            <a
              key={item.id}
              href="#!"
              className={`sidebar-nav-item ${activeItem === item.id ? "active" : ""}`}
              onClick={(e) => e.preventDefault()}
              aria-current={activeItem === item.id ? "page" : undefined}
            >
              <i className={`bi ${item.icon}`} />
              <span>{item.label}</span>
            </a>
          ))}
        </div>
      ))}
    </aside>
  );
};

export default Sidebar;
