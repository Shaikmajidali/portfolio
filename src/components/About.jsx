import { FaGraduationCap, FaLaptopCode, FaLocationDot, FaArrowRight } from 'react-icons/fa6';
import { Button } from './ui.jsx';
import { about, profile } from '../data/profile.js';

const facts = [
  [FaLaptopCode, 'Focus', 'Full stack Java development'],
  [FaGraduationCap, 'Education', 'BCA (2023–2026), MCA (Pursuing)'],
  [FaLocationDot, 'Location', profile.location],
];

export default function About() {
  return (
    <section id="about" className="section tone-sage" aria-labelledby="about-title">
      <div className="wrap about-grid">
        <div className="devwrap reveal">
          <div className="devcard glass">
            <div className="code-bar"><i /><i /><i /><span>Developer.java</span></div>
            <div className="dev-stage">
              <img className="dev-img" src="dev-illustration.webp" width="720" height="526"
                alt="Illustration of a developer sitting calmly with a laptop" />
            </div>
            <pre aria-hidden="true">
              <b>public class</b> <em>Developer</em> {'{'}{'\n'}
              {'  '}String role = <s>"Full Stack Java"</s>;{'\n'}
              {'  '}String[] stack = {'{'} <s>"Java"</s>, <s>"JSP"</s>, <s>"JDBC"</s> {'}'};{'\n'}
              {'}'}
            </pre>
          </div>
        </div>
        <div className="reveal">
          <h2 id="about-title">About Me</h2>
          <div className="prose">{about.map((p) => <p key={p}>{p}</p>)}</div>
          <ul className="facts">
            {facts.map(([Glyph, label, value]) => (
              <li key={label}><span className="dot"><Glyph aria-hidden="true" /></span><div><small>{label}</small>{value}</div></li>
            ))}
          </ul>
          <Button href="#contact" icon={FaArrowRight}>Get In Touch</Button>
        </div>
      </div>
    </section>
  );
}
