import Image from "next/image";
import { PROFILE } from "@/lib/site";

const IMAGE = { src: "/assets/hero/lanyard-badge.webp", width: 720, height: 3239 };

// 이미지에서 끈이 끝나고 고리가 시작되는 높이(%), 이 지점을 기준으로 회전 애니메이션 적용
const STRAP_END = 56.6;
const BUTTON_AREA = { left: "10.2%", right: "9.7%", bottom: "1.8%" };

const links = PROFILE.links.filter((link) => link.href);

export function LanyardBadge() {
  return (
    <div className="lanyard-drop relative mt-[calc(var(--card-top)-50.54rem)] w-[17rem] origin-[50%_calc(50.54rem-var(--card-top))] [--card-top:14.25rem] md:[--card-top:max(14rem,25svh)]">
      <Image
        {...IMAGE}
        alt={`ID badge on a lanyard: ${PROFILE.name}, ${PROFILE.role}`}
        priority
        draggable={false}
        style={{ clipPath: `inset(0 0 ${100 - STRAP_END - 0.05}% 0)` }}
        className="pointer-events-none h-auto w-full select-none [-webkit-touch-callout:none]"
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
          className="pointer-events-none h-auto w-full select-none [-webkit-touch-callout:none]"
        />
        <ul style={BUTTON_AREA} className="on-paper absolute flex justify-end gap-1.5">
          {links.map(({ label, href }) => (
            <li key={label}>
              <a
                href={href}
                {...(href.startsWith("http") && {
                  target: "_blank",
                  rel: "noopener noreferrer",
                })}
                className="btn-pill btn-pill-sm"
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
