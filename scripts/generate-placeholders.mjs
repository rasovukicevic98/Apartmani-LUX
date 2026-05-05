/**
 * Generates placeholder JPEG images for development.
 * Run once: node scripts/generate-placeholders.mjs
 * Replace generated files with real photos when ready.
 */
import { createCanvas } from "canvas";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, "..");

const images = [
  // Property images
  { dir: "public/images/property", file: "property-1.jpg", label: "Imanje - Ljetna atmosfera", color: "#7B9E6B" },
  { dir: "public/images/property", file: "property-2.jpg", label: "Apartmani LUX - Ulaz", color: "#6B87AE" },
  { dir: "public/images/property", file: "property-3.jpg", label: "Dvorište i vrt", color: "#A87C5A" },
  // Apartment images
  { dir: "public/images/apartments/apartment-1", file: "main.jpg", label: "Apartman 1", color: "#8B7355" },
  { dir: "public/images/apartments/apartment-2", file: "main.jpg", label: "Apartman 2", color: "#7D6E5A" },
  { dir: "public/images/apartments/apartment-3", file: "main.jpg", label: "Apartman 3", color: "#6E7D5A" },
  { dir: "public/images/apartments/apartment-4", file: "main.jpg", label: "Apartman 4", color: "#5A6E7D" },
];

for (const img of images) {
  const dir = path.join(root, img.dir);
  fs.mkdirSync(dir, { recursive: true });
  const outPath = path.join(dir, img.file);
  if (fs.existsSync(outPath)) { console.log("skip:", img.file); continue; }

  const canvas = createCanvas(800, 600);
  const ctx = canvas.getContext("2d");
  ctx.fillStyle = img.color;
  ctx.fillRect(0, 0, 800, 600);
  ctx.fillStyle = "rgba(0,0,0,0.35)";
  ctx.fillRect(0, 0, 800, 600);
  ctx.fillStyle = "white";
  ctx.font = "bold 42px Arial";
  ctx.textAlign = "center";
  ctx.fillText("Apartmani LUX", 400, 270);
  ctx.font = "28px Arial";
  ctx.fillStyle = "rgba(255,255,255,0.75)";
  ctx.fillText(img.label, 400, 330);
  ctx.font = "16px Arial";
  ctx.fillStyle = "rgba(255,255,255,0.45)";
  ctx.fillText("Zamijenite stvarnom fotografijom", 400, 380);

  const buffer = canvas.toBuffer("image/jpeg", { quality: 0.85 });
  fs.writeFileSync(outPath, buffer);
  console.log("created:", outPath);
}
console.log("Done.");
