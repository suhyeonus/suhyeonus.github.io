type Props = {
  dateString: string;
};

const formatter = new Intl.DateTimeFormat("en-US", {
  timeZone: "Asia/Seoul",
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
  hour: "2-digit",
  minute: "2-digit",
  hourCycle: "h23",
});

const DateFormatter = ({ dateString }: Props) => {
  const parts = Object.fromEntries(
    formatter.formatToParts(new Date(dateString)).map((p) => [p.type, p.value]),
  );
  return (
    <time dateTime={dateString}>
      {`${parts.year}.${parts.month}.${parts.day} ${parts.hour}:${parts.minute}`}
    </time>
  );
};

export default DateFormatter;
