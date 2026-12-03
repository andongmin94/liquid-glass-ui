import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, extname, join, posix } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { registryItemSchema, registrySchema } from "shadcn/schema";
import ts from "typescript";

const root = fileURLToPath(new URL("../", import.meta.url));
const sourceDirectory = "src/components/liquid-glass";
const catalog = JSON.parse(readFileSync(join(root, "catalog.json"), "utf8"));
const versions = JSON.parse(readFileSync(join(root, "package.json"), "utf8")).dependencies;
const itemSchema = "https://ui.shadcn.com/schema/registry-item.json";
const publicOrigin = "https://liquid-glass-ui.andongmin.com";
const theme = {
  slug: "glass-theme",
  path: "glass-theme.tsx",
  title: "Glass Theme",
  description: "Scoped theme tokens, Glisse surfaces and a theme-aware portal host.",
};
const entries = [theme, ...catalog.components, ...catalog.charts, ...catalog.templates];
const byPath = new Map(entries.map(entry => [entry.path, entry]));
const bySlug = new Map(entries.map(entry => [entry.slug, entry]));
const blocks = new Set([...catalog.charts, ...catalog.templates].map(entry => entry.slug));

function resolveLocal(from, specifier) {
  const base = posix.normalize(posix.join(posix.dirname(from), specifier));
  if (base.startsWith("../")) throw new Error(`${from}: registry import escaped the source directory: ${specifier}`);
  const file = [base, `${base}.tsx`, `${base}.ts`, `${base}/index.tsx`, `${base}/index.ts`]
    .find(candidate => existsSync(join(root, sourceDirectory, candidate)));
  if (!file) throw new Error(`${from}: unresolved registry import ${specifier}`);
  return file;
}

function collectItem(entry, origin) {
  const files = new Map();
  const external = new Set();
  const registry = new Set(entry === theme ? [] : [theme.slug]);
  const registryType = entry === theme ? "registry:component" : blocks.has(entry.slug) ? "registry:block" : "registry:ui";

  function visit(path) {
    if (files.has(path)) return;
    const source = posix.join(sourceDirectory, path);
    const extension = extname(path);
    const content = readFileSync(join(root, source), "utf8");
    if (!content.trim()) throw new Error(`${entry.slug} ships an empty file: ${path}`);
    files.set(path, {
      path: source,
      target: `@components/liquid-glass/${path}`,
      type: extension === ".tsx" ? "registry:component" : extension === ".ts" ? "registry:lib" : "registry:file",
      content,
    });
    const imports = extension === ".css"
      ? [...content.matchAll(/@import\s+["']([^"']+)["']/g)].map(match => match[1])
      : ts.preProcessFile(content, true, true).importedFiles.map(file => file.fileName);

    for (const specifier of imports) {
      if (specifier.startsWith(".")) {
        const local = resolveLocal(path, specifier);
        const owned = byPath.get(local);
        if (owned && owned !== entry) registry.add(owned.slug);
        else if (local !== "glass.css" || entry === theme) visit(local);
        continue;
      }
      const packageName = specifier.split("/").slice(0, specifier.startsWith("@") ? 2 : 1).join("/");
      if (packageName === "react" || packageName === "react-dom") continue;
      if (!versions[packageName]) throw new Error(`${path}: missing package dependency ${packageName}`);
      external.add(`${packageName}@${versions[packageName]}`);
    }
  }

  visit(entry.path);
  if (entry === theme) {
    const path = "THIRD_PARTY_NOTICES.md";
    files.set(path, {
      path,
      target: `@components/liquid-glass/${path}`,
      type: "registry:file",
      content: readFileSync(join(root, path), "utf8"),
    });
  }
  // Recharts declares react-is as a peer and its version should match React.
  if ([...external].some(name => name.startsWith("recharts@"))) external.add(`react-is@${versions["react-is"]}`);
  return {
    $schema: itemSchema,
    name: entry.slug,
    type: registryType,
    title: entry.title,
    description: entry.description,
    dependencies: [...external].sort(),
    registryDependencies: [...registry].sort().map(slug => `${origin}/r/${slug}.json`),
    files: [...files.values()],
  };
}

export function getRegistryDocument(slug, origin) {
  if (slug === "registry") {
    return {
      $schema: "https://ui.shadcn.com/schema/registry.json",
      name: "liquid-glass-ui",
      homepage: origin,
      items: entries.map(entry => {
        const { $schema, files, ...item } = collectItem(entry, origin);
        return { ...item, files: files.map(({ content, ...file }) => file) };
      }),
    };
  }
  const entry = bySlug.get(slug);
  return entry && collectItem(entry, origin);
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const origin = new URL(process.env.REGISTRY_URL || publicOrigin).origin;
  const registry = getRegistryDocument("registry", origin);
  registrySchema.parse(registry);
  function write(file, value) {
    mkdirSync(dirname(file), { recursive: true });
    writeFileSync(file, JSON.stringify(value, null, 2) + "\n");
  }
  write(join(root, "registry.json"), registry);
  write(join(root, "public/r/registry.json"), registry);
  for (const entry of entries) {
    const document = getRegistryDocument(entry.slug, origin);
    registryItemSchema.parse(document);
    write(join(root, "public/r", `${entry.slug}.json`), document);
  }
  console.log(`Built ${entries.length} registry items at ${origin}/r`);
}
