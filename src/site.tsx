import { useEffect, useRef, useState, type ComponentType, type ReactNode } from "react";
import {
  ArrowDown, ArrowUpRight, AudioLines, BarChart3, Check, ChevronRight, CircleHelp,
  Command, Copy, Expand, Layers3, LayoutTemplate, Menu, Moon, Search, SlidersHorizontal, Sun, X,
} from "lucide-react";
import catalog from "../catalog.json";
import { Button } from "./components/liquid-glass/button";
import { GlassSurface, GlassTheme, type GlassMode, type GlassTokens } from "./components/liquid-glass/glass-theme";

type Category = "components" | "charts" | "templates";
type Entry = (typeof catalog.components)[number] | (typeof catalog.charts)[number] | (typeof catalog.templates)[number];
type DemoEntry = { Demo: ComponentType; code: string; options: string };
type DemoModule = Partial<Record<"componentDemos" | "chartDemos" | "templateDemos", Record<string, DemoEntry>>>;
const demoModules = import.meta.glob<DemoModule>("./demos/{components,charts,templates}.tsx");
const categories: Category[] = ["components", "charts", "templates"];
const groups = {
  components: { title: "Components", Icon: Layers3, description: "From a responsive button to a focus-managed overlay." },
  charts: { title: "Charts", Icon: BarChart3, description: "Compose charts with accessible labels and exact-value tables." },
  templates: { title: "Templates", Icon: LayoutTemplate, description: "Start with a complete screen and connect your own data." },
};
const entries = categories.flatMap(category => catalog[category].map(entry => ({ category, entry })));
const origin = import.meta.env.VITE_REGISTRY_URL ?? window.location.origin;
const run = (...names: string[]) => `npx shadcn@latest add ${names.map(name => `${origin}/r/${name}.json`).join(" ")}`;
const detailUrl = (category: Category, entry: Entry) => `/${category}/${entry.slug}`;

function useDemo(category: Category, slug: string) {
  const [result, setResult] = useState<{ slug: string; value?: DemoEntry }>();
  useEffect(() => {
    let active = true;
    const loader = demoModules[`./demos/${slug === "chart" ? "charts" : category}.tsx`];
    if (loader) void loader().then(module => {
      const demos = module.componentDemos ?? module.chartDemos ?? module.templateDemos;
      if (active) setResult({ slug, value: demos?.[slug] });
    }).catch(() => { if (active) setResult({ slug }); });
    else setResult({ slug });
    return () => { active = false; };
  }, [category, slug]);
  return result?.slug === slug ? result.value ?? null : undefined;
}

function CopyBlock({ text, label = "Copy code" }: { text: string; label?: string }) {
  const [copied, setCopied] = useState(false);
  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(false), 1600);
    return () => clearTimeout(timer);
  }, [copied]);
  return (
    <div className="copy-block">
      <pre><code>{text}</code></pre>
      <button type="button" aria-label={copied ? "Copied" : label} title={copied ? "Copied" : label}
        onClick={() => void navigator.clipboard.writeText(text).then(() => setCopied(true))}>
        {copied ? <Check size={16} /> : <Copy size={16} />}
      </button>
    </div>
  );
}

function Brand() {
  return <a className="brand" href="/" aria-label="Liquid Glass UI home"><span className="brand-mark"><Layers3 size={17} strokeWidth={2.2} /></span><span>Liquid Glass<span className="brand-ui"> UI</span></span></a>;
}

function SearchDialog({ dialog }: { dialog: React.RefObject<HTMLDialogElement | null> }) {
  const [query, setQuery] = useState("");
  const results = entries.filter(({ entry }) => `${entry.title} ${entry.description}`.toLowerCase().includes(query.trim().toLowerCase())).slice(0, 12);
  return <dialog ref={dialog} className="site-search" aria-labelledby="search-heading" onClose={() => setQuery("")}>
    <div className="search-head">
      <Search size={20} />
      <input autoFocus id="search-heading" aria-label="Search the catalog" placeholder="Search components, charts, templates…" value={query} onChange={event => setQuery(event.target.value)} />
      <button className="icon-button" type="button" aria-label="Close search" onClick={() => dialog.current?.close()}><X size={18} /></button>
    </div>
    <div className="search-results">
      {results.map(({ category, entry }) => <a key={entry.slug} href={detailUrl(category, entry)}><span>{entry.title}</span><small>{groups[category].title}</small></a>)}
      {results.length === 0 && <p>No results for “{query}”.</p>}
    </div>
  </dialog>;
}

