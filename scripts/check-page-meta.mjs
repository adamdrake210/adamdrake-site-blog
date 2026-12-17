import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';

const PAGES_DIR = 'src/pages';
const SKIPPED_DIRS = ['admin', 'api'];
const SKIPPED_FILES = ['_app.tsx', '_document.tsx'];
const PRIVATE_PAGES = ['projects.tsx'];

const listPageFiles = dir =>
  readdirSync(dir).flatMap(name => {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) {
      return SKIPPED_DIRS.includes(name) ? [] : listPageFiles(path);
    }
    return path.endsWith('.tsx') ? [path] : [];
  });

const isDynamicRoute = path => path.includes('[');

const problems = listPageFiles(PAGES_DIR).flatMap(path => {
  const page = relative(PAGES_DIR, path);
  if (SKIPPED_FILES.includes(page) || isDynamicRoute(page)) return [];

  const source = readFileSync(path, 'utf8');

  if (PRIVATE_PAGES.includes(page)) {
    return source.includes('noindex')
      ? []
      : [
          `${page} is listed as private but does not render a noindex robots tag.`,
        ];
  }

  return source.includes('<PageMeta {...PAGE_META.')
    ? []
    : [
        `${page} is a public page without <PageMeta {...PAGE_META.x} />. Add an entry to src/constants/pageMeta.ts and render it, or add the page to PRIVATE_PAGES in scripts/check-page-meta.mjs if it must stay hidden.`,
      ];
});

if (problems.length > 0) {
  console.error('Page metadata check failed:\n');
  problems.forEach(problem => console.error(`- ${problem}`));
  process.exit(1);
}

console.log('Page metadata check passed.');
