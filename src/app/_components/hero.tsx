import { PROFILE } from "@/lib/site";
import { LanyardBadge } from "./lanyard-badge";

const [firstName, ...restName] = PROFILE.name.split(" ");

export function Hero() {
  return (
    <section className="relative -mt-14 flex min-h-svh flex-col items-center overflow-hidden">
      <div className="relative z-10">
        <LanyardBadge />
      </div>
      <h1 className="-mt-[0.25em] md:-mt-[0.08em] select-none whitespace-nowrap pb-16 text-center font-display text-[24vw] leading-[0.85] tracking-tight md:text-[14vw]">
        {firstName} <br className="md:hidden" />
        {restName.join(" ")}
      </h1>
    </section>
  );
}
