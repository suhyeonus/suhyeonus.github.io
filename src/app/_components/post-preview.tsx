import Link from "next/link";
import CoverImage from "./cover-image";
import { PostMeta } from "./post-meta";

type Props = {
  title: string;
  coverImage: string;
  date: string;
  readingMinutes: number;
  excerpt: string;
  slug: string;
};

export function PostPreview({
  title,
  coverImage,
  date,
  readingMinutes,
  excerpt,
  slug,
}: Props) {
  return (
    <div>
      <div className="mb-5">
        <CoverImage slug={slug} title={title} src={coverImage} />
      </div>
      <h3 className="text-3xl font-bold tracking-tight mb-3 leading-snug">
        <Link href={`/posts/${slug}`} className="transition-colors duration-200 hover:text-accent hover:underline">
          {title}
        </Link>
      </h3>
      <PostMeta
        date={date}
        readingMinutes={readingMinutes}
        className="text-lg mb-4 text-muted"
      />
      <p className="text-lg leading-relaxed">{excerpt}</p>
    </div>
  );
}
