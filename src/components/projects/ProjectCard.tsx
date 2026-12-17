import React from 'react';
import { Badge, Card, Flex, Text, Title } from '@mantine/core';
import { IconBrandGithub, IconWorld } from '@tabler/icons-react';

import { RollingButton } from 'components/common/buttons/RollingButton';
import { Project } from './data/projectsData';

type Props = {
  project: Project;
};

const isGithubLink = (href: string) => href.startsWith('https://github.com');

export const ProjectCard = ({ project }: Props) => {
  const { name, tagline, description, platform, status, stack, links } =
    project;

  return (
    <Card shadow="sm" padding="xl" radius="md" withBorder>
      <Flex justify="space-between" align="flex-start" gap={16} wrap="wrap">
        <div>
          <Title order={2} fz={{ base: 28, md: 36 }} mb={4}>
            {name}
          </Title>
          <Text fz={{ base: 16, md: 18 }} c="myColor.8" mb={8}>
            {tagline}
          </Text>
        </div>
        <Flex gap={8} wrap="wrap">
          <Badge variant="outline" color="myColor.8" size="lg">
            {status}
          </Badge>
          <Badge variant="light" color="myColor.6" size="lg">
            {platform}
          </Badge>
        </Flex>
      </Flex>
      <Text fz="md" my={16}>
        {description}
      </Text>
      <Flex gap={8} wrap="wrap" mb={24}>
        {stack.map(item => (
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
      <Flex gap={16} wrap="wrap">
        {links.map(({ label, href }) => (
          <RollingButton
            key={href}
            label={label}
            href={href}
            external
            icon={
              isGithubLink(href) ? (
                <IconBrandGithub size={18} />
              ) : (
                <IconWorld size={18} />
              )
            }
          />
        ))}
      </Flex>
    </Card>
  );
};
