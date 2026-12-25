import React from 'react';
import NextLink from 'next/link';
import { Anchor, Card, Flex, Text, Title } from '@mantine/core';

import { SmoothImage } from 'components/common/images/SmoothImage';
import { PROJECTS_ROUTE } from 'constants/routeConstants';
import { Project } from 'types/types';
import { ProjectStackBadges, ProjectStatusBadges } from './ProjectBadges';
import { ProjectLinks } from './ProjectLinks';

type Props = {
  project: Project;
};

export const ProjectCard = ({ project }: Props) => {
  const {
    name,
    slug,
    tagline,
    summary,
    platform,
    status,
    stack,
    links,
    coverImage,
  } = project;
  const href = `${PROJECTS_ROUTE}/${slug}`;

  return (
    <Card shadow="sm" padding="xl" radius="md" withBorder>
      {coverImage?.url && (
        <Card.Section mb="xl">
          <NextLink href={href} aria-label={name}>
            <SmoothImage
              src={coverImage.url}
              alt={coverImage.alt || ''}
              aspectRatio={16 / 9}
              sizes="(max-width: 1000px) 100vw, 968px"
            />
          </NextLink>
        </Card.Section>
      )}
      <Flex justify="space-between" align="flex-start" gap={16} wrap="wrap">
        <div>
          <Title order={2} fz={{ base: 28, md: 36 }} mb={4}>
            <Anchor component={NextLink} href={href} inherit c="inherit">
              {name}
            </Anchor>
          </Title>
          <Text fz={{ base: 16, md: 18 }} c="myColor.8" mb={8}>
            {tagline}
          </Text>
        </div>
        <ProjectStatusBadges status={status} platform={platform} />
      </Flex>
      <Text fz="md" my={16}>
        {summary}
      </Text>
      <ProjectStackBadges stack={stack} mb={24} />
      <Anchor component={NextLink} href={href} c="myColor.9" fw={600} mb={24}>
        Read more about {name}
      </Anchor>
      <ProjectLinks links={links} />
    </Card>
  );
};
