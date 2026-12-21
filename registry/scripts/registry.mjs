import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { dirname, extname, join, posix } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { registryItemSchema, registrySchema } from "shadcn/schema";
import ts from "@typescript/typescript6";

const root = fileURLToPath(new URL("../", import.meta.url));
const sourceDirectory = "src/components/liquid-glass";
const outputDirectory = join(root, "public", "r");
const indexPath = join(outputDirectory, "registry.json");
const itemSchema = "https://ui.shadcn.com/schema/registry-item.json";
const theme = {
  slug: "glass-theme",
  path: "glass-theme.tsx",
  title: "Glass Theme",
  description: "Scoped theme tokens, Glisse surfaces and a theme-aware portal host.",
};

function loadRegistry() {
  const catalog = JSON.parse(readFileSync(join(root, "catalog.json"), "utf8"));
  const entries = [theme, ...catalog.components, ...catalog.charts, ...catalog.templates];
  return {
    origin: catalog.registryOrigin,
    versions: JSON.parse(readFileSync(join(root, "package.json"), "utf8")).dependencies,
    entries,
    byPath: new Map(entries.map((entry) => [entry.path, entry])),
    bySlug: new Map(entries.map((entry) => [entry.slug, entry])),
    blocks: new Set([...catalog.charts, ...catalog.templates].map((entry) => entry.slug)),
  };
}

function resolveLocal(from, specifier) {
  const base = posix.normalize(posix.join(posix.dirname(from), specifier));
  if (base.startsWith("../"))
    throw new Error(`${from}: registry import escaped the source directory: ${specifier}`);
  const file = [base, `${base}.tsx`, `${base}.ts`, `${base}/index.tsx`, `${base}/index.ts`].find(
    (candidate) => existsSync(join(root, sourceDirectory, candidate)),
  );
  if (!file) throw new Error(`${from}: unresolved registry import ${specifier}`);
  return file;
}

function collectItem(entry, origin, { byPath, blocks, versions }) {
  const files = new Map();
  const external = new Set();
  const registry = new Set(entry === theme ? [] : [theme.slug]);
  const registryType =
    entry === theme
      ? "registry:component"
      : blocks.has(entry.slug)
        ? "registry:block"
        : "registry:ui";

  function visit(path) {
    if (files.has(path)) return;
    const source = posix.join(sourceDirectory, path);
    const extension = extname(path);
    const content = readFileSync(join(root, source), "utf8");
    if (!content.trim()) throw new Error(`${entry.slug} ships an empty file: ${path}`);
    files.set(path, {
      path: source,
      target: `@components/liquid-glass/${path}`,
      type:
        extension === ".tsx"
          ? "registry:component"
          : extension === ".ts"
            ? "registry:lib"
            : "registry:file",
      content,
    });
    const imports =
      extension === ".css"
        ? [...content.matchAll(/@import\s+["']([^"']+)["']/g)].map((match) => match[1])
        : ts.preProcessFile(content, true, true).importedFiles.map((file) => file.fileName);

    for (const specifier of imports) {
      if (specifier.startsWith(".")) {
        const local = resolveLocal(path, specifier);
        const owned = byPath.get(local);
        if (owned && owned !== entry) registry.add(owned.slug);
        else if (local !== "glass.css" || entry === theme) visit(local);
        continue;
      }
      const packageName = specifier
        .split("/")
        .slice(0, specifier.startsWith("@") ? 2 : 1)
        .join("/");
      if (packageName === "react" || packageName === "react-dom") continue;
      if (!versions[packageName])
        throw new Error(`${path}: missing package dependency ${packageName}`);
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
      content: readFileSync(join(root, "..", path), "utf8"),
    });
  }
  // Recharts declares react-is as a peer and its version should match React.
  if ([...external].some((name) => name.startsWith("recharts@")))
    external.add(`react-is@${versions["react-is"]}`);
  return {
    $schema: itemSchema,
    name: entry.slug,
    type: registryType,
    title: entry.title,
    description: entry.description,
    dependencies: [...external].sort(),
    registryDependencies: [...registry].sort().map((slug) => `${origin}/r/${slug}.json`),
    files: [...files.values()],
  };
}

function registryIndex(documents, origin) {
  return {
    $schema: "https://ui.shadcn.com/schema/registry.json",
    name: "liquid-glass-ui",
    homepage: origin,
    items: documents.map(({ $schema: _schema, files, ...item }) => ({
      ...item,
      files: files.map(({ content: _content, ...file }) => file),
    })),
  };
}

export function getRegistryDocument(slug, origin) {
  // Vite can restart without reloading this workspace package's Node module.
  const registry = loadRegistry();
  if (slug === "registry")
    return registryIndex(
      registry.entries.map((entry) => collectItem(entry, origin, registry)),
      origin,
    );
  const entry = registry.bySlug.get(slug);
  return entry && collectItem(entry, origin, registry);
}

// The documentation only needs dependency names, never the full registry or its source files.
export function getComponentDependencies() {
  const registry = loadRegistry();
  const components = registry.entries.filter(
    (entry) => entry !== theme && !registry.blocks.has(entry.slug),
  );
  return Object.fromEntries(
    components.map((entry) => {
      const item = collectItem(entry, "", registry);
      return [
        entry.slug,
        [
          ...item.registryDependencies.map((url) => posix.basename(url, ".json")),
          ...item.dependencies.map((pkg) => pkg.slice(0, pkg.lastIndexOf("@"))),
        ],
      ];
    }),
  );
}

function assetPaths(index) {
  return [
    indexPath,
    ...index.items
      .filter(({ name }) => /^[a-z0-9-]+$/.test(name))
      .map(({ name }) => join(outputDirectory, `${name}.json`)),
  ];
}

export function getGeneratedRegistryFiles() {
  return assetPaths(registrySchema.parse(JSON.parse(readFileSync(indexPath, "utf8"))));
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const registry = loadRegistry();
  const origin = new URL(process.env.REGISTRY_URL || registry.origin).origin;
  const documents = registry.entries.map((entry) => collectItem(entry, origin, registry));
  const index = registryIndex(documents, origin);
  registrySchema.parse(index);
  for (const document of documents) registryItemSchema.parse(document);
  const nextFiles = new Set(assetPaths(index));
  const previousFiles = existsSync(indexPath) ? getGeneratedRegistryFiles() : [];
  function write(file, value) {
    mkdirSync(dirname(file), { recursive: true });
    writeFileSync(file, JSON.stringify(value, null, 2) + "\n");
  }
  for (const document of documents) {
    write(join(outputDirectory, `${document.name}.json`), document);
  }
  for (const file of previousFiles) if (!nextFiles.has(file)) rmSync(file, { force: true });
  write(indexPath, index);
  write(join(root, "registry.json"), index);
  console.log(`Built ${documents.length} registry items at ${origin}/r`);
}
