import { Post } from "@/interfaces/post";
import fs from "fs";
import matter from "gray-matter";
import { join } from "path";

const postsDirectory = join(process.cwd(), "_posts");

const CJK = /[\u3040-\u30ff\u3400-\u9fff\uac00-\ud7af]/g;

// ~200 words per minute for spaced scripts, ~500 characters per minute for CJK.
function getReadingMinutes(content: string) {
  const cjkChars = content.match(CJK)?.length ?? 0;
  const words = content.replace(CJK, " ").split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.ceil(words / 200 + cjkChars / 500));
}

function getPostPath(slug: string) {
  const folderPath = join(postsDirectory, slug, "index.md");
  return fs.existsSync(folderPath)
    ? folderPath
    : join(postsDirectory, `${slug}.md`);
}

export function getPostSlugs() {
  return fs
    .readdirSync(postsDirectory, { withFileTypes: true })
    .filter((entry) =>
      entry.isDirectory()
        ? fs.existsSync(join(postsDirectory, entry.name, "index.md"))
        : entry.name.endsWith(".md"),
    )
    .map((entry) => entry.name.replace(/\.md$/, ""));
}

export function getPostBySlug(slug: string) {
  const realSlug = slug.replace(/\.md$/, "");
  const fileContents = fs.readFileSync(getPostPath(realSlug), "utf8");
  const { data, content } = matter(fileContents);

  return {
    ...data,
    coverImage: data.coverImage ?? `/assets/blog/${realSlug}/cover.webp`,
    ogImage: data.ogImage ?? { url: `/assets/blog/${realSlug}/og.jpg` },
    slug: realSlug,
    content,
    readingMinutes: getReadingMinutes(content),
  } as Post;
}

export function getAllPosts(): Post[] {
  const slugs = getPostSlugs();
  const posts = slugs
    .map((slug) => getPostBySlug(slug))
    // sort posts by date in descending order
    .sort((post1, post2) => (post1.date > post2.date ? -1 : 1));
  return posts;
}

export const POSTS_PER_PAGE = 9;

export function getPostsPage(page: number) {
  const allPosts = getAllPosts();
  const totalPages = Math.max(1, Math.ceil(allPosts.length / POSTS_PER_PAGE));
  const start = (page - 1) * POSTS_PER_PAGE;

  return {
    posts: allPosts.slice(start, start + POSTS_PER_PAGE),
    page,
    totalPages,
  };
}
