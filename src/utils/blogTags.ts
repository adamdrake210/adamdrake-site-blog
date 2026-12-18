const TAG_GROUPS: Record<string, string[]> = {
  AI: [
    'ai',
    'artificial intelligence',
    'artifical intelligence',
    'chatgpt',
    'github copilot',
    'mcp',
    'llm',
    'llms',
  ],
  Claude: ['claude', 'claude code', 'anthropic'],
  'Vim & Neovim': ['vim', 'neovim', 'nvim', 'lazyvim'],
  'Editors & Tools': [
    'cursor',
    'zed',
    'vscode',
    'text editor',
    'editor',
    'tmux',
    'tmuxifier',
    'terminal',
    'iterm2',
    'starship',
  ],
  'Software Engineering': [
    'software',
    'software development',
    'software engineering',
    'software developer',
    'developers',
  ],
  Programming: ['programming', 'coding', 'code'],
  'Web Development': ['web development', 'frontend'],
  'TypeScript & JavaScript': ['typescript', 'javascript'],
  React: ['react', 'reactjs', 'redux'],
  'Next.js': ['nextjs', 'next.js'],
  TanStack: ['tanstack', 'tanstack query', 'react-query'],
  Testing: ['testing', 'cypress', 'jest'],
  'DevOps & Deployment': [
    'docker',
    'docker-compose',
    'aws',
    'ci/cd',
    'deployment',
    'git',
    'git tags',
    'git branch',
    'terraform',
  ],
  'Social Media': ['x', 'twitter', 'social media'],
  Writing: ['writing'],
};

export const MIN_POSTS_PER_FILTER_TAG = 3;

const CANONICAL_TAGS = new Map(
  Object.entries(TAG_GROUPS).flatMap(([label, rawTags]) =>
    rawTags.map(rawTag => [rawTag, label] as const),
  ),
);

const toTitleCase = (text: string) =>
  text.replace(/\b\w/g, letter => letter.toUpperCase());

export const normalizeTags = (rawTags: string | null | undefined) =>
  Array.from(
    new Set(
      (rawTags ?? '')
        .split(',')
        .map(tag => tag.trim().toLowerCase())
        .filter(Boolean)
        .map(tag => CANONICAL_TAGS.get(tag) ?? toTitleCase(tag)),
    ),
  );

export type TagCount = { tag: string; count: number };

export const getFilterTags = (postTags: string[][]): TagCount[] => {
  const counts = new Map<string, number>();
  postTags.flat().forEach(tag => counts.set(tag, (counts.get(tag) ?? 0) + 1));

  return Array.from(counts, ([tag, count]) => ({ tag, count }))
    .filter(({ count }) => count >= MIN_POSTS_PER_FILTER_TAG)
    .sort((a, b) => b.count - a.count || a.tag.localeCompare(b.tag));
};
