import React from 'react';
import NextLink from 'next/link';
import { Box, Card, Flex, Grid, Text, Title } from '@mantine/core';

import { RollingButton } from 'components/common/buttons/RollingButton';
import { SmoothImage } from 'components/common/images/SmoothImage';
import { SectionTitle } from 'components/common/SectionTitle';
import { PROJECTS_ROUTE } from 'constants/routeConstants';
import { Project } from 'types/types';

const COVER_HEIGHT = 180;

type Props = {
  projects: Project[];
};

export const HomepageProjects = ({ projects }: Props) => (
  <Box w="100%" mt={24} mb={24}>
    <SectionTitle>Projects</SectionTitle>
    <Grid gutter={24}>
      {projects.map(({ _id, name, slug, tagline, coverImage }) => {
        const href = `${PROJECTS_ROUTE}/${slug}`;

        return (
          <Grid.Col key={_id} span={{ base: 12, sm: 12, md: 4 }}>
            <Card shadow="sm" padding="lg" radius="md" h="100%" withBorder>
              <Card.Section>
                <NextLink href={href} aria-label={name}>
                  {coverImage?.url ? (
                    <SmoothImage
                      src={coverImage.url}
                      alt={coverImage.alt || ''}
                      height={COVER_HEIGHT}
                      sizes="(max-width: 992px) 100vw, 320px"
                    />
                  ) : (
                    <Box h={COVER_HEIGHT} bg="myColor.2" />
                  )}
                </NextLink>
              </Card.Section>
              <Flex direction="column" flex={1} justify="space-between">
                <Box my={16}>
                  <Title order={3} fz={{ base: 20, md: 24 }} mb={10}>
                    {name}
                  </Title>
                  <Text fz="md" c="dimmed">
                    {tagline}
                  </Text>
                </Box>
                <Flex justify="flex-end">
                  <RollingButton label="View project" href={href} />
                </Flex>
              </Flex>
            </Card>
          </Grid.Col>
        );
      })}
    </Grid>
  </Box>
);
