import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, "..");
const srcPath = path.join(rootDir, "src", "brand-tokens.json");
const distDir = path.join(rootDir, "dist");

function asVarName(value) {
  return value
    .replace(/([a-z0-9])([A-Z])/g, "$1-$2")
    .replace(/_/g, "-")
    .toLowerCase();
}

function tokenRefToCssVar(value) {
  if (typeof value !== "string") return value;
  const match = value.match(/^\{(.+)\}$/);
  if (!match) return value;
  const [, ref] = match;
  const mapped = ref
    .replace(/^fonts\.families\./, "font-")
    .replace(/^fonts\.weights\./, "font-weight-")
    .split(".")
    .map(asVarName)
    .join("-");
  return `var(--${mapped})`;
}

function toCss(tokens) {
  const lines = [];
  const push = (line = "") => lines.push(line);

  const { fonts, colors, layout, shape, motion, components } = tokens;

  push(":root {");
  push("  /* Font families */");
  for (const [key, value] of Object.entries(fonts.families)) {
    push(`  --font-${asVarName(key)}: ${value};`);
  }
  push("");

  push("  /* Font weights */");
  for (const [key, value] of Object.entries(fonts.weights)) {
    push(`  --font-weight-${asVarName(key)}: ${value};`);
  }
  push("");

  push("  /* Type scale */");
  for (const [key, value] of Object.entries(fonts.scale)) {
    push(`  --font-size-${asVarName(key)}: ${value.fontSize};`);
    push(`  --line-height-${asVarName(key)}: ${value.lineHeight};`);
  }
  push("");

  push("  /* Font styles */");
  for (const [styleKey, styleValue] of Object.entries(fonts.styles)) {
    for (const [prop, rawValue] of Object.entries(styleValue)) {
      const propName = asVarName(prop);
      const cssVar = `--${asVarName(styleKey)}-${propName}`;
      push(`  ${cssVar}: ${tokenRefToCssVar(rawValue)};`);
    }
  }
  push("");

  push("  /* Brand colors */");
  for (const [key, value] of Object.entries(colors.brand)) {
    push(`  --color-${asVarName(key)}: ${String(value).toLowerCase()};`);
  }
  push("");

  push("  /* Semantic colors */");
  for (const [key, value] of Object.entries(colors.semantic)) {
    push(`  --color-${asVarName(key)}: ${String(value).toLowerCase()};`);
  }
  push("");

  push("  /* Layout */");
  push(`  --layout-max-width: ${layout.maxWidth};`);
  push(`  --grid-columns-desktop: ${layout.grid.columnsDesktop};`);
  push(`  --grid-columns-tablet: ${layout.grid.columnsTablet};`);
  push(`  --grid-columns-mobile: ${layout.grid.columnsMobile};`);
  push(`  --grid-gutter: ${layout.grid.gutter};`);
  push(`  --section-space-desktop: ${layout.sectionSpacing.desktop};`);
  push(`  --section-space-tablet: ${layout.sectionSpacing.tablet};`);
  push(`  --section-space-mobile: ${layout.sectionSpacing.mobile};`);
  push("");

  push("  /* Shape */");
  push(`  --radius-card: ${shape.radiusCard};`);
  push(`  --radius-panel-cut: ${shape.radiusPanelCut};`);
  push(`  --border-default: ${shape.borderDefault};`);
  push("");

  push("  /* Motion */");
  push(`  --ease-standard: ${motion.easing.standard};`);
  push(`  --duration-micro-min: ${motion.duration.micro.min};`);
  push(`  --duration-micro-max: ${motion.duration.micro.max};`);
  push(`  --duration-panel-min: ${motion.duration.panel.min};`);
  push(`  --duration-panel-max: ${motion.duration.panel.max};`);
  push(`  --duration-chapter-min: ${motion.duration.chapter.min};`);
  push(`  --duration-chapter-max: ${motion.duration.chapter.max};`);
  push("");

  push("  /* Components */");
  push(`  --button-font-size: ${components.button.fontSize};`);
  push(`  --button-font-weight: ${components.button.fontWeight};`);
  push(`  --button-letter-spacing: ${components.button.letterSpacing};`);
  push(`  --button-min-height: ${components.button.minHeight};`);
  push(`  --button-padding-x: ${components.button.paddingX};`);
  push(`  --button-gap: ${components.button.gap};`);
  push(`  --button-radius-pill: ${components.button.radiusPill};`);
  push("}");

  return `${lines.join("\n")}\n`;
}

async function main() {
  const raw = await readFile(srcPath, "utf8");
  const tokens = JSON.parse(raw);
  const css = toCss(tokens);

  await mkdir(distDir, { recursive: true });
  await writeFile(path.join(distDir, "brand-tokens.json"), `${JSON.stringify(tokens, null, 2)}\n`);
  await writeFile(path.join(distDir, "tokens.css"), css);
  await writeFile(
    path.join(distDir, "tokens.mjs"),
    `import tokens from "./brand-tokens.json" assert { type: "json" };\nexport default tokens;\n`
  );

  console.log("Built dist artifacts:");
  console.log("- dist/brand-tokens.json");
  console.log("- dist/tokens.css");
  console.log("- dist/tokens.mjs");
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});

