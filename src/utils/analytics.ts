import posthog from 'posthog-js';

import { CV_DOWNLOAD_URL, SITE_DOMAIN } from 'constants/constants';

export type Placement =
  | 'header'
  | 'mobile_drawer'
  | 'footer'
  | 'hero'
  | 'card'
  | 'inline'
  | 'social_icons'
  | 'closing_cta';

type LinkClick = {
  label: string;
  href: string;
  placement?: Placement;
};

type AnalyticsEvents = {
  blog_post_viewed: {
    slug: string;
    title: string;
    reading_minutes: number;
    has_medium_version: boolean;
  };
  blog_post_read_to_end: { slug: string; title: string };
  blog_searched: { query: string; results: number; tag: string | null };
  blog_tag_filtered: { tag: string; results: number };
  blog_post_liked: { slug: string; likes_added: number; total_likes: number };
  blog_link_copied: { url: string };
  blog_post_share_clicked: {
    action: 'tweet' | 'discuss';
    url: string;
    title: string;
  };
  nav_link_clicked: LinkClick;
  internal_link_clicked: LinkClick;
  outbound_link_clicked: LinkClick;
  cv_downloaded: LinkClick;
  contact_email_clicked: LinkClick;
  night_mode_toggled: { night_mode: boolean };
};

export type AnalyticsEventName = keyof AnalyticsEvents;

export const track = <E extends AnalyticsEventName>(
  event: E,
  properties: AnalyticsEvents[E],
) => {
  posthog.capture(event, properties);
};

const isOutbound = (href: string) =>
  /^https?:\/\//.test(href) && !href.startsWith(SITE_DOMAIN);

const linkClickEvent = (href: string): AnalyticsEventName => {
  if (href === CV_DOWNLOAD_URL) return 'cv_downloaded';
  if (href.startsWith('mailto:')) return 'contact_email_clicked';
  if (isOutbound(href)) return 'outbound_link_clicked';
  return 'internal_link_clicked';
};

export const trackLinkClick = (link: LinkClick) => {
  posthog.capture(linkClickEvent(link.href), link);
};
