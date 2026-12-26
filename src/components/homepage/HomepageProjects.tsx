import React from 'react';
import NextLink from 'next/link';
import { Anchor, Box, Flex, Grid, Text, Title } from '@mantine/core';

import { RollingButton } from 'components/common/buttons/RollingButton';
import { SmoothImage } from 'components/common/images/SmoothImage';
import { SectionTitle } from 'components/common/SectionTitle';
import {
  ProjectStackBadges,
  ProjectStatusBadges,
} from 'components/projects/ProjectBadges';
import { PROJECTS_ROUTE } from 'constants/routeConstants';
import { Project } from 'types/types';

type RowProps = {
  project: Project;
  isImageRight: boolean;
};

const ProjectRow = ({ project, isImageRight }: RowProps) => {
  const { name, slug, tagline, summary, platform, status, stack, coverImage } =
    project;
  const href = `${PROJECTS_ROUTE}/${slug}`;

  return (
    <Grid gutter={{ base: 16, md: 40 }} align="center">
      {coverImage?.url && (
        <Grid.Col
          span={{ base: 12, md: 7 }}
          order={{ base: 1, md: isImageRight ? 2 : 1 }}
        >
          <Box
            component={NextLink}
            href={href}
            aria-label={name}
            display="block"
            bd="1px solid myColor.2"
            bdrs="md"
            style={{ boxShadow: 'var(--mantine-shadow-md)' }}
          >
            <SmoothImage
              src={coverImage.url}
              alt={coverImage.alt || ''}
              radius="md"
              aspectRatio={16 / 10}
              sizes="(max-width: 992px) 100vw, 560px"
            />
          </Box>
        </Grid.Col>
      )}
      <Grid.Col
        span={{ base: 12, md: coverImage?.url ? 5 : 12 }}
        order={{ base: 2, md: isImageRight ? 1 : 2 }}
      >
        <ProjectStatusBadges status={status} platform={platform} />
        <Title order={3} fz={{ base: 28, md: 36 }} mt={12}>
          <Anchor component={NextLink} href={href} inherit c="inherit">
            {name}
          </Anchor>
        </Title>
        <Text fz={{ base: 16, md: 18 }} c="myColor.8" mb={12}>
          {tagline}
        </Text>
        <Text fz="md" mb={16}>
          {summary}
        </Text>
        <ProjectStackBadges stack={stack} mb={20} />
        <Flex>
          <RollingButton label="View project" href={href} />
        </Flex>
      </Grid.Col>
    </Grid>
  );
};

type Props = {
  projects: Project[];
};

export const HomepageProjects = ({ projects }: Props) => (
  <Box w="100%" mt={24} mb={24}>
    <SectionTitle>Projects</SectionTitle>
    <Flex direction="column" gap={{ base: 48, md: 64 }}>
      {projects.map((project, index) => (
        <ProjectRow
          key={project._id}
          project={project}
          isImageRight={index % 2 === 1}
        />
      ))}
    </Flex>
  </Box>
);
