import React from 'react';
import NextLink from 'next/link';
import { PortableText } from '@portabletext/react';
import { Anchor, Box, Text, Title } from '@mantine/core';

import { AnimateFadeIn } from 'components/common/animations/AnimateFadeIn';
import { SmoothImage } from 'components/common/images/SmoothImage';
import { PROJECTS_ROUTE } from 'constants/routeConstants';
import { Project } from 'types/types';
import { ProjectStackBadges, ProjectStatusBadges } from './ProjectBadges';
import { ProjectLinks } from './ProjectLinks';
import { projectComponents } from './projectComponents';

type Props = {
  project: Project;
};

export const ProjectDetails = ({ project }: Props) => {
  const {
    name,
    tagline,
    platform,
    status,
    stack,
    links,
    coverImage,
    description,
  } = project;

  return (
    <AnimateFadeIn>
      <Box p={16} my={24}>
        <Anchor component={NextLink} href={PROJECTS_ROUTE} c="myColor.9">
          ← All projects
        </Anchor>
        <Title order={1} fz={{ base: 40, md: 56 }} mt={24} mb={8}>
          {name}
        </Title>
        <Text fz={{ base: 18, md: 22 }} c="myColor.8" mb={16}>
          {tagline}
        </Text>
        <ProjectStatusBadges status={status} platform={platform} />
        {coverImage?.url && (
          <Box mt={24}>
            <SmoothImage
              src={coverImage.url}
              alt={coverImage.alt || ''}
              radius="md"
              aspectRatio={16 / 9}
              sizes="(max-width: 760px) 100vw, 728px"
              priority
            />
          </Box>
        )}
        <ProjectStackBadges stack={stack} my={24} />
        <ProjectLinks links={links} placement="inline" />
        {description && (
          <Box mt={32} className="blog-content">
            <PortableText value={description} components={projectComponents} />
          </Box>
        )}
      </Box>
    </AnimateFadeIn>
  );
};
