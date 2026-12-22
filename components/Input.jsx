// Reusable input. Pass `options` to get a dropdown instead of a text box.
export default function Input({ label, name, value, onChange, type = "text", options, hint, error, ...rest }) {
  const noteId = `${name}-note`;
  const note = error || hint;
  const shared = {
    id: name,
    name,
    value,
    onChange,
    "aria-invalid": error ? true : undefined,
    "aria-describedby": note ? noteId : undefined,
    ...rest,
  };

  return (
    <div className="field">
      <label htmlFor={name}>{label}</label>
      {options ? (
        <select {...shared}>
          <option value="">Choose one</option>
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      ) : (
        <input type={type} {...shared} />
      )}
      {note && (
        <p id={noteId} className={error ? "field-error" : "field-hint"}>
          {note}
        </p>
      )}
    </div>
  );
}
