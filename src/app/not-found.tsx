import Container from "@/app/_components/container";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Page not found",
};

export default function NotFound() {
  return (
    <main>
      <Container>
        <section className="flex min-h-[calc(100svh-3.5rem)] flex-col justify-center">
          <div className="md:mx-auto md:w-fit">
            <h1 className="font-display text-[19vw] uppercase leading-[0.9] tracking-tight md:whitespace-nowrap md:text-[min(9.5vw,9rem)]">
              Page <br className="md:hidden" />
              not <br className="md:hidden" />
              found
            </h1>
            <Link href="/" className="btn-pill mt-12 md:mt-20">
              Go back to home →
            </Link>
          </div>
        </section>
      </Container>
    </main>
  );
}
