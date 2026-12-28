import { readFileSync, existsSync } from "node:fs";
import { resolve } from "node:path";

const fail = (message) => {
  console.error("✗ " + message);
  process.exitCode = 1;
};
const pass = (message) => console.log("✓ " + message);
const read = (file) => {
  const path = resolve(process.cwd(), file);
  if (!existsSync(path)) {
    fail("Missing required file: " + file);
    return "";
  }
  return readFileSync(path, "utf8");
};

const required = ["index.html", "styles.css", "app.js", "sw.js", "manifest.webmanifest", "icon.svg", "icon-192.png", "icon-512.png"];
for (const file of required) {
  if (read(file)) pass("Required file exists: " + file);
}

const html = read("index.html");
const app = read("app.js");
const sw = read("sw.js");
const icon = read("icon.svg");

try {
  const manifest = JSON.parse(read("manifest.webmanifest"));
  if (!manifest.name || !manifest.short_name || !manifest.start_url || !manifest.scope) {
    fail("Manifest is missing a required app identity or URL field.");
  } else if (!Array.isArray(manifest.icons) || manifest.icons.length === 0) {
    fail("Manifest must declare at least one app icon.");
  } else {
    const iconFiles = manifest.icons.map((icon) => icon && typeof icon.src === "string" ? (icon.src.startsWith("./") ? icon.src.slice(2) : icon.src) : "");
    if (iconFiles.some((file) => !file)) fail("Every manifest icon must declare a local src path.");
    else if (iconFiles.some((file) => !existsSync(resolve(file)))) fail("A manifest icon file is missing from the repository.");
    else if (!manifest.icons.some((icon) => icon.sizes === "192x192") || !manifest.icons.some((icon) => icon.sizes === "512x512")) fail("Manifest must include 192px and 512px app icons.");
    else pass("Manifest JSON and install icon references are valid.");
  }
} catch (error) {
  fail("Manifest JSON is invalid: " + error.message);
}

if (!/<html\b[^>]*\blang=["'][^"']+["']/i.test(html)) fail("HTML language attribute is missing.");
else pass("HTML language is declared.");

if (!/<meta\b[^>]*name=["']viewport["']/i.test(html)) fail("Viewport meta tag is missing.");
else pass("Mobile viewport meta tag is present.");

const ids = [...html.matchAll(/\bid=["']([^"']+)["']/g)].map((match) => match[1]);
const duplicates = ids.filter((id, index) => ids.indexOf(id) !== index);
if (duplicates.length) fail("Duplicate HTML id(s): " + [...new Set(duplicates)].join(", "));
else pass("HTML IDs are unique (" + ids.length + " checked).");

const idSet = new Set(ids);
const selectors = [...app.matchAll(/\$\(["']#([A-Za-z][\w:.-]*)["']\)/g)].map((match) => match[1]);
const missingSelectors = [...new Set(selectors)].filter((id) => !idSet.has(id));
if (missingSelectors.length) fail("JavaScript references missing HTML id(s): " + missingSelectors.join(", "));
else pass("JavaScript static ID selectors resolve (" + new Set(selectors).size + " checked).");

for (const asset of ["styles.css", "app.js", "manifest.webmanifest", "icon.svg"]) {
  if (!html.includes("./" + asset)) fail("index.html does not reference ./" + asset);
  else if (!existsSync(resolve(asset))) fail("Referenced asset is missing: " + asset);
  else pass("HTML asset reference resolves: ./" + asset);
}

const shellMatch = sw.match(/const\s+APP_SHELL\s*=\s*\[([\s\S]*?)\]/);
if (!shellMatch) {
  fail("Service worker APP_SHELL list could not be found.");
} else {
  const shellAssets = [...shellMatch[1].matchAll(/["']([^"']+)["']/g)].map((match) => match[1]);
  for (const asset of shellAssets) {
    const localPath = asset.replace(/^\.\//, "");
    if (localPath && !existsSync(resolve(localPath))) fail("Precached app-shell file is missing: " + asset);
  }
  if (shellAssets.length) pass("Service worker app-shell assets resolve (" + shellAssets.length + " checked).");
  else fail("Service worker app-shell list is empty.");
}

if (!/<svg\b/i.test(icon) || !/<\/svg>/i.test(icon)) fail("App icon does not appear to contain a complete SVG root.");
else pass("SVG app icon has a root element.");


const documentation = [
  "README.md",
  "CONTRIBUTING.md",
  "CODE_OF_CONDUCT.md",
  "SECURITY.md",
  "SUPPORT.md",
  "CHANGELOG.md",
  "docs/ARCHITECTURE.md",
  "docs/TESTING.md",
  "docs/QUALITY_CHECKLIST.md",
  "docs/RELEASE_PROCESS.md",
];
for (const file of documentation) {
  if (existsSync(resolve(file))) pass("Documentation exists: " + file);
  else fail("Missing documentation: " + file);
}

// Check local Markdown links and image references so repository navigation
// does not silently break when files are moved or renamed.
const markdownFiles = ["README.md", "CONTRIBUTING.md", "CODE_OF_CONDUCT.md", "SECURITY.md", "SUPPORT.md", "CHANGELOG.md", "docs/ARCHITECTURE.md", "docs/TESTING.md", "docs/QUALITY_CHECKLIST.md", "docs/RELEASE_PROCESS.md"];
let checkedLinks = 0;
for (const file of markdownFiles) {
  if (!existsSync(resolve(file))) continue;
  const source = readFileSync(resolve(file), "utf8");
  const links = [...source.matchAll(/!?\[[^\]]*\]\(([^)]+)\)/g)];
  for (const match of links) {
    let target = match[1].trim().replace(/^<|>$/g, "").split(/[?#]/, 1)[0];
    if (!target || /^(?:[a-z][a-z0-9+.-]*:|\/\/)/i.test(target) || target.startsWith("#")) continue;
    try {
      target = decodeURIComponent(target);
    } catch {
      fail("Invalid encoded Markdown link in " + file + ": " + match[1]);
      continue;
    }
    checkedLinks++;
    const resolved = resolve(file.includes("/") ? file.slice(0, file.lastIndexOf("/") + 1) : ".", target);
    if (!existsSync(resolved)) fail("Broken local Markdown link in " + file + ": " + match[1]);
  }
}
pass("Local Markdown links resolve (" + checkedLinks + " checked).");

if (process.exitCode) console.error("\nRepository validation failed.");
else console.log("\nRepository validation passed.");
