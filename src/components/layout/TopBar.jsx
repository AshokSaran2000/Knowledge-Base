// src/components/layout/TopBar.jsx
import React from "react";

const TopBar = () => {
  return (
    <header className="topbar">
      {/* Brand Logo + Name */}
      <a href="/" className="topbar-brand">
        <div className="brand-icon">
          <i className="bi bi-broadcast-pin" />
        </div>
        <span>Worcspace</span>
      </a>

      {/* Workspace Selector */}
      <div className="workspace-selector">
        <span>Worcspace 1</span>
        <i className="bi bi-chevron-down" style={{ fontSize: 12 }} />
      </div>

      {/* Global Search */}
      <div className="topbar-search">
        <div className="search-wrapper">
          <i className="bi bi-search" style={{ color: "rgba(255,255,255,0.5)", fontSize: 14 }} />
          <input placeholder="Search..." />
          <span className="kbd-hint">⌘K</span>
        </div>
      </div>

      {/* Action Icons + Avatar */}
      <div className="topbar-actions">
        <button className="topbar-icon-btn" title="Notifications" aria-label="Notifications">
          <i className="bi bi-bell" />
        </button>
        <div className="avatar" title="User menu">GK</div>
      </div>
    </header>
  );
};

export default TopBar;
