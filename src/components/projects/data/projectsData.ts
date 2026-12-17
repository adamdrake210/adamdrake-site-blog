import { medriterUrl } from 'utils/medriterUrl';

export type ProjectLink = {
  label: string;
  href: string;
};

export type Project = {
  id: string;
  name: string;
  tagline: string;
  description: string;
  platform: string;
  status: string;
  stack: string[];
  links: ProjectLink[];
};

const GITHUB_BASE = 'https://github.com/adamdrake210';

export const projectsData: Project[] = [
  {
    id: 'agent-command-centre',
    name: 'Agent Command Centre',
    tagline: 'A desktop control surface for running coding agents',
    description:
      'One window to spawn coding-agent runs from a tracker ticket, watch them work on a live canvas, answer their permission requests, handle merge-request review comments and close the ticket out — without switching between ClickUp, Jira, GitLab, GitHub and a terminal. Each workspace is fully isolated, with its own repos, runs and git worktrees.',
    platform: 'macOS · Electron',
    status: 'In development',
    stack: [
      'TypeScript',
      'Electron',
      'React',
      'React Flow',
      'SQLite',
      'Git worktrees',
    ],
    links: [{ label: 'GitHub', href: `${GITHUB_BASE}/work_handler` }],
  },
  {
    id: 'medriter',
    name: 'Medriter',
    tagline: 'Write once, publish to Medium and your own blog',
    description:
      'A local-first writing app with a Tiptap rich-text editor, focus mode, an ideas workspace and one-click publishing to Medium and a Sanity-backed blog. Drafts, images and settings live in SQLite on your machine; nothing leaves it until you publish.',
    platform: 'macOS · Electron',
    status: 'Released',
    stack: [
      'TypeScript',
      'Electron',
      'React 19',
      'Tiptap',
      'TanStack Query',
      'SQLite',
    ],
    links: [
      { label: 'Website', href: medriterUrl('projects-page') },
      { label: 'GitHub', href: `${GITHUB_BASE}/medriter` },
    ],
  },
  {
    id: 'sharpee',
    name: 'Sharpee',
    tagline: 'Edit talking-head video by editing its transcript',
    description:
      'A native macOS video editor: recordings are transcribed locally with whisper.cpp, then cut by editing the text. Adds titles, captions, zooms, background blur and an LLM that edits at your direction, rendered through a custom compositor with HDR tone-mapping and 1080p export.',
    platform: 'macOS · Native',
    status: 'Early development',
    stack: ['Swift', 'SwiftUI', 'AppKit', 'whisper.cpp'],
    links: [{ label: 'GitHub', href: `${GITHUB_BASE}/Sharpee` }],
  },
  {
    id: 'czech-learner',
    name: 'Czech Learner',
    tagline: 'A web app for learning Czech',
    description:
      'A full-stack language-learning product with AI-powered speech and conversation practice, word audio and translation, Google sign-in and Stripe subscriptions. A React frontend on TanStack Start talks to a Laravel API that also hosts a Filament content panel.',
    platform: 'Web',
    status: 'Live',
    stack: [
      'React 19',
      'TanStack Start',
      'Mantine',
      'Laravel 12',
      'PHP 8.4',
      'PostgreSQL',
      'Stripe',
      'OpenAI',
    ],
    links: [
      { label: 'Website', href: 'https://czech-learner.com' },
      { label: 'Frontend', href: `${GITHUB_BASE}/czech_learner_frontend` },
      { label: 'API', href: `${GITHUB_BASE}/czech_learner_api` },
    ],
  },
];
