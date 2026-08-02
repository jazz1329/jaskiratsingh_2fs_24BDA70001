import React from "react";
const NotificationPanel = React.memo(({ items }) => <div className="notification-list">{items.map((item) => <div className="notification-item" key={item.title}><span className="notification-dot" /><div><strong>{item.title}</strong><p>{item.text}</p><small>{item.time}</small></div></div>)}</div>);
export default NotificationPanel;
