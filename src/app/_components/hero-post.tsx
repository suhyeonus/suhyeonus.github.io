import CoverImage from "@/app/_components/cover-image";
import Link from "next/link";
import { PostMeta } from "./post-meta";

type Props = {
  title: string;
  coverImage: string;
  date: string;
  readingMinutes: number;
  excerpt: string;
  slug: string;
};

export function HeroPost({
  title,
  coverImage,
  date,
  readingMinutes,
  excerpt,
  slug,
}: Props) {
  return (
    <section>
      <div className="mb-8 md:mb-16">
        <CoverImage title={title} src={coverImage} slug={slug} />
      </div>
      <div className="md:grid md:grid-cols-2 md:gap-x-16 lg:gap-x-8 mb-20 md:mb-28">
        <div>
          <h3 className="mb-4 text-4xl lg:text-5xl font-bold tracking-tight leading-tight">
            <Link href={`/posts/${slug}`} className="transition-colors duration-200 hover:text-accent hover:underline">
              {title}
            </Link>
          </h3>
          <PostMeta
            date={date}
            readingMinutes={readingMinutes}
            className="mb-4 md:mb-0 text-lg text-muted"
          />
        </div>
        <div>
          <p className="text-lg leading-relaxed mb-4">{excerpt}</p>
        </div>
      </div>
    </section>
  );
}
