import assert from "node:assert/strict";
import { test } from "node:test";
import path from "node:path";
import ts from "@typescript/typescript6";
import { getComponentDependencies } from "@liquid-glass/registry/builder";
import { componentOptions, componentUsage } from "../src/demos/component-usage.ts";
import { chartDemoLoaders } from "../src/demos/charts.tsx";
import { templateExamples } from "../src/demos/templates.tsx";
import { entries, root, read, index } from "./release-catalog.mjs";

const dependencies = getComponentDependencies();
const examples = new Map();
for (const slug of Object.keys(componentOptions)) {
  const source = read(path.join(root, "docs/src/demos/components", slug + ".tsx"));
  examples.set(slug, componentUsage(slug, source, dependencies));
}
for (const [name, example] of Object.entries({ ...chartDemoLoaders, ...templateExamples }))
  examples.set(name, example);

test("each catalog item has an example and documented options", () => {
  assert.deepEqual([...examples.keys()].sort(), entries.map((e) => e.name).sort());
  for (const [name, { code, options, exampleItems = [] }] of examples) {
    assert.ok(options.trim() && code.trim(), name);
    assert.match(code, /export (?:default )?function /, name);
    assert.ok(code.includes("@/components/liquid-glass/"), name);
    assert.ok(!code.includes("@liquid-glass/registry"), name);
    for (const item of exampleItems)
      assert.ok(
        index.items.some((e) => e.name === item),
        name + " requires " + item,
      );
  }
});

test("strictly compile the copyable examples against public component imports", () => {
  const paths = new Map(
    [...examples].map(([name, { code }]) => [path.resolve("examples", name + ".tsx"), code]),
  );
  const options = {
    target: ts.ScriptTarget.ES2022,
    module: ts.ModuleKind.ESNext,
    moduleResolution: ts.ModuleResolutionKind.Bundler,
    jsx: ts.JsxEmit.ReactJSX,
    strict: true,
    skipLibCheck: true,
    noEmit: true,
    types: ["vite/client", "node"],
    paths: {
      "@/components/liquid-glass/*": [path.resolve("../registry/src/components/liquid-glass/*")],
    },
  };
  const host = ts.createCompilerHost(options);
  const get = host.getSourceFile.bind(host);
  host.getSourceFile = (name, lang, ...args) => {
    const source = paths.get(path.resolve(name));
    return source === undefined
      ? get(name, lang, ...args)
      : ts.createSourceFile(name, source, lang, true);
  };
  const program = ts.createProgram(
    [...paths.keys(), path.resolve("../registry/src/styles.d.ts")],
    options,
    host,
  );
  for (const name of paths.keys()) assert.ok(program.getSourceFile(name), name);
  const errors = ts.getPreEmitDiagnostics(program);
  assert.equal(errors.length, 0, ts.formatDiagnostics(errors, host));
});
