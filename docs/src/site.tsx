"use client";

// Home and the theme editor render on the server before their controls hydrate.
import "@liquid-glass/registry/components/component-materials.css";
import "@liquid-glass/registry/components/control-state.css";
import "@liquid-glass/registry/components/slider.css";
import "./site.css";
import { Dialog } from "@base-ui/react/dialog";
import {
  lazy,
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type ComponentType,
} from "react";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  ChevronRight,
  Code2,
  Command,
  Expand,
  Image as ImageIcon,
  Menu,
  Monitor,
  Moon,
  Search,
  Smartphone,
  Sun,
  X,
} from "lucide-react";
import {
  catalogSections,
  categories,
  detailUrl,
  entries,
  groups,
  pageFor,
  run,
  searchRank,
  type Category,
  type Entry,
} from "./catalog-data";
import { CatalogView } from "./catalog-view";
import { CopyBlock, MaterialStage, RegistrySource } from "./doc-surfaces";
import { GlassTheme, type GlassMode } from "@liquid-glass/registry/components/glass-theme";

type DemoEntry = {
  Demo?: ComponentType;
  code: string;
  options: string;
  exampleItems?: string[];
  examplePackages?: string[];
};

const Home = lazy(() => import("./home"));
const Workbench = lazy(() => import("./workbench"));

async function loadDemo(category: Category, slug: string): Promise<DemoEntry> {
  if (category === "charts" || slug === "chart")
    return (await import("./demos/charts")).chartDemoLoaders[slug]();
  if (category === "templates") {
    const { code, options } = (await import("./demos/templates")).templateExamples[slug];
    return { code, options };
  }
  return (await import("./demos/components")).componentDemoLoaders[slug]();
}

function useDemo(category: Category, slug: string) {
  const [result, setResult] = useState<{ slug: string; value?: DemoEntry }>();
  useEffect(() => {
    let active = true;
    void loadDemo(category, slug)
      .then((value) => {
        if (active) setResult({ slug, value });
      })
      .catch(() => {
        if (active) setResult({ slug });
      });
    return () => {
      active = false;
    };
  }, [category, slug]);
  return result?.slug === slug ? (result.value ?? null) : undefined;
}

function Brand() {
  return (
    <a className="brand" href="/" aria-label="Liquid Glass UI home">
      <img src="/glass-mark.png" alt="" width={32} height={32} />
      <span>
        Liquid Glass<span className="brand-ui"> UI</span>
      </span>
    </a>
  );
}

function isComposing(event: KeyboardEvent) {
  return event.isComposing || event.keyCode === 229;
}

function SearchDialog({ returnFocus }: { returnFocus: React.RefObject<HTMLElement | null> }) {
  const input = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const current = useRef<HTMLAnchorElement>(null);
  useLayoutEffect(() => {
    current.current?.scrollIntoView({ block: "nearest" });
  }, [active, query]);
  const needle = query.trim();
  const results = entries
    .map((item) => ({ ...item, rank: searchRank(item.entry, needle) }))
    .filter(({ rank }) => rank >= 0)
    .sort((a, b) => a.rank - b.rank)
    .slice(0, 12);
  return (
    <Dialog.Portal>
      <Dialog.Backdrop className="site-search-backdrop" />
      <Dialog.Popup
        initialFocus={input}
        finalFocus={() => returnFocus.current ?? true}
        className="site-search"
        aria-label="Search the catalog"
      >
        <div className="search-head">
          <Search size={20} />
          <input
            ref={input}
            role="combobox"
            aria-autocomplete="list"
            aria-expanded={results.length > 0}
            aria-controls="catalog-options"
            aria-activedescendant={results[active] ? `catalog-option-${active}` : undefined}
            onKeyDown={(event) => {
              if (event.defaultPrevented || isComposing(event.nativeEvent) || !results.length)
                return;
              if (event.key === "ArrowDown" || event.key === "ArrowUp") {
                event.preventDefault();
                const delta = event.key === "ArrowDown" ? 1 : -1;
                setActive((index) => (index + delta + results.length) % results.length);
              } else if (event.key === "Enter") {
                event.preventDefault();
                current.current?.click();
              }
            }}
            aria-label="Search the catalog"
            placeholder="Search components, charts, templates…"
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              setActive(0);
            }}
          />
          <Dialog.Close className="icon-button" aria-label="Close search">
            <X size={18} />
          </Dialog.Close>
        </div>
        <div
          className="search-results"
          id="catalog-options"
          role="listbox"
          aria-label="Catalog results"
          hidden={!results.length}
        >
          {results.map(({ category, entry }, index) => (
            <a
              key={entry.slug}
              ref={index === active ? current : undefined}
              id={`catalog-option-${index}`}
              role="option"
              aria-selected={index === active}
              tabIndex={-1}
              href={detailUrl(category, entry)}
            >
              <span>{entry.title}</span>
              <small>{groups[category].title}</small>
            </a>
          ))}
        </div>
        {!results.length && (
          <p role="status" className="search-empty">
            No results for “{query}”.
          </p>
        )}
      </Dialog.Popup>
    </Dialog.Portal>
  );
}

