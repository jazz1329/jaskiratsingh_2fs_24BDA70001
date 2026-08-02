import React from "react";
import SectionCard from "../components/SectionCard";
import { FiBell, FiStar, FiClipboard, FiSettings, FiUsers, FiShield } from "react-icons/fi";
import NotificationPanel from "../components/NotificationPanel";

const pages = {
  categories: {
    title: "Categories",
    subtitle: "Organize content by intent and audience",
    content: (
      <div className="stack-list">
        <div className="info-row"><span>Technology</span><strong>24 posts</strong></div>
        <div className="info-row"><span>Design</span><strong>12 posts</strong></div>
        <div className="info-row"><span>Marketing</span><strong>9 posts</strong></div>
      </div>
    ),
  },
  users: {
    title: "Users",
    subtitle: "Team member access and roles",
    content: (
      <div className="user-profile-page">
        <div className="avatar large">JS</div>
        <div>
          <h3>Jaskirat Singh</h3>
          <p>Super Admin · Content Operations</p>
          <p className="muted">Content Management • admin@reduxcms.dev • +91 98765 43210</p>
        </div>
        <div className="status-pill"><FiShield /> Online</div>
      </div>
    ),
  },
  favorites: {
    title: "Favorites",
    subtitle: "Pinned content worth revisiting",
    content: (
      <div className="stack-list">
        <div className="info-row"><span>Launch Checklist</span><strong><FiStar /> Starred</strong></div>
        <div className="info-row"><span>Weekly Summary</span><strong><FiStar /> Starred</strong></div>
      </div>
    ),
  },
  reports: {
    title: "Reports",
    subtitle: "Operational summaries and export-ready data",
    content: (
      <div className="stack-list">
        <div className="info-row"><span>Quarterly Report</span><strong>Ready</strong></div>
        <div className="info-row"><span>Content Audit</span><strong>Updated</strong></div>
      </div>
    ),
  },
  notifications: {
    title: "Notifications",
    subtitle: "Latest updates from your workspace",
    content: (
      <NotificationPanel items={[{title:"New comment on your post", text:"Priya commented on ‘React Hooks Complete Guide’.", time:"2 min ago"},{title:"Content review completed", text:"Your weekly editorial review is ready.", time:"25 min ago"},{title:"API synchronization complete", text:"All content records are up to date.", time:"1 hour ago"}]} />
    ),
  },
  settings: {
    title: "Settings",
    subtitle: "Control notifications, integrations, and defaults",
    content: (
      <div className="settings-list">
        <div className="info-row"><span>Theme</span><strong>System default</strong></div><div className="info-row"><span>Profile</span><strong>Jaskirat Singh</strong></div>
        <div className="info-row"><span>Account & security</span><strong><FiShield /> Protected</strong></div><div className="info-row"><span>Notifications</span><strong><FiBell /> Enabled</strong></div>
        <div className="info-row"><span>Language</span><strong>English (India)</strong></div>
      </div>
    ),
  },
};

const OtherPages = React.memo(({ page }) => {
  const config = pages[page] || pages.categories;

  return (
    <div className="page-grid"><div className="page-heading"><div><p className="eyebrow">Workspace</p><h1>{config.title}</h1><p>{config.subtitle}</p></div></div><SectionCard title={config.title} subtitle={config.subtitle} action={<button className="primary-btn small">Quick action</button>}>
      {config.content}
    </SectionCard></div>
  );
});

export default OtherPages;
