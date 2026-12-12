import "./SectionTitle.css";

// label and subtitle are optional.
// {label && ...} means: show this only if a label was given.
function SectionTitle({ label, title, subtitle }) {
  return (
    <div className="section-title">
      {label && <span className="section-title__label">{label}</span>}
      <h2>{title}</h2>
      {subtitle && <p>{subtitle}</p>}
    </div>
  );
}

export default SectionTitle;