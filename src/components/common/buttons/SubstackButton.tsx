import { Button } from '@mantine/core';
import { IconStack2 } from '@tabler/icons-react';
import { SUBSTACK_URL } from 'constants/constants';
import { trackLinkClick } from 'utils/analytics';

export const SubstackButton = () => {
  return (
    <Button
      variant="filled"
      component="a"
      size="lg"
      href={SUBSTACK_URL}
      target="_blank"
      onClick={() =>
        trackLinkClick({
          label: 'Substack',
          href: SUBSTACK_URL,
        })
      }
      leftSection={<IconStack2 />}
      color="dark"
      style={{ fontWeight: 500 }}
      radius="md"
      w={200}
    >
      Substack
    </Button>
  );
};
