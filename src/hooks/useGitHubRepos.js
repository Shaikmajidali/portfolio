import { useEffect, useState } from 'react';

const CACHE_MS = 10 * 60 * 1000;

// Public, unauthenticated GitHub API (60 requests per hour per visitor), cached for 10 minutes.
export function useGitHubRepos(user) {
  const [state, setState] = useState({ status: 'loading', repos: [] });

  useEffect(() => {
    const controller = new AbortController();
    const key = `repos:${user}`;
    try {
      const hit = JSON.parse(sessionStorage.getItem(key));
      if (hit && Date.now() - hit.at < CACHE_MS) {
        setState({ status: 'ready', repos: hit.repos });
        return;
      }
    } catch { /* storage unavailable */ }

    const timer = setTimeout(() => controller.abort('timeout'), 8000);
    fetch(`https://api.github.com/users/${user}/repos?per_page=100&sort=pushed`, {
      signal: controller.signal,
      headers: { Accept: 'application/vnd.github+json' },
    })
      .then((res) => (res.ok ? res.json() : Promise.reject(new Error(res.status))))
      .then((data) => {
        const repos = data
          .filter((r) => !r.fork)
          .map(({ name, description, html_url, language, stargazers_count, pushed_at, homepage }) => ({
            name, description, html_url, language, stargazers_count, pushed_at, homepage,
          }));
        try { sessionStorage.setItem(key, JSON.stringify({ at: Date.now(), repos })); } catch { /* ignore */ }
        setState({ status: 'ready', repos });
      })
      .catch(() => {
        if (controller.signal.aborted && controller.signal.reason !== 'timeout') return;
        setState({ status: 'error', repos: [] });
      })
      .finally(() => clearTimeout(timer));

    return () => { clearTimeout(timer); controller.abort('unmount'); };
  }, [user]);

  return state;
}
