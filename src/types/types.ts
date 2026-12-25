export type Post = {
  title: string;
  description: string;
  content: Array<any>; // TODO find this type
  slug: string;
  tags: string;
  writtenby: string;
  mediumurl: string;
  headerimageurl: string;
  intro: string;
  _id: string;
  _createdAt: string;
  _updatedAt: string;
  _rev: string;
  _type: string;
};

export type BlogIndexPost = Pick<
  Post,
  'title' | 'slug' | 'headerimageurl' | 'intro' | '_createdAt'
> & {
  tags: string | null;
  description: string | null;
  wordCount: number;
};

export type ProjectImage = {
  url: string | null;
  alt: string | null;
  width: number;
  height: number;
};

export type ProjectLink = {
  _key: string;
  label: string;
  href: string;
};

export type Project = {
  _id: string;
  name: string;
  slug: string;
  tagline: string | null;
  summary: string | null;
  platform: string | null;
  status: string | null;
  stack: string[] | null;
  links: ProjectLink[] | null;
  coverImage: ProjectImage | null;
  description?: Array<any> | null;
};
