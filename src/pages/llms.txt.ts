import { GetServerSideProps } from 'next';

import { client } from 'client';
import { IS_PROJECTS_PAGE_PUBLIC } from 'constants/constants';
import { getAllProjects } from 'services/sanityio/projects';
import { LlmsPost, buildLlmsTxt } from 'utils/llmsTxt';
import { sendTextResponse } from 'utils/textRoute';

function LlmsTxt() {
  return null;
}

export const getServerSideProps: GetServerSideProps = async context => {
  const posts: LlmsPost[] = await client.fetch(
    `*[_type == "post"] | order(_createdAt desc) { title, slug, description, intro }`,
  );

  const projects = IS_PROJECTS_PAGE_PUBLIC ? await getAllProjects() : [];

  return sendTextResponse(
    context,
    'text/plain; charset=utf-8',
    buildLlmsTxt(posts, projects),
  );
};

export default LlmsTxt;
