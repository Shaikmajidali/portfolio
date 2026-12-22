import { FaEnvelope, FaGithub, FaLinkedinIn } from 'react-icons/fa6';
import Logo from './Logo.jsx';
import { external } from './ui.jsx';
import { profile } from '../data/profile.js';

export default function Footer() {
  return (
    <footer className="footer tone-cream">
      <div className="wrap footer-grid">
        <div><Logo /><p>{profile.title} based in {profile.location}.</p></div>
        <div className="footer-right">
          <nav aria-label="Footer"><a href="#home">Home</a><a href="#about">About Me</a><a href="#contact">Contact</a></nav>
          <div className="footer-icons">
            <a href={profile.linkedin} aria-label="LinkedIn" {...external}><FaLinkedinIn /></a>
            <a href={profile.github} aria-label="GitHub" {...external}><FaGithub /></a>
            <a href={`mailto:${profile.email}`} aria-label="Email"><FaEnvelope /></a>
          </div>
        </div>
      </div>
    </footer>
  );
}
