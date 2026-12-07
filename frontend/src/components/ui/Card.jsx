export default function Card({ title, actions, children, className = "", bodyClassName = "", flush = false }) {
  return (
    <section className={`card ${className}`.trim()}>
      {(title || actions) && (
        <div className="card-header">
          {title && <h3 className="card-title">{title}</h3>}
          {actions && <div className="row">{actions}</div>}
        </div>
      )}
      <div className={`card-body ${flush ? "flush" : ""} ${bodyClassName}`.trim()}>{children}</div>
    </section>
  );
}