function Header({ path, mode, changeMode }: { path: string; mode: GlassMode; changeMode: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    function handleSearch(event: KeyboardEvent) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        if (dialog.current?.open) dialog.current.close();
        else dialog.current?.showModal();
      }
    }
    window.addEventListener("keydown", handleSearch);
    return () => window.removeEventListener("keydown", handleSearch);
  }, []);
  const links = [...categories.map(category => ({ path: `/${category}`, title: groups[category].title })), { path: "/theme", title: "Theme" }];
  return <>
    <header className="site-header">
      <div className="site-header-inner">
        <Brand />
        <nav className={`site-nav ${open ? "site-nav-open" : ""}`} aria-label="Main navigation">
          {links.map(link => <a href={link.path} key={link.path} aria-current={path.startsWith(link.path) ? "page" : undefined}>{link.title}</a>)}
        </nav>
        <div className="header-actions">
          <button className="search-trigger" onClick={() => dialog.current?.showModal()} aria-label="Search catalog"><Search size={17} /><span>Search</span><kbd><Command size={12} /> K</kbd></button>
          <button className="icon-button" onClick={changeMode} aria-label={mode === "dark" ? "Use light theme" : "Use dark theme"}>{mode === "dark" ? <Sun size={19} /> : <Moon size={19} />}</button>
          <button className="icon-button mobile-menu" onClick={() => setOpen(!open)} aria-label="Toggle navigation" aria-expanded={open}>{open ? <X size={21} /> : <Menu size={21} />}</button>
        </div>
      </div>
    </header>
    <SearchDialog dialog={dialog} />
  </>;
}

function MaterialStage({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`material-stage ${className}`}><span className="stage-light" aria-hidden="true" /><div className="stage-content">{children}</div></div>;
}

const studioViews = [
  { title: "Morning light", summary: "Balanced", level: "48%", start: "#a5d7ff", end: "#867af9" },
  { title: "Blue hour", summary: "Focused", level: "78%", start: "#4061ed", end: "#8debff" },
  { title: "Afterglow", summary: "Ambient", level: "34%", start: "#bd9dff", end: "#54e7de" },
];

function Studio() {
  const [selected, setSelected] = useState(0);
  const view = studioViews[selected];
  return <MaterialStage className="hero-stage">
    <div className="hero-stage-title"><span className="live-dot" /> Live material</div>
    <div className="studio-orbit" style={{ "--studio-start": view.start, "--studio-end": view.end } as React.CSSProperties} aria-hidden="true"/>
    <GlassTheme className="studio-center" mode="light" style={{ "--lg-radius": "24px", "--lg-opacity": "74%", "--lg-blur": "16px" } as GlassTokens}>
      <GlassSurface className="studio-card">
        <div className="studio-top"><span className="studio-icon"><AudioLines size={22} /></span><span className="studio-status">{view.summary}</span></div>
        <p>{view.title}</p>
        <div className="studio-scale"><span>Intensity</span><span>{view.level}</span></div>
        <div className="studio-meter"><span style={{ width: view.level }} /></div>
      </GlassSurface>
      <GlassSurface className="studio-controls" aria-label="Lighting preset" role="group">
        {studioViews.map((option, index) => <button type="button" key={option.title} aria-pressed={index === selected} onClick={() => setSelected(index)}>{["Dawn", "Dusk", "Glow"][index]}</button>)}
      </GlassSurface>
    </GlassTheme>
    <div className="hero-stage-caption">Change the light to see the glass respond.</div>
  </MaterialStage>;
}

