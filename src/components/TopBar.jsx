import React from "react";
import { FiBell, FiLogOut, FiMail, FiMenu, FiMoon, FiSearch, FiSun } from "react-icons/fi";

const TopBar = React.memo(({ darkMode, onToggleTheme }) => (
  <header className="topbar">
    <div className="searchbox"><FiSearch /><input aria-label="Global search" placeholder="Search posts, users, reports..." /></div>
    <div className="topbar__actions">
      <button className="icon-btn" aria-label="Messages"><FiMail /><span className="alert-dot">2</span></button>
      <button className="icon-btn" aria-label="Notifications"><FiBell /><span className="alert-dot">5</span></button>
      <button className="icon-btn" onClick={onToggleTheme} aria-label="Toggle color mode">{darkMode ? <FiSun /> : <FiMoon />}</button>
      <div className="topbar__user"><span className="avatar">JS</span><div><strong>Jaskirat Singh</strong><p>Super Admin</p></div></div>
      <button className="logout-btn" aria-label="Logout"><FiLogOut /></button>
    </div>
  </header>
));
export default TopBar;
