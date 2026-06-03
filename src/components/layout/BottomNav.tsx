import { NavLink } from 'react-router-dom';

export function BottomNav() {
  return (
    <nav className="bottom-nav" aria-label="Основная навигация">
      <NavLink to="/" className={({ isActive }) => `bottom-nav__link ${isActive ? 'bottom-nav__link--active' : ''}`} end>
        <span className="bottom-nav__icon" aria-hidden>♪</span>
        Библиотека
      </NavLink>
      <NavLink
        to="/favorites"
        className={({ isActive }) => `bottom-nav__link ${isActive ? 'bottom-nav__link--active' : ''}`}
      >
        <span className="bottom-nav__icon" aria-hidden>♥</span>
        Избранное
      </NavLink>
    </nav>
  );
}
