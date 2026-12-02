import Link from "next/link";
import { GITHUB_URL, PROFILE } from "@/lib/site";
import { ThemeSwitcher } from "./theme-switcher";

const linkClass = "hover:text-accent transition-colors duration-200";

export function Gnb() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 h-14 bg-bg/60 px-10 backdrop-blur">
      <div className="h-full border-b border-line/20">
        <nav
          aria-label="Global"
          className="container mx-auto flex h-full items-center justify-between font-mono text-xs uppercase tracking-wider"
        >
          <Link href="/" className={linkClass}>
            {PROFILE.name.replace(" ", ".")}
          </Link>
          <div className="flex items-center gap-5 md:gap-10">
            <Link href="/posts" className={linkClass}>
              Posts
            </Link>
            <a
              href={GITHUB_URL}
              target="_blank"
              rel="noopener noreferrer"
              className={linkClass}
            >
              GitHub
            </a>
            {/* TODO: Add Contact Page */}
            <ThemeSwitcher />
          </div>
        </nav>
      </div>
    </header>
  );
}

export default Gnb;
