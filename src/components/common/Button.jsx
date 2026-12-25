import "../../styles/common/Button.css";

export function Button({ 
  text, 
  variant = "primary", 
  type = "button",
  onClick 
}) {
  return (
    <button
      type={type}
      className={`button button-${variant}`}
      onClick={onClick}
    >
      {text}
    </button>
  );
}


