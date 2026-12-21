import { componentOptions, componentUsage } from "./component-usage";
import type { ComponentType } from "react";

declare const __COMPONENT_DEPENDENCIES__: Record<string, string[]>;
type ComponentDemo = {
  Demo: ComponentType;
  code: string;
  options: string;
  exampleItems: string[];
  examplePackages: string[];
};
const modules = import.meta.glob<{ default: ComponentType }>("./components/*.tsx");
const sources = import.meta.glob<string>("./components/*.tsx", {
  query: "?raw",
  import: "default",
});

export const componentDemoLoaders: Record<string, () => Promise<ComponentDemo>> =
  Object.fromEntries(
    Object.keys(componentOptions).map((slug) => [
      slug,
      async () => {
        const path = "./components/" + slug + ".tsx";
        const [{ default: Demo }, source] = await Promise.all([modules[path](), sources[path]()]);
        return { Demo, ...componentUsage(slug, source, __COMPONENT_DEPENDENCIES__) };
      },
    ]),
  );
