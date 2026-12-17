import { GetServerSideProps } from 'next';

import { SITE_DOMAIN } from 'constants/constants';
import { sendTextResponse } from 'utils/textRoute';

const DISALLOWED_PATHS = ['/admin', '/api/'];

const AI_AGENTS = [
  'GPTBot',
  'OAI-SearchBot',
  'ChatGPT-User',
  'ClaudeBot',
  'Claude-SearchBot',
  'Claude-User',
  'PerplexityBot',
  'Perplexity-User',
  'Google-Extended',
  'Applebot-Extended',
  'CCBot',
];

const ruleGroup = (userAgents: string[]) =>
  [
    ...userAgents.map(agent => `User-agent: ${agent}`),
    'Allow: /',
    ...DISALLOWED_PATHS.map(path => `Disallow: ${path}`),
  ].join('\n');

const generateRobotsTxt = () =>
  [
    ruleGroup(['*']),
    '# AI agents and assistants are welcome. Start with /llms.txt for a plain-text overview.',
    ruleGroup(AI_AGENTS),
    `Sitemap: ${SITE_DOMAIN}/sitemap.xml`,
  ].join('\n\n') + '\n';

function RobotsTxt() {
  return null;
}

export const getServerSideProps: GetServerSideProps = async context =>
  sendTextResponse(context, 'text/plain; charset=utf-8', generateRobotsTxt());

export default RobotsTxt;
