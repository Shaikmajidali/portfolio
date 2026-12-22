import { FaTrophy, FaMedal, FaCircleCheck } from 'react-icons/fa6';
import { achievements } from '../data/profile.js';

const icons = { 'First Prize': FaTrophy, 'Second Prize': FaMedal, Completed: FaCircleCheck };

export default function Achievements() {
  return (
    <section id="achievements" className="section tone-rose" aria-labelledby="achievements-title">
      <div className="wrap">
        <h2 id="achievements-title">Achievements</h2>
        <ul className="achievements">
          {achievements.map((a) => {
            const Glyph = icons[a.rank];
            return (
              <li key={a.title} className="edge-card reveal">
                <span className="dot"><Glyph aria-hidden="true" /></span>
                <strong>{a.rank}</strong>
                <h3>{a.title}</h3>
                <p>{a.note}</p>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
