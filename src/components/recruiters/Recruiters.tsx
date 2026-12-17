import React from 'react';
import NextLink from 'next/link';
import {
  Anchor,
  Box,
  Card,
  Flex,
  SimpleGrid,
  Stack,
  Text,
  Title,
} from '@mantine/core';
import { IconBrandLinkedin, IconFileCv, IconMail } from '@tabler/icons-react';

import { AnimateFadeIn } from 'components/common/animations/AnimateFadeIn';
import { RollingButton } from 'components/common/buttons/RollingButton';
import {
  ALL_CONTACT_OPTIONS_LINK,
  CV_LINK,
  EMAIL_LINK,
  LINKEDIN_LINK,
  RECRUITER_INTRO,
  RecruiterLink,
  WORK_WITH_ME_LINK,
  keyFacts,
  proofLinks,
  roleFits,
} from './data/recruitersData';
import { trackLinkClick } from 'utils/analytics';

const InlineLink = ({ label, href, external }: RecruiterLink) => {
  const handleClick = () =>
    trackLinkClick({ label, href, placement: 'inline' });

  return external ? (
    <Anchor
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      c="myColor.8"
      onClick={handleClick}
    >
      {label}
    </Anchor>
  ) : (
    <Anchor
      component={NextLink}
      href={href}
      c="myColor.8"
      onClick={handleClick}
    >
      {label}
    </Anchor>
  );
};

const SectionTitle = ({ children }: { children: React.ReactNode }) => (
  <Title order={2} fz={{ base: 28, md: 36 }} mt={56} mb={20}>
    {children}
  </Title>
);

export const Recruiters = () => {
  return (
    <AnimateFadeIn>
      <Box p={16} my={24}>
        <Title order={1} fz={{ base: 40, md: 64 }} mb={8}>
          Everything you need in under a minute
        </Title>
        <Text fz={{ base: 18, md: 22 }} mb={32} maw={760}>
          {RECRUITER_INTRO}
        </Text>
        <Flex gap={16} wrap="wrap">
          <RollingButton
            {...EMAIL_LINK}
            icon={<IconMail size={20} />}
            size="lg"
            placement="hero"
          />
          <RollingButton
            {...LINKEDIN_LINK}
            icon={<IconBrandLinkedin size={20} />}
            size="lg"
            placement="hero"
          />
          <RollingButton
            {...CV_LINK}
            icon={<IconFileCv size={20} />}
            size="lg"
            placement="hero"
          />
        </Flex>

        <Card shadow="sm" padding="xl" radius="md" withBorder mt={48}>
          <Stack gap={14}>
            {keyFacts.map(({ label, value }) => (
              <Flex
                key={label}
                direction={{ base: 'column', sm: 'row' }}
                gap={{ base: 2, sm: 24 }}
              >
                <Text fw={700} w={{ sm: 160 }} style={{ flexShrink: 0 }}>
                  {label}
                </Text>
                <Text>{value}</Text>
              </Flex>
            ))}
          </Stack>
        </Card>

        <SectionTitle>Pick your role</SectionTitle>
        <SimpleGrid cols={{ base: 1, md: 2 }} spacing={24}>
          {roleFits.map(({ role, description }) => (
            <Card key={role} shadow="sm" padding="xl" radius="md" withBorder>
              <Title order={3} fz={{ base: 22, md: 26 }} mb={12}>
                {role}
              </Title>
              <Text fz="md" mb={24} style={{ flexGrow: 1 }}>
                {description}
              </Text>
              <Flex gap={12} wrap="wrap">
                <RollingButton {...WORK_WITH_ME_LINK} placement="card" />
                <RollingButton {...CV_LINK} label="CV" placement="card" />
              </Flex>
            </Card>
          ))}
        </SimpleGrid>

        <SectionTitle>Proof in three links</SectionTitle>
        <Stack gap={16}>
          {proofLinks.map(({ description, ...link }) => (
            <Text key={link.href} fz="md">
              <InlineLink {...link} />
              {` — ${description}`}
            </Text>
          ))}
        </Stack>

        <SectionTitle>Contact</SectionTitle>
        <Text fz="md" maw={760}>
          The fastest route is an <InlineLink {...EMAIL_LINK} label="email" />{' '}
          or a <InlineLink {...LINKEDIN_LINK} label="LinkedIn message" />.
          Include the role, the team and whether it is remote. Or see{' '}
          <InlineLink
            {...ALL_CONTACT_OPTIONS_LINK}
            label="all contact options"
          />
          .
        </Text>
      </Box>
    </AnimateFadeIn>
  );
};
