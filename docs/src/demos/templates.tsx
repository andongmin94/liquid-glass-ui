import type { ComponentType } from "react";

type TemplateExample = { load: () => Promise<ComponentType>; code: string; options: string };

function example(
  slug: string,
  name: string,
  load: () => Promise<ComponentType>,
  options: string,
): TemplateExample {
  const code = `import { ${name} } from "@/components/liquid-glass/templates/${slug}"

export default function Page() {
  return <${name} />
}`;
  return { load, code, options };
}

export const templateExamples: Record<string, TemplateExample> = {
  "template-dashboard": example(
    "template-dashboard",
    "DashboardTemplate",
    () =>
      import("@liquid-glass/registry/components/templates/template-dashboard").then(
        ({ DashboardTemplate }) => DashboardTemplate,
      ),
    "Pass projectName and initialTasks. onTaskChange receives the updated task and may return a promise. The dashboard updates completion after it saves and offers a retry if it fails.",
  ),
  "template-analytics": example(
    "template-analytics",
    "AnalyticsTemplate",
    () =>
      import("@liquid-glass/registry/components/templates/template-analytics").then(
        ({ AnalyticsTemplate }) => AnalyticsTemplate,
      ),
    "Pass AnalyticsRecord[] with amounts in currency units. ISO dates and timestamps with an offset are grouped by UTC reporting day. Use locale and currency for formatting, and onExport(csv, filename) to handle the CSV.",
  ),
  "template-settings": example(
    "template-settings",
    "SettingsTemplate",
    () =>
      import("@liquid-glass/registry/components/templates/template-settings").then(
        ({ SettingsTemplate }) => SettingsTemplate,
      ),
    "Pass initialValues and an async onSave(settings) callback. Reject the save to show the retry state while keeping the draft. The default demo saves to component state.",
  ),
  "template-data-manager": example(
    "template-data-manager",
    "DataManagerTemplate",
    () =>
      import("@liquid-glass/registry/components/templates/template-data-manager").then(
        ({ DataManagerTemplate }) => DataManagerTemplate,
      ),
    "Use initialRecords with ISO updated dates. Return the stored WorkspaceRecord from onSave(draft). Pass onDelete(records) for confirmed bulk deletion. Default changes are local to the preview.",
  ),
  "template-cms": example(
    "template-cms",
    "CmsTemplate",
    () =>
      import("@liquid-glass/registry/components/templates/template-cms").then(
        ({ CmsTemplate }) => CmsTemplate,
      ),
    "Pass initialArticles and return the persisted CmsArticle from onSave(draft). The editor includes article search, status filters, live preview, and unsaved-edit confirmation.",
  ),
  "template-landing": example(
    "template-landing",
    "LandingTemplate",
    () =>
      import("@liquid-glass/registry/components/templates/template-landing").then(
        ({ LandingTemplate }) => LandingTemplate,
      ),
    "Set product, plans, and currency. onSelectPlan receives the owner-supplied plan, billing period, and work email when the visitor submits the chooser.",
  ),
  "template-portfolio": example(
    "template-portfolio",
    "PortfolioTemplate",
    () =>
      import("@liquid-glass/registry/components/templates/template-portfolio").then(
        ({ PortfolioTemplate }) => PortfolioTemplate,
      ),
    "Set studioName and projects. Connect onInquiry to accept a name, email, and brief. Click a case study to open its process and outcomes.",
  ),
  "template-blog": example(
    "template-blog",
    "BlogTemplate",
    () =>
      import("@liquid-glass/registry/components/templates/template-blog").then(
        ({ BlogTemplate }) => BlogTemplate,
      ),
    "Set title and posts. Optionally pass articleHref(post) for app-owned routing and onOpenArticle(post) to observe opens. The default archive opens its matching reader in place and restores focus on return.",
  ),
  "template-blog-post": example(
    "template-blog-post",
    "BlogPostTemplate",
    () =>
      import("@liquid-glass/registry/components/templates/template-blog-post").then(
        ({ BlogPostTemplate }) => BlogPostTemplate,
      ),
    "Pass a BlogPost, including titled sections and optional bullet points. Supply backHref or onBack for return navigation. Enable focusOnMount when opening inside a client-side archive.",
  ),
  "template-link-hub": example(
    "template-link-hub",
    "LinkHubTemplate",
    () =>
      import("@liquid-glass/registry/components/templates/template-link-hub").then(
        ({ LinkHubTemplate }) => LinkHubTemplate,
      ),
    "Pass profile, grouped destinations, and optional onVisit. Mark a destination external to open it in a new tab with accessible link text. Clipboard copy uses the page’s secure context.",
  ),
};
