import React from 'react';
import NextLink from 'next/link';
import { Anchor, Box, Flex, Grid, Text, Title } from '@mantine/core';
import { IconArrowRight } from '@tabler/icons-react';

import { RollingButton } from 'components/common/buttons/RollingButton';
import { SmoothImage } from 'components/common/images/SmoothImage';
import { SectionTitle } from 'components/common/SectionTitle';
import {
  ProjectStackBadges,
  ProjectStatusBadges,
} from 'components/projects/ProjectBadges';
import { PROJECTS_ROUTE } from 'constants/routeConstants';
import { trackLinkClick } from 'utils/analytics';
import { Project } from 'types/types';

const ALL_PROJECTS_LABEL = 'See all projects';

type Props = {
  project: Project;
};

export const HomepageProjects = ({ project }: Props) => {
  const { name, slug, tagline, summary, platform, status, stack, coverImage } =
    project;
  const href = `${PROJECTS_ROUTE}/${slug}`;

  return (
    <Box w="100%" mt={24} mb={24}>
      <SectionTitle>Projects</SectionTitle>
      <Grid gutter={{ base: 16, md: 40 }} align="center">
        {coverImage?.url && (
          <Grid.Col span={{ base: 12, md: 7 }}>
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
        <Grid.Col span={{ base: 12, md: coverImage?.url ? 5 : 12 }}>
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
      <Flex justify="center" mt={32}>
        <Anchor
          component={NextLink}
          href={PROJECTS_ROUTE}
          onClick={() =>
            trackLinkClick({
              label: ALL_PROJECTS_LABEL,
              href: PROJECTS_ROUTE,
              placement: 'inline',
            })
          }
          c="myColor.8"
          fz={{ base: 16, md: 18 }}
          display="inline-flex"
          style={{ alignItems: 'center', gap: 6 }}
        >
          {ALL_PROJECTS_LABEL}
          <IconArrowRight size={18} />
        </Anchor>
      </Flex>
    </Box>
  );
};
