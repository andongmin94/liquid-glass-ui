import assert from "node:assert/strict";
import { execFile } from "node:child_process";
import { once } from "node:events";
import { appendFileSync, mkdirSync, mkdtempSync, readFileSync, writeFileSync } from "node:fs";
import { rm } from "node:fs/promises";
import { createServer } from "node:http";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { parseArgs, promisify } from "node:util";
import docs from "../../docs/package.json" with { type: "json" };
import { getRegistryDocument } from "./registry.mjs";

const npm = process.env.npm_execpath;
assert.ok(npm, "Run with npm run consumer:verify --prefix registry");
const shadcn = fileURLToPath(import.meta.resolve("shadcn"));
const execute = promisify(execFile);
const versions = { ...docs.dependencies, ...docs.devDependencies };
const hostCss = '@import "tailwindcss";\n.host-button { background: #821040; color: white; }\n';
const tokens = ".my-glass-theme { --lg-accent: #7540af; --lg-radius: 19px; }\n";

const {
  values: { shard },
} = parseArgs({ options: { shard: { type: "string" } } });
function independentItems(shard) {
  assert.match(shard, /^[1-9]\d*\/[1-9]\d*$/, "Use --shard=index/count (1-based)");
  const [index, count] = shard.split("/").map(Number);
  assert.ok(Number.isSafeInteger(count) && index <= count, "Invalid installation shard");
  const { items } = JSON.parse(
    readFileSync(new URL("../public/r/registry.json", import.meta.url), "utf8"),
  );
  const selected = items.filter((_, i) => i % count === index - 1);
  assert.ok(selected.length, "Independent installation shard must not be empty");
  return selected;
}

async function verifyConsumer(framework, directory, origin, item) {
  const next = framework === "next";
  const css = next ? "src/app/globals.css" : "src/index.css";
  function write(file, content) {
    const path = join(directory, file);
    mkdirSync(dirname(path), { recursive: true });
    writeFileSync(path, typeof content === "string" ? content : JSON.stringify(content, null, 2));
  }
  const packages = [
    "react",
    "react-dom",
    "@types/react",
    "@types/react-dom",
    "@types/node",
    "tailwindcss",
    "typescript",
  ];
  const dependencies = Object.fromEntries(packages.map((name) => [name, versions[name]]));
  write("package.json", {
    name: `liquid-glass-${framework}-consumer`,
    private: true,
    type: "module",
    scripts: { build: next ? "next build" : "tsc --noEmit && vite build" },
    dependencies: {
      ...dependencies,
      ...(next
        ? { next: "16.5.2", "@tailwindcss/postcss": versions.tailwindcss }
        : {
            vite: versions.vite,
            "@tailwindcss/vite": versions["@tailwindcss/vite"],
            "@vitejs/plugin-react": versions["@vitejs/plugin-react"],
          }),
    },
  });
  write("components.json", {
    style: "base-nova",
    tsx: true,
    rsc: next,
    iconLibrary: "lucide",
    tailwind: { config: "", css, baseColor: "neutral", cssVariables: true },
    aliases: {
      components: "@/components",
      ui: "@/components/ui",
      utils: "@/lib/utils",
      lib: "@/lib",
      hooks: "@/hooks",
    },
  });
  write("tsconfig.json", {
    compilerOptions: {
      target: "ES2022",
      module: "ESNext",
      moduleResolution: "Bundler",
      jsx: "react-jsx",
      strict: true,
      skipLibCheck: true,
      noEmit: true,
      paths: { "@/*": ["./src/*"] },
    },
    include: ["src", "next-env.d.ts", ".next/types/**/*.ts"],
  });
  write(css, hostCss);
  const entry = item?.files[0].path;
  write(
    "src/consumer.tsx",
    item
      ? `"use client";
import * as installed from "${entry.replace(/^src\//, "./").replace(/\.tsx?$/, "")}";
export default function Consumer() {
  return <main>{Object.keys(installed).join(", ")}</main>;
}`
      : `import { Button } from "./components/liquid-glass/button";
import { GlassTheme } from "./components/liquid-glass/glass-theme";
import { PaginationLink } from "./components/liquid-glass/pagination";
import { ChartRevenueTarget } from "./components/liquid-glass/charts/chart-revenue-target";
import { SettingsTemplate } from "./components/liquid-glass/templates/template-settings";

export default function Consumer() {
  return <GlassTheme className="my-glass-theme">
    <Button variant="primary">Save</Button>
    <PaginationLink href="?page=2">2</PaginationLink>
    <ChartRevenueTarget data={[{ label: "Jan", revenue: 1200, target: 1000 }]} />
    <SettingsTemplate />
  </GlassTheme>;
}`,
  );
  if (next) {
    write("postcss.config.mjs", 'export default { plugins: { "@tailwindcss/postcss": {} } };');
    write("src/app/page.tsx", 'export { default } from "../consumer";');
    write(
      "src/app/layout.tsx",
      `import "./globals.css";
export default function Layout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body>{children}</body></html>;
}`,
    );
  } else {
    write(
      "vite.config.ts",
      `import react from "@vitejs/plugin-react";
import tailwind from "@tailwindcss/vite";
export default { plugins: [react(), tailwind()] };`,
    );
    write("index.html", '<div id="root"></div><script type="module" src="/src/main.tsx"></script>');
    write("src/vite-env.d.ts", '/// <reference types="vite/client" />');
    write(
      "src/main.tsx",
      `import { createRoot } from "react-dom/client";
import Consumer from "./consumer";
import "./index.css";
createRoot(document.getElementById("root")!).render(<Consumer />);`,
    );
  }

  const run = (...args) =>
    execute(process.execPath, args, {
      cwd: directory,
      env: { ...process.env, NEXT_TELEMETRY_DISABLED: "1" },
    });
  const add = (...names) =>
    run(shadcn, "add", "--yes", "--overwrite", ...names.map((name) => `${origin}/r/${name}.json`));
  const stylesheet = join(directory, css);
  const label = `${framework}/${item?.name ?? "representative"}`;
  console.log(`Verifying fresh ${label} installation…`);
  await run(npm, "install", "--no-audit", "--no-fund");
  await add(item?.name ?? "button");
  assert.ok(
    readFileSync(join(directory, entry ?? "src/components/liquid-glass/button.tsx"), "utf8").trim(),
  );
  assert.equal(readFileSync(stylesheet, "utf8"), hostCss);
  if (!item) {
    appendFileSync(stylesheet, tokens);
    await add("pagination", "chart-revenue-target", "template-settings");
    assert.equal(readFileSync(stylesheet, "utf8"), hostCss + tokens);
  }
  await run(npm, "run", "build");
  console.log(`${label} installation, CSS preservation and build passed.`);
}

const items = shard === undefined ? [undefined] : independentItems(shard);
const server = createServer((request, response) => {
  const match = request.url.match(/^\/r\/([a-z0-9-]+)\.json$/);
  const item = match && getRegistryDocument(match[1], origin);
  if (!item) return response.writeHead(404).end();
  response.writeHead(200, { "Content-Type": "application/json" }).end(JSON.stringify(item));
});
server.listen(0, "127.0.0.1");
await once(server, "listening");
const origin = `http://127.0.0.1:${server.address().port}`;
try {
  for (const item of items) {
    for (const framework of ["vite", "next"]) {
      const directory = mkdtempSync(join(tmpdir(), "liquid-glass-consumer-"));
      try {
        await verifyConsumer(framework, directory, origin, item);
      } finally {
        await rm(directory, { recursive: true, force: true, maxRetries: 3 });
      }
    }
  }
} finally {
  server.close();
}
