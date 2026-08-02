import React from "react";
import { Area, AreaChart, BarChart, Bar, CartesianGrid, LineChart, Line, PieChart, Pie, Cell, ResponsiveContainer, XAxis, YAxis, Tooltip } from "recharts";
import SectionCard from "../components/SectionCard";
import StatCard from "../components/StatCard";
import { FiActivity, FiGlobe, FiServer, FiUsers } from "react-icons/fi";

const barData = [
  { name: "Tech", posts: 24 },
  { name: "Design", posts: 18 },
  { name: "Marketing", posts: 15 },
  { name: "Ops", posts: 27 },
];

const lineData = [
  { name: "Jan", value: 40 },
  { name: "Feb", value: 58 },
  { name: "Mar", value: 72 },
  { name: "Apr", value: 90 },
  { name: "May", value: 108 },
];

const pieData = [
  { name: "Posts", value: 44 },
  { name: "Users", value: 32 },
  { name: "Reports", value: 24 },
];

const COLORS = ["#2563eb", "#60a5fa", "#bfdbfe"];

const AnalyticsPage = React.memo(() => {
  return (
    <div className="page-grid"><div className="page-heading"><div><p className="eyebrow">Performance overview</p><h1>Analytics</h1><p>Keep a clear view of audience growth and content performance.</p></div></div><div className="stats-grid"><StatCard icon={FiGlobe} title="Weekly visitors" value="12.4k" description="18.4% increase"/><StatCard icon={FiActivity} title="Posts created" value="84" description="14 this week" tone="purple"/><StatCard icon={FiUsers} title="Users growth" value="24.8%" description="Compared to July" tone="green"/><StatCard icon={FiServer} title="API requests" value="98.2k" description="Healthy response time" tone="gold"/></div><div className="analytics-grid">
      <SectionCard title="Posts by Category" subtitle="Content distribution across categories">
        <div className="chart-card">
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={barData}><CartesianGrid vertical={false} stroke="#e8edf5" />
              <XAxis dataKey="name" stroke="#64748b" />
              <YAxis stroke="#64748b" />
              <Tooltip />
              <Bar dataKey="posts" fill="#2563eb" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </SectionCard>

      <SectionCard title="User Growth" subtitle="Audience expansion over time">
        <div className="chart-card">
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={lineData}>
              <XAxis dataKey="name" stroke="#64748b" />
              <YAxis stroke="#64748b" />
              <Tooltip />
              <Line type="monotone" dataKey="value" stroke="#10b981" strokeWidth={3} dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </SectionCard>

      <SectionCard title="API Requests" subtitle="Platform activity mix">
        <div className="chart-card">
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie data={pieData} dataKey="value" nameKey="name" outerRadius={80}>
                {pieData.map((entry, index) => (
                  <Cell key={entry.name} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </SectionCard>

      <SectionCard title="Visitor trend" subtitle="Traffic over the last seven days"><div className="chart-card"><ResponsiveContainer width="100%" height={250}><AreaChart data={[...lineData, {name:"Jun", value:124}, {name:"Jul", value:146}]}><defs><linearGradient id="traffic" x1="0" x2="0" y1="0" y2="1"><stop stopColor="#4f46e5" stopOpacity=".3"/><stop offset="1" stopColor="#4f46e5" stopOpacity="0"/></linearGradient></defs><XAxis dataKey="name"/><YAxis/><Tooltip/><Area type="monotone" dataKey="value" stroke="#4f46e5" strokeWidth={3} fill="url(#traffic)"/></AreaChart></ResponsiveContainer></div></SectionCard>
    </div>
    </div>
  );
});

export default AnalyticsPage;
