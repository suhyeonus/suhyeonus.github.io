import { getPostsPage } from "@/lib/api";
import Container from "./container";
import { Pagination } from "./pagination";
import { PostCard } from "./post-card";

type Props = {
  page: number;
};

export function PostsList({ page }: Props) {
  const { posts, totalPages } = getPostsPage(page);

  return (
    <main>
      <Container>
        <h1 className="mt-16 text-4xl font-bold tracking-tight md:text-6xl">
          Posts
        </h1>
        <div className="posts-grid mb-20 mt-12 grid grid-cols-1 gap-x-16 gap-y-16 md:grid-cols-2 lg:grid-cols-3">
          {posts.map((post) => (
            <PostCard key={post.slug} post={post} />
          ))}
        </div>
        <div className="mb-24">
          <Pagination page={page} totalPages={totalPages} />
        </div>
      </Container>
    </main>
  );
}
