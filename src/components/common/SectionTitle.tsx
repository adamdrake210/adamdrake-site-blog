import React from 'react';
import { Title } from '@mantine/core';

export const SectionTitle = ({ children }: { children: React.ReactNode }) => (
  <Title order={2} fz={{ base: 32, md: 48 }} mb={24} ta="center">
    {children}
  </Title>
);
