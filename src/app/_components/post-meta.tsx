import DateFormatter from "./date-formatter";

type Props = {
  date: string;
  readingMinutes: number;
  className?: string;
};

export function PostMeta({ date, readingMinutes, className }: Props) {
  return (
    <div className={className}>
      <DateFormatter dateString={date} />
      <span aria-hidden> · </span>
      {readingMinutes} min read
    </div>
  );
}
