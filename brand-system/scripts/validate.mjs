import { readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const srcPath = path.resolve(__dirname, "..", "src", "brand-tokens.json");

function assertHas(object, pathLabel) {
  if (object === undefined || object === null) {
    throw new Error(`Missing required token path: ${pathLabel}`);
  }
}

async function main() {
  const raw = await readFile(srcPath, "utf8");
  const tokens = JSON.parse(raw);

  assertHas(tokens.fonts?.families?.sans, "fonts.families.sans");
  assertHas(tokens.fonts?.families?.emphasis, "fonts.families.emphasis");
  assertHas(tokens.fonts?.weights?.semibold, "fonts.weights.semibold");
  assertHas(tokens.fonts?.scale?.h1, "fonts.scale.h1");
  assertHas(tokens.fonts?.scale?.h5, "fonts.scale.h5");
  assertHas(tokens.colors?.brand?.portlandBlue, "colors.brand.portlandBlue");
  assertHas(tokens.colors?.semantic?.bg, "colors.semantic.bg");
  assertHas(tokens.layout?.maxWidth, "layout.maxWidth");
  assertHas(tokens.motion?.easing?.standard, "motion.easing.standard");
  assertHas(tokens.components?.button?.radiusPill, "components.button.radiusPill");

  console.log("Token validation passed.");
}

main().catch((error) => {
  console.error(error.message);
  process.exit(1);
});

