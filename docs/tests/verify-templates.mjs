import assert from "node:assert/strict";

export async function verifyTemplates(page) {
  await page.setViewportSize({ width: 390, height: 800 });
  const focusOn = (element) => element.and(page.locator(":focus")).waitFor();
  // Simulate server updates while preserving focus inside the template.
  const resolveFixture = (button) => button.evaluate((element) => element.click());

  const blog = page.getByRole("region", { name: "Blog fixture" });
  const articles = blog.getByRole("button", { name: /^Read / });
  const original = blog.getByRole("button", { name: "Read Reading the release trace" });
  const latest = blog.getByRole("button", { name: "Read Release schedule" });
  await articles.first().and(latest).waitFor();
  await blog.getByRole("combobox", { name: "Sort by" }).selectOption("oldest");
  await articles.first().and(original).waitFor();

  const search = blog.getByRole("searchbox", { name: "Find an article" });
  await search.fill("Observability");
  await latest.waitFor({ state: "detached" });
  await original.click();
  await focusOn(blog.getByRole("heading", { level: 1, name: "Reading the release trace" }));
  await resolveFixture(blog.getByRole("button", { name: "Publish correction" }));
  await blog.getByRole("heading", { level: 1, name: "Updated release trace" }).waitFor();
  await blog.getByText("The corrected instructions.", { exact: true }).waitFor();
  await resolveFixture(blog.getByRole("button", { name: "Withdraw article" }));
  await focusOn(search);
  assert.equal(await blog.getByText("The corrected instructions.", { exact: true }).count(), 0);
  await search.fill("");
  const publishArchive = blog.getByRole("button", { name: "Publish archive" });
  const blogPages = blog.getByRole("navigation", { name: "Pagination" });
  await resolveFixture(publishArchive);
  await blogPages.getByRole("button", { name: "Next page" }).click();
  await blogPages.getByText("Page 2 of 2", { exact: true }).waitFor();
  await search.focus();
  await resolveFixture(blog.getByRole("button", { name: "Trim archive" }));
  await blogPages.waitFor({ state: "detached" });
  await resolveFixture(publishArchive);
  await blogPages.getByText("Page 1 of 2", { exact: true }).waitFor();
  await focusOn(search);

  const dashboard = page.getByRole("region", { name: "Dashboard fixture" });
  const filter = dashboard.getByRole("combobox", { name: "Status" });
  await filter.selectOption("open");
  const tasks = ["First task", "Second task", "Last task"].map((title) =>
    dashboard.getByRole("checkbox", { name: `Mark ${title} complete` }),
  );
  const resolveSave = dashboard.getByRole("button", { name: "Resolve task save" });
  const focusTargets = [tasks[1], filter, dashboard.getByRole("searchbox", { name: "Find tasks" })];
  for (const [index, task] of tasks.entries()) {
    await task.press("Space");
    await dashboard.getByText("Saving…", { exact: true }).waitFor();
    if (index === 1) await filter.focus();
    await resolveFixture(resolveSave);
    await task.waitFor({ state: "detached" });
    await focusOn(focusTargets[index]);
  }
  await resolveFixture(dashboard.getByRole("button", { name: "Load concurrent tasks" }));
  await dashboard.getByRole("checkbox", { name: "Mark Finished 1 open" }).waitFor();
  await filter.selectOption("open");
  await dashboard.getByRole("checkbox", { name: "Mark Incoming complete" }).press("Space");
  await dashboard.getByText("Saving…", { exact: true }).waitFor();
  await filter.selectOption("complete");
  const dashboardPages = dashboard.getByRole("navigation", { name: "Pagination" });
  await dashboardPages.getByRole("button", { name: "Next page" }).click();
  await dashboard.getByRole("checkbox", { name: "Mark Finished 6 open" }).press("Space");
  await dashboard.getByText("Saving…", { exact: true }).waitFor();
  await resolveFixture(dashboard.getByRole("button", { name: "Resolve finished task save" }));
  const firstFinished = dashboard.getByRole("checkbox", { name: "Mark Finished 1 open" });
  await focusOn(firstFinished);
  await resolveFixture(dashboard.getByRole("button", { name: "Resolve incoming task save" }));
  await dashboardPages.getByText("Page 1 of 2", { exact: true }).waitFor();
  await focusOn(firstFinished);

  const analytics = page.getByRole("region", { name: "Analytics fixture" });
  await analytics.getByRole("button", { name: "Export CSV" }).click();
  const csv = analytics.getByLabel("Exported CSV");
  await csv.filter({ hasText: "2026-10-02" }).waitFor();
  assert.deepEqual((await csv.textContent()).split("\r\n").slice(-4), [
    "2026-09-30,1.01,1,10,1",
    "2026-10-01,1.01,1,10,1",
    "2026-10-02,0.3,20.09,15,2",
    "2026-10-03,0.3,0.3,15,2",
  ]);
  const revenue = analytics.getByRole("region", { name: "Revenue vs. target" });
  await revenue.getByText("3 of 4 comparable periods", { exact: true }).waitFor();
  const total = new Intl.NumberFormat("de-DE", { style: "currency", currency: "USD" }).format(2.62);
  assert.equal(await analytics.locator(".lq-workspace-metric-value").first().textContent(), total);
  assert.equal(await revenue.locator(".lq-chart-metrics strong").first().textContent(), total);

  const exportButton = analytics.getByRole("button", { name: "Export CSV" });
  for (const [name, message] of [
    ["Import impossible date", /row 7.*ISO date/],
    ["Import invalid counts", /row 7.*cannot exceed/],
  ]) {
    await resolveFixture(analytics.getByRole("button", { name }));
    const alert = analytics.getByRole("alert");
    await alert.filter({ hasText: message }).waitFor();
    assert.equal(await exportButton.count(), 0);
    assert.equal(await analytics.locator(".lq-workspace-metric-value").count(), 0);
  }
  await resolveFixture(analytics.getByRole("button", { name: "Import timestamp" }));
  await exportButton.click();
  await csv.filter({ hasText: "2024-03-01,1.01,1,10,1" }).waitFor();

  const standalone = page.getByRole("region", { name: "Standalone revenue chart" });
  await standalone.getByText("2 of 3 comparable periods", { exact: true }).waitFor();
  await standalone.getByText("View exact data", { exact: true }).click();
  assert.match(await standalone.getByRole("row", { name: /^Short / }).innerText(), /-KWD\s*0\.001/);

  const refresh = page.getByRole("region", { name: "Refresh fixture" });
  const period = refresh.getByRole("combobox", { name: "Period" });
  await period.selectOption({ label: "October" });
  await refresh.getByText("View exact data", { exact: true }).click();
  assert.equal(
    await refresh.getByRole("link", { name: /^Send a note/ }).getAttribute("href"),
    "mailto:lee@example.org",
  );
  await refresh.getByRole("button", { name: "Contact", exact: true }).click();
  await page.evaluate(() =>
    Object.defineProperty(navigator, "clipboard", {
      value: {
        writeText: async (text) => {
          window.copiedEmail = text;
        },
      },
    }),
  );
  await refresh.getByRole("button", { name: "Copy email" }).click();
  await refresh.getByText("Email copied to your clipboard.").waitFor();
  assert.equal(await page.evaluate(() => window.copiedEmail), "lee@example.org");
  await refresh.getByRole("button", { name: "Refresh data" }).click();
  assert.equal(
    await refresh.getByRole("link", { name: /^Write to the team/ }).getAttribute("href"),
    "mailto:team@example.org",
  );
  await refresh.getByRole("button", { name: "Copy email" }).waitFor();
  assert.equal(await period.evaluate((el) => el.selectedOptions[0].label), "October");
  await refresh.getByRole("rowheader", { name: "October" }).waitFor();

  const cms = page.getByRole("region", { name: "CMS fixture" });
  const title = cms.getByRole("textbox", { name: "Article title" });
  const newArticle = cms.getByRole("button", { name: "New article" });
  const submit = cms.getByRole("button", { name: "Save article", exact: true });
  await title.fill("Pending edits");
  await newArticle.press("Enter");
  const confirm = page.getByRole("alertdialog");
  await focusOn(confirm.getByRole("button", { name: "Keep editing" }));
  await page.keyboard.press("Escape");
  await focusOn(title);
  assert.equal(await title.inputValue(), "Pending edits");
  await submit.press("Enter");
  await focusOn(cms.getByRole("button", { name: "Saving article…" }));
  await page.keyboard.press("Enter");
  await resolveFixture(cms.getByRole("button", { name: "Reject save" }));
  await cms.getByText(/Save failed/).waitFor();
  await focusOn(submit);
  assert.equal(await cms.getByLabel("Save attempts").textContent(), "1");
  assert.equal(await title.inputValue(), "Pending edits");
  await page.keyboard.press("Enter");
  await cms.getByText("Article saved.", { exact: true }).waitFor();
  assert.equal(await cms.getByLabel("Save attempts").textContent(), "2");
  await cms.getByRole("button", { name: "Preview", exact: true }).press("Enter");
  await newArticle.press("Enter");
  await focusOn(title);
  assert.equal(await title.inputValue(), "");

  const records = page.getByRole("region", { name: "Records fixture" });
  await records.getByRole("button", { name: "Next page" }).click();
  await records.getByRole("checkbox", { name: "Select Item 5" }).check();
  await records.getByRole("button", { name: "Delete selected" }).click();
  await page.getByRole("button", { name: "Delete records" }).click();
  await records.getByText("Removed 1 record.").waitFor();
  await records.getByRole("button", { name: "New record" }).click();
  const editor = page.getByRole("dialog", { name: "Create record" });
  await editor.getByLabel("Record name").fill("New item");
  await editor.getByLabel("Owner").fill("Lee");
  await editor.getByRole("button", { name: "Save record" }).click();
  await records.getByText("Page 1 of 2", { exact: true }).waitFor();
  await records.getByRole("cell", { name: "New item", exact: true }).waitFor();
}
