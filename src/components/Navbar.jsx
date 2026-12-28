import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import styles from "./Navbar.module.css";

const navigation = [
  { label: "Home", path: "/" },
  { label: "About", path: "/about" },
  { label: "Projects", path: "/projects" },
  { label: "Contact", path: "/contact" },
];

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className={styles.header}>
      <nav
        className={styles.navbar}
        aria-label="Main navigation"
      >
        <Link
          to="/"
          className={styles.logo}
          onClick={closeMenu}
        >
          Anthony Anglin
        </Link>

        <button
          type="button"
          className={styles.hamburger}
          onClick={() => setMenuOpen((open) => !open)}
          aria-expanded={menuOpen}
          aria-controls="main-navigation"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
        >
          <span aria-hidden="true"></span>
          <span aria-hidden="true"></span>
          <span aria-hidden="true"></span>
        </button>

        <ul
          id="main-navigation"
          className={`${styles.navLinks} ${
            menuOpen ? styles.showMenu : ""
          }`}
        >
          {navigation.map(({ label, path }) => (
            <li key={path}>
              <NavLink
                to={path}
                end={path === "/"}
                onClick={closeMenu}
                className={({ isActive }) =>
                  `${styles.navLink} ${
                    isActive ? styles.current : ""
                  }`
                }
              >
                {label}
              </NavLink>
            </li>
          ))}

          <li>
            <a
              href="https://www.linkedin.com/in/anthonyanglin/"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.linkedin}
              onClick={closeMenu}
            >
              LinkedIn ↗
            </a>
          </li>
        </ul>
      </nav>
    </header>
  );
}

export default Navbar;