function CategoryCards() {
  return <div className="category-grid">
    {categories.map(category => {
      const { title, Icon, description } = groups[category];
      return <a className="category-card" key={category} href={`/${category}`}>
        <div className={`category-icon category-${category}`}><Icon size={22} strokeWidth={1.8} /></div>
        <div className="category-copy"><h3>{title}</h3><p>{description}</p></div>
        <span className="category-count">{catalog[category].length}<ChevronRight size={15} /></span>
      </a>;
    })}
  </div>;
}

function Home() {
  return <main id="main" className="site-wrap home">
    <section className="hero">
      <div className="hero-copy">
        <p className="eyebrow"><span className="eyebrow-line" /> A SHADCN REGISTRY</p>
        <h1>Interfaces<br />in a new <em>light.</em></h1>
        <p className="hero-description">A liquid glass design system for React. Install a single control, a chart, or a complete screen using the shadcn CLI.</p>
        <div className="hero-actions"><a className="primary-action" href="/components">Browse components <ChevronRight size={17} /></a><a className="secondary-action" href="#installation">Install <ArrowDown size={16} /></a></div>
        <div className="tech-list"><span>React 19</span><span>Tailwind CSS 4</span><span>Powered by Glisse</span></div>
      </div>
      <Studio />
    </section>
    <section className="explore" aria-labelledby="explore-title">
      <h2 id="explore-title">Explore the registry</h2>
      <CategoryCards />
    </section>
    <section className="home-install" id="installation">
      <div><h2>Add your first component</h2><p>Run this from your Next.js or Vite project. Initialize shadcn there first if you haven’t used it yet.</p></div>
      <CopyBlock text={run("button")} label="Copy Button install command" />
    </section>
  </main>;
}

function Listing({ category }: { category: Category }) {
  const [query, setQuery] = useState("");
  const { title, description, Icon } = groups[category];
  const items = catalog[category].filter(entry => `${entry.title} ${entry.description}`.toLowerCase().includes(query.trim().toLowerCase()));
  return <main className="site-wrap directory" id="main">
    <div className="directory-head"><span className={`category-icon category-${category}`}><Icon size={25} /></span><h1>{title}</h1><p>{description}</p></div>
    <label className="directory-filter"><Search size={18} /><input type="search" placeholder={`Filter ${category}`} aria-label={`Filter ${category}`} value={query} onChange={event => setQuery(event.target.value)} /></label>
    <ul className="directory-grid">
      {items.map(entry => <li key={entry.slug}><a href={detailUrl(category, entry)}><h2>{entry.title}</h2><p>{entry.description}</p><ChevronRight size={18} /></a></li>)}
    </ul>
    {items.length === 0 && <p role="status">No matching {category}.</p>}
  </main>;
}

function DemoContent({ demo }: { demo: DemoEntry | null | undefined }) {
  if (demo === undefined) return <p className="demo-message" role="status">Loading demo…</p>;
  if (demo === null) return <p className="demo-message" role="status">Demo unavailable.</p>;
  return <demo.Demo />;
}

