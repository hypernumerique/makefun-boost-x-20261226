// Entry program for the 26/12/2026 Boost X round on make.fun.
import { copyFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const sourceDir = process.env.MAKEFUN_BOT_DIR || ".";
const targetDir = process.env.MAKEFUN_OUTPUT_DIR || "out";
// The house reads POSTS.json itself; this copy is the program's output.

mkdirSync(targetDir, { recursive: true });
copyFileSync(join(sourceDir, "POSTS.json"), join(targetDir, "POSTS.json"));
