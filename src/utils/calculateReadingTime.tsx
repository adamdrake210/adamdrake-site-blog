const READING_WORDS_PER_MINUTE = 200;

export const wordCountToMinutes = (wordCount: number) =>
  wordCount / READING_WORDS_PER_MINUTE;

export const calculateReadingTime = (readingTime: number) => {
  return `${Math.ceil(readingTime) + 1} min read`;
};
