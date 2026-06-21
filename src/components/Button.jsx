function Button({ children, type = "button", onClick }) {
  return (
    <button className="botao" type={type} onClick={onClick}>
      {children}
    </button>
  );
}

export default Button;