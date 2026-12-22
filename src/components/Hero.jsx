import { useState } from 'react';
import { FaGithub, FaLinkedinIn, FaLocationDot, FaDownload, FaArrowRight, FaEnvelope, FaPaperPlane } from 'react-icons/fa6';
import Cosmos from './Cosmos.jsx';
import ProfilePhoto from './ProfilePhoto.jsx';
import { Button, external } from './ui.jsx';
import { profile } from '../data/profile.js';

export default function Hero() {
  const [notice, setNotice] = useState(false);
  return (
    <section id="home" className="hero tone-cream" aria-labelledby="home-title">
      <Cosmos stars={46} />
      <div className="wrap hero-grid">
        <div className="hero-copy">
          <p className="place"><FaLocationDot aria-hidden="true" />{profile.location}</p>
          <h1 id="home-title">
            <span className="hello">Hello, I&rsquo;m</span>
            {profile.name}
          </h1>
          <p className="role">{profile.title}</p>
          <p className="intro">{profile.intro}</p>
          <div className="actions">
            <Button href="#projects" icon={FaArrowRight}>View Projects</Button>
            {profile.resume
              ? <Button href={profile.resume} variant="outline" icon={FaDownload} download="Shaik-Majid-Ali-Resume.pdf">Download Resume</Button>
              : <Button variant="outline" icon={FaDownload} onClick={() => setNotice(true)}>Download Resume</Button>}
            <Button href="#contact" variant="soft" icon={FaPaperPlane}>Contact Me</Button>
          </div>
          <p className="notice" role="status">
            {notice && <>Resume coming soon. Until then, <a href={`mailto:${profile.email}`}>request it by email</a>.</>}
          </p>
          <div className="socials">
            <a className="round gh" href={profile.github} {...external}><FaGithub aria-hidden="true" /><span>GitHub</span></a>
            <a className="round in" href={profile.linkedin} {...external}><FaLinkedinIn aria-hidden="true" /><span>LinkedIn</span></a>
            <a className="round mail" href={`mailto:${profile.email}`}><FaEnvelope aria-hidden="true" /><span>Email Me</span></a>
          </div>
        </div>
        <ProfilePhoto />
      </div>
    </section>
  );
}
