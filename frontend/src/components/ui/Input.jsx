export default function Input({ label, error, hint, id, className = "", ...props }) {
  const inputId = id || props.name;

  return (
    <div className="form-field">
      {label && (
        <label className="form-label" htmlFor={inputId}>
          {label}
        </label>
      )}
      <input
        id={inputId}
        className={`input ${error ? "invalid" : ""} ${className}`.trim()}
        {...props}
      />
      {error ? (
        <span className="form-error">{error}</span>
      ) : (
        hint && <span className="form-hint">{hint}</span>
      )}
    </div>
  );
}
