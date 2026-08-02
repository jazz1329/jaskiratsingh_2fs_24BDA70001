import React, { useEffect, useMemo } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { Area, AreaChart, Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { FiActivity, FiCheckCircle, FiFileText, FiFolder, FiPlus, FiServer, FiUsers } from "react-icons/fi";
import { fetchPosts, selectAllPosts } from "../features/posts/postSlice";
import { selectTotalPosts } from "../selectors/postSelector";
import StatCard from "../components/StatCard";
import SectionCard from "../components/SectionCard";
import ProfileCard from "../components/ProfileCard";
import QuickActionCard from "../components/QuickActionCard";

const activity = ["A new post was published", "Content API synced successfully", "Sarah joined the Editorial team", "Weekly report is ready to review"];
const weeklyData = [{day:"Mon", visits:42, posts:5},{day:"Tue", visits:68, posts:8},{day:"Wed", visits:54, posts:6},{day:"Thu", visits:86, posts:12},{day:"Fri", visits:78, posts:9},{day:"Sat", visits:94, posts:14},{day:"Sun", visits:72, posts:10}];

const DashboardPage = React.memo(() => {
  const dispatch = useDispatch();
  const totalPosts = useSelector(selectTotalPosts);
  const status = useSelector((state) => state.posts.status);
  const posts = useSelector(selectAllPosts);
  useEffect(() => { if (status === "idle") dispatch(fetchPosts()); }, [dispatch, status]);
  const published = useMemo(() => posts.filter((post) => post.status !== "Draft").length, [posts]);
  return <div className="page-grid">
    <section className="hero-panel"><div><p className="eyebrow">Monday, 2 August 2026</p><h1>Welcome back, Jaskirat <span>👋</span></h1><p>Here is what is happening with your content workspace today.</p></div><Link to="/add-post" className="hero-button"><FiPlus /> Create new post</Link></section>
    <div className="stats-grid">
      <StatCard icon={FiFileText} title="Total posts" value={totalPosts || "—"} description="12% from last month" />
      <StatCard icon={FiUsers} title="Active users" value="124" description="8 new this week" tone="green" />
      <StatCard icon={FiFolder} title="Categories" value="18" description="3 updated today" tone="purple" />
      <StatCard icon={FiServer} title="API status" value="99.9%" description={status === "failed" ? "Connection needs attention" : "All systems operational"} tone="gold" />
    </div>
    <div className="dashboard-columns">
      <SectionCard title="Weekly activity" subtitle="Visitors and posts created this week"><ResponsiveContainer width="100%" height={260}><AreaChart data={weeklyData}><defs><linearGradient id="visits" x1="0" x2="0" y1="0" y2="1"><stop stopColor="#2563eb" stopOpacity=".32"/><stop offset="1" stopColor="#2563eb" stopOpacity="0"/></linearGradient></defs><CartesianGrid vertical={false} stroke="#e8edf5"/><XAxis dataKey="day" axisLine={false} tickLine={false}/><YAxis axisLine={false} tickLine={false}/><Tooltip/><Area type="monotone" dataKey="visits" stroke="#2563eb" strokeWidth={3} fill="url(#visits)" /></AreaChart></ResponsiveContainer></SectionCard>
      <ProfileCard />
    </div>
    <div className="dashboard-columns dashboard-columns--wide">
      <SectionCard title="Published posts" subtitle="Content production by day"><ResponsiveContainer width="100%" height={230}><BarChart data={weeklyData}><CartesianGrid vertical={false} stroke="#e8edf5"/><XAxis dataKey="day" axisLine={false} tickLine={false}/><YAxis axisLine={false} tickLine={false}/><Tooltip/><Bar dataKey="posts" fill="#4f46e5" radius={[7,7,0,0]}/></BarChart></ResponsiveContainer></SectionCard>
      <SectionCard title="Recent activity" action={<FiActivity />}><div className="activity-list">{activity.map((item, i) => <div className="activity-item" key={item}><span><FiCheckCircle /></span><div><strong>{item}</strong><small>{i + 1} hour{i ? "s" : ""} ago</small></div></div>)}</div></SectionCard>
    </div>
    <SectionCard title="Quick actions" subtitle="Common workspace tasks"><div className="quick-actions"><QuickActionCard to="/add-post" icon={FiPlus} title="Add post" description="Create fresh content"/><QuickActionCard to="/posts" icon={FiFileText} title="Manage posts" description={`${published} published`}/><QuickActionCard to="/analytics" icon={FiActivity} title="Analytics" description="Review performance"/><QuickActionCard to="/users" icon={FiUsers} title="Team members" description="Manage access"/></div></SectionCard>
  </div>;
});
export default DashboardPage;