function Header({
  path,
  mode,
  changeMode,
}: {
  path: string;
  mode?: GlassMode;
  changeMode: () => void;
}) {
  const [open, setOpen] = useState(false);
  const returnFocus = useRef<HTMLElement | null>(null);
  const mobileNav = useRef<HTMLElement>(null);
  useEffect(() => {
    function handleSearch(event: KeyboardEvent) {
      if (event.defaultPrevented || isComposing(event)) return;
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        if (!open) {
          const active = document.activeElement;
          returnFocus.current =
            active instanceof HTMLElement && active !== document.body ? active : null;
        }
        setOpen(!open);
      }
    }
    window.addEventListener("keydown", handleSearch);
    return () => window.removeEventListener("keydown", handleSearch);
  }, [open]);
  const links = [
    ...categories.map((category) => ({ path: `/${category}`, title: groups[category].title })),
    { path: "/theme", title: "Theme" },
  ]
    // Keep the links in the tab order when WebKit skips ordinary anchors.
    .map((link) => (
      <a
        href={link.path}
        key={link.path}
        tabIndex={0}
        aria-current={path.startsWith(link.path) ? "page" : undefined}
      >
        {link.title}
      </a>
    ));
  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <header className="site-header">
        <div className="site-header-inner">
          <Brand />
          <nav className="site-nav" aria-label="Main navigation">
            {links}
          </nav>
          <div
            className="header-actions"
            onBlur={(event) => {
              if (!event.currentTarget.contains(event.relatedTarget))
                mobileNav.current?.hidePopover();
            }}
          >
            <Dialog.Trigger
              className="search-trigger"
              disabled={!mode}
              onClick={() => {
                returnFocus.current = null;
              }}
              aria-label="Search catalog"
            >
              <Search size={17} />
              <span>Search</span>
              <kbd>
                <Command size={12} /> K
              </kbd>
            </Dialog.Trigger>
            <button
              className="icon-button"
              disabled={!mode}
              onClick={changeMode}
              aria-label={mode === "dark" ? "Use light theme" : "Use dark theme"}
            >
              {mode === "dark" ? <Sun size={19} /> : <Moon size={19} />}
            </button>
            <button
              className="icon-button mobile-menu"
              popoverTarget="mobile-nav"
              aria-label="Toggle navigation"
            >
              <Menu size={21} />
              <X size={21} />
            </button>
            <nav
              ref={mobileNav}
              id="mobile-nav"
              popover="auto"
              className="site-nav"
              aria-label="Main navigation"
            >
              {links}
            </nav>
          </div>
        </div>
      </header>
      {open && <SearchDialog returnFocus={returnFocus} />}
    </Dialog.Root>
  );
}

function Listing({ category }: { category: Category }) {
  return (
    <main className="site-wrap directory" id="main">
      <div className="directory-head">
        <h1>{groups[category].title}</h1>
        <p>{groups[category].description}</p>
      </div>
      <CatalogView initialCategory={category} />
    </main>
  );
}

function DemoContent({ demo }: { demo: DemoEntry | null | undefined }) {
  if (demo === undefined)
    return (
      <p className="demo-message" role="status">
        Loading demo…
      </p>
    );
  if (!demo?.Demo)
    return (
      <div className="demo-message" role="alert">
        <p>Demo unavailable.</p>
        <button
          type="button"
          className="mt-3 min-h-11 rounded-full border px-4 font-medium"
          onClick={() => window.location.reload()}
        >
          Reload page
        </button>
      </div>
    );
  return <demo.Demo />;
}

