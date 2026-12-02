import CoverImage from "./cover-image";
import { PostMeta } from "./post-meta";
import { PostTitle } from "@/app/_components/post-title";

type Props = {
  title: string;
  coverImage: string;
  date: string;
  readingMinutes: number;
};

export function PostHeader({
  title,
  coverImage,
  date,
  readingMinutes,
}: Props) {
  return (
    <>
      <PostTitle>{title}</PostTitle>
      <div className="mb-8 md:mb-16 sm:mx-0">
        <CoverImage
          title={title}
          src={coverImage}
          className="aspect-[3/2] object-cover"
        />
      </div>
      <div className="max-w-2xl mx-auto">
        <PostMeta
          date={date}
          readingMinutes={readingMinutes}
          className="mb-6 text-lg text-muted"
        />
      </div>
    </>
  );
}
