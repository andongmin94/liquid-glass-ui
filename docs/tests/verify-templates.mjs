import assert from "node:assert/strict";

export async function verifyTemplates(page) {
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

  const analytics = page.getByRole("region", { name: "Analytics fixture" });
  await analytics.getByRole("button", { name: "Export CSV" }).click();
  const csv = analytics.getByLabel("Exported CSV");
  await csv.filter({ hasText: "2026-10-02" }).waitFor();
  assert.equal((await csv.textContent()).split("\r\n").at(-1), "2026-10-02,0.3,20.09,15,2");
}
