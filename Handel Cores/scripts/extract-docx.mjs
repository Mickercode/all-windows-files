import { execSync } from "node:child_process";
import { writeFileSync } from "node:fs";

const input = process.argv[2] || "handelcores_website_copy_v3.docx";
const output = input.replace(/\.docx$/i, ".txt");

const xml = execSync(
  `unzip -p "${input}" word/document.xml`,
  { encoding: "utf8", maxBuffer: 8 * 1024 * 1024 }
);

const paragraphs = [];
const pRegex = /<w:p[\s\S]*?<\/w:p>/g;
const tRegex = /<w:t[^>]*>([\s\S]*?)<\/w:t>/g;
const styleRegex = /<w:pStyle\s+w:val="([^"]+)"/;
const bRegex = /<w:b\s*\/>/;

let match;
while ((match = pRegex.exec(xml)) !== null) {
  const block = match[0];
  const styleMatch = styleRegex.exec(block);
  const style = styleMatch ? styleMatch[1] : "";
  const isBold = bRegex.test(block);

  let text = "";
  let tMatch;
  tRegex.lastIndex = 0;
  while ((tMatch = tRegex.exec(block)) !== null) {
    text += tMatch[1];
  }
  text = text
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'");
  text = text.trim();

  if (text.length === 0) {
    paragraphs.push("");
    continue;
  }

  if (style.match(/^Heading1$|^Title$/i)) {
    paragraphs.push(`# ${text}`);
  } else if (style.match(/^Heading2$/i)) {
    paragraphs.push(`## ${text}`);
  } else if (style.match(/^Heading3$/i)) {
    paragraphs.push(`### ${text}`);
  } else if (style.match(/^Heading4$/i)) {
    paragraphs.push(`#### ${text}`);
  } else if (isBold) {
    paragraphs.push(`**${text}**`);
  } else {
    paragraphs.push(text);
  }
}

writeFileSync(output, paragraphs.join("\n"));
console.log(`Wrote ${paragraphs.length} paragraphs to ${output}.`);
