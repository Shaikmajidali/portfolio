import { useEffect, useRef } from 'react';
import { FaXmark, FaGithub, FaArrowRight, FaCheck } from 'react-icons/fa6';
import ProjectArt from './ProjectArt.jsx';
import Gallery from './Gallery.jsx';
import { Button } from './ui.jsx';
import { TechIcon } from './tech.jsx';
import { profile } from '../data/profile.js';

export default function ProjectDialog({ project, onClose }) {
  const ref = useRef(null);
  useEffect(() => {
    if (project && !ref.current.open) ref.current.showModal();
  }, [project]);

  return (
    <dialog ref={ref} className="dialog" aria-labelledby="dialog-title" onClose={onClose}
      onClick={(e) => e.target === ref.current && ref.current.close()}>
      {project && (
        <div>
          <button type="button" className="dialog-close" aria-label="Close" onClick={() => ref.current.close()}><FaXmark /></button>
          {project.gallery ? <Gallery key={project.name} slides={project.gallery} name={project.name} /> : <ProjectArt project={project} />}
          <div className="dialog-body">
            <p className="kicker">{project.label}</p>
            <h3 id="dialog-title">{project.name}</h3>
            <p>{project.description}</p>
            <h4>Key features</h4>
            <ul className="checks">{project.features.map((f) => <li key={f}><FaCheck aria-hidden="true" />{f}</li>)}</ul>
            <h4>Technology stack</h4>
            <ul className="chips">{project.tech.map((t) => <li key={t}><TechIcon name={t} size={16} />{t}</li>)}</ul>
            <h4>How the layers connect</h4>
            <ol className="flow">{project.layers.map((l) => <li key={l}>{l}</li>)}</ol>
            <div className="actions">
              <Button href={project.repo || profile.github} variant="outline" icon={FaGithub}>
                {project.repo ? 'GitHub' : 'GitHub Profile'}
              </Button>
              {project.demo && <Button href={project.demo} icon={FaArrowRight}>Live Demo</Button>}
            </div>
            {!project.repo && <p className="notice">The source code for this project is not public yet.</p>}
          </div>
        </div>
      )}
    </dialog>
  );
}
