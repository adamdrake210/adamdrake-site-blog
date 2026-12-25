import React from 'react';
import { Box, Flex, Text, Title } from '@mantine/core';

import { AnimateFadeIn } from 'components/common/animations/AnimateFadeIn';
import { ProjectCard } from './ProjectCard';
import { Project } from 'types/types';

type Props = {
  projects: Project[];
};

export const Projects = ({ projects }: Props) => {
  return (
    <AnimateFadeIn>
      <Box p={16} my={24}>
        <Title order={1} fz={{ base: 40, md: 64 }} mb={8}>
          Projects
        </Title>
        <Text fz={{ base: 18, md: 22 }} mb={40} maw={760}>
          Products I design, build and ship outside of my day job — from desktop
          apps to a full-stack web product.
        </Text>
        <Flex direction="column" gap={32}>
          {projects.map(project => (
            <ProjectCard key={project._id} project={project} />
          ))}
        </Flex>
      </Box>
    </AnimateFadeIn>
  );
};
