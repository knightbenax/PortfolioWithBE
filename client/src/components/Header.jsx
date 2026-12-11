import { useState } from "react";
import { NavLink } from "react-router-dom";

export default function Header({ session, onSignout }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const links = [
    ["Home", "/"],
    ["About Me", "/about"],
    ["Projects", "/projects"],
    ["Education", "/education"],
    ["Services", "/services"],
    ["Contact Me", "/contact"],
    ...(session?.user?.role === "admin" ? [["Manage", "/admin"]] : [])
  ];

  return (
    <header className="navbar">
      <div className="nav-inner">
        <NavLink to="/" className="brand" onClick={() => setMenuOpen(false)}>
          <span className="logo-mark">RA</span>
          <span className="brand-name">Reuben Ashefor</span>
        </NavLink>

        <button
          className="menu-toggle"
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? "x" : "☰"}
        </button>

        <nav className={`nav-links ${menuOpen ? "open" : ""}`}>
          {links.map(([label, path]) => (
            <NavLink
              key={path}
              to={path}
              className={({ isActive }) => (isActive ? "active" : "")}
              onClick={() => setMenuOpen(false)}
            >
              {label}
            </NavLink>
          ))}
          {session ? (
            <button className="nav-action" onClick={onSignout}>
              Sign out
            </button>
          ) : (
            <NavLink to="/signin" onClick={() => setMenuOpen(false)}>
              Sign in
            </NavLink>
          )}
        </nav>
      </div>
    </header>
  );
}
