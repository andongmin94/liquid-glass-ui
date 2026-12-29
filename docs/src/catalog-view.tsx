import { guardInputComposition } from "@liquid-glass/registry/components/input";
import { useState } from "react";
import { ArrowRight, ArrowUpRight, Search, X } from "lucide-react";
import {
  catalog,
  catalogSections,
  categories,
  detailUrl,
  groups,
  searchRank,
  type Category,
} from "./catalog-data";

const featured = {
  components: ["command", "select", "calendar", "button", "slider", "data-table"],
  charts: [
    "chart-revenue-target",
    "chart-work-allocation",
    "chart-service-latency",
    "chart-delivery-capacity",
    "chart-channel",
    "chart-build-duration",
  ],
  templates: [
    "template-dashboard",
    "template-portfolio",
    "template-landing",
    "template-analytics",
    "template-blog",
    "template-settings",
  ],
};

export function CatalogView({
  initialCategory = "components",
  home = false,
}: {
  initialCategory?: Category;
  home?: boolean;
}) {
  const [category, setCategory] = useState(initialCategory);
  const [family, setFamily] = useState("");
  const [query, setQuery] = useState("");
  const sections = catalogSections(category);
  const match = query.trim();
  const subset = sections.find((section) => section.title === family)?.items ?? catalog[category];
  const filtered = subset.filter((item) => searchRank(item, match) >= 0);
  const items =
    home && !match
      ? featured[category].flatMap((slug) => catalog[category].filter((item) => item.slug === slug))
      : filtered;

  return (
    <section className="catalog-view" id="catalog" aria-label="Registry catalog">
      {home && (
        <div className="catalog-heading">
          <h2>Explore the library</h2>
          <a className="text-link" href={"/" + category}>
            All {category} <ArrowRight size={16} />
          </a>
        </div>
      )}
      <div className="catalog-tools">
        <div
          role="group"
          aria-label={home ? "Catalog category" : "Filter by purpose"}
          className="catalog-filters"
        >
          {home
            ? categories.map((key) => (
                <button
                  key={key}
                  type="button"
                  aria-pressed={category === key}
                  onClick={() => setCategory(key)}
                >
                  {groups[key].title}
                  <span>{catalog[key].length}</span>
                </button>
              ))
            : ["", ...sections.map((section) => section.title)].map((key) => (
                <button
                  type="button"
                  key={key}
                  aria-pressed={key === family}
                  onClick={() => setFamily(key)}
                >
                  {key || "All"}
                </button>
              ))}
        </div>
        <label className="catalog-find">
          <Search size={15} aria-hidden="true" />
          <input
            type="search"
            onKeyDownCapture={guardInputComposition}
            value={query}
            aria-label={"Filter " + category}
            placeholder={"Find " + category}
            onChange={(event) => setQuery(event.target.value)}
          />
        </label>
      </div>
      <ul className={"preview-grid preview-" + category} aria-label={groups[category].title}>
        {items.map((entry, index) => (
          <li key={entry.slug}>
            <a className="catalog-tile" href={detailUrl(category, entry)}>
              <div className="tile-stage">
                <img
                  src={"/previews/" + entry.slug + ".webp"}
                  alt=""
                  width="600"
                  height="360"
                  loading={index < 3 ? "eager" : "lazy"}
                  decoding="async"
                />
              </div>
              <div className="tile-copy">
                <h3>{entry.title}</h3>
                <ArrowUpRight size={17} aria-hidden="true" />
                <p>{entry.description}</p>
              </div>
            </a>
          </li>
        ))}
      </ul>
      {!items.length && (
        <div className="catalog-empty">
          <p role="status">
            No {category} match “{query}”.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setFamily("");
            }}
          >
            <X size={14} /> Clear filters
          </button>
        </div>
      )}
      {home && !match && (
        <a className="catalog-all text-link" href={"/" + category}>
          Browse all {catalog[category].length} {category}
          <ArrowRight size={16} />
        </a>
      )}
    </section>
  );
}
