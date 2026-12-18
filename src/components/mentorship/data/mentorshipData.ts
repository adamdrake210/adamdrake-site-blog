import { CONTACT_EMAIL, LINKEDIN_URL } from 'constants/constants';
import { BLOG_ROUTE } from 'constants/routeConstants';

export type MentorshipLink = {
  label: string;
  href: string;
  external?: boolean;
};

export type MentorshipTopic = {
  icon: 'direction' | 'focus' | 'ai' | 'firstRole' | 'growing' | 'projects';
  title: string;
  description: string;
};

export type MentorshipStep = {
  title: string;
  description: string;
};

export const MENTORSHIP_TITLE = 'Mentorship for junior developers';

export const MENTORSHIP_INTRO =
  "I've spent 15 years building software, from eBay to a fast-growing drug-discovery startup. If you're early in your career and not sure what to do next, I'm happy to be a sounding board: someone who's been in the industry a while and will give you an honest perspective.";

export const MENTORSHIP_EMAIL_LINK: MentorshipLink = {
  label: 'Email me',
  href: `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent('Mentorship')}`,
  external: true,
};

export const MENTORSHIP_LINKEDIN_LINK: MentorshipLink = {
  label: 'Message me on LinkedIn',
  href: LINKEDIN_URL,
  external: true,
};

export const audience: string[] = [
  'Students and recent graduates',
  'Bootcamp graduates and self-taught developers',
  'Junior developers in their first or second role',
  'Career changers moving into software',
];

export const topics: MentorshipTopic[] = [
  {
    icon: 'direction',
    title: 'Career direction',
    description:
      "Frontend, backend, full-stack, product engineering or something else entirely. We'll talk through the options and what suits you, not what's trending on social media.",
  },
  {
    icon: 'focus',
    title: 'What to focus on',
    description:
      "There's more to learn than anyone has time for. I'll help you pick the few things that matter for where you want to go, and give you permission to ignore the rest for now.",
  },
  {
    icon: 'ai',
    title: 'Working in the age of AI',
    description:
      "AI is changing how software gets built and I use it every day. We can talk about what's actually working, how to use AI to learn faster, and which fundamentals still matter.",
  },
  {
    icon: 'firstRole',
    title: 'Landing your first role',
    description:
      "CVs, portfolios, coding challenges and interviews. I've reviewed plenty of take-home tests and can tell you what stands out and what gets people rejected.",
  },
  {
    icon: 'growing',
    title: 'Growing in your first job',
    description:
      'Code reviews, asking good questions, working with senior developers and building confidence when everything still feels new.',
  },
  {
    icon: 'projects',
    title: 'Side projects',
    description:
      'Which projects are worth building, how to actually finish them, and how to talk about them in an interview.',
  },
];

export const steps: MentorshipStep[] = [
  {
    title: 'Send me an email',
    description:
      "Tell me a little about where you are, what you're working on and what you'd like help with. A few sentences is plenty.",
  },
  {
    title: 'We have a call',
    description:
      'We start with a 30-minute video call to talk it through and work out where I can help.',
  },
  {
    title: 'Keep in touch',
    description:
      "If it's useful, we check in again. There's no fixed programme, just an honest perspective when you need one.",
  },
];

export const MENTORSHIP_COST_NOTE =
  "Mentorship is free. I'm offering it because I want to help people get started in this industry.";

const blogPost = (label: string, slug: string): MentorshipLink => ({
  label,
  href: `${BLOG_ROUTE}/${slug}`,
});

export const readingList: MentorshipLink[] = [
  blogPost(
    'Software Developers Will Be Thriving in 5 Years (Despite What Your YouTube Feed Says)',
    'software-developers-will-be-thriving-in-5-years-despite-what-your-youtube-feed-says',
  ),
  blogPost(
    'Stop Making These Coding Challenge Mistakes (From Someone Who Reviews Them)',
    'stop-making-these-coding-challenge-mistakes-from-someone-who-reviews-them',
  ),
  blogPost(
    'As a Senior Developer I Ask More Questions',
    'as-a-senior-developer-i-ask-more-questions',
  ),
  blogPost(
    '14 Lessons From a Developer Who Actually Built Something With AI (Not Just Vibed)',
    '14-lessons-from-a-developer-who-actually-built-something-with-ai-not-just-vibed',
  ),
  blogPost(
    'The Real Reason Your Side Project Will Fail (A Developer’s 10-Year Confession)',
    'the-real-reason-your-side-project-will-fail-a-developers-10-year-confession',
  ),
];