function Detail({ category, entry, mode }: { category: Category; entry: Entry; mode?: GlassMode }) {
  const demo = useDemo(category, entry.slug);
  const preview = useRef<HTMLIFrameElement>(null);
  // Switching themes should update the same document, including any unsaved edits.
  const syncPreviewTheme = useCallback(() => {
    const root = preview.current?.contentDocument?.documentElement;
    if (root && mode) root.dataset.lqPreference = mode;
  }, [mode]);
  useLayoutEffect(syncPreviewTheme, [syncPreviewTheme]);
  const [panel, setPanel] = useState<"preview" | "code" | "source">("preview");
  const [narrow, setNarrow] = useState(false);
  const [scene, setScene] = useState(
    [
      "command",
      "button",
      "card",
      "switch",
      "slider",
      "toolbar",
      "popover",
      "dropdown-menu",
      "combobox",
      "select",
      "toast",
      "sonner",
    ].includes(entry.slug),
  );
  const sidebar = useRef<HTMLElement>(null);
  useEffect(() => {
    const nav = sidebar.current;
    const active = nav?.querySelector<HTMLElement>('[aria-current="page"]');
    if (nav && active && active.offsetTop > nav.clientHeight - active.offsetHeight)
      nav.scrollTop = active.offsetTop - nav.clientHeight / 2;
  }, [entry.slug]);
  const categoryTitle = groups[category].title;
  const ordered = catalogSections(category).flatMap((section) => section.items);
  const current = ordered.findIndex((item) => item.slug === entry.slug);
  const previous = ordered[current - 1],
    next = ordered[current + 1];
  const exampleCommands = [run(entry.slug, ...(demo?.exampleItems ?? []))];
  if (demo?.examplePackages?.length)
    exampleCommands.push(`npm install ${demo.examplePackages.join(" ")}`);
  return (
    <main className="site-wrap detail-layout" id="main">
      <aside className="detail-sidebar" ref={sidebar}>
        <nav aria-label={categoryTitle}>
          <h2>
            <a href={"/" + category}>{categoryTitle}</a>
          </h2>
          {catalogSections(category).map((section) => (
            <div className="side-section" key={section.title}>
              <h3>{section.title}</h3>
              {section.items.map((item) => (
                <a
                  key={item.slug}
                  href={detailUrl(category, item)}
                  aria-current={item.slug === entry.slug ? "page" : undefined}
                >
                  {item.title}
                </a>
              ))}
            </div>
          ))}
        </nav>
      </aside>
      <article className="detail-body">
        <nav className="detail-breadcrumb" aria-label="Breadcrumb">
          <a href="/">Registry</a>
          <ChevronRight size={14} />
          <a href={`/${category}`}>{categoryTitle}</a>
          <ChevronRight size={14} />
          <span>{entry.title}</span>
        </nav>
        <h1>{entry.title}</h1>
        <p className="detail-description">{entry.description}</p>
        <div className="demo-card">
          <div className="demo-tools">
            <div role="group" aria-label="Demo view">
              <button
                type="button"
                disabled={!mode}
                aria-pressed={panel === "preview"}
                onClick={() => setPanel("preview")}
              >
                <Monitor size={15} /> Preview
              </button>
              <button
                type="button"
                disabled={!mode}
                aria-pressed={panel === "code"}
                onClick={() => setPanel("code")}
              >
                <Code2 size={15} /> Usage code
              </button>
              <button
                type="button"
                disabled={!mode}
                aria-pressed={panel === "source"}
                onClick={() => setPanel("source")}
              >
                Source
              </button>
            </div>
            {category === "templates" ? (
              <a href={`/preview/${entry.slug}`} target="_blank" rel="noreferrer">
                Full screen <Expand size={16} />
              </a>
            ) : (
              panel === "preview" && (
                <div role="group" aria-label="Preview settings">
                  {category === "components" && entry.slug !== "chart" && (
                    <button
                      className="scene-control"
                      type="button"
                      aria-label="Photo backdrop"
                      title="Photo backdrop"
                      disabled={!mode}
                      aria-pressed={scene}
                      onClick={() => setScene(!scene)}
                    >
                      <ImageIcon size={16} />
                    </button>
                  )}
                  <button
                    className="narrow-control"
                    type="button"
                    aria-label="Mobile width"
                    title="Mobile width"
                    disabled={!mode}
                    aria-pressed={narrow}
                    onClick={() => setNarrow(!narrow)}
                  >
                    <Smartphone size={16} />
                  </button>
                </div>
              )
            )}
          </div>
          {category === "templates" && (
            <iframe
              ref={preview}
              hidden={panel !== "preview"}
              title={`${entry.title} template preview`}
              src={`/preview/${entry.slug}`}
              onLoad={syncPreviewTheme}
            />
          )}
          {category !== "templates" && (
            <div hidden={panel !== "preview"}>
              <MaterialStage
                scene={scene}
                className={`item-stage ${category === "charts" || entry.slug === "chart" ? "chart-stage" : ""}`}
              >
                <GlassTheme
                  className={`demo-scope ${narrow ? "demo-narrow" : ""}`}
                  mode={mode ?? "system"}
                >
                  <DemoContent demo={demo} />
                </GlassTheme>
              </MaterialStage>
            </div>
          )}
          {panel === "source" && <RegistrySource slug={entry.slug} />}
          {panel === "code" &&
            (demo ? (
              <CopyBlock text={demo.code} />
            ) : (
              <p className="demo-message" role="status">
                {demo === undefined ? "Loading code…" : "Usage code unavailable."}
              </p>
            ))}
        </div>
        <section className="detail-section">
          <h2>Installation</h2>
          <CopyBlock label="Copy install command" text={run(entry.slug)} />
          {demo?.exampleItems?.length || demo?.examplePackages?.length ? (
            <>
              <p>
                For the full example, use this installation block. It includes the component above.
              </p>
              <CopyBlock label="Copy example install command" text={exampleCommands.join("\n")} />
            </>
          ) : null}
          {category === "templates" && (
            <p>
              Supports Next.js and Vite. Render the exported template from your route and pass your
              data and callbacks.
            </p>
          )}
        </section>
        <section className="detail-section">
          <h2>Key options</h2>
          <p>{demo?.options}</p>
        </section>
        <nav className="doc-siblings" aria-label="Adjacent entries">
          {previous && (
            <a rel="prev" href={detailUrl(category, previous)}>
              <ArrowLeft size={16} />
              {previous.title}
            </a>
          )}
          {next && (
            <a rel="next" href={detailUrl(category, next)}>
              {next.title}
              <ArrowRight size={16} />
            </a>
          )}
        </nav>
      </article>
    </main>
  );
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-wrap footer-inner">
        <Brand />
        <span>React components powered by Glisse.</span>
        <a href="https://github.com/0kzh/glisse" target="_blank" rel="noreferrer">
          Glisse <ArrowUpRight size={14} />
        </a>
        <a href="/r/registry.json">
          Registry JSON <ArrowUpRight size={14} />
        </a>
      </div>
    </footer>
  );
}

