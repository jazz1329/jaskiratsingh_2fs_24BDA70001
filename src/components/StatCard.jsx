import React from "react";
import { FiArrowUpRight } from "react-icons/fi";

const StatCard = React.memo(({ icon: Icon, title, value, description, tone }) => {
  return (
    <article className={`stat-card ${tone || "default"}`}>
      <div className="stat-card__icon">
        <Icon />
      </div>
      <div>
        <p className="stat-card__title">{title}</p>
        <h3>{value}</h3>
        <p className="stat-card__description">{description}</p>
      </div>
      <div className="stat-card__trend">
        <FiArrowUpRight />
      </div>
    </article>
  );
});

export default StatCard;
