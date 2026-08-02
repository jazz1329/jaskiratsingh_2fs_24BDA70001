import React from "react";

const SectionCard = React.memo(({ title, subtitle, children, action }) => {
  return (
    <section className="section-card">
      <div className="section-card__header">
        <div>
          <h3>{title}</h3>
          {subtitle ? <p>{subtitle}</p> : null}
        </div>
        {action ? <div className="section-card__action">{action}</div> : null}
      </div>
      <div className="section-card__body">{children}</div>
    </section>
  );
});

export default SectionCard;
