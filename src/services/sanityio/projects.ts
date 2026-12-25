import { client } from 'client';
import { Project } from 'types/types';

const IMAGE_PROJECTION = `
  alt,
  "url": asset->url,
  "width": asset->metadata.dimensions.width,
  "height": asset->metadata.dimensions.height
`;

const PROJECT_FILTER = `_type == "project" && defined(slug.current)`;

const PROJECT_FIELDS = `
  _id,
  name,
  "slug": slug.current,
  tagline,
  summary,
  platform,
  status,
  stack,
  links,
  "coverImage": coverImage { ${IMAGE_PROJECTION} }
`;

export const getAllProjects = (): Promise<Project[]> =>
  client.fetch(
    `*[${PROJECT_FILTER}] | order(order asc, name asc) { ${PROJECT_FIELDS} }`,
  );

export const getProjectSlugs = (): Promise<string[]> =>
  client.fetch(`*[${PROJECT_FILTER}].slug.current`);

export const getProject = (slug: string): Promise<Project | null> =>
  client.fetch(
    `*[${PROJECT_FILTER} && slug.current == $slug][0] {
      ${PROJECT_FIELDS},
      description[] {
        ...,
        _type == "image" => { _type, _key, ${IMAGE_PROJECTION} }
      }
    }`,
    { slug },
  );
