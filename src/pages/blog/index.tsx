import React from 'react';

import PageContainer from 'layouts/PageContainer';
import BlogPageContainer from 'components/blog/BlogPageContainer';
import { AnimateFadeIn } from 'components/common/animations/AnimateFadeIn';
import { PageMeta } from 'components/common/seo/PageMeta';
import { PAGE_META } from 'constants/pageMeta';

export default function BlogIndex() {
  return (
    <>
      <PageMeta {...PAGE_META.blog} />
      <PageContainer maxWidth="1000px">
        <AnimateFadeIn>
          <BlogPageContainer />
        </AnimateFadeIn>
      </PageContainer>
    </>
  );
}
