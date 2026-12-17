import { Link } from "react-router-dom";

export default function Header() {
  return (
    <header className="header">
      <strong>Notes App</strong>
      <Link to="/">All notes</Link>
    </header>
  );
}
