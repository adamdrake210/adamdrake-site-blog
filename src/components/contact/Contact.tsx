import React from 'react';
import NextLink from 'next/link';
import { Anchor, Box, SimpleGrid, Stack, Text, Title } from '@mantine/core';

import { AnimateFadeIn } from 'components/common/animations/AnimateFadeIn';
import { CustomDivider } from 'components/common/CustomDivider';
import { ContactCard } from './ContactCard';
import {
  ContactLink,
  OPEN_TO_ROLES,
  contactChannels,
  contactLinkGroups,
} from './data/contactData';

const formatRoles = (roles: string[]) =>
  `${roles.slice(0, -1).join(', ')} and ${roles[roles.length - 1]}`;

const GroupLink = ({ label, href, external }: ContactLink) =>
  external ? (
    <Anchor href={href} target="_blank" rel="noopener noreferrer" c="inherit">
      {label}
    </Anchor>
  ) : (
    <Anchor component={NextLink} href={href} c="inherit">
      {label}
    </Anchor>
  );

export const Contact = () => {
  return (
    <AnimateFadeIn>
      <Box p={16} my={24}>
        <Title order={1} fz={{ base: 40, md: 64 }} mb={8}>
          Let&apos;s talk
        </Title>
        <Text fz={{ base: 18, md: 22 }} mb={40} maw={760}>
          I am based in Prague, Czech Republic, and work remotely. I am open to
          {` ${formatRoles(OPEN_TO_ROLES)}`} roles.
        </Text>
        <SimpleGrid cols={{ base: 1, md: 2 }} spacing={24}>
          {contactChannels.map(channel => (
            <ContactCard key={channel.id} channel={channel} />
          ))}
        </SimpleGrid>
        <CustomDivider />
        <SimpleGrid cols={{ base: 1, sm: 3 }} spacing={32} mt={32}>
          {contactLinkGroups.map(group => (
            <Box key={group.title}>
              <Title order={2} fz={{ base: 22, md: 26 }} mb={12}>
                {group.title}
              </Title>
              <Stack gap={6}>
                {group.links.map(link => (
                  <GroupLink key={`${group.title}-${link.label}`} {...link} />
                ))}
              </Stack>
            </Box>
          ))}
        </SimpleGrid>
      </Box>
    </AnimateFadeIn>
  );
};
