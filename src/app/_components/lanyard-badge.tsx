import Image from "next/image";
import { PROFILE } from "@/lib/site";

const IMAGE = { src: "/assets/hero/lanyard-badge.webp", width: 720, height: 3002 };

// 이미지에서 끈이 끝나고 고리가 시작되는 높이(%), 이 지점을 기준으로 회전 애니메이션 적용
const STRAP_END = 52.5;
const BUTTON_AREA = { left: "9.9%", right: "9.9%", bottom: "2.8%" };

const links = PROFILE.links.filter((link) => link.href);

export function LanyardBadge() {
  return (
    <div className="lanyard-drop relative mt-[calc(var(--card-top)-43.98rem)] w-[17rem] origin-[50%_calc(43.98rem-var(--card-top))] [--card-top:14.25rem] md:[--card-top:max(14rem,25svh)]">
      <Image
        {...IMAGE}
        alt={`ID badge on a lanyard: ${PROFILE.name}, ${PROFILE.role}. ${PROFILE.bio}`}
        priority
        draggable={false}
        style={{ clipPath: `inset(0 0 ${100 - STRAP_END - 0.05}% 0)` }}
        className="h-auto w-full select-none"
      />
      <div
        style={{ transformOrigin: `50% ${STRAP_END}%` }}
        className="lanyard-card absolute inset-0"
      >
        <Image
          {...IMAGE}
          alt=""
          priority
          draggable={false}
          style={{ clipPath: `inset(${STRAP_END}% 0 0 0)` }}
          className="h-auto w-full select-none"
        />
        <ul style={BUTTON_AREA} className="on-paper absolute flex flex-wrap gap-1.5">
          {links.map(({ label, href }) => (
            <li key={label}>
              <a
                href={href}
                {...(href.startsWith("http") && {
                  target: "_blank",
                  rel: "noopener noreferrer",
                })}
                className="btn-pill"
              >
                {label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
