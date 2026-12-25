import { Box, Center } from '@mantine/core';

import { blogComponents } from 'components/blog/blogComponents';
import { SmoothNextImage } from 'components/common/images/SmoothNextImage';
import { ProjectImage } from 'types/types';

export const projectComponents = {
  ...blogComponents,
  types: {
    image: ({ value }: { value: ProjectImage }) => {
      if (!value.url) return null;

      return (
        <Box my={24}>
          <Center>
            <SmoothNextImage
              src={value.url}
              alt={value.alt || ''}
              width={value.width}
              height={value.height}
            />
          </Center>
        </Box>
      );
    },
  },
};
