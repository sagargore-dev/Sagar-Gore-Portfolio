import React, { useMemo } from 'react';
import { motion } from 'framer-motion';
import {
  Activity,
  CalendarDays,
  ExternalLink,
  FolderGit2,
  GitFork,
  Github,
  RefreshCw,
  Star,
  UserPlus,
  Users,
  WifiOff,
} from 'lucide-react';
import { portfolioConfig } from '../../config/portfolioConfig';
import { personalInfo, projectsData } from '../../data/portfolioData';
import { ContributionDay, useGitHubProfile } from '../../hooks/useGitHubProfile';
import { SectionHeading } from '../common/SectionHeading';

const languageColors: Record<string, string> = {
  JavaScript: 'bg-amber-400',
  TypeScript: 'bg-blue-500',
  Python: 'bg-cyan-400',
  Java: 'bg-orange-500',
  HTML: 'bg-rose-500',
  CSS: 'bg-violet-500',
  PHP: 'bg-indigo-400',
  'Jupyter Notebook': 'bg-orange-400',
};

const contributionLevelClasses: Record<0 | 1 | 2 | 3 | 4, string> = {
  0: 'bg-slate-200/80 dark:bg-white/[0.06]',
  1: 'bg-blue-500/35 dark:bg-blue-500/35',
  2: 'bg-blue-500/60 dark:bg-blue-500/60',
  3: 'bg-violet-500/75 dark:bg-cyan-500/75',
  4: 'bg-cyan-500 dark:bg-cyan-400 shadow-[0_0_6px_rgba(6,182,212,0.5)]',
};

function groupIntoWeeks(days: ContributionDay[]): ContributionDay[][] {
  const recentDays = days.slice(-182); // 26 weeks (~6 months) cleanly fits responsive cards
  const weeks: ContributionDay[][] = [];
  for (let i = 0; i < recentDays.length; i += 7) {
    weeks.push(recentDays.slice(i, i + 7));
  }
  return weeks;
}

