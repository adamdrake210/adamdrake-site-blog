import React from 'react';
import { Box, Flex } from '@mantine/core';
import { SkillsBanner } from './SkillsBanner';
import { SectionTitle } from 'components/common/SectionTitle';
import { RollingButton } from 'components/common/buttons/RollingButton';
import { HIRE_ME_ROUTE } from 'constants/routeConstants';

export const SkillsBannerContainer = () => {
  return (
    <Flex direction="column" align="center" my={4} w="100%">
      <SectionTitle>Technical Skills & Tools</SectionTitle>
      <SkillsBanner />
      <Box mt={32}>
        <RollingButton
          label="See my experience"
          href={`${HIRE_ME_ROUTE}#experience`}
        />
      </Box>
    </Flex>
  );
};
