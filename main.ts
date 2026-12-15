// Boost-X entry: lists the X posts handed in for make.fun boost-x-daily-20261214-2000.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
const posts = JSON.parse(readFileSync(new URL("./POSTS.json", import.meta.url), "utf8"));
mkdirSync("out", { recursive: true });
writeFileSync("out/posts.txt", posts.join("\n") + "\n");
console.log(`posts: ${posts.length}`);
