import React from 'react';
import { Flex } from '@mantine/core';

import { GithubLogo } from 'assets/icons/GithubLogo';
import { TwitterLogo } from 'assets/icons/TwitterLogo';
import { LinkedInLogo } from 'assets/icons/LinkedInLogo';
import { SocialIcon } from './SocialIcon';
import { MediumLogo } from 'assets/icons/MediumLogo';
import { GITHUB_URL, LINKEDIN_URL } from 'constants/constants';

const socialIconsData = [
  {
    label: 'For recruiters...',
    icon: <LinkedInLogo />,
    href: LINKEDIN_URL,
  },
  {
    label: 'For code enthusiasts...',
    icon: <GithubLogo />,
    href: GITHUB_URL,
  },
  {
    label: 'For the birds...',
    icon: <TwitterLogo />,
    href: 'https://twitter.com/FrontEndDrake',
  },
  {
    label: 'For the readers...',
    icon: <MediumLogo />,
    href: 'https://adam-drake-frontend-developer.medium.com/',
  },
];

export const SocialLinks = () => {
  return (
    <Flex my={32} wrap={'wrap'} align={'center'} justify={'center'}>
      {socialIconsData.map(({ label, icon, href }, index) => (
        <SocialIcon
          key={label}
          label={label}
          icon={icon}
          href={href}
          index={index}
        />
      ))}
    </Flex>
  );
};
