import sharp from "sharp";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const LOGO_DIR = path.resolve(__dirname, "..", "public", "logo");

const JOBS = [
  {
    input: "mark-navy.jpg",
    output: "mark-navy.png",
    mode: "remove-light",
  },
  {
    input: "wordmark-horizontal-dark.jpg",
    output: "wordmark-horizontal.png",
    mode: "remove-dark",
  },
  {
    input: "wordmark-stacked-dark.jpg",
    output: "wordmark-stacked.png",
    mode: "remove-dark",
  },
];

async function processImage({ input, output, mode }) {
  const inputPath = path.join(LOGO_DIR, input);
  const outputPath = path.join(LOGO_DIR, output);

  const { data, info } = await sharp(inputPath)
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });

  const { width, height, channels } = info;
  const out = Buffer.from(data);

  for (let i = 0; i < out.length; i += channels) {
    const r = out[i];
    const g = out[i + 1];
    const b = out[i + 2];

    if (mode === "remove-dark") {
      const luminance = (r + g + b) / 3;
      if (luminance < 36) {
        out[i + 3] = 0;
      } else if (luminance < 80) {
        const t = (luminance - 36) / (80 - 36);
        out[i + 3] = Math.round(255 * t);
      }
    } else if (mode === "remove-light") {
      const minChannel = Math.min(r, g, b);
      if (minChannel > 225) {
        out[i + 3] = 0;
      } else if (minChannel > 190) {
        const t = 1 - (minChannel - 190) / (225 - 190);
        out[i + 3] = Math.round(255 * t);
      }
    }
  }

  await sharp(out, { raw: { width, height, channels } })
    .png({ compressionLevel: 9 })
    .toFile(outputPath);

  console.log(`[strip-logo-bg] ${input} -> ${output} (${width}x${height})`);
}

for (const job of JOBS) {
  await processImage(job);
}
