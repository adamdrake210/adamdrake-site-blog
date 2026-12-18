import React from 'react';
import NextLink from 'next/link';
import {
  Anchor,
  Box,
  Card,
  Flex,
  List,
  SimpleGrid,
  Stack,
  Text,
  ThemeIcon,
  Title,
} from '@mantine/core';
import {
  IconBrandLinkedin,
  IconBriefcase,
  IconCheck,
  IconCode,
  IconCompass,
  IconMail,
  IconSparkles,
  IconTarget,
  IconUsers,
} from '@tabler/icons-react';

import { AnimateFadeIn } from 'components/common/animations/AnimateFadeIn';
import { RollingButton } from 'components/common/buttons/RollingButton';
import { trackLinkClick } from 'utils/analytics';
import {
  MENTORSHIP_COST_NOTE,
  MENTORSHIP_EMAIL_LINK,
  MENTORSHIP_INTRO,
  MENTORSHIP_LINKEDIN_LINK,
  MENTORSHIP_TITLE,
  MentorshipTopic,
  audience,
  readingList,
  steps,
  topics,
} from './data/mentorshipData';

const topicIcons: Record<MentorshipTopic['icon'], typeof IconCompass> = {
  direction: IconCompass,
  focus: IconTarget,
  ai: IconSparkles,
  firstRole: IconBriefcase,
  growing: IconUsers,
  projects: IconCode,
};

const SectionTitle = ({ children }: { children: React.ReactNode }) => (
  <Title order={2} fz={{ base: 28, md: 36 }} mt={56} mb={20}>
    {children}
  </Title>
);

const ContactButtons = ({
  placement,
}: {
  placement: 'hero' | 'closing_cta';
}) => (
  <Flex gap={16} wrap="wrap">
    <RollingButton
      {...MENTORSHIP_EMAIL_LINK}
      icon={<IconMail size={20} />}
      size="lg"
      placement={placement}
    />
    <RollingButton
      {...MENTORSHIP_LINKEDIN_LINK}
      icon={<IconBrandLinkedin size={20} />}
      size="lg"
      placement={placement}
    />
  </Flex>
);

export const Mentorship = () => {
  return (
    <AnimateFadeIn>
      <Box p={16} my={24}>
        <Title order={1} fz={{ base: 40, md: 64 }} mb={8}>
          {MENTORSHIP_TITLE}
        </Title>
        <Text fz={{ base: 18, md: 22 }} mb={32} maw={760}>
          {MENTORSHIP_INTRO}
        </Text>
        <ContactButtons placement="hero" />

        <SectionTitle>Who it&apos;s for</SectionTitle>
        <List
          spacing="sm"
          size="lg"
          icon={
            <ThemeIcon color="myColor.8" size={24} radius="xl">
              <IconCheck size={16} />
            </ThemeIcon>
          }
        >
          {audience.map(item => (
            <List.Item key={item}>{item}</List.Item>
          ))}
        </List>
        <Text fz="md" mt={20} maw={760}>
          If you&apos;re not sure you fit, get in touch anyway.
        </Text>

        <SectionTitle>What we can talk about</SectionTitle>
        <SimpleGrid cols={{ base: 1, sm: 2, md: 3 }} spacing={24}>
          {topics.map(({ icon, title, description }) => {
            const Icon = topicIcons[icon];
            return (
              <Card key={title} shadow="sm" padding="xl" radius="md" withBorder>
                <ThemeIcon
                  variant="light"
                  color="myColor.8"
                  size={40}
                  radius="md"
                  mb={12}
                >
                  <Icon size={22} />
                </ThemeIcon>
                <Title order={3} fz={{ base: 22, md: 24 }} mb={8}>
                  {title}
                </Title>
                <Text fz="md">{description}</Text>
              </Card>
            );
          })}
        </SimpleGrid>

        <SectionTitle>How it works</SectionTitle>
        <Stack gap={20} maw={760}>
          {steps.map(({ title, description }, index) => (
            <Flex key={title} gap={16} align="flex-start">
              <ThemeIcon color="myColor.8" size={36} radius="xl">
                <Text fw={700}>{index + 1}</Text>
              </ThemeIcon>
              <Box>
                <Text fw={700} fz="lg">
                  {title}
                </Text>
                <Text fz="md">{description}</Text>
              </Box>
            </Flex>
          ))}
        </Stack>
        <Text fz="md" mt={24} maw={760} fw={600}>
          {MENTORSHIP_COST_NOTE}
        </Text>

        <SectionTitle>Some of my writing for new developers</SectionTitle>
        <Stack gap={12}>
          {readingList.map(({ label, href }) => (
            <Anchor
              key={href}
              component={NextLink}
              href={href}
              c="myColor.8"
              fz="md"
              onClick={() =>
                trackLinkClick({ label, href, placement: 'inline' })
              }
            >
              {label}
            </Anchor>
          ))}
        </Stack>

        <SectionTitle>Ready to talk?</SectionTitle>
        <Text fz="md" mb={24} maw={760}>
          Send me a few lines about where you are and what you&apos;re stuck on,
          and we&apos;ll take it from there.
        </Text>
        <ContactButtons placement="closing_cta" />
      </Box>
    </AnimateFadeIn>
  );
};
