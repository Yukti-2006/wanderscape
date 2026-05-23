import { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';
import styles from './Navbar.module.css';
const NAV_LINKS = [
  { to:'/',            label:'Home',         end:true  },
  { to:'/about',       label:'About',        end:false },
  { to:'/services',    label:'Services',     end:false },
  { to:'/api-explorer',label:'API Explorer', end:false },
  { to:'/contact',     label:'Contact',      end:false },
];
function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const [open, setOpen] = useState(false);
  return (
    <nav className={styles.navbar}>
      <NavLink to="/" className={styles.brand} onClick={() => setOpen(false)}>✈ WanderScape</NavLink>
      <div className={styles.links}>
        {NAV_LINKS.map((l) => (
          <NavLink key={l.to} to={l.to} end={l.end} className={({ isActive }) => `${styles.link} ${isActive ? styles.active : ''}`}>{l.label}</NavLink>
        ))}
      </div>
      <div className={styles.controls}>
        <button className={styles.themeBtn} onClick={toggleTheme} title="Toggle theme">{theme === 'dark' ? '☀️' : '🌙'}</button>
        <button className={styles.hamburger} onClick={() => setOpen((o) => !o)}>{open ? '✕' : '☰'}</button>
      </div>
      {open && (
        <div className={styles.mobileMenu}>
          {NAV_LINKS.map((l) => (
            <NavLink key={l.to} to={l.to} end={l.end} className={({ isActive }) => `${styles.mobileLink} ${isActive ? styles.active : ''}`} onClick={() => setOpen(false)}>{l.label}</NavLink>
          ))}
        </div>
      )}
    </nav>
  );
}
export default Navbar;
