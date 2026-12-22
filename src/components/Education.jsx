import { FaGraduationCap, FaBuildingColumns } from 'react-icons/fa6';
import { education } from '../data/profile.js';

export default function Education() {
  return (
    <section id="education" className="section tone-blue" aria-labelledby="education-title">
      <div className="wrap">
        <h2 id="education-title">My Education</h2>
        <ol className="timeline">
          {education.map((e, i) => (
              <li key={e.degree} className="reveal">
                <span className="node" aria-hidden="true">{i ? <FaBuildingColumns /> : <FaGraduationCap />}</span>
                <div className="edge-card">
                  <p className="period">{e.period}</p>
                  <h3>{e.degree}</h3>
                  {e.place && <p>{e.place}</p>}
                </div>
              </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
