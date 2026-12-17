import {
  CONTACT_EMAIL,
  CORE_SKILLS,
  GITHUB_URL,
  JOB_TITLE,
  LINKEDIN_URL,
  MEDIUM_URL,
  SELFIE_IMAGE,
  SITE_DESCRIPTION,
  SITE_DOMAIN,
  SITE_NAME,
  SUBSTACK_URL,
  TWITTER_URL,
} from 'constants/constants';
import { experienceData } from 'components/hireMe/data/experienceData';

export const PERSON_ID = `${SITE_DOMAIN}/#person`;
export const WEBSITE_ID = `${SITE_DOMAIN}/#website`;

const currentRole = experienceData[0];

export const personSchema = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  '@id': PERSON_ID,
  name: SITE_NAME,
  url: SITE_DOMAIN,
  image: SELFIE_IMAGE,
  jobTitle: JOB_TITLE,
  description: SITE_DESCRIPTION,
  email: `mailto:${CONTACT_EMAIL}`,
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Prague',
    addressCountry: 'CZ',
  },
  nationality: [
    { '@type': 'Country', name: 'Czech Republic' },
    { '@type': 'Country', name: 'United Kingdom' },
  ],
  worksFor: {
    '@type': 'Organization',
    name: currentRole.company,
    url: 'https://www.chemify.io',
  },
  hasOccupation: {
    '@type': 'Occupation',
    name: JOB_TITLE,
    skills: CORE_SKILLS.join(', '),
  },
  knowsAbout: CORE_SKILLS,
  knowsLanguage: ['en', 'cs'],
  sameAs: [LINKEDIN_URL, GITHUB_URL, TWITTER_URL, MEDIUM_URL, SUBSTACK_URL],
};

export const websiteSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': WEBSITE_ID,
  name: SITE_NAME,
  url: SITE_DOMAIN,
  description: SITE_DESCRIPTION,
  inLanguage: 'en',
  author: { '@id': PERSON_ID },
};

export const profilePageSchema = (url: string, name: string) => ({
  '@context': 'https://schema.org',
  '@type': 'ProfilePage',
  url,
  name,
  isPartOf: { '@id': WEBSITE_ID },
  mainEntity: { '@id': PERSON_ID },
});
