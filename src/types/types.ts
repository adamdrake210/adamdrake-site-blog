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
