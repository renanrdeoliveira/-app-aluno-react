function InputField({ label, type = "text", id, name, value, onChange, placeholder, error }) {
  return (
    <div className="campo">
      <label htmlFor={id}>{label}</label>
      <input
        id={id}
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
      />
      {error && <span className="erro">{error}</span>}
    </div>
  );
}

export default InputField;