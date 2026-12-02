import { type Post } from "@/interfaces/post";
import cn from "classnames";
import Link from "next/link";
import CoverImage from "./cover-image";
import { PostMeta } from "./post-meta";

type Props = {
  post: Post;
  size?: "lg" | "md" | "sm";
  showMeta?: boolean;
  showExcerpt?: boolean;
};

const titleSize = {
  lg: "text-3xl md:text-4xl",
  md: "text-2xl",
  sm: "text-lg",
};

export function PostCard({
  post,
  size = "md",
  showMeta = true,
  showExcerpt = true,
}: Props) {
  return (
    <article>
      <CoverImage
        slug={post.slug}
        title={post.title}
        src={post.coverImage}
        className="aspect-[3/2] object-cover"
      />
      {showMeta && (
        <PostMeta
          date={post.date}
          readingMinutes={post.readingMinutes}
          className="mt-5 text-sm text-muted"
        />
      )}
      <h3
        className={cn(
          "font-title font-bold leading-snug tracking-tight",
          showMeta ? "mt-2" : "mt-3",
          titleSize[size],
        )}
      >
        <Link
          href={`/posts/${post.slug}`}
          className="transition-colors duration-200 hover:text-accent"
        >
          {post.title}
        </Link>
      </h3>
      {showExcerpt && (
        <p className="mt-3 line-clamp-3 leading-relaxed">{post.excerpt}</p>
      )}
    </article>
  );
}
