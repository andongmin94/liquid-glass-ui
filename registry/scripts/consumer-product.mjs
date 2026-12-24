export const product = {
  activity: (aliases) =>
    'import {ChartReleaseActivity as Activity} from "' +
    aliases.components +
    '/liquid-glass/charts/chart-release-activity";',
  records: () => "@/records",
  style: "base-nova",
  ui: (aliases) => aliases.components + "/liquid-glass",
  themeRoot: "[data-lq-theme]",
  customCss:
    ".my-glass-theme { --lg-radius: 13px; --lg-accent: #7540af; --lg-accent-foreground: white; }",
  fixture({ aliases, existing }) {
    const ui = this.ui(aliases);
    return {
      imports:
        `import {GlassTheme} from "${ui}/glass-theme";` +
        (existing
          ? `
import {PaginationLink} from "${ui}/pagination";
import {ChartRevenueTarget} from "${ui}/charts/chart-revenue-target";
import {SettingsTemplate} from "${ui}/templates/template-settings";`
          : ""),
      start: '<GlassTheme className="my-glass-theme" style={{backgroundColor:"var(--lg-bg)"}}>',
      content:
        '<PaginationLink href="?page=2">2</PaginationLink><section aria-label="Installed chart"><ChartRevenueTarget data={[{label:"Jan",revenue:1200,target:1000}]} /></section><SettingsTemplate />',
      end: "</GlassTheme>",
    };
  },
  async verify({ scenario, button, page, expect }) {
    await expect(button).toHaveCSS("cursor", "pointer");
    await expect(button).toHaveCSS("border-radius", scenario === "existing" ? "19px" : "20px");
    if (scenario !== "existing") return;
    expect(
      await button.evaluate((el) => getComputedStyle(el).getPropertyValue("--lg-radius").trim()),
    ).toBe("13px");
    const chart = page.getByRole("region", { name: "Installed chart" });
    await chart.locator("summary").click();
    await expect(chart.locator("tbody tr")).toHaveCount(1);
    await expect(chart.locator("tbody")).toContainText("1,200");
    await expect(page.locator('a[href="?page=2"]')).toBeVisible();
    await expect(page.getByRole("heading", { name: /settings/i }).first()).toBeVisible();
  },
};
