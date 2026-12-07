export default function Select({
  label,
  error,
  hint,
  id,
  options = [],
  placeholder,
  className = "",
  children,
  ...props
}) {
  const selectId = id || props.name;

  return (
    <div className="form-field">
      {label && (
        <label className="form-label" htmlFor={selectId}>
          {label}
        </label>
      )}
      <select
        id={selectId}
        className={`select ${error ? "invalid" : ""} ${className}`.trim()}
        {...props}
      >
        {placeholder && <option value="">{placeholder}</option>}
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
        {children}
      </select>
      {error ? (
        <span className="form-error">{error}</span>
      ) : (
        hint && <span className="form-hint">{hint}</span>
      )}
    </div>
  );
}
