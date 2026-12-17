import React from 'react';
import { Card, Flex, Text, ThemeIcon, Title } from '@mantine/core';
import {
  IconBrandGithub,
  IconBrandLinkedin,
  IconBriefcase,
  IconMail,
} from '@tabler/icons-react';

import { RollingButton } from 'components/common/buttons/RollingButton';
import { ContactChannel } from './data/contactData';

const channelIcons = {
  email: IconMail,
  linkedin: IconBrandLinkedin,
  github: IconBrandGithub,
  recruiters: IconBriefcase,
};

type Props = {
  channel: ContactChannel;
};

export const ContactCard = ({ channel }: Props) => {
  const { name, icon, description, handle, links } = channel;
  const Icon = channelIcons[icon];

  return (
    <Card shadow="sm" padding="xl" radius="md" withBorder h="100%">
      <Flex align="center" gap={12} mb={12}>
        <ThemeIcon variant="light" color="myColor.8" size={40} radius="md">
          <Icon size={22} />
        </ThemeIcon>
        <Title order={3} fz={{ base: 24, md: 28 }}>
          {name}
        </Title>
      </Flex>
      <Text fz="md" mb={handle ? 12 : 24} style={{ flexGrow: 1 }}>
        {description}
      </Text>
      {handle && (
        <Text fz="sm" c="myColor.8" mb={24} style={{ wordBreak: 'break-all' }}>
          {handle}
        </Text>
      )}
      <Flex gap={12} wrap="wrap">
        {links.map(({ label, href, external }) => (
          <RollingButton
            key={href}
            label={label}
            href={href}
            external={external}
            placement="card"
          />
        ))}
      </Flex>
    </Card>
  );
};