function Detail({ category, entry, mode }: { category: Category; entry: Entry; mode: GlassMode }) {
  const demo = useDemo(category, entry.slug);
  const [panel, setPanel] = useState<"preview" | "code">("preview");
  const [narrow, setNarrow] = useState(false);
  const categoryTitle = groups[category].title;
  const exampleImports = new Set(
    [...(demo?.code ?? "").matchAll(/from\s+["']@\/components\/liquid-glass\/(?:[^/'"]+\/)*([^/'"]+)["']/g)]
      .map(match => match[1])
      .filter(name => name !== entry.slug && (name === "glass-theme" || entries.some(({ entry }) => entry.slug === name))),
  );
  return <main className="site-wrap detail-layout" id="main">
    <aside className="detail-sidebar"><nav aria-label={categoryTitle}><h2>{categoryTitle}</h2>
      {catalog[category].map(item => <a key={item.slug} href={detailUrl(category, item)} aria-current={item.slug === entry.slug ? "page" : undefined}>{item.title}</a>)}
    </nav></aside>
    <article className="detail-body">
      <nav className="detail-breadcrumb" aria-label="Breadcrumb"><a href="/">Registry</a><ChevronRight size={14} /><a href={`/${category}`}>{categoryTitle}</a><ChevronRight size={14} /><span>{entry.title}</span></nav>
      <h1>{entry.title}</h1><p className="detail-description">{entry.description}</p>
      <div className="demo-card">
        <div className="demo-tools">
          <div role="group" aria-label="Demo view"><button type="button" aria-pressed={panel === "preview"} onClick={() => setPanel("preview")}>Preview</button><button type="button" aria-pressed={panel === "code"} onClick={() => setPanel("code")}>Code</button></div>
          {category === "templates" ? <a href={`/preview/${entry.slug}`} target="_blank" rel="noreferrer">Full screen <Expand size={16} /></a>
            : <button className="narrow-control" type="button" aria-pressed={narrow} onClick={() => setNarrow(!narrow)}>Mobile width</button>}
        </div>
        {panel === "preview" ? (category === "templates"
          ? <iframe title={`${entry.title} template preview`} src={`/preview/${entry.slug}?mode=${mode}`} />
          : <MaterialStage className={`item-stage ${category === "charts" || entry.slug === "chart" ? "chart-stage" : ""}`}><GlassTheme className={`demo-scope ${narrow ? "demo-narrow" : ""}`} mode={mode}><DemoContent demo={demo} /></GlassTheme></MaterialStage>)
          : <CopyBlock text={demo?.code ?? ""} />}
      </div>
      <section className="detail-section"><h2>Installation</h2><CopyBlock label="Copy install command" text={run(entry.slug)} />
        {exampleImports.size > 0 && <><p>Install the items used in the full example.</p><CopyBlock label="Copy example install command" text={run(entry.slug, ...exampleImports)} /></>}
        {category === "templates" && <p>Supports Next.js and Vite. Render the exported template from your route and pass your data and callbacks.</p>}
      </section>
      <section className="detail-section"><h2>Usage</h2><CopyBlock text={demo?.code ?? ""} /><h3>Key options</h3><p>{demo?.options}</p></section>
    </article>
  </main>;
}

function FullPreview({ entry, mode }: { entry: Entry; mode: GlassMode }) {
  const demo = useDemo("templates", entry.slug);
  return <GlassTheme className="fullscreen-preview" mode={mode}><DemoContent demo={demo} /></GlassTheme>;
}

type WorkbenchValues = {
  accent: string;
  opacity: number;
  blur: number;
  border: string;
  radius: number;
  shadow: number;
  motion: number;
};
const startingValues: WorkbenchValues = { accent: "#1556c3", opacity: 72, blur: 14, border: "#9caec6", radius: 14, shadow: 14, motion: 220 };

