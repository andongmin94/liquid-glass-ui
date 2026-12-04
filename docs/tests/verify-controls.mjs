import assert from "node:assert/strict";

export async function verifyControls(page) {
  const form = page.getByRole("form", { name: "Preference controls" });
  const checkbox = form.getByRole("checkbox", { name: "Locked checkbox" });
  const toggle = form.getByRole("switch", { name: "Locked switch" });
  const guarded = [form.getByRole("checkbox", { name: "Cancel checkbox change" }), form.getByRole("switch", { name: "Cancel switch change" })];

  assert.equal(await checkbox.getAttribute("aria-readonly"), "true");
  assert.equal(await toggle.getAttribute("aria-readonly"), "true");
  await checkbox.press("Space");
  await toggle.click();
  for (const control of guarded) {
    await control.click();
    assert.equal(await control.isChecked(), false);
    await control.press("Space");
    assert.equal(await control.isChecked(), false);
  }
  assert.equal(await checkbox.isChecked(), true);
  assert.equal(await toggle.isChecked(), true);
  assert.deepEqual(await form.evaluate(element => Array.from(new FormData(element))), [["checkbox", "on"], ["switch", "on"]]);
  assert.equal(await form.getByRole("status").textContent(), "Changes: none");

  await form.getByRole("button", { name: "Allow editing" }).click();
  await checkbox.press("Space");
  await toggle.press("Space");
  assert.equal(await checkbox.isChecked(), false);
  assert.equal(await toggle.isChecked(), false);
  assert.equal(await form.getByRole("status").textContent(), "Changes: Checkbox: false, Switch: false");
  for (const control of guarded) {
    await control.click();
    assert.equal(await control.isChecked(), true);
  }
  assert.match(await form.getByRole("status").textContent(), /Guarded checkbox: true, Guarded switch: true$/);

  const carousel = page.getByRole("region", { name: "RTL case studies" });
  const next = carousel.getByRole("button", { name: "Next slide" });
  await next.and(page.locator(':not([aria-disabled="true"])')).press("Enter");
  await page.waitForFunction(element => {
    const viewport = element.querySelector('[data-slot="carousel-content"]').getBoundingClientRect();
    const slide = element.querySelector('[aria-label="Second study"]').getBoundingClientRect();
    return Math.min(viewport.right, slide.right) - Math.max(viewport.left, slide.left) >= viewport.width - 2;
  }, await carousel.elementHandle());
}
