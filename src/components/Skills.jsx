import { useState } from 'react';
import { FaArrowRight, FaCode, FaServer, FaTerminal, FaDatabase, FaScrewdriverWrench } from 'react-icons/fa6';
import { Button } from './ui.jsx';
import { TechIcon, canonical } from './tech.jsx';
import { skills, projects } from '../data/profile.js';

const groupIcons = { Frontend: FaCode, Backend: FaServer, Programming: FaTerminal, Database: FaDatabase, Tools: FaScrewdriverWrench };
const usedIn = (skill) => projects.filter((p) => p.tech.map(canonical).includes(skill)).map((p) => p.name);

export default function Skills() {
  const [picked, setPicked] = useState('Java');
  const used = usedIn(picked);

  return (
    <section id="skills" className="section tone-lavender" aria-labelledby="skills-title">
      <div className="wrap split">
        <header className="split-head">
          <h2 id="skills-title">Technologies I<br />Work With</h2>
          <p>Frontend, backend and database tools for building complete web applications. Select a technology to see where I used it.</p>
          <div className="picked" role="status">
            <span className="picked-icon"><TechIcon name={picked} size={34} /></span>
            <div>
              <strong>{picked}</strong>
              <span>{used.length ? `Used in ${used.join(', ')}` : 'Part of my development toolkit'}</span>
            </div>
          </div>
          <Button href="#projects" icon={FaArrowRight}>See My Projects</Button>
        </header>
        <div className="skill-rows">
          {skills.map(({ group, items }) => {
            const Glyph = groupIcons[group];
            return (
              <div key={group} className={`skill-row skill-${group.toLowerCase()} reveal`}>
                <div className="skill-title">
                  <Glyph aria-hidden="true" />
                  <h3>{group}</h3>
                </div>
                <ul className="tiles">
                  {items.map((item) => (
                    <li key={item}>
                      <button type="button" className="tile" aria-pressed={picked === item}
                        onClick={() => setPicked(item)} onMouseEnter={() => setPicked(item)}>
                        <TechIcon name={item} size={34} />
                        <span>{item}</span>
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
