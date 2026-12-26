// Navigation: a bottom bar on phones and tablets, a sidebar on desktop.
import './Nav.css';

const LINKS = [
  { id: 'today', label: 'Today', icon: '✓' },
  { id: 'history', label: 'History', icon: '▦' },
  { id: 'stats', label: 'Stats', icon: '↗' },
];

function Nav({ view, onChange, onAdd }) {
  return (
    <nav className="nav" aria-label="Main">
      <p className="nav__logo">Streakly</p>

      {LINKS.map((link) => (
        <button
          key={link.id}
          type="button"
          className={`nav__link nav__link--${link.id}`}
          aria-current={view === link.id ? 'page' : undefined}
          onClick={() => onChange(link.id)}
        >
          <span className="nav__icon" aria-hidden="true">{link.icon}</span>
          {link.label}
        </button>
      ))}

      <button type="button" className="nav__add" onClick={onAdd}>
        <span aria-hidden="true">+</span>
        <span className="nav__add-label">Add habit</span>
      </button>
    </nav>
  );
}

export default Nav;