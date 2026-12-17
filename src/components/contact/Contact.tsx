import React from 'react';
import { Box, SimpleGrid, Text, Title } from '@mantine/core';

import { AnimateFadeIn } from 'components/common/animations/AnimateFadeIn';
import { OPEN_TO_ROLES, formatRoleList } from 'constants/constants';
import { ContactCard } from './ContactCard';
import { contactChannels } from './data/contactData';

export const Contact = () => {
  return (
    <AnimateFadeIn>
      <Box p={16} my={24}>
        <Title order={1} fz={{ base: 40, md: 64 }} mb={8}>
          Let&apos;s talk
        </Title>
        <Text fz={{ base: 18, md: 22 }} mb={40} maw={760}>
          I am based in Prague, Czech Republic, and work remotely. I am open to
          {` ${formatRoleList(OPEN_TO_ROLES)}`} roles.
        </Text>
        <SimpleGrid cols={{ base: 1, md: 2 }} spacing={24}>
          {contactChannels.map(channel => (
            <ContactCard key={channel.id} channel={channel} />
          ))}
        </SimpleGrid>
      </Box>
    </AnimateFadeIn>
  );
};
