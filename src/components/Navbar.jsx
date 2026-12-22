import { useEffect, useState } from 'react';
import { FaBars, FaXmark } from 'react-icons/fa6';
import Logo from './Logo.jsx';
import ThemeToggle from './ThemeToggle.jsx';
import { nav } from '../data/profile.js';
import { useActiveSection } from '../hooks/useActiveSection.js';

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const active = useActiveSection([...nav.map(([id]) => id), 'contact']);
  const close = () => setOpen(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <header className="navbar">
      <div className="wrap navbar-row">
        <Logo />
        <button type="button" className="menu-toggle" aria-expanded={open} aria-controls="primary-nav"
          aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen(!open)}>
          {open ? <FaXmark size={22} /> : <FaBars size={22} />}
        </button>
        <nav id="primary-nav" className={`nav${open ? ' is-open' : ''}`} aria-label="Primary">
          <div className="nav-links">
            {nav.map(([id, label]) => (
              <a key={id} href={`#${id}`} aria-current={active === id ? 'true' : undefined} onClick={close}>{label}</a>
            ))}
          </div>
          <a className="btn btn-primary nav-cta" href="#contact" onClick={close}>Let&rsquo;s Talk</a>
        </nav>
        <ThemeToggle />
      </div>
    </header>
  );
}