export function App({ page }: { page: ReturnType<typeof pageFor> }) {
  const [browserMode, setMode] = useState<GlassMode>();
  const mode = browserMode ?? "light";
  const { path, category, entry, listing } = page;
  useLayoutEffect(() => {
    const system = matchMedia("(prefers-color-scheme: dark)");
    function updateMode() {
      const preferred = document.documentElement.dataset.lqPreference;
      setMode(
        preferred === "light" || preferred === "dark"
          ? preferred
          : system.matches
            ? "dark"
            : "light",
      );
    }
    updateMode();
    system.addEventListener("change", updateMode);
    return () => system.removeEventListener("change", updateMode);
  }, []);
  return (
    <div className="site-shell" data-site-mode={mode}>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Header
        path={path}
        mode={browserMode}
        changeMode={() => {
          const next = mode === "dark" ? "light" : "dark";
          document.documentElement.dataset.lqPreference = next;
          try {
            localStorage.setItem("liquid-glass-mode", next);
          } catch {}
          setMode(next);
        }}
      />
      {path === "/" ? (
        <Home />
      ) : path === "/theme" ? (
        <Workbench mode={browserMode ?? "system"} />
      ) : category && entry ? (
        <Detail category={category} entry={entry} mode={browserMode} />
      ) : listing ? (
        <Listing category={listing} />
      ) : (
        <main className="site-wrap directory" id="main">
          <h1>Page not found</h1>
          <a href="/">Back to the registry</a>
        </main>
      )}
      <Footer />
    </div>
  );
}
