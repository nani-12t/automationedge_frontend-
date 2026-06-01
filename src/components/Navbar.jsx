import { Link, useLocation } from "react-router-dom";
import { useTheme } from "../context/ThemeContext";
import useFavouritesStore from "../store/favouritesStore";
import "./Navbar.css";

function Navbar() {
  const location = useLocation();
  const { isDarkMode, toggleTheme } = useTheme();
  const { favourites } = useFavouritesStore();

  const navLinks = [
    { path: "/", label: "Home", icon: "fa-solid fa-house" },
    { path: "/teams", label: "Teams", icon: "fa-solid fa-shirt" },
    { path: "/points-table", label: "Points Table", icon: "fa-solid fa-chart-simple" },
    { path: "/schedule", label: "Schedule", icon: "fa-solid fa-calendar-days" },
    { path: "/favourites", label: "Favourites", icon: "fa-solid fa-star" },
  ];

  return (
    <nav className="navbar">
      <Link to="/" className="nav-logo">
        <span className="logo-icon"><i className="fa-solid fa-baseball-bat-ball"></i></span>
        <span className="logo-text">IPL <span className="logo-year">2025</span></span>
      </Link>

      <ul className="nav-links">
        {navLinks.map((link) => (
          <li key={link.path}>
            <Link
              to={link.path}
              className={`nav-link ${location.pathname === link.path ? "active" : ""}`}
            >
              <span className="nav-icon"><i className={link.icon}></i></span>
              <span className="nav-label">{link.label}</span>

              {link.path === "/favourites" && favourites.length > 0 && (
                <span className="fav-badge">{favourites.length}</span>
              )}
            </Link>
          </li>
        ))}
      </ul>

      <button className="theme-toggle" onClick={toggleTheme} title="Toggle theme">
        {isDarkMode ? <i className="fa-solid fa-sun"></i> : <i className="fa-solid fa-moon"></i>}
      </button>
    </nav>
  );
}

export default Navbar;
