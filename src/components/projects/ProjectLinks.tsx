import React from 'react';
import { Flex } from '@mantine/core';
import { IconBrandGithub, IconWorld } from '@tabler/icons-react';

import { RollingButton } from 'components/common/buttons/RollingButton';
import { Project } from 'types/types';

const isGithubLink = (href: string) => href.startsWith('https://github.com');

export const ProjectLinks = ({ links }: Pick<Project, 'links'>) => (
  <Flex gap={16} wrap="wrap">
    {links?.map(({ _key, label, href }) => (
      <RollingButton
        key={_key}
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
);
