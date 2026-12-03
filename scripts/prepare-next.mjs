import { cpSync, mkdirSync } from "node:fs";
import { resolve } from "node:path";

mkdirSync("public", { recursive: true });
cpSync("dist", "public", {
  recursive: true,
  filter: (path) => resolve(path) !== resolve("dist/index.html"),
});
cpSync("assets/materials", "public/assets/materials", { recursive: true });
