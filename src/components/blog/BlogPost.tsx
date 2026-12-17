import { useEffect, useRef } from 'react';
import { PortableText } from '@portabletext/react';
import { Box, Center, Divider, Flex, Text, Title } from '@mantine/core';
import { useInView } from 'framer-motion';
import readingTime from 'reading-time';

import { WrittenDate } from 'components/common/WrittenDate';
import { AboutMe } from 'components/common/AboutMe';
import { SocialShareBlogPost } from 'components/common/socialMedia/SocialShareBlogPost';
import { BLOG_HEADER_IMAGE_WIDTH, SITE_DOMAIN } from 'constants/constants';
import { Post } from 'types/types';
import PageContainer from 'layouts/PageContainer';
import PageSeo from 'components/common/PageSeo';
import { blogComponents } from './blogComponents';
import { MediumCtaButton } from 'components/common/buttons/MediumCtaButton';
import { AnimateFadeIn } from 'components/common/animations/AnimateFadeIn';
import { SmoothImage } from 'components/common/images/SmoothImage';
import AboutMeBlurb from 'components/about/AboutMeBlurb';
import { ReadingProgress } from './ReadingProgress';
import { BlogLikeButton } from './BlogLikeButton';
import { track } from 'utils/analytics';
import { generateContentText } from 'utils/generateContentText';

type Props = {
  post: Post;
};

export const BlogPost = ({ post }: Props) => {
  const articleEndRef = useRef<HTMLDivElement>(null);
  const hasReachedArticleEnd = useInView(articleEndRef, { once: true });

  useEffect(() => {
    track('blog_post_viewed', {
      slug: post.slug,
      title: post.title,
      reading_minutes: Math.ceil(
        readingTime(generateContentText(post.content)).minutes,
      ),
      has_medium_version: Boolean(post.mediumurl),
    });
  }, [post.slug, post.title, post.content, post.mediumurl]);

  useEffect(() => {
    if (hasReachedArticleEnd) {
      track('blog_post_read_to_end', { slug: post.slug, title: post.title });
    }
  }, [hasReachedArticleEnd, post.slug, post.title]);

  return (
    <>
      {/* Outside PageContainer so it stacks above the sticky nav */}
      <ReadingProgress />
      <PageContainer maxWidth="760px">
        <AnimateFadeIn duration={2}>
          <Box px={16}>
            <PageSeo
              title={post.title}
              description={post.description || post.intro}
              imageUrl={post.headerimageurl}
              publishedDate={post._createdAt}
              url={`${SITE_DOMAIN}/blog/${post.slug}`}
            />
            <Flex
              p={16}
              pt={0}
              mt={48}
              w="100%"
              justify="center"
              align="center"
              direction="column"
              ta={{ base: 'center', sm: 'left' }}
            >
              <Title order={1} fw={200}>
                {post.title}
              </Title>
              <WrittenDate
                date={post._createdAt}
                author={post.writtenby}
                content={post.content}
              />
            </Flex>
            {post.headerimageurl && (
              <Box mb={24}>
                <SmoothImage
                  src={post.headerimageurl}
                  alt={`Image of ${post.title}`}
                  radius="md"
                  aspectRatio={16 / 9}
                  sizes={`(max-width: 760px) 100vw, ${BLOG_HEADER_IMAGE_WIDTH}px`}
                  priority
                />
              </Box>
            )}
            {post.mediumurl && (
              <>
                <Flex direction="column" gap={16}>
                  <Divider mb={16} />
                  <Box>
                    <Title order={2} fz={{ base: 28, md: 32 }} mb={10}>
                      Medium Member?
                    </Title>
                    <Text fz="lg" mb={6}>
                      My Medium friends can read this story over on Medium.
                    </Text>
                  </Box>
                  <Center my={16} mb={48}>
                    <MediumCtaButton mediumUrl={post.mediumurl} />
                  </Center>
                </Flex>
                <Divider my={16} />
              </>
            )}

            <Text px={16} mb={16} fz={26} className="drop-cap">
              {post.intro}
            </Text>
            <Box px={16} mb={48} className="blog-content">
              <PortableText value={post.content} components={blogComponents} />
            </Box>
            <Box ref={articleEndRef} />
            <BlogLikeButton slug={post.slug} />
            <Divider my={16} />
            <AboutMeBlurb />

            <SocialShareBlogPost
              title={post.title}
              writtenBy={post.writtenby}
              url={`${SITE_DOMAIN}/blog/${post.slug}`}
            />

            <Divider mb={24} />
            <AboutMe />
          </Box>
        </AnimateFadeIn>
      </PageContainer>
    </>
  );
};
