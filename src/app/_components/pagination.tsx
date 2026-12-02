import cn from "classnames";
import Link from "next/link";

type Props = {
  page: number;
  totalPages: number;
};

const hrefFor = (page: number) =>
  page === 1 ? "/posts" : `/posts/page/${page}`;

const linkClass = "transition-colors duration-200 hover:text-accent";

export function Pagination({ page, totalPages }: Props) {
  if (totalPages <= 1) return null;

  return (
    <nav
      aria-label="Pagination"
      className="flex items-center justify-center gap-6 border-t border-line pt-8 font-mono text-xs uppercase tracking-wider"
    >
      {page > 1 ? (
        <Link href={hrefFor(page - 1)} rel="prev" className={linkClass}>
          Prev
        </Link>
      ) : (
        <span className="text-line">Prev</span>
      )}
      <ol className="flex items-center gap-4">
        {Array.from({ length: totalPages }, (_, i) => i + 1).map((n) => (
          <li key={n}>
            {n === page ? (
              <span aria-current="page" className="border-b border-fg pb-0.5">
                {n}
              </span>
            ) : (
              <Link href={hrefFor(n)} className={cn("text-muted", linkClass)}>
                {n}
              </Link>
            )}
          </li>
        ))}
      </ol>
      {page < totalPages ? (
        <Link href={hrefFor(page + 1)} rel="next" className={linkClass}>
          Next
        </Link>
      ) : (
        <span className="text-line">Next</span>
      )}
    </nav>
  );
}
