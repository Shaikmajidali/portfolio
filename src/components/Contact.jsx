import { useState } from 'react';
import { FaEnvelope, FaGithub, FaLinkedinIn, FaCopy } from 'react-icons/fa6';
import Cosmos from './Cosmos.jsx';
import { Button } from './ui.jsx';
import { profile } from '../data/profile.js';

export default function Contact() {
  const [status, setStatus] = useState('');
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setStatus('Email address copied.');
    } catch {
      setStatus('Copy is blocked here. Select the address and copy it.');
    }
  };

  return (
    <section id="contact" className="section contact tone-lavender" aria-labelledby="contact-title">
      <Cosmos stars={30} seed={9} />
      <div className="wrap">
        <div className="contact-head">
          <h2 id="contact-title">Have A Developer Opportunity? Let&rsquo;s Discuss</h2>
          <p>I am looking forward to contributing to real-world software development projects.</p>
        </div>
        <ul className="channels">
          <li className="channel channel-mail">
            <span className="dot"><FaEnvelope aria-hidden="true" /></span>
            <h3>Email</h3>
            <p className="email">
              <span>{profile.email}</span>
              <button type="button" onClick={copy} aria-label="Copy email address"><FaCopy /></button>
            </p>
            <Button href={`mailto:${profile.email}`} icon={FaEnvelope}>Email Me</Button>
          </li>
          <li className="channel channel-in">
            <span className="dot"><FaLinkedinIn aria-hidden="true" /></span>
            <h3>LinkedIn</h3>
            <p>shaik-majid-ali-56984230b</p>
            <Button href={profile.linkedin} variant="outline" icon={FaLinkedinIn}>LinkedIn</Button>
          </li>
          <li className="channel channel-gh">
            <span className="dot"><FaGithub aria-hidden="true" /></span>
            <h3>GitHub</h3>
            <p>{profile.githubUser}</p>
            <Button href={profile.github} variant="outline" icon={FaGithub}>GitHub</Button>
          </li>
        </ul>
        <p className="notice center" role="status">{status}</p>
      </div>
    </section>
  );
}