function Workbench({ mode }: { mode: GlassMode }) {
  const [values, setValues] = useState(startingValues);
  const [saved, setSaved] = useState(false);
  const tokens = {
    "--lg-accent": values.accent,
    "--lg-accent-foreground": "#fff",
    "--lg-opacity": `${values.opacity}%`,
    "--lg-blur": `${values.blur}px`,
    "--lg-border": values.border,
    "--lg-radius": `${values.radius}px`,
    "--lg-shadow": `0 12px 35px rgb(26 51 91 / ${values.shadow}%)`,
    "--lg-shadow-color": `rgb(26 51 91 / ${values.shadow}%)`,
    "--lg-motion": `${values.motion}ms`,
  } as GlassTokens;
  const css = `.my-glass-theme {\n${Object.entries(tokens).map(([key, value]) => `  ${key}: ${value};`).join("\n")}\n}`;
  const controls = [
    { key: "opacity", title: "Surface opacity", unit: "%", min: 0, max: 100 },
    { key: "blur", title: "Backdrop blur", unit: "px", min: 0, max: 36 },
    { key: "radius", title: "Corner radius", unit: "px", min: 0, max: 44 },
    { key: "shadow", title: "Shadow opacity", unit: "%", min: 0, max: 55 },
    { key: "motion", title: "Motion duration", unit: "ms", min: 0, max: 600 },
  ] as const;
  return <main className="site-wrap directory" id="main">
    <div className="directory-head"><span className="category-icon category-components"><SlidersHorizontal size={25} /></span><h1>Theme workbench</h1><p>Tune the material and copy its scoped CSS for your app.</p></div>
    <div className="theme-grid">
      <section className="theme-controls" aria-label="Theme tokens">
        {(["accent", "border"] as const).map(key => <label key={key}>{key === "accent" ? "Accent color" : "Border color"}<input type="color" value={values[key]} onChange={event => setValues({ ...values, [key]: event.target.value })} /></label>)}
        {controls.map(({ key, title, unit, min, max }) => <label key={key}>{title}<span className="token-value" aria-hidden="true">{values[key]}{unit}</span><input type="range" aria-label={title} min={min} max={max} value={values[key]} onChange={event => setValues({ ...values, [key]: event.target.valueAsNumber })} /></label>)}
        <button type="button" className="secondary-action" onClick={() => setValues(startingValues)}>Reset tokens</button>
      </section>
      <div className="theme-result">
        <MaterialStage><GlassTheme mode={mode} style={tokens}>
          <GlassSurface className="workbench-sample">
            <span className="workbench-label">Theme preview</span>
            <h2>Workspace settings</h2>
            <label>Workspace name<input defaultValue="Northstar" onChange={() => setSaved(false)} /></label>
            <Button variant="primary" className="workbench-action" complete={saved} completeLabel="Saved" onClick={() => setSaved(!saved)}>Save changes</Button>
          </GlassSurface>
        </GlassTheme></MaterialStage>
        <CopyBlock text={css} label="Copy theme CSS" />
      </div>
    </div>
    <section className="detail-section"><h2>Apply the theme</h2><p>Paste the CSS into your styles and use the class on a <code>GlassTheme</code> container. Its popovers and dialogs inherit the same tokens.</p><CopyBlock text={'import { GlassTheme } from "@/components/liquid-glass/glass-theme";\n\n<GlassTheme className="my-glass-theme">\n  <YourInterface />\n</GlassTheme>'} /></section>
  </main>;
}

function Footer() {
  return <footer className="site-footer"><div className="site-wrap footer-inner"><Brand /><span>React components powered by Glisse.</span>
    <a href="https://github.com/0kzh/glisse" target="_blank" rel="noreferrer">Glisse <ArrowUpRight size={14} /></a>
    <a href="/r/registry.json"><CircleHelp size={17} /> Registry JSON</a>
  </div></footer>;
}

export function App() {
  const [mode, setMode] = useState<GlassMode>(() => localStorage.getItem("liquid-glass-mode") === "dark" || (localStorage.getItem("liquid-glass-mode") === null && matchMedia("(prefers-color-scheme: dark)").matches) ? "dark" : "light");
  const path = window.location.pathname.replace(/\/+$/, "") || "/";
  const [, section, slug] = path.split("/");
  const category = categories.find(entry => entry === section);
  const entry = category && catalog[category].find(item => item.slug === slug);
  const full = section === "preview" && catalog.templates.find(item => item.slug === slug);
  const previewMode = new URLSearchParams(window.location.search).get("mode");
  const title = full ? full.title : entry?.title ?? (category ? groups[category].title : section === "theme" ? "Theme workbench" : undefined);
  useEffect(() => { document.title = title ? `${title} · Liquid Glass UI` : "Liquid Glass UI"; }, [title]);
  if (full) return <FullPreview entry={full} mode={previewMode === "dark" || previewMode === "light" ? previewMode : mode} />;
  return <div className="site-shell" data-site-mode={mode}>
    <a className="skip-link" href="#main">Skip to content</a>
    <Header path={path} mode={mode} changeMode={() => {
      const next = mode === "dark" ? "light" : "dark";
      localStorage.setItem("liquid-glass-mode", next);
      setMode(next);
    }} />
    {path === "/" ? <Home /> : path === "/theme" ? <Workbench mode={mode} />
      : category && entry ? <Detail category={category} entry={entry} mode={mode} />
        : category && !slug ? <Listing category={category} />
          : <main className="site-wrap directory" id="main"><h1>Page not found</h1><a href="/">Back to the registry</a></main>}
    <Footer />
  </div>;
}
