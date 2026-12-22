import { FaGithub, FaArrowRight, FaFolderOpen, FaStar } from 'react-icons/fa6';
import { Button, external } from './ui.jsx';
import { useGitHubRepos } from '../hooks/useGitHubRepos.js';
import { profile, repoSnapshot } from '../data/profile.js';

const date = new Intl.DateTimeFormat('en-IN', { month: 'short', year: 'numeric', timeZone: 'Asia/Kolkata' });

export default function GitHubSection() {
  const { status, repos } = useGitHubRepos(profile.githubUser);
  const list = status === 'error' ? repoSnapshot : repos;
  const message = {
    loading: 'Loading public repositories from GitHub…',
    error: 'Live data is unavailable right now, so this is a saved list.',
    ready: repos.length ? 'Loaded live from the GitHub API.' : 'No public repositories to show yet.',
  }[status];

  return (
    <section id="github" className="section tone-beige" aria-labelledby="github-title">
      <div className="wrap split">
        <header className="split-head">
          <h2 id="github-title">Code On<br />GitHub</h2>
          <p>My public repositories and practice work.</p>
          <p className="notice" role="status">{message}</p>
          <Button href={profile.github} icon={FaGithub}>Explore My GitHub</Button>
        </header>
        <ul className="repos">
          {list.map((r) => (
            <li key={r.name}>
              <a className="repo edge-card" href={r.html_url} {...external}>
                <span className="dot"><FaFolderOpen aria-hidden="true" /></span>
                <div>
                  <h3>{r.name}</h3>
                  <p>{r.description || 'No description provided.'}</p>
                  <div className="repo-meta">
                    {r.language && <span>{r.language}</span>}
                    {r.stargazers_count > 0 && <span><FaStar aria-hidden="true" /> {r.stargazers_count}</span>}
                    {r.pushed_at && <span>Updated {date.format(new Date(r.pushed_at))}</span>}
                  </div>
                </div>
                <FaArrowRight className="repo-arrow" aria-hidden="true" />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
