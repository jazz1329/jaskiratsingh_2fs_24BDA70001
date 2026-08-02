import React from "react";
import { FiMail, FiPhone, FiWifi } from "react-icons/fi";
const ProfileCard = React.memo(() => <section className="profile-widget"><div className="profile-widget__cover" /><div className="profile-widget__body"><span className="profile-avatar">JS</span><h3>Jaskirat Singh</h3><p>Super Admin · Product team</p><span className="online"><FiWifi /> Online</span><div className="profile-details"><span><FiMail /> admin@reduxcms.dev</span><span><FiPhone /> +91 98765 43210</span></div></div></section>);
export default ProfileCard;
