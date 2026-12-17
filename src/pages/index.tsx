import PageContainer from 'layouts/PageContainer';
import HomepageContainer from 'components/homepage/HomepageContainer';
import { client } from 'client';
import { PageMeta } from 'components/common/seo/PageMeta';
import { PAGE_META } from 'constants/pageMeta';

export default function PageIndex() {
  return (
    <>
      <PageMeta {...PAGE_META.home} />

      <PageContainer maxWidth="1000px">
        <HomepageContainer />
      </PageContainer>
    </>
  );
}

export async function getStaticProps() {
  const posts = await client.fetch(
    `*[_type == "post"] | order(_createdAt desc) [0..8]`,
  );

  return {
    props: {
      latestPosts: posts,
    },
  };
}
