import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { describe, expect, it, vi, beforeEach } from 'vitest';
import { App } from '../App';
import { projectsData } from '../data/portfolioData';

describe('Sagar Gore Developer Portfolio', () => {
  beforeEach(() => {
    window.history.pushState({}, '', '/');
    localStorage.clear();
    vi.restoreAllMocks();
    vi.spyOn(globalThis, 'fetch').mockResolvedValue(
      new Response(JSON.stringify({ message: 'offline in test' }), {
        status: 403,
        headers: { 'content-type': 'application/json' },
      }),
    );
  });

  it('renders hero identity, profile photo, verified email, and CGPA details', () => {
    render(<App />);
    expect(screen.getByRole('heading', { name: /Hi, I'm Sagar Gore\./i })).toBeInTheDocument();
    expect(screen.getByAltText('Sagar Gore portrait')).toHaveAttribute('src', '/assets/profile.jpg');
    expect(screen.getAllByText('sagargore067@gmail.com').length).toBeGreaterThanOrEqual(1);
    expect(screen.getAllByText(/CGPA 7\.35/i).length).toBeGreaterThanOrEqual(1);
    expect(screen.getAllByText('SAGAR GORE.').length).toBeGreaterThanOrEqual(1);

    ['Home', 'About', 'Skills', 'Projects', 'Experience', 'Education', 'GitHub', 'Contact'].forEach(
      (label) => {
        expect(screen.getAllByRole('link', { name: label }).length).toBeGreaterThan(0);
      },
    );
    expect(screen.getAllByText(/Open to Software & Full Stack Roles/i).length).toBeGreaterThanOrEqual(1);
  });

  it('toggles between dark and light theme', () => {
    render(<App />);
    expect(document.documentElement.classList.contains('dark')).toBe(true);

    const toggleBtn = screen.getByRole('button', { name: /switch to light theme/i });
    fireEvent.click(toggleBtn);

    expect(document.documentElement.classList.contains('light')).toBe(true);
    expect(document.documentElement.classList.contains('dark')).toBe(false);
  });

  it('filters technical skills by category without fabricated percentages', async () => {
    render(<App />);
    const dbTab = screen.getByRole('tab', { name: /Database/i });
    fireEvent.click(dbTab);

    expect(screen.getByRole('heading', { name: 'MySQL' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'MongoDB' })).toBeInTheDocument();
    await waitFor(() => {
      expect(screen.queryByRole('heading', { name: 'React.js' })).not.toBeInTheDocument();
    });
  });

  it('renders all 6 projects, supports category filtering, and opens details modal', async () => {
    render(<App />);
    projectsData.forEach((project) => {
      expect(screen.getByRole('heading', { name: project.title })).toBeInTheDocument();
    });

    const viewButtons = screen.getAllByRole('button', { name: /View Project/i });
    expect(viewButtons).toHaveLength(6);

    const dataScienceTab = screen.getByRole('tab', { name: /Data Science 1/i });
    fireEvent.click(dataScienceTab);

    expect(
      screen.getByRole('heading', { name: 'Retail Demand & Basket Analysis' }),
    ).toBeInTheDocument();
    await waitFor(() => {
      expect(screen.queryByRole('heading', { name: 'MediStore MERN' })).not.toBeInTheDocument();
    });

    const allProjectsTab = screen.getByRole('tab', { name: /All 6/i });
    fireEvent.click(allProjectsTab);

    const refreshedViewButtons = await screen.findAllByRole('button', { name: /View Project/i });
    fireEvent.click(refreshedViewButtons[0]);
    expect(screen.getByRole('dialog')).toBeInTheDocument();
    expect(screen.getByText(/Dedicated Page/i)).toBeInTheDocument();
  });

  it('renders live GitHub stats, following count, and contribution graph when API succeeds', async () => {
    vi.spyOn(globalThis, 'fetch').mockImplementation((input) => {
      const url = typeof input === 'string' ? input : input.toString();
      if (url.includes('/users/sagargore-dev/repos')) {
        return Promise.resolve(
          new Response(
            JSON.stringify([
              {
                id: 1,
                name: 'MediStore-MERN',
                html_url: 'https://github.com/sagargore-dev/MediStore-MERN',
                description: 'Full-stack medical e-commerce app',
                language: 'JavaScript',
                stargazers_count: 4,
                forks_count: 1,
                updated_at: '2026-11-10T10:00:00Z',
                fork: false,
              },
            ]),
            { status: 200, headers: { 'content-type': 'application/json' } },
          ),
        );
      }
      if (url.includes('github-contributions-api')) {
        return Promise.resolve(
          new Response(
            JSON.stringify({
              total: { lastYear: 120 },
              contributions: [
                { date: '2026-12-01', count: 3, level: 2 },
                { date: '2026-12-02', count: 5, level: 3 },
              ],
            }),
            { status: 200, headers: { 'content-type': 'application/json' } },
          ),
        );
      }
      return Promise.resolve(
        new Response(
          JSON.stringify({
            login: 'sagargore-dev',
            name: 'Sagar Gore',
            avatar_url: 'https://avatars.githubusercontent.com/u/1?v=4',
            html_url: 'https://github.com/sagargore-dev',
            bio: 'Full Stack Developer',
            public_repos: 12,
            followers: 15,
            following: 9,
            location: 'Maharashtra, India',
            created_at: '2024-01-01T00:00:00Z',
          }),
          { status: 200, headers: { 'content-type': 'application/json' } },
        ),
      );
    });

    render(<App />);
    expect(await screen.findByText(/120 contributions in the last year/i)).toBeInTheDocument();
    expect(screen.getByText('Following')).toBeInTheDocument();
    expect(screen.getByText('9')).toBeInTheDocument();
  });

  it('supports dedicated project route /projects/:slug and custom 404 page', () => {
    window.history.pushState({}, '', '/projects/medistore-mern');
    const { unmount } = render(<App />);
    expect(screen.getByRole('heading', { name: 'MediStore MERN' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /View Repository on GitHub/i })).toHaveAttribute(
      'href',
      'https://github.com/sagargore-dev/MediStore-MERN',
    );
    unmount();

    window.history.pushState({}, '', '/non-existent-route');
    render(<App />);
    expect(screen.getByText(/404 \/\/ Route Not Found/i)).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Back Home/i })).toBeInTheDocument();
  });

  it('accurately labels Infosys Springboard verification and Tekloomy dates', () => {
    render(<App />);
    expect(screen.getAllByText(/Document Verification Only/i).length).toBeGreaterThanOrEqual(1);
    expect(
      screen.getAllByText(/Selected Nov 2026 • Started Nov 20, 2026/i).length,
    ).toBeGreaterThanOrEqual(1);
  });

  it('validates contact form, blocks honeypot spam, and does not fake delivery', async () => {
    render(<App />);
    const submitBtn = screen.getByRole('button', { name: /Send Message/i });
    fireEvent.click(submitBtn);

    expect(await screen.findByText(/Please enter your name/i)).toBeInTheDocument();

    fireEvent.change(screen.getByLabelText(/Name/i), { target: { value: 'Test Reviewer' } });
    fireEvent.change(screen.getByLabelText(/^Email$/i), { target: { value: 'test@example.com' } });
    fireEvent.change(screen.getByLabelText(/Subject/i), { target: { value: 'Project Inquiry' } });
    fireEvent.change(screen.getByLabelText(/Message/i), {
      target: { value: 'Testing portfolio contact validation accurately.' },
    });

    fireEvent.click(submitBtn);

    await waitFor(() => {
      expect(
        screen.getByText(/Contact backend endpoint is not configured yet/i),
      ).toBeInTheDocument();
    });

    fireEvent.change(screen.getByLabelText(/Website/i, { exact: false }), {
      target: { value: 'https://spam-bot.invalid' },
    });
    fireEvent.click(submitBtn);
    expect(await screen.findByText(/Automated submission blocked/i)).toBeInTheDocument();
  });
});
