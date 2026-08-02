import React from "react";
const AnalyticsChart = React.memo(({ children, className = "" }) => <div className={`chart-card ${className}`}>{children}</div>);
export default AnalyticsChart;
