/**
 * Pravi spisak slika za svaki apartman iz foldera
 *   public/images/apartments/<apartman>/
 * Pokreće se automatski prije `npm run dev` i `npm run build`.
 *
 * Slike se prikazuju poredane po imenu (1, 2, 3 ... 10, 11),
 * a PRVA slika je naslovna (na kartici apartmana).
 */
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const apartmentsDir = path.join(root, "public/images/apartments");
const outFile = path.join(root, "src/lib/apartment-images.generated.json");
const exts = new Set([".jpg", ".jpeg", ".png", ".webp", ".avif"]);
const collator = new Intl.Collator("sr", { numeric: true, sensitivity: "base" });

const result = {};
for (const dir of fs.readdirSync(apartmentsDir, { withFileTypes: true })) {
  if (!dir.isDirectory()) continue;
  const files = fs
    .readdirSync(path.join(apartmentsDir, dir.name))
    .filter((f) => exts.has(path.extname(f).toLowerCase()))
    .sort(collator.compare);
  result[dir.name] = files.map((f) => encodeURI(`/images/apartments/${dir.name}/${f}`));
  console.log(`[slike] ${dir.name}: ${files.length}`);
}

fs.writeFileSync(outFile, JSON.stringify(result, null, 2) + "\n");
