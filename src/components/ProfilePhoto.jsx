import { FaCamera } from 'react-icons/fa6';
import { TechIcon } from './tech.jsx';
import { profile } from '../data/profile.js';

// Irregular outlined frame: straight cuts on one side, soft lobes on the other.
// Your photo is clipped to this shape.
const SHAPE =
  'M112 40 L196 76 C214 22 290 4 312 70 L372 46 L452 128 L416 176 C486 176 500 262 438 282 ' +
  'L476 356 C486 420 438 470 380 446 C350 506 262 500 244 440 L170 484 L96 420 C48 428 28 378 62 348 ' +
  'L22 236 L88 142 L52 112 Z';

const badges = ['Java', 'Oracle Database', 'JavaScript'];

export default function ProfilePhoto() {
  return (
    <div className="portrait-stage">
      <div className="orbit" aria-hidden="true" />
      <div className="portrait">
        <svg viewBox="0 0 500 500" role="img"
          aria-label={profile.photo ? `Portrait of ${profile.name}` : 'Empty space for profile photograph'}>
          <defs>
            <linearGradient id="frame-edge" x1="0" x2="1" y1="0" y2="1">
              <stop offset="0" stopColor="#8B79B8" />
              <stop offset=".55" stopColor="#E59A8A" />
              <stop offset="1" stopColor="#F0B27A" />
            </linearGradient>
            <linearGradient id="frame-fill" x1="0" x2="1" y1="0" y2="1">
              <stop offset="0" stopColor="var(--t-lavender)" />
              <stop offset=".55" stopColor="var(--t-blue)" />
              <stop offset="1" stopColor="var(--t-rose)" />
            </linearGradient>
            <clipPath id="frame-clip"><path d={SHAPE} /></clipPath>
          </defs>
          <path d={SHAPE} fill="url(#frame-fill)" />
          {profile.photo && (
            <image href={profile.photo} width="500" height="500" preserveAspectRatio="xMidYMid slice" clipPath="url(#frame-clip)" />
          )}
          <path d={SHAPE} fill="none" stroke="url(#frame-edge)" strokeWidth="4" strokeLinejoin="round" />
        </svg>
        {!profile.photo && (
          <div className="portrait-hint" aria-hidden="true">
            <FaCamera size={30} />
            <span>Your photo here</span>
          </div>
        )}
      </div>
      {badges.map((b, i) => (
        <span key={b} className={`badge glass badge-${i + 1}`} aria-hidden="true"><TechIcon name={b} size={18} />{b.split(' ')[0]}</span>
      ))}
    </div>
  );
}
