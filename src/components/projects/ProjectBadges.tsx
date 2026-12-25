import React from 'react';
import { Badge, Flex, FlexProps } from '@mantine/core';

import { Project } from 'types/types';

export const ProjectStatusBadges = ({
  status,
  platform,
}: Pick<Project, 'status' | 'platform'>) => (
  <Flex gap={8} wrap="wrap">
    {status && (
      <Badge variant="outline" color="myColor.8" size="lg">
        {status}
      </Badge>
    )}
    {platform && (
      <Badge variant="light" color="myColor.6" size="lg">
        {platform}
      </Badge>
    )}
  </Flex>
);

export const ProjectStackBadges = ({
  stack,
  ...flexProps
}: Pick<Project, 'stack'> & FlexProps) => (
  <Flex gap={8} wrap="wrap" {...flexProps}>
    {stack?.map(item => (
      <Badge
        key={item}
        variant="light"
        color="myColor.6"
        radius="sm"
        style={{ textTransform: 'none' }}
      >
        {item}
      </Badge>
    ))}
  </Flex>
);
