import { useCallback, useEffect, useState } from 'react';
import { portfolioConfig } from '../config/portfolioConfig';

export interface GitHubUserProfile {
  login: string;
  name: string | null;
  avatar_url: string;
  html_url: string;
  bio: string | null;
  public_repos: number;
  followers: number;
  following: number;
  location: string | null;
  created_at: string;
}

export interface GitHubRepo {
  id: number;
  name: string;
  html_url: string;
  description: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  updated_at: string;
  topics?: string[];
  fork: boolean;
}

export interface LanguageStat {
  language: string;
  count: number;
  percentage: number;
}

export interface ContributionDay {
  date: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
}

export interface ContributionCalendarData {
  total: number;
  days: ContributionDay[];
}

interface GitHubState {
  status: 'loading' | 'success' | 'fallback';
  profile: GitHubUserProfile | null;
  repos: GitHubRepo[];
  languages: LanguageStat[];
  totalStars: number;
  totalForks: number;
  contributions: ContributionCalendarData | null;
  errorMessage: string | null;
  lastSyncedAt: string | null;
}

async function fetchContributionCalendar(
  username: string,
  parentSignal?: AbortSignal,
): Promise<ContributionCalendarData | null> {
  const timeoutController = new AbortController();
  const timeoutId = window.setTimeout(() => timeoutController.abort(), 5000);

  const abortFromParent = () => timeoutController.abort();
  parentSignal?.addEventListener('abort', abortFromParent, { once: true });

  try {
    const res = await fetch(
      `https://github-contributions-api.jogruber.de/v4/${encodeURIComponent(username)}?y=last`,
      { signal: timeoutController.signal },
    );
    if (!res.ok) return null;

    const json = (await res.json()) as {
      total?: Record<string, number>;
      contributions?: Array<{ date: string; count: number; level: number }>;
    };

    if (!Array.isArray(json.contributions) || json.contributions.length === 0) {
      return null;
    }

    const totalFromApi = json.total?.lastYear ?? Object.values(json.total ?? {})[0];
    const days: ContributionDay[] = json.contributions.map((d) => ({
      date: d.date,
      count: Number(d.count) || 0,
      level: Math.min(4, Math.max(0, Number(d.level) || 0)) as 0 | 1 | 2 | 3 | 4,
    }));

    const computedTotal =
      typeof totalFromApi === 'number'
        ? totalFromApi
        : days.reduce((sum, day) => sum + day.count, 0);

    return {
      total: computedTotal,
      days,
    };
  } catch {
    return null;
  } finally {
    window.clearTimeout(timeoutId);
    parentSignal?.removeEventListener('abort', abortFromParent);
  }
}

export function useGitHubProfile(username: string = portfolioConfig.githubUsername) {
  const [state, setState] = useState<GitHubState>({
    status: 'loading',
    profile: null,
    repos: [],
    languages: [],
    totalStars: 0,
    totalForks: 0,
    contributions: null,
    errorMessage: null,
    lastSyncedAt: null,
  });

  const fetchGitHub = useCallback(async (signal?: AbortSignal) => {
    setState((prev) => ({ ...prev, status: 'loading', errorMessage: null }));

    try {
      const [userRes, reposRes, contributions] = await Promise.all([
        fetch(`https://api.github.com/users/${encodeURIComponent(username)}`, {
          signal,
          headers: { Accept: 'application/vnd.github+json' },
        }),
        fetch(
          `https://api.github.com/users/${encodeURIComponent(username)}/repos?sort=updated&per_page=100`,
          {
            signal,
            headers: { Accept: 'application/vnd.github+json' },
          },
        ),
        fetchContributionCalendar(username, signal),
      ]);

      if (!userRes.ok) {
        throw new Error(
          userRes.status === 403 || userRes.status === 429
            ? 'GitHub public API rate limit reached.'
            : `GitHub API returned status ${userRes.status}.`,
        );
      }

      const profile = (await userRes.json()) as GitHubUserProfile;
      const rawRepos = reposRes.ok ? ((await reposRes.json()) as GitHubRepo[]) : [];

      const ownRepos = rawRepos
        .filter((repo) => !repo.fork)
        .sort((a, b) => {
          if (b.stargazers_count !== a.stargazers_count) {
            return b.stargazers_count - a.stargazers_count;
          }
          return new Date(b.updated_at).getTime() - new Date(a.updated_at).getTime();
        });

      const totalStars = rawRepos.reduce((sum, r) => sum + (r.stargazers_count || 0), 0);
      const totalForks = rawRepos.reduce((sum, r) => sum + (r.forks_count || 0), 0);

      const langMap = new Map<string, number>();
      rawRepos.forEach((repo) => {
        if (repo.language) {
          langMap.set(repo.language, (langMap.get(repo.language) ?? 0) + 1);
        }
      });

      const totalLangRepos = Array.from(langMap.values()).reduce((sum, n) => sum + n, 0);
      const languages: LanguageStat[] = Array.from(langMap.entries())
        .sort((a, b) => b[1] - a[1])
        .slice(0, 6)
        .map(([language, count]) => ({
          language,
          count,
          percentage: totalLangRepos > 0 ? Math.round((count / totalLangRepos) * 100) : 0,
        }));

      setState({
        status: 'success',
        profile,
        repos: ownRepos.slice(0, 6),
        languages,
        totalStars,
        totalForks,
        contributions,
        errorMessage: null,
        lastSyncedAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      });
    } catch (err) {
      if ((err as Error).name === 'AbortError') return;
      setState({
        status: 'fallback',
        profile: null,
        repos: [],
        languages: [],
        totalStars: 0,
        totalForks: 0,
        contributions: null,
        errorMessage:
          err instanceof Error
            ? err.message
            : 'Unable to reach GitHub API right now. Showing verified repository showcase.',
        lastSyncedAt: null,
      });
    }
  }, [username]);

  useEffect(() => {
    const controller = new AbortController();
    fetchGitHub(controller.signal);
    return () => controller.abort();
  }, [fetchGitHub]);

  return {
    ...state,
    retry: () => fetchGitHub(),
  };
}
