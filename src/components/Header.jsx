import { useRef, useState } from "react";

export const NAV_ITEMS = [
  { id: "work", label: "Projects" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "profiles", label: "Profiles" },
  { id: "contact", label: "Contact" }
];

export default function Header({ isScrolled, activeSection }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButtonRef = useRef(null);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className={`nav${isScrolled ? " is-scrolled" : ""}${menuOpen ? " is-menu-open" : ""}`} id="nav">
      <div className="nav__inner">
        <a href="#top" className="nav__mark" aria-label="Home">MA</a>

        <nav className="nav__links" aria-label="Main navigation">
          {NAV_ITEMS.map(({ id, label }) => (
            <a
              key={id}
              href={`#${id}`}
              className={activeSection === id ? "is-current" : undefined}
              aria-current={activeSection === id ? "location" : undefined}
            >
              {label}
            </a>
          ))}
        </nav>

        <a href="mailto:ajazmd8055@gmail.com" className="nav__cta">Hire me</a>

        <button
          className={`nav__burger${menuOpen ? " is-open" : ""}`}
          id="burger"
          ref={menuButtonRef}
          type="button"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          aria-controls="navMobile"
          onClick={() => setMenuOpen(open => !open)}
        >
          <span></span><span></span><span></span>
        </button>
      </div>

      <nav
        className={`nav__mobile${menuOpen ? " is-open" : ""}`}
        id="navMobile"
        aria-label="Mobile navigation"
        onKeyDown={event => {
          if (event.key === "Escape") {
            closeMenu();
            menuButtonRef.current?.focus();
          }
        }}
      >
        {NAV_ITEMS.map(({ id, label }) => (
          <a key={id} href={`#${id}`} onClick={closeMenu} aria-current={activeSection === id ? "location" : undefined}>{label}</a>
        ))}
        <a className="nav__mobile-cta" href="mailto:ajazmd8055@gmail.com" onClick={closeMenu}>Hire me ↗</a>
      </nav>
    </header>
  );
}
