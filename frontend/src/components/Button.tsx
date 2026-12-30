import "./Button.css";

type ButtonProps = {
  label: string;
  variant: "main" | "sub";
  onClick: () => void;
};

function Button({ label, variant, onClick }: ButtonProps) {
  return (
    <button className={`button button-${variant}`} onClick={onClick}>
      {label}
    </button>
  );
}

export default Button;
