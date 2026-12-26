import React from 'react';
import { Flex } from '@mantine/core';
import { IconBrandGithub, IconWorld } from '@tabler/icons-react';

import { RollingButton } from 'components/common/buttons/RollingButton';
import { Project } from 'types/types';
import { Placement } from 'utils/analytics';

const isGithubLink = (href: string) => href.startsWith('https://github.com');

type Props = Pick<Project, 'links'> & {
  placement: Placement;
};

export const ProjectLinks = ({ links, placement }: Props) => (
  <Flex gap={16} wrap="wrap">
    {links?.map(({ _key, label, href }) => (
      <RollingButton
        key={_key}
        label={label}
        href={href}
        external
        placement={placement}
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
