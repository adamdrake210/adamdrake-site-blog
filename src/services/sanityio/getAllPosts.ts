import { client } from 'client';
import { BlogIndexPost } from 'types/types';

const BLOG_INDEX_QUERY = `*[_type == "post"] | order(_createdAt desc) {
  title,
  slug,
  tags,
  description,
  intro,
  headerimageurl,
  _createdAt,
  "wordCount": length(string::split(pt::text(content), " "))
}`;

export const getAllPosts = (): Promise<BlogIndexPost[]> =>
  client.fetch(BLOG_INDEX_QUERY);
