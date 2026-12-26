import { Flex } from '@mantine/core';

import { HomepageAboutMeBanner } from './HomepageAboutMeBanner';
import { SocialLinks } from 'components/common/socialMedia/SocialLinks';
import { MyStravaStats } from 'components/strava/MyStravaStats';
import { CustomDivider } from 'components/common/CustomDivider';
import { AnimateFadeIn } from 'components/common/animations/AnimateFadeIn';
import { SkillsBannerContainer } from 'components/skillsBanner/SkillsBannerContainer';
import HomepageFeaturedMediumPosts from './HomepageFeaturedMediumPosts';
import { HomepageProjects } from './HomepageProjects';
import { Project } from 'types/types';

type Props = {
  projects: Project[];
};

export default function HomepageContainer({ projects }: Props) {
  return (
    <Flex
      px={16}
      w="100%"
      direction="column"
      align="center"
      style={{
        position: 'relative',
        zIndex: 1,
      }}
    >
      <AnimateFadeIn>
        <HomepageAboutMeBanner />
        <CustomDivider />
        {projects.length > 0 && (
          <>
            <HomepageProjects projects={projects} />
            <CustomDivider />
          </>
        )}
        <HomepageFeaturedMediumPosts />
        <CustomDivider />
      </AnimateFadeIn>
      {/* Skills Banner */}
      <AnimateFadeIn>
        <SkillsBannerContainer />
      </AnimateFadeIn>
      {/* TODO: Re-enable Strava stats once API connection is fixed */}
      {/* <CustomDivider />
      <AnimateFadeIn>
        <MyStravaStats />
      </AnimateFadeIn> */}
      {/* Social Media */}
      <CustomDivider />
      <SocialLinks />
    </Flex>
  );
}
