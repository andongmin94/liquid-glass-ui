import assert from "node:assert/strict";

export async function verifyTemplates(page) {
  await page.setViewportSize({ width: 390, height: 800 });
  const focusOn = element => element.and(page.locator(":focus")).waitFor();
  // Simulate server updates while preserving focus inside the template.
  const resolveFixture = button => button.evaluate(element => element.click());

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
  const tasks = ["First task", "Second task", "Last task"].map(title =>
    dashboard.getByRole("checkbox", { name: `Mark ${title} complete` }));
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
  assert.deepEqual((await csv.textContent()).split("\r\n").slice(-2), ["2026-10-02,0.3,20.09,15,2", "2026-10-03,0.3,0.3,15,2"]);
  await analytics.getByRole("region", { name: "Revenue vs. target" })
    .getByText("1 of 2 comparable periods", { exact: true }).waitFor();

  const standalone = page.getByRole("region", { name: "Standalone revenue chart" });
  await standalone.getByText("2 of 3 comparable periods", { exact: true }).waitFor();
  await standalone.getByText("View exact data", { exact: true }).click();
  assert.match(await standalone.getByRole("row", { name: /^Short / }).innerText(), /-KWD\s*0\.001/);
}
