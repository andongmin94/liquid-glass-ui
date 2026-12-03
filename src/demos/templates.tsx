import type { ComponentType } from "react";
import { AnalyticsTemplate } from "../components/liquid-glass/templates/template-analytics";
import { BlogTemplate } from "../components/liquid-glass/templates/template-blog";
import { BlogPostTemplate } from "../components/liquid-glass/templates/template-blog-post";
import { CmsTemplate } from "../components/liquid-glass/templates/template-cms";
import { DashboardTemplate } from "../components/liquid-glass/templates/template-dashboard";
import { DataManagerTemplate } from "../components/liquid-glass/templates/template-data-manager";
import { LandingTemplate } from "../components/liquid-glass/templates/template-landing";
import { LinkHubTemplate } from "../components/liquid-glass/templates/template-link-hub";
import { PortfolioTemplate } from "../components/liquid-glass/templates/template-portfolio";
import { SettingsTemplate } from "../components/liquid-glass/templates/template-settings";

type TemplateDemo = { Demo: ComponentType; code: string; options: string };

function example(slug: string, name: string, Demo: ComponentType, options: string): TemplateDemo {
  return { Demo, options, code: `import { ${name} } from "@/components/liquid-glass/templates/${slug}"

export default function Page() {
  return <${name} />
}` };
}

export const templateDemos: Record<string, TemplateDemo> = {
  "template-dashboard": example("template-dashboard", "DashboardTemplate", DashboardTemplate, "Pass projectName and initialTasks. Connect onTaskChange to receive the updated ProjectTask when a user checks or reopens a task. The default list supports status filters, search, and pagination."),
  "template-analytics": example("template-analytics", "AnalyticsTemplate", AnalyticsTemplate, "Pass AnalyticsRecord[] with one ISO-dated observation per channel per day and amounts in currency units. Set locale and currency to format the report. Use onExport(csv, filename) to override the default CSV download."),
  "template-settings": example("template-settings", "SettingsTemplate", SettingsTemplate, "Pass initialValues and an async onSave(settings) callback. Reject the save to show the retry state while keeping the draft. The default demo saves to component state."),
  "template-data-manager": example("template-data-manager", "DataManagerTemplate", DataManagerTemplate, "Use initialRecords with ISO updated dates. Return the stored WorkspaceRecord from onSave(draft). Pass onDelete(records) for confirmed bulk deletion. Default changes are local to the preview."),
  "template-cms": example("template-cms", "CmsTemplate", CmsTemplate, "Pass initialArticles and return the persisted CmsArticle from onSave(draft). The editor includes article search, status filters, live preview, and unsaved-edit confirmation."),
  "template-landing": example("template-landing", "LandingTemplate", LandingTemplate, "Set product, plans, and currency. onSelectPlan receives the owner-supplied plan, billing period, and work email when the visitor submits the chooser."),
  "template-portfolio": example("template-portfolio", "PortfolioTemplate", PortfolioTemplate, "Set studioName and projects. Connect onInquiry to accept a name, email, and brief. Click a case study to open its process and outcomes."),
  "template-blog": example("template-blog", "BlogTemplate", BlogTemplate, "Set title and posts. Optionally pass articleHref(post) for app-owned routing and onOpenArticle(post) to observe opens. The default archive opens its matching reader in place and restores focus on return."),
  "template-blog-post": example("template-blog-post", "BlogPostTemplate", BlogPostTemplate, "Pass a BlogPost, including titled sections and optional bullet points. Supply backHref or onBack for return navigation. Enable focusOnMount when opening inside a client-side archive."),
  "template-link-hub": example("template-link-hub", "LinkHubTemplate", LinkHubTemplate, "Pass profile, grouped destinations, and optional onVisit. Mark a destination external to open it in a new tab with accessible link text. Clipboard copy uses the page’s secure context."),
};
