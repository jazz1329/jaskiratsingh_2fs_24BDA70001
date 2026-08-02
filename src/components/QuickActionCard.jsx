import React from "react";
import { Link } from "react-router-dom";
const QuickActionCard = React.memo(({ to, icon: Icon, title, description }) => <Link className="quick-action" to={to}><span><Icon /></span><div><strong>{title}</strong><small>{description}</small></div></Link>);
export default QuickActionCard;
