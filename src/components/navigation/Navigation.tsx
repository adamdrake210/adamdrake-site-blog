import React from 'react';
import { ActionIcon, Box, Flex, useMantineTheme } from '@mantine/core';
import { IconMenu2 } from '@tabler/icons-react';
import { useMediaQuery } from '@mantine/hooks';
import { motion } from 'framer-motion';

import {
  ABOUT_ROUTE,
  BLOG_ROUTE,
  BOOKS_ROUTE,
  CONTACT_ROUTE,
  HIRE_ME_ROUTE,
  MENTORSHIP_ROUTE,
  PROJECTS_ROUTE,
} from 'constants/routeConstants';
import { IS_PROJECTS_PAGE_AVAILABLE } from 'constants/constants';
import { useOpen } from 'hooks/useOpen';
import { useNightMode } from 'context/NightModeContext';
import { NavDrawer } from './NavDrawer';
import { NavBrand } from './NavBrand';
import { NavLinkButton } from './NavLinkButton';

export const navLinks = [
  {
    link: BLOG_ROUTE,
    text: 'Blog',
  },
  ...(IS_PROJECTS_PAGE_AVAILABLE
    ? [{ link: PROJECTS_ROUTE, text: 'Projects' }]
    : []),
  // {
  //   link: BOOKS_ROUTE,
  //   text: 'Books',
  {
    link: HIRE_ME_ROUTE,
    text: 'Work With Me',
  }, // },
  {
    link: MENTORSHIP_ROUTE,
    text: 'Mentorship',
  },
  {
    link: ABOUT_ROUTE,
    text: 'About',
  },
  {
    link: CONTACT_ROUTE,
    text: 'Contact',
  },
];

const DRAWER_BREAKPOINT_PX = IS_PROJECTS_PAGE_AVAILABLE ? 900 : 768;

const Navigation: React.FC = () => {
  const { open, switchOpen, handleClose } = useOpen();
  const isMdDown = useMediaQuery(`(max-width: ${DRAWER_BREAKPOINT_PX}px)`);
  const theme = useMantineTheme();
  const { night } = useNightMode();

  return (
    <Box
      style={{
        position: 'sticky',
        zIndex: 1000,
        top: 0,
        backgroundColor: night ? theme.colors.dark[7] : theme.colors.myColor[1],
        backdropFilter: 'saturate(110%) blur(110px)',
        transition: 'background-color 0.6s ease',
        opacity: 0.97,
      }}
      w="100%"
      p={16}
    >
      <Flex
        direction="row"
        justify="space-between"
        align="center"
        maw="1020px"
        w="100%"
        m="0 auto"
      >
        <NavBrand />
        {!isMdDown && (
          <Flex align="center">
            {navLinks.map(navLink => {
              return (
                <NavLinkButton
                  key={navLink.link}
                  btnText={navLink.text}
                  href={navLink.link}
                />
              );
            })}

            {/* <SelectColorMode /> */}
          </Flex>
        )}
        {/* Mobile Buttons */}
        {isMdDown && (
          <Flex align="center">
            {/* <SelectColorMode /> */}
            <motion.div
              whileTap={{ scale: 0.85, rotate: 90 }}
              transition={{ type: 'spring', stiffness: 400, damping: 15 }}
            >
              <ActionIcon onClick={switchOpen} ml={16} size="lg">
                <IconMenu2 size={26} />
              </ActionIcon>
            </motion.div>
          </Flex>
        )}
      </Flex>
      {/* Mobile Menu */}
      <NavDrawer open={open} handleClose={handleClose} />
    </Box>
  );
};

export default Navigation;
