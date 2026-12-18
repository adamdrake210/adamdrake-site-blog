import React from 'react';
import { GetStaticProps } from 'next';

import PageContainer from 'layouts/PageContainer';
import BlogPageContainer from 'components/blog/BlogPageContainer';
import { AnimateFadeIn } from 'components/common/animations/AnimateFadeIn';
import { PageMeta } from 'components/common/seo/PageMeta';
import { PAGE_META } from 'constants/pageMeta';
import { getAllPosts } from 'services/sanityio/getAllPosts';
import { BlogIndexPost } from 'types/types';

const BLOG_INDEX_REVALIDATE_SECONDS = 300;

type Props = {
  posts: BlogIndexPost[];
};

export default function BlogIndex({ posts }: Props) {
  return (
    <>
      <PageMeta {...PAGE_META.blog} />
      <PageContainer maxWidth="1000px">
        <AnimateFadeIn>
          <BlogPageContainer posts={posts} />
        </AnimateFadeIn>
      </PageContainer>
    </>
  );
}

export const getStaticProps: GetStaticProps<Props> = async () => ({
  props: { posts: await getAllPosts() },
  revalidate: BLOG_INDEX_REVALIDATE_SECONDS,
});
