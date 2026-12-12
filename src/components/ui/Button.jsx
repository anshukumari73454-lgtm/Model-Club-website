import "./Button.css";

// variant defaults to "primary" if you don't pass one.
// children = whatever you write between <Button> and </Button>.
function Button({ href, variant = "primary", children }) {
  return (
    <a href={href} className={`btn btn--${variant}`}>
      {children}
    </a>
  );
}

export default Button;