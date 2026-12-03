import { createHash } from "node:crypto";
import { cpSync, readFileSync, writeFileSync } from "node:fs";

cpSync(".next-export", "dist", { recursive: true });

const title = "FPE | Design System";
let html = readFileSync("dist/index.html", "utf8");
html = html.replace(/<script\b[^>]*>[^]*?<\/script>/gi, "");
html = html.replace(/<link\b[^>]*\bhref="\/?_next[^"]*"[^>]*>/gi, "");
html = html.replace(/<link\b[^>]*\bhref="\/css\/[^"]*"[^>]*>/gi, "");
html = html.replace(/<link\b[^>]*\bhref="[^"]*\/assets\/[^"]*"[^>]*>/gi, "");
const css = ["css/fpe-theme.css", "css/fpe-motion.css", "app/preview.css"]
  .map((file) => readFileSync(file, "utf8"))
  .join("\n");
const interactions = readFileSync("app/interactions.mjs", "utf8").replace(
  "export function",
  "function",
);
const types = {
  svg: "image/svg+xml",
  webp: "image/webp",
  png: "image/png",
  mp4: "video/mp4",
};
html = html.replace(
  /"(\/assets\/(?:brand|materials)\/[\w.-]+\.(svg|webp|png|mp4))"/g,
  (_, file, format) => {
    const data = readFileSync("dist" + file).toString("base64");
    return '"data:' + types[format] + ";base64," + data + '"';
  },
);
if (!html.includes("<title>" + title + "</title>"))
  throw new Error("Missing Next.js landing page metadata");
html = html.replace("</head>", "<style>" + css + "</style></head>");
html = html.replace(
  "</body>",
  "<script>" + interactions + "\nactivatePreview();</script></body>",
);
writeFileSync("dist/fluid-materialism-offline.html", html);

const headerBlocks = [];
for (const [file, route] of [
  ["index.html", "/"],
  ["index.html", "/index.html"],
  ["404.html", "/404.html"],
  ["offline.html", "/offline.html"],
  ["fluid-materialism-offline.html", "/fluid-materialism-offline.html"],
]) {
  const page = readFileSync("dist/" + file, "utf8");
  const inline = (tag) => {
    const pattern = new RegExp(
      "<" + tag + "\\b[^>]*>([^]*?)</" + tag + ">",
      "gi",
    );
    return [
      ...new Set(
        [...page.matchAll(pattern)].map(([, body]) => body).filter(Boolean),
      ),
    ].map(
      (body) =>
        "'sha256-" + createHash("sha256").update(body).digest("base64") + "'",
    );
  };
  const csp = [
    "default-src 'self'",
    "base-uri 'self'",
    "form-action 'none'",
    ["script-src 'self'", ...inline("script")].join(" "),
    ["style-src 'self' https://fonts.googleapis.com", ...inline("style")].join(
      " ",
    ),
    "img-src 'self' data:",
    "media-src 'self' data:",
    "font-src 'self' https://fonts.gstatic.com",
    "object-src 'none'",
    "frame-ancestors 'none'",
  ].join("; ");
  headerBlocks.push(route + "\n  Content-Security-Policy: " + csp);
}
writeFileSync("dist/_headers", headerBlocks.join("\n\n") + "\n");
