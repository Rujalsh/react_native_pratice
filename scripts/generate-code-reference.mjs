import { readdir, readFile, writeFile } from "node:fs/promises";
import { join, relative } from "node:path";

const root = process.cwd();
const folders = ["src", "supabase"];
const extensions = new Set([".ts", ".tsx", ".css"]);

async function collect(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const fullPath = join(directory, entry.name);
    if (entry.isDirectory()) files.push(...(await collect(fullPath)));
    else if (extensions.has(entry.name.slice(entry.name.lastIndexOf(".")))) files.push(fullPath);
  }
  return files;
}

const files = (await Promise.all(folders.map((folder) => collect(join(root, folder)))))
  .flat()
  .sort();
const sections = [];

for (const file of files) {
  const name = relative(root, file).replaceAll("\\", "/");
  const language = file.endsWith(".css") ? "css" : "tsx";
  const source = await readFile(file, "utf8");
  sections.push(`## ${name}\n\n<details>\n<summary>Open source</summary>\n\n\`\`\`${language}\n${source}\n\`\`\`\n\n</details>`);
}

const document = "# Complete Source Code Reference\n\n" +
  "Generated from the current `src/` and `supabase/` folders. Each section contains the complete source of the file shown in its heading.\n\n" +
  sections.join("\n\n") + "\n";
await writeFile(join(root, "PROJECT_CODE_REFERENCE.md"), document, "utf8");
