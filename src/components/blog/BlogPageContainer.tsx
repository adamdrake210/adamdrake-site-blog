import React, { useEffect, useMemo, useRef, useState } from 'react';
import NextLink from 'next/link';
import Router, { useRouter } from 'next/router';
import {
  Box,
  Button,
  Chip,
  CloseButton,
  Flex,
  Grid,
  Pagination,
  Text,
  TextInput,
  Title,
} from '@mantine/core';
import { useDebouncedValue } from '@mantine/hooks';
import { IconSearch } from '@tabler/icons-react';

import { BlogIndexPost } from 'types/types';
import { BlogCard } from './BlogCard';
import { SITE_DOMAIN } from 'constants/constants';
import { CopyLinkButton } from 'components/common/buttons/CopyLinkButton';
import { getFilterTags, normalizeTags } from 'utils/blogTags';
import { wordCountToMinutes } from 'utils/calculateReadingTime';
import { track } from 'utils/analytics';

const POSTS_PER_PAGE = 9;
const SEARCH_DEBOUNCE_MS = 400;

type Props = {
  posts: BlogIndexPost[];
};

const firstQueryValue = (value: string | string[] | undefined) =>
  (Array.isArray(value) ? value[0] : value) ?? '';

const toSearchTerms = (search: string) =>
  search.trim().toLowerCase().split(/\s+/).filter(Boolean);

type IndexedPost = {
  post: BlogIndexPost;
  tags: string[];
  searchText: string;
};

const matchesFilters = (
  { tags, searchText }: IndexedPost,
  tag: string | null,
  search: string,
) =>
  (!tag || tags.includes(tag)) &&
  toSearchTerms(search).every(term => searchText.includes(term));

export default function BlogPageContainer({ posts }: Props) {
  const router = useRouter();
  const hasReadUrl = useRef(false);
  const [search, setSearch] = useState('');
  const [activeTag, setActiveTag] = useState<string | null>(null);
  const [page, setPage] = useState(1);
  const [debouncedSearch] = useDebouncedValue(search, SEARCH_DEBOUNCE_MS);

  const indexedPosts = useMemo<IndexedPost[]>(
    () =>
      posts.map(post => {
        const tags = normalizeTags(post.tags);
        return {
          post,
          tags,
          searchText: [post.title, post.intro, post.description, post.tags]
            .concat(tags)
            .join(' ')
            .toLowerCase(),
        };
      }),
    [posts],
  );

  const filterTags = useMemo(
    () => getFilterTags(indexedPosts.map(({ tags }) => tags)),
    [indexedPosts],
  );

  const results = useMemo(
    () => indexedPosts.filter(post => matchesFilters(post, activeTag, search)),
    [indexedPosts, search, activeTag],
  );

  useEffect(() => {
    if (!router.isReady || hasReadUrl.current) return;
    hasReadUrl.current = true;
    setSearch(firstQueryValue(router.query.q));
    setActiveTag(firstQueryValue(router.query.tag) || null);
  }, [router.isReady, router.query]);

  useEffect(() => {
    if (!hasReadUrl.current) return;
    const q = debouncedSearch.trim();
    Router.replace(
      {
        pathname: Router.pathname,
        query: { ...(q && { q }), ...(activeTag && { tag: activeTag }) },
      },
      undefined,
      { shallow: true, scroll: false },
    );
  }, [debouncedSearch, activeTag]);

  const resultCount = results.length;
  const latestFilters = useRef({ resultCount, activeTag });
  latestFilters.current = { resultCount, activeTag };

  useEffect(() => {
    const query = debouncedSearch.trim();
    if (!query) return;
    track('blog_searched', {
      query,
      results: latestFilters.current.resultCount,
      tag: latestFilters.current.activeTag,
    });
  }, [debouncedSearch]);

  const handleSearchChange = (value: string) => {
    setSearch(value);
    setPage(1);
  };

  const handleTagClick = (tag: string) => {
    const nextTag = activeTag === tag ? null : tag;
    setActiveTag(nextTag);
    setPage(1);
    if (nextTag) {
      track('blog_tag_filtered', {
        tag: nextTag,
        results: indexedPosts.filter(post =>
          matchesFilters(post, nextTag, search),
        ).length,
      });
    }
  };

  const clearFilters = () => {
    setSearch('');
    setActiveTag(null);
    setPage(1);
  };

  const isFiltered = Boolean(search.trim() || activeTag);
  const totalPages = Math.max(1, Math.ceil(resultCount / POSTS_PER_PAGE));
  const currentPage = Math.min(page, totalPages);
  const pageResults = results.slice(
    (currentPage - 1) * POSTS_PER_PAGE,
    currentPage * POSTS_PER_PAGE,
  );

  return (
    <Flex my={16} w="100%" direction="column" align="flex-start" px={16}>
      <Title order={1} fw={200} mb={24}>
        Blog
      </Title>

      <TextInput
        w="100%"
        size="md"
        mb={16}
        aria-label="Search blog posts"
        placeholder="Search posts by title, topic or tag"
        leftSection={<IconSearch size={18} />}
        rightSection={
          search && (
            <CloseButton
              aria-label="Clear search"
              onClick={() => handleSearchChange('')}
            />
          )
        }
        value={search}
        onChange={event => handleSearchChange(event.currentTarget.value)}
      />

      <Box className="blog-tag-filters" mb={16}>
        {filterTags.map(({ tag, count }) => (
          <Chip
            key={tag}
            size="sm"
            color="myColor.8"
            checked={activeTag === tag}
            onChange={() => handleTagClick(tag)}
          >
            {tag} ({count})
          </Chip>
        ))}
      </Box>

      <Flex w="100%" justify="space-between" align="center" mb={16}>
        <Text c="dimmed" aria-live="polite">
          {isFiltered
            ? `${resultCount} of ${posts.length} posts`
            : `${posts.length} posts`}
        </Text>
        {isFiltered && (
          <Button variant="subtle" color="myColor.8" onClick={clearFilters}>
            Clear filters
          </Button>
        )}
      </Flex>

      {resultCount === 0 ? (
        <Box py={48} w="100%" ta="center">
          <Text fz="xl" mb={16}>
            {posts.length === 0
              ? 'No blog posts found. Coming soon...'
              : 'No posts match your search.'}
          </Text>
          {isFiltered && (
            <Button variant="outline" color="myColor.8" onClick={clearFilters}>
              Show all posts
            </Button>
          )}
        </Box>
      ) : (
        <Grid w="100%">
          {pageResults.map(({ post }) => (
            <Grid.Col mb={8} span={{ base: 12, xs: 6, sm: 4 }} key={post.slug}>
              <Box style={{ position: 'relative' }}>
                <NextLink as={`/blog/${post.slug}`} href={`/blog/[slug]`}>
                  <BlogCard
                    title={post.title}
                    createdDate={post._createdAt}
                    readingMinutes={wordCountToMinutes(post.wordCount)}
                    imageUrl={post.headerimageurl}
                  />
                </NextLink>
                <CopyLinkButton url={`${SITE_DOMAIN}/blog/${post.slug}`} />
              </Box>
            </Grid.Col>
          ))}
          {totalPages > 1 && (
            <Flex justify="center" w="100%" mt={16}>
              <Pagination
                total={totalPages}
                value={currentPage}
                onChange={setPage}
              />
            </Flex>
          )}
        </Grid>
      )}
    </Flex>
  );
}