export const GitHubSection: React.FC = () => {
  const {
    status,
    profile,
    repos,
    languages,
    totalStars,
    contributions,
    errorMessage,
    lastSyncedAt,
    retry,
  } = useGitHubProfile(portfolioConfig.githubUsername);

  const verifiedFallbackRepos = projectsData.filter((p) => p.githubUrl !== null);

  const contributionWeeks = useMemo(
    () => (contributions?.days ? groupIntoWeeks(contributions.days) : []),
    [contributions],
  );

  return (
    <section id="github" className="relative py-16 sm:py-24 lg:py-28">
      <div aria-hidden="true" className="section-divider absolute top-0 left-0 right-0" />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Open Source & GitHub"
          title="Live repository"
          highlight="ecosystem."
          subtitle="Synchronizes directly with the official GitHub REST API and contribution graph when available, with honest loading, empty, and verified fallback states."
        />

        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.55 }}
          className="glass-panel border-gradient rounded-3xl p-5 sm:p-8"
        >
          {/* Profile Header Bar */}
          <div className="flex flex-col justify-between gap-6 border-b border-slate-200/70 pb-6 dark:border-white/10 lg:flex-row lg:items-center">
            <div className="flex min-w-0 items-center gap-4">
              {status === 'success' && profile?.avatar_url ? (
                <img
                  src={profile.avatar_url}
                  alt={`${profile.login} GitHub avatar`}
                  width={64}
                  height={64}
                  className="h-16 w-16 shrink-0 rounded-2xl border border-blue-500/30 object-cover shadow-glow"
                />
              ) : (
                <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-blue-500/30 bg-blue-500/10 text-blue-600 dark:text-cyan-300">
                  <Github className="h-8 w-8" />
                </div>
              )}

              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2.5">
                  <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                    {profile?.name || personalInfo.name}
                  </h3>
                  <span className="rounded-full border border-slate-300/70 bg-slate-100/80 px-2.5 py-0.5 font-mono text-xs text-slate-600 dark:border-white/10 dark:bg-white/[0.05] dark:text-cyan-300">
                    @{portfolioConfig.githubUsername}
                  </span>
                </div>
                <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                  {profile?.bio || personalInfo.title}
                </p>
                <div className="mt-2 flex items-center gap-2 text-xs">
                  {status === 'loading' && (
                    <span className="font-mono text-blue-600 dark:text-blue-400">
                      Syncing live GitHub API...
                    </span>
                  )}
                  {status === 'success' && (
                    <span className="inline-flex items-center gap-1.5 font-mono text-emerald-700 dark:text-emerald-300">
                      <span className="h-2 w-2 rounded-full bg-emerald-400" />
                      Live GitHub API Synced {lastSyncedAt ? `(${lastSyncedAt})` : ''}
                    </span>
                  )}
                  {status === 'fallback' && (
                    <span className="inline-flex items-center gap-1.5 font-mono text-amber-700 dark:text-amber-300">
                      <WifiOff className="h-3.5 w-3.5" />
                      Offline / API Fallback Mode
                    </span>
                  )}
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={retry}
                disabled={status === 'loading'}
                className="glass-panel inline-flex min-h-[40px] items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold text-slate-700 transition hover:border-blue-500/40 hover:text-blue-600 disabled:opacity-60 dark:text-slate-200 dark:hover:text-cyan-300"
              >
                <RefreshCw className={`h-3.5 w-3.5 ${status === 'loading' ? 'animate-spin' : ''}`} />
                <span>Refresh API</span>
              </button>

              <a
                href={personalInfo.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[40px] items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 via-violet-600 to-cyan-500 px-4 py-2 text-xs font-semibold text-white shadow-glow transition hover:brightness-110"
              >
                <Github className="h-4 w-4" />
                <span>Open GitHub Profile</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          {/* Loading Skeleton State */}
          {status === 'loading' && (
            <div className="mt-6 space-y-6" aria-busy="true" aria-label="Loading GitHub profile data">
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                {[0, 1, 2, 3].map((i) => (
                  <div
                    key={i}
                    className="h-24 animate-pulse rounded-2xl border border-slate-200/70 bg-slate-200/60 dark:border-white/10 dark:bg-white/[0.04]"
                  />
                ))}
              </div>
              <div className="h-28 animate-pulse rounded-2xl border border-slate-200/70 bg-slate-200/60 dark:border-white/10 dark:bg-white/[0.04]" />
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {[0, 1, 2].map((i) => (
                  <div
                    key={i}
                    className="h-36 animate-pulse rounded-2xl border border-slate-200/70 bg-slate-200/60 dark:border-white/10 dark:bg-white/[0.04]"
                  />
                ))}
              </div>
            </div>
          )}

          {/* Live GitHub Stats, Language Breakdown & Contribution Heatmap */}
          {status === 'success' && profile && (
            <div className="mt-6 space-y-6">
              <div className="grid gap-6 lg:grid-cols-12">
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:col-span-6 lg:grid-cols-2 xl:grid-cols-4">
                  <div className="rounded-2xl border border-slate-200/80 bg-slate-100/75 p-4 dark:border-white/10 dark:bg-white/[0.03]">
                    <FolderGit2 className="h-4 w-4 text-blue-600 dark:text-cyan-300" />
                    <p className="mt-2 font-display text-2xl font-bold text-slate-900 dark:text-white">
                      {profile.public_repos}
                    </p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">Public Repos</p>
                  </div>

                  <div className="rounded-2xl border border-slate-200/80 bg-slate-100/75 p-4 dark:border-white/10 dark:bg-white/[0.03]">
                    <Star className="h-4 w-4 text-amber-500 dark:text-amber-400" />
                    <p className="mt-2 font-display text-2xl font-bold text-slate-900 dark:text-white">
                      {totalStars}
                    </p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">Total Stars</p>
                  </div>

                  <div className="rounded-2xl border border-slate-200/80 bg-slate-100/75 p-4 dark:border-white/10 dark:bg-white/[0.03]">
                    <Users className="h-4 w-4 text-violet-600 dark:text-violet-300" />
                    <p className="mt-2 font-display text-2xl font-bold text-slate-900 dark:text-white">
                      {profile.followers}
                    </p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">Followers</p>
                  </div>

                  <div className="rounded-2xl border border-slate-200/80 bg-slate-100/75 p-4 dark:border-white/10 dark:bg-white/[0.03]">
                    <UserPlus className="h-4 w-4 text-cyan-600 dark:text-cyan-300" />
                    <p className="mt-2 font-display text-2xl font-bold text-slate-900 dark:text-white">
                      {profile.following}
                    </p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">Following</p>
                  </div>
                </div>

                {/* Language Breakdown */}
                <div className="rounded-2xl border border-slate-200/80 bg-slate-100/75 p-4 dark:border-white/10 dark:bg-white/[0.03] lg:col-span-6">
                  <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                    <span className="flex items-center gap-2 text-xs font-semibold tracking-wider text-slate-600 uppercase dark:text-slate-300">
                      <Activity className="h-4 w-4 text-cyan-600 dark:text-cyan-400" />
                      Repository Languages
                    </span>
                    <span className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
                      Computed from live repos
                    </span>
                  </div>

                  {languages.length > 0 ? (
                    <>
                      <div className="flex h-3 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-white/10">
                        {languages.map((lang) => (
                          <div
                            key={lang.language}
                            style={{ width: `${Math.max(lang.percentage, 5)}%` }}
                            title={`${lang.language}: ${lang.percentage}%`}
                            className={`h-full ${languageColors[lang.language] || 'bg-blue-400'}`}
                          />
                        ))}
                      </div>
                      <div className="mt-3 flex flex-wrap gap-3">
                        {languages.map((lang) => (
                          <span
                            key={lang.language}
                            className="inline-flex items-center gap-1.5 text-xs text-slate-700 dark:text-slate-300"
                          >
                            <span
                              className={`h-2.5 w-2.5 rounded-full ${languageColors[lang.language] || 'bg-blue-400'}`}
                            />
                            <span className="font-medium">{lang.language}</span>
                            <span className="font-mono text-[11px] text-slate-500">
                              {lang.percentage}%
                            </span>
                          </span>
                        ))}
                      </div>
                    </>
                  ) : (
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      No primary language metadata returned by public repositories.
                    </p>
                  )}
                </div>
              </div>

              {/* Real Contribution Heatmap (when live contribution data returned) */}
              <div className="rounded-2xl border border-slate-200/80 bg-slate-100/75 p-4 dark:border-white/10 dark:bg-white/[0.03] sm:p-5">
                <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                  <span className="flex items-center gap-2 text-xs font-semibold tracking-wider text-slate-600 uppercase dark:text-slate-300">
                    <CalendarDays className="h-4 w-4 text-blue-600 dark:text-cyan-400" />
                    Contribution Graph
                  </span>
                  {contributions ? (
                    <span className="font-mono text-xs text-blue-600 dark:text-cyan-300">
                      {contributions.total.toLocaleString()} contributions in the last year
                    </span>
                  ) : (
                    <span className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
                      Live graph hosted on GitHub
                    </span>
                  )}
                </div>

                {contributions && contributionWeeks.length > 0 ? (
                  <>
                    <div className="overflow-x-auto pb-1">
                      <div className="inline-flex gap-1">
                        {contributionWeeks.map((week, wIdx) => (
                          <div key={wIdx} className="flex flex-col gap-1">
                            {week.map((day) => (
                              <span
                                key={day.date}
                                title={`${day.date}: ${day.count} contribution${day.count === 1 ? '' : 's'}`}
                                className={`h-3 w-3 rounded-[3px] transition-transform hover:scale-125 ${contributionLevelClasses[day.level]}`}
                              />
                            ))}
                          </div>
                        ))}
                      </div>
                    </div>
                    <div className="mt-2.5 flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400">
                      <span>Last 26 weeks</span>
                      <div className="flex items-center gap-1">
                        <span>Less</span>
                        {([0, 1, 2, 3, 4] as const).map((lvl) => (
                          <span
                            key={lvl}
                            className={`h-2.5 w-2.5 rounded-[2px] ${contributionLevelClasses[lvl]}`}
                          />
                        ))}
                        <span>More</span>
                      </div>
                    </div>
                  </>
                ) : (
                  <p className="text-xs text-slate-600 dark:text-slate-400">
                    Contribution calendar feed is currently unavailable from this browser session.{' '}
                    <a
                      href={personalInfo.socials.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold text-blue-600 underline decoration-blue-500/40 underline-offset-2 dark:text-cyan-300"
                    >
                      Inspect full contribution history on GitHub
                    </a>
                    .
                  </p>
                )}
              </div>
            </div>
          )}

          {/* Fallback Status Notice */}
          {status === 'fallback' && errorMessage && (
            <div className="mt-6 rounded-2xl border border-amber-500/25 bg-amber-500/10 p-4 text-xs text-amber-800 dark:text-amber-200">
              <p className="font-semibold">Live GitHub API Unavailable ({errorMessage})</p>
              <p className="mt-1 opacity-90">
                Displaying only verified project repositories linked to{' '}
                <code className="font-mono">@{portfolioConfig.githubUsername}</code> without synthetic metrics.
              </p>
            </div>
          )}

          {/* Repository Cards (Live, Empty State, or Verified Fallback) */}
          {status !== 'loading' && (
            <div className="mt-7">
              {status === 'success' && repos.length === 0 ? (
                <div className="rounded-2xl border border-slate-200/80 bg-slate-100/60 p-8 text-center dark:border-white/10 dark:bg-white/[0.03]">
                  <p className="font-display text-base font-semibold text-slate-800 dark:text-white">
                    No public non-fork repositories returned yet.
                  </p>
                  <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                    Visit{' '}
                    <a
                      href={personalInfo.socials.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-600 underline dark:text-cyan-300"
                    >
                      @{portfolioConfig.githubUsername}
                    </a>{' '}
                    on GitHub to browse all activity.
                  </p>
                </div>
              ) : (
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {status === 'success' && repos.length > 0
                    ? repos.map((repo) => (
                        <a
                          key={repo.id}
                          href={repo.html_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group flex flex-col justify-between rounded-2xl border border-slate-200/80 bg-white/75 p-5 transition hover:-translate-y-1 hover:border-blue-500/40 hover:shadow-glow dark:border-white/10 dark:bg-[#141925]/70"
                        >
                          <div>
                            <div className="flex items-center justify-between gap-2">
                              <span className="truncate font-display text-base font-bold text-slate-900 group-hover:text-blue-600 dark:text-white dark:group-hover:text-cyan-300">
                                {repo.name}
                              </span>
                              <ExternalLink className="h-3.5 w-3.5 shrink-0 text-slate-400 group-hover:text-cyan-400" />
                            </div>
                            <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                              {repo.description || 'Repository hosted on GitHub.'}
                            </p>
                          </div>

                          <div className="mt-4 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                            <span className="inline-flex items-center gap-1.5 font-mono">
                              <span
                                className={`h-2 w-2 rounded-full ${
                                  repo.language ? languageColors[repo.language] || 'bg-cyan-400' : 'bg-slate-400'
                                }`}
                              />
                              {repo.language || 'Code'}
                            </span>

                            <div className="flex items-center gap-3 font-mono">
                              <span className="inline-flex items-center gap-1" title="Stars">
                                <Star className="h-3.5 w-3.5 text-amber-400" />
                                {repo.stargazers_count}
                              </span>
                              <span className="inline-flex items-center gap-1" title="Forks">
                                <GitFork className="h-3.5 w-3.5" />
                                {repo.forks_count}
                              </span>
                            </div>
                          </div>
                        </a>
                      ))
                    : verifiedFallbackRepos.map((repo) => (
                        <a
                          key={repo.slug}
                          href={repo.githubUrl!}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group flex flex-col justify-between rounded-2xl border border-slate-200/80 bg-white/75 p-5 transition hover:-translate-y-1 hover:border-blue-500/40 hover:shadow-glow dark:border-white/10 dark:bg-[#141925]/70"
                        >
                          <div>
                            <div className="flex items-center justify-between gap-2">
                              <span className="font-display text-base font-bold text-slate-900 group-hover:text-blue-600 dark:text-white dark:group-hover:text-cyan-300">
                                {repo.title}
                              </span>
                              <ExternalLink className="h-3.5 w-3.5 shrink-0 text-slate-400 group-hover:text-cyan-400" />
                            </div>
                            <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                              {repo.description}
                            </p>
                          </div>

                          <div className="mt-4 flex flex-wrap gap-1.5">
                            {repo.technologies.slice(0, 3).map((tech) => (
                              <span
                                key={tech}
                                className="rounded border border-slate-200 bg-slate-100/80 px-2 py-0.5 font-mono text-[10px] text-slate-600 dark:border-white/10 dark:bg-white/[0.05] dark:text-slate-300"
                              >
                                {tech}
                              </span>
                            ))}
                          </div>
                        </a>
                      ))}
                </div>
              )}
            </div>
          )}
        </motion.div>
      </div>
    </section>
  );
};
