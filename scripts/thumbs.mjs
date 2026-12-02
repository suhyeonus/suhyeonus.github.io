import fs from "fs";
import path from "path";
import sharp from "sharp";

const SRC_DIR = "assets-src/blog";
const OUT_DIR = "public/assets/blog";
const SOURCE = /^cover\.(png|jpe?g|webp)$/i;

const isFresh = (output, srcMtime) =>
  fs.existsSync(output) && fs.statSync(output).mtimeMs >= srcMtime;

if (fs.existsSync(SRC_DIR)) {
  for (const slug of fs.readdirSync(SRC_DIR)) {
    const dir = path.join(SRC_DIR, slug);
    if (!fs.statSync(dir).isDirectory()) continue;
    const file = fs.readdirSync(dir).find((name) => SOURCE.test(name));
    if (!file) continue;

    const input = path.join(dir, file);
    const srcMtime = fs.statSync(input).mtimeMs;
    const outDir = path.join(OUT_DIR, slug);
    const cover = path.join(outDir, "cover.webp");
    const og = path.join(outDir, "og.jpg");

    if (isFresh(cover, srcMtime) && isFresh(og, srcMtime)) {
      console.log(`thumbs: skip ${slug}`);
      continue;
    }

    fs.mkdirSync(outDir, { recursive: true });
    await sharp(input)
      .resize({ width: 1600, withoutEnlargement: true })
      .webp({ quality: 82, alphaQuality: 100 })
      .toFile(cover);
    await sharp(input)
      .resize(1200, 630, { fit: "contain", background: "#ffffff" })
      .flatten({ background: "#ffffff" })
      .jpeg({ quality: 85, mozjpeg: true })
      .toFile(og);
    console.log(`thumbs: ${input} -> cover.webp, og.jpg`);
  }
}
