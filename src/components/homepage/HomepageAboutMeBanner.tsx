import React from 'react';
import NextLink from 'next/link';
import { Anchor, Box, Flex, Text, Title } from '@mantine/core';
import {
  IconArrowRight,
  IconFileCv,
  IconMapPin,
  IconUser,
} from '@tabler/icons-react';

import { RollingButton } from 'components/common/buttons/RollingButton';
import {
  CV_DOWNLOAD_URL,
  HOMEPAGE_INTRO,
  JOB_TITLE,
  LOCATION,
} from 'constants/constants';
import { HIRE_ME_ROUTE, RECRUITERS_ROUTE } from 'constants/routeConstants';
import { trackLinkClick } from 'utils/analytics';

const RECRUITER_LINK_LABEL = 'Recruiter? Everything you need in under a minute';

export const HomepageAboutMeBanner = () => {
  return (
    <Box component="section" w="100%" p={4} mb={24}>
      <Title order={1} mb={8} fz={{ base: 48, md: 64, lg: 96 }}>
        Hi, I&apos;m Adam Drake
      </Title>
      <Flex align="center" gap={16} wrap="wrap" mb={24}>
        <Text fz={{ base: 22, md: 28 }} fw={500} c="myColor.8">
          {JOB_TITLE}
        </Text>
        <Flex align="center" gap={6} c="dimmed">
          <IconMapPin size={18} />
          <Text fz={{ base: 16, md: 18 }}>{LOCATION}</Text>
        </Flex>
      </Flex>
      <Text mb={32} fz={{ base: 20, md: 24 }} maw={820}>
        {HOMEPAGE_INTRO}
      </Text>
      <Flex gap={16} wrap="wrap">
        <RollingButton
          label="View my CV"
          href={CV_DOWNLOAD_URL}
          external
          icon={<IconFileCv size={20} />}
          size="lg"
          placement="hero"
        />
        <RollingButton
          label="Work with me"
          href={HIRE_ME_ROUTE}
          icon={<IconUser size={20} />}
          size="lg"
          placement="hero"
        />
      </Flex>
      <Anchor
        component={NextLink}
        href={RECRUITERS_ROUTE}
        onClick={() =>
          trackLinkClick({
            label: RECRUITER_LINK_LABEL,
            href: RECRUITERS_ROUTE,
            placement: 'hero',
          })
        }
        c="myColor.8"
        fz={{ base: 16, md: 18 }}
        mt={20}
        display="inline-flex"
        style={{ alignItems: 'center', gap: 6 }}
      >
        {RECRUITER_LINK_LABEL}
        <IconArrowRight size={18} />
      </Anchor>
    </Box>
  );
};
