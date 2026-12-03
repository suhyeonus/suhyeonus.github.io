// 크로마키 배경의 목업 이미지를 투명 배경으로 전환
// 리사이즈 후 WebP로 저장
import sharp from "sharp";

const args = process.argv.slice(2);
const eraseButtons = args.includes("--erase-buttons");
const [input, output = "public/assets/hero/lanyard-badge.webp"] = args.filter(
  (arg) => !arg.startsWith("--"),
);
if (!input) throw new Error("usage: key.mjs <generated.png> [output.webp]");

const OUT_WIDTH = 720; // 화면 표시 폭의 약 3배
const KEY_LO = 24; // green dominance가 이 값을 넘으면 픽셀이 투명해지기 시작
const KEY_HI = 96; // green dominance가 이 값 이상이면 완전히 배경(투명)으로 간주
const STRAP_EXTRA = 0; // 추가할 끈 길이(원본 높이 대비 비율). 끈이 짧게 생성된 경우에만 늘림

const { data: src, info } = await sharp(input)
  .ensureAlpha()
  .raw()
  .toBuffer({ resolveWithObject: true });
const { width: W, height: H } = info;
const px = Buffer.from(src);

for (let y = 0; y < H; y++) {
  for (let x = 0; x < W; x++) {
    const i = (y * W + x) * 4;
    const r = px[i], g = px[i + 1], b = px[i + 2];
    const other = Math.max(r, b);
    const dominance = g - other;
    let alpha = 1 - (dominance - KEY_LO) / (KEY_HI - KEY_LO);
    alpha = Math.min(1, Math.max(0, alpha));
    // 생성 마크 제거
    if (x > W * 0.8 && y > H * 0.8) alpha = 0;
    if (g > other) px[i + 1] = other; // 가장자리에 묻은 green 제거(despill)
    px[i + 3] = Math.round(alpha * 255);
  }
}

const opaque = (x, y) => px[(y * W + x) * 4 + 3] > 128;

// 이미지 위쪽 끈: 불투명한 구간, 끈을 늘려서 사용
const sliceTop = Math.round(H * 0.01);
const sliceBottom = Math.round(H * 0.12);
const sliceH = sliceBottom - sliceTop;
const extraRows = Math.round(H * STRAP_EXTRA);
const outH = H + extraRows;
const out = Buffer.alloc(W * outH * 4);
px.copy(out, extraRows * W * 4);
for (let y = 0; y < extraRows; y++) {
  const fromBottom = extraRows - 1 - y;
  const lap = Math.floor(fromBottom / sliceH);
  const offset = fromBottom % sliceH;
  const srcY = lap % 2 === 0 ? sliceTop + offset : sliceBottom - 1 - offset;
  px.copy(out, y * W * 4, srcY * W * 4, (srcY + 1) * W * 4);
}

// 카드 영역(밝고 불투명한 부분) 계산
let left = W, right = 0, bottom = 0;
let cardL = W, cardR = 0, cardT = H, cardB = 0;
for (let y = 0; y < H; y++) {
  let bright = 0, firstBright = -1, lastBright = -1;
  for (let x = 0; x < W; x++) {
    if (!opaque(x, y)) continue;
    if (x < left) left = x;
    if (x > right) right = x;
    if (y > bottom) bottom = y;
    const i = (y * W + x) * 4;
    if (px[i] > 190 && px[i + 1] > 185 && px[i + 2] > 165) {
      bright++;
      if (firstBright < 0) firstBright = x;
      lastBright = x;
    }
  }
  if (bright > W * 0.2) {
    cardT = Math.min(cardT, y);
    cardB = Math.max(cardB, y);
    cardL = Math.min(cardL, firstBright);
    cardR = Math.max(cardR, lastBright);
  }
}
if (eraseButtons) {
  // 버튼이 그려진 띠와 바로 위에 있는 같은 높이의 빈 띠(카드 대비 비율) 제거
  const cardW = cardR - cardL + 1, cardH = cardB - cardT + 1;
  const x0 = Math.round(cardL + cardW * 0.04), x1 = Math.round(cardL + cardW * 0.96);
  const y0 = Math.round(cardT + cardH * 0.865), y1 = Math.round(cardT + cardH * 0.955);
  const shift = y1 - y0;
  for (let y = y0; y < y1; y++) {
    const from = ((y - shift + extraRows) * W + x0) * 4;
    out.copy(out, ((y + extraRows) * W + x0) * 4, from, from + (x1 - x0) * 4);
  }
}

const pad = Math.round(W * 0.01);
left = Math.max(0, left - pad);
right = Math.min(W - 1, right + pad);
const cropW = right - left + 1;
const cropH = Math.min(outH, extraRows + bottom + 1 + pad);

const result = await sharp(out, { raw: { width: W, height: outH, channels: 4 } })
  .extract({ left, top: 0, width: cropW, height: cropH })
  .resize({ width: OUT_WIDTH })
  .webp({ quality: 86, alphaQuality: 90 })
  .toFile(output);

const f = (n) => Number(n.toFixed(4));
console.log(
  JSON.stringify({
    output,
    width: result.width,
    height: result.height,
    bytes: result.size,
    card: {
      left: f((cardL - left) / cropW),
      right: f((cardR - left + 1) / cropW),
      top: f((cardT + extraRows) / cropH),
      bottom: f((cardB + extraRows + 1) / cropH),
      aspect: f((cardB - cardT + 1) / (cardR - cardL + 1)),
    },
  }),
);
