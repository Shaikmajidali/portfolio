import { FaSun, FaMoon } from 'react-icons/fa6';
import { useTheme } from '../hooks/useTheme.js';

// The highlighted button is styled from <html data-mode>, so it is right before React loads.
export default function ThemeToggle() {
  const [mode, setMode] = useTheme();
  return (
    <div className="theme" role="group" aria-label="Colour theme">
      <button type="button" className="to-light" aria-label="Light mode" title="Light mode"
        aria-pressed={mode === 'light'} onClick={() => setMode('light')}><FaSun aria-hidden="true" /></button>
      <button type="button" className="to-dark" aria-label="Dark mode" title="Dark mode"
        aria-pressed={mode === 'dark'} onClick={() => setMode('dark')}><FaMoon aria-hidden="true" /></button>
    </div>
  );
}
