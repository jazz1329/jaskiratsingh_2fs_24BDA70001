import React from "react";
import { NavLink } from "react-router-dom";
import { FiBookOpen, FiChevronLeft, FiChevronRight, FiFileText, FiFolder, FiBarChart2, FiUsers, FiClipboard, FiBell, FiSettings, FiLogOut, FiPlusCircle, FiGrid } from "react-icons/fi";

const links = [
  ["/", "Dashboard", FiGrid], ["/posts", "Posts", FiFileText], ["/add-post", "Add Post", FiPlusCircle],
  ["/categories", "Categories", FiFolder], ["/analytics", "Analytics", FiBarChart2], ["/users", "Users", FiUsers],
  ["/reports", "Reports", FiClipboard], ["/notifications", "Notifications", FiBell], ["/settings", "Settings", FiSettings],
];

const Sidebar = React.memo(({ collapsed, onToggle }) => (
  <aside className={`sidebar ${collapsed ? "collapsed" : ""}`}>
    <div className="sidebar__brand">
      <span className="sidebar__brand-icon"><FiBookOpen /></span>
      {!collapsed && <div><h2>ReduxCMS</h2><p>Content Management System</p></div>}
      <button className="sidebar__toggle" onClick={onToggle} aria-label="Toggle sidebar">
        {collapsed ? <FiChevronRight /> : <FiChevronLeft />}
      </button>
    </div>
    <nav className="sidebar__nav" aria-label="Main navigation">
      {!collapsed && <span className="nav-label">Workspace</span>}
      {links.map(([to, label, Icon]) => (
        <NavLink key={to} end={to === "/"} to={to} className="sidebar__link" title={collapsed ? label : undefined}>
          <Icon className="sidebar__icon" /><span>{label}</span>
        </NavLink>
      ))}
    </nav>
    <div className="sidebar__footer">
      <button className="sidebar__footer-item" title="Logout"><FiLogOut /><span>Logout</span></button>
      {!collapsed && <small>Version 1.0.0</small>}
    </div>
  </aside>
));
export default Sidebar;
