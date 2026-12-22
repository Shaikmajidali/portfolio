// Brand logos come from react-icons. JDBC, JSP, Servlets and Oracle have no logo in that set,
// so they use descriptive symbols.
import { FaJava, FaDatabase, FaServer, FaFileCode, FaPlug, FaCube } from 'react-icons/fa6';
import { SiJavascript, SiHtml5, SiCss, SiBootstrap, SiGit, SiGithub, SiApachetomcat, SiEclipseide } from 'react-icons/si';

const map = {
  Java: FaJava,
  'Core Java': FaJava,
  JavaScript: SiJavascript,
  HTML5: SiHtml5,
  CSS3: SiCss,
  Bootstrap: SiBootstrap,
  'Java Servlets': FaServer,
  JSP: FaFileCode,
  JDBC: FaPlug,
  'Oracle Database': FaDatabase,
  Git: SiGit,
  GitHub: SiGithub,
  'Apache Tomcat': SiApachetomcat,
  Eclipse: SiEclipseide,
};
const alias = { HTML: 'HTML5', CSS: 'CSS3', Servlets: 'Java Servlets', 'Oracle Database 21c': 'Oracle Database' };

export const canonical = (name) => alias[name] || name;

// Colour comes from the .tech-* class so each theme can keep every logo legible.
export function TechIcon({ name, size = 24 }) {
  const key = canonical(name);
  const Logo = map[key] || FaCube;
  return <Logo size={size} className={`tech tech-${key.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`} aria-hidden="true" />;
}
