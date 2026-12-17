import NextLink from 'next/link';
import {
  Anchor,
  Box,
  Divider,
  Flex,
  SimpleGrid,
  Stack,
  Text,
  Title,
  useMantineTheme,
} from '@mantine/core';
import { IconMapPin } from '@tabler/icons-react';

import { JOB_TITLE, LOCATION, SITE_NAME } from 'constants/constants';
import { useNightMode } from 'context/NightModeContext';
import { trackLinkClick } from 'utils/analytics';
import { NavBrand } from 'components/navigation/NavBrand';
import { FooterLink, footerLinkGroups } from './data/footerData';

const FooterAnchor = ({ label, href, external }: FooterLink) => {
  const handleClick = () =>
    trackLinkClick({ label, href, placement: 'footer' });

  return external ? (
    <Anchor
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      c="inherit"
      onClick={handleClick}
    >
      {label}
    </Anchor>
  ) : (
    <Anchor component={NextLink} href={href} c="inherit" onClick={handleClick}>
      {label}
    </Anchor>
  );
};

export default function Footer() {
  const theme = useMantineTheme();
  const { night } = useNightMode();

  return (
    <Box
      component="footer"
      style={{
        position: 'relative',
        zIndex: 10,
        backdropFilter: 'saturate(180%) blur(20px)',
        transition: 'background-color 0.6s ease',
        backgroundColor: night ? theme.colors.dark[8] : theme.colors.myColor[2],
      }}
    >
      <Box maw="1020px" w="100%" m="0 auto" px={16} pt={48} pb={24}>
        <SimpleGrid cols={{ base: 1, sm: 2, md: 4 }} spacing={32}>
          <Box>
            <Box ml={-16} mb={8}>
              <NavBrand />
            </Box>
            <Text fz="sm" mb={4}>
              {JOB_TITLE}
            </Text>
            <Flex align="center" gap={4}>
              <IconMapPin size={16} />
              <Text fz="sm">{LOCATION}</Text>
            </Flex>
          </Box>
          {footerLinkGroups.map(group => (
            <Box key={group.title}>
              <Title order={2} fz={{ base: 22, md: 24 }} mb={12}>
                {group.title}
              </Title>
              <Stack gap={6}>
                {group.links.map(link => (
                  <FooterAnchor key={link.label} {...link} />
                ))}
              </Stack>
            </Box>
          ))}
        </SimpleGrid>
        <Divider my={24} />
        <Text size="sm" ta="center">
          {SITE_NAME} &#169; {new Date().getFullYear()}
        </Text>
      </Box>
    </Box>
  );
}
