import { type Post } from "@/interfaces/post";
import Link from "next/link";
import { PostCard } from "./post-card";

type Props = {
  posts: Post[];
};

function Heading({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <div className="mb-6">
      <h2 className="text-4xl font-bold tracking-tight md:text-6xl">{title}</h2>
      <p className="mt-1 text-muted">{subtitle}</p>
    </div>
  );
}

export function HomePosts({ posts }: Props) {
  const [latest, ...rest] = posts;
  const discover = rest.slice(0, 4);

  if (!latest) return null;

  return (
    <section className="py-16 md:py-24 lg:grid lg:grid-cols-2">
      <div className="lg:border-r lg:border-line lg:pr-10">
        <Heading title="Latest" subtitle="The latest post" />
        <PostCard post={latest} size="lg" />
      </div>
      {discover.length > 0 && (
        <div className="mt-16 lg:mt-0 lg:pl-10">
          <Heading title="More Stories" subtitle="More from the blog" />
          <div className="grid grid-cols-2 gap-x-5 gap-y-8">
            {discover.map((post, i) => (
              <div key={post.slug} className={i >= 2 ? "hidden md:block" : ""}>
                <PostCard
                  post={post}
                  size="sm"
                  showMeta={false}
                  showExcerpt={false}
                />
              </div>
            ))}
          </div>
          <Link
            href="/posts"
            className="ml-auto mt-10 block w-fit font-mono text-xs uppercase tracking-wider transition-colors duration-200 hover:text-accent"
          >
            All posts →
          </Link>
        </div>
      )}
    </section>
  );
}
