import { useState } from 'react';
import { FaGithub, FaArrowRight } from 'react-icons/fa6';
import Cosmos from './Cosmos.jsx';
import ProjectArt from './ProjectArt.jsx';
import ProjectDialog from './ProjectDialog.jsx';
import { Button } from './ui.jsx';
import { TechIcon } from './tech.jsx';
import { projects, profile, achievements } from '../data/profile.js';

const count = (rank) => achievements.filter((a) => a.rank === rank).length;

export default function Projects() {
  const [open, setOpen] = useState(null);
  const stats = [['Featured projects', projects.length], ['First prizes', count('First Prize')], ['Second prize', count('Second Prize')]];

  return (
    <>
      <section id="projects" className="section tone-cream" aria-labelledby="projects-title">
        <Cosmos stars={12} seed={5} lines={false} />
        <div className="wrap">
          <h2 id="projects-title" className="center">My Featured Projects</h2>
          <div className="projects">
            {projects.map((p) => (
              <article key={p.name} className={`project project-${p.art} reveal`}>
                <div className="project-info">
                  <h3>{p.name}</h3>
                  <p className="kicker">{p.subtitle}</p>
                  <p className="desc">{p.description}</p>
                  <ul className="stack" aria-label="Technology stack">
                    {p.tech.map((t) => <li key={t} title={t}><TechIcon name={t} size={19} /><span className="sr-only">{t}</span></li>)}
                  </ul>
                </div>
                <button type="button" className="project-shot" onClick={() => setOpen(p)} aria-label={`View ${p.name}`}>
                  <ProjectArt project={p} />
                  <span className="shot-arrow"><FaArrowRight aria-hidden="true" /></span>
                </button>
                <div className="project-side">
                  <p className="stat"><strong>{p.stat[0]}</strong><span>{p.stat[1]}</span></p>
                  <div className="actions">
                    {p.gallery && <Button icon={FaArrowRight} onClick={() => setOpen(p)}>View Project</Button>}
                    <Button href={p.repo || profile.github} variant="outline" icon={FaGithub}
                      aria-label={p.repo ? `${p.name} on GitHub` : 'My GitHub profile'}>
                      {p.repo ? 'GitHub' : 'GitHub Profile'}
                    </Button>
                  </div>
                </div>
              </article>
            ))}
          </div>
          <p className="footnote">Project images are illustrations, not screenshots.</p>
        </div>
        <ProjectDialog project={open} onClose={() => setOpen(null)} />
      </section>
      <div className="stats tone-peach">
        <dl className="wrap">
          {stats.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
        </dl>
      </div>
    </>
  );
}
