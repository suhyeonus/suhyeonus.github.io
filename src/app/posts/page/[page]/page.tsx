import { PostsList } from "@/app/_components/posts-list";
import { getPostsPage } from "@/lib/api";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

type Params = {
  params: Promise<{ page: string }>;
};

export default async function PostsPage(props: Params) {
  const page = Number((await props.params).page);
  const { totalPages } = getPostsPage(1);

  if (!Number.isInteger(page) || page < 1 || page > totalPages) {
    return notFound();
  }

  return <PostsList page={page} />;
}

export async function generateMetadata(props: Params): Promise<Metadata> {
  const page = Number((await props.params).page);

  return page === 1
    ? { title: "Posts", alternates: { canonical: "/posts/" } }
    : {
        title: `Posts – Page ${page}`,
        alternates: { canonical: `/posts/page/${page}/` },
      };
}

// Page 1 is included (it duplicates /posts/) because a static export needs at least one param here.
export function generateStaticParams() {
  const { totalPages } = getPostsPage(1);

  return Array.from({ length: totalPages }, (_, i) => ({
    page: String(i + 1),
  }));
}
