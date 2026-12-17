// A label, an input and its error. `as` picks input, textarea or select.
export default function Field({ label, name, error, as: Input = "input", children, ...rest }) {
  const errorId = `${name}-error`;
  return (
    <label className="field">
      <span>{label}</span>
      <Input
        name={name}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errorId : undefined}
        {...rest}
      >
        {children}
      </Input>
      {error && (
        <p className="error" id={errorId}>
          {error}
        </p>
      )}
    </label>
  );
}
