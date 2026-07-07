import { useState, useEffect, useMemo } from 'react';
import { motion } from 'motion/react';
import { Github, Star, GitFork, ExternalLink, AlertTriangle, RefreshCw, Users, BookOpen } from 'lucide-react';
import { githubStatsPlaceholder } from '../data';

interface RepoData {
  name: string;
  description: string | null;
  html_url: string;
  stargazers_count: number;
  forks_count: number;
  language: string | null;
}

interface UserData {
  avatar_url: string;
  login: string;
  bio: string | null;
  public_repos: number;
  followers: number;
}

const LANG_COLORS: Record<string, string> = {
  JavaScript: '#f1e05a', TypeScript: '#3178c6', Python: '#3572A5',
  HTML: '#e34c26', CSS: '#563d7c', Java: '#b07219', Go: '#00ADD8',
  Rust: '#dea584', Ruby: '#701516', Shell: '#89e051',
};

export default function GithubStats() {
  const [userData, setUserData] = useState<UserData | null>(null);
  const [topRepos, setTopRepos] = useState<RepoData[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const username = githubStatsPlaceholder.username;

  const fetchData = async () => {
    setLoading(true);
    setError(false);
    try {
      const [userRes, reposRes] = await Promise.all([
        fetch(`https://api.github.com/users/${username}`),
        fetch(`https://api.github.com/users/${username}/repos?sort=updated&per_page=4`),
      ]);
      if (!userRes.ok || !reposRes.ok) throw new Error('API error');
      const user = await userRes.json();
      const repos = await reposRes.json();
      setUserData(user);
      setTopRepos(repos);
    } catch {
      setError(true);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchData(); }, []);

  // Generate contribution heatmap data (mockup)
  const heatmapCells = useMemo(() =>
    Array.from({ length: 91 }, () => Math.random()), []
  );

  const getHeatColor = (val: number) => {
    if (val < 0.2) return 'rgba(16, 185, 129, 0.05)';
    if (val < 0.4) return 'rgba(16, 185, 129, 0.15)';
    if (val < 0.6) return 'rgba(16, 185, 129, 0.3)';
    if (val < 0.8) return 'rgba(16, 185, 129, 0.5)';
    return 'rgba(16, 185, 129, 0.75)';
  };

  const stats = [
    { icon: BookOpen, label: 'Repositories', value: userData?.public_repos || githubStatsPlaceholder.reposCount },
    { icon: Star, label: 'Stars Earned', value: githubStatsPlaceholder.starsCount },
    { icon: Users, label: 'Contributions', value: githubStatsPlaceholder.contributionsThisYear },
  ];

  return (
    <div className="journey-section relative">
      <div className="nebula nebula-cyan" style={{ width: '400px', height: '400px', top: '-50px', right: '-100px', opacity: 0.12 }} />

      <div className="max-w-6xl mx-auto relative z-10">
        <motion.div className="chapter-marker" initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
          Chapter 04 — Mission Control
        </motion.div>
        <motion.h2 className="section-title" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }}>
          <span className="gradient-text">GitHub Activity</span>
        </motion.h2>

        {loading ? (
          /* Skeleton loader */
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-8">
            {[1, 2, 3].map(i => (
              <div key={i} className="glass-card p-6 animate-pulse">
                <div className="h-4 rounded-full mb-3" style={{ background: 'rgba(139,92,246,0.1)', width: '60%' }} />
                <div className="h-8 rounded-full" style={{ background: 'rgba(139,92,246,0.08)', width: '40%' }} />
              </div>
            ))}
          </div>
        ) : error ? (
          /* Error / Fallback */
          <motion.div className="glass-card p-6 mt-8" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <div className="flex items-center gap-3 mb-4">
              <AlertTriangle size={20} style={{ color: 'var(--j-amber)' }} />
              <span className="text-sm font-medium" style={{ color: 'var(--j-amber)' }}>Could not fetch live data — showing cached stats</span>
            </div>
            <button onClick={fetchData}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium cursor-pointer border-none"
              style={{ background: 'linear-gradient(135deg, var(--j-violet), var(--j-cyan))', color: 'white' }}>
              <RefreshCw size={14} /> Retry
            </button>
          </motion.div>
        ) : null}

        {/* Stats cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-8">
          {stats.map((stat, i) => (
            <motion.div key={stat.label} className="glass-card p-5 text-center"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}>
              <stat.icon size={20} className="mx-auto mb-2" style={{ color: 'var(--j-violet-light)' }} />
              <div className="text-3xl font-display font-bold gradient-text">{stat.value}</div>
              <div className="text-xs font-mono mt-1" style={{ color: 'var(--j-text-dim)' }}>{stat.label}</div>
            </motion.div>
          ))}
        </div>

        {/* Top Repos */}
        {topRepos.length > 0 && (
          <div className="mt-8">
            <h3 className="text-sm font-mono mb-4" style={{ color: 'var(--j-text-muted)' }}>// Recent Repositories</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {topRepos.map((repo, i) => (
                <motion.a
                  key={repo.name}
                  href={repo.html_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glass-card p-5 no-underline block group"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  whileHover={{ scale: 1.02 }}
                >
                  <div className="flex items-start justify-between mb-2">
                    <span className="font-semibold text-sm" style={{ color: 'var(--j-text)' }}>{repo.name}</span>
                    <ExternalLink size={14} style={{ color: 'var(--j-text-dim)' }} />
                  </div>
                  <p className="text-xs line-clamp-2 mb-3" style={{ color: 'var(--j-text-muted)' }}>
                    {repo.description || 'No description'}
                  </p>
                  <div className="flex items-center gap-4 text-xs" style={{ color: 'var(--j-text-dim)' }}>
                    {repo.language && (
                      <span className="flex items-center gap-1">
                        <span className="w-2.5 h-2.5 rounded-full" style={{ background: LANG_COLORS[repo.language] || '#888' }} />
                        {repo.language}
                      </span>
                    )}
                    <span className="flex items-center gap-1"><Star size={11} />{repo.stargazers_count}</span>
                    <span className="flex items-center gap-1"><GitFork size={11} />{repo.forks_count}</span>
                  </div>
                </motion.a>
              ))}
            </div>
          </div>
        )}

        {/* Language breakdown */}
        <motion.div className="mt-8" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
          <h3 className="text-sm font-mono mb-4" style={{ color: 'var(--j-text-muted)' }}>// Language Distribution</h3>
          <div className="glass-card p-5">
            <div className="flex gap-1 h-3 rounded-full overflow-hidden mb-4" style={{ background: 'rgba(139,92,246,0.05)' }}>
              {githubStatsPlaceholder.topLanguages.map((lang) => (
                <motion.div key={lang.name} style={{ background: lang.color, width: `${lang.percentage}%` }}
                  initial={{ width: 0 }} whileInView={{ width: `${lang.percentage}%` }} viewport={{ once: true }}
                  transition={{ duration: 1, delay: 0.3 }} className="rounded-full"
                />
              ))}
            </div>
            <div className="flex flex-wrap gap-4">
              {githubStatsPlaceholder.topLanguages.map((lang) => (
                <span key={lang.name} className="flex items-center gap-2 text-xs" style={{ color: 'var(--j-text-muted)' }}>
                  <span className="w-2.5 h-2.5 rounded-full" style={{ background: lang.color }} />
                  {lang.name} ({lang.percentage}%)
                </span>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Contribution Heatmap */}
        <motion.div className="mt-8" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.2 }}>
          <h3 className="text-sm font-mono mb-4" style={{ color: 'var(--j-text-muted)' }}>// Contribution Activity</h3>
          <div className="glass-card p-5 overflow-x-auto">
            <div className="grid gap-[3px]" style={{ gridTemplateRows: 'repeat(7, 1fr)', gridAutoFlow: 'column', gridAutoColumns: '12px', minWidth: '180px' }}>
              {heatmapCells.map((val, i) => (
                <motion.div key={i} className="w-3 h-3 rounded-sm"
                  style={{ background: getHeatColor(val) }}
                  initial={{ opacity: 0, scale: 0 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.005 }}
                />
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
