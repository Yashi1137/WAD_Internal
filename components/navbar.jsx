import { Link } from "react-router-dom";
import "../css/navbar.css";

export default function Navbar() {
  return (
    <header className="navbar">
      <div className="brand">Student App</div>
      <nav className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/students">Students</Link>
        <Link to="/about">About</Link>
        <Link to="/contact">Contact</Link>
        <Link to="/login">Login</Link>
        <Link to="/register">Register</Link>
      </nav>
    </header>
  );
}
