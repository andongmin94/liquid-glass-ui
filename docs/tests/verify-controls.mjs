import assert from "node:assert/strict";

export async function verifyControls(page) {
  const form = page.getByRole("form", { name: "Preference controls" });
  const checkbox = form.getByRole("checkbox", { name: "Locked checkbox" });
  const toggle = form.getByRole("switch", { name: "Locked switch" });
  const guarded = [
    form.getByRole("checkbox", { name: "Cancel checkbox change" }),
    form.getByRole("switch", { name: "Cancel switch change" }),
  ];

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
  assert.deepEqual(await form.evaluate((element) => Array.from(new FormData(element))), [
    ["checkbox", "on"],
    ["switch", "on"],
  ]);
  assert.equal(await form.getByRole("status").textContent(), "Changes: none");

  await form.getByRole("button", { name: "Allow editing" }).click();
  await checkbox.press("Space");
  await toggle.press("Space");
  assert.equal(await checkbox.isChecked(), false);
  assert.equal(await toggle.isChecked(), false);
  assert.equal(
    await form.getByRole("status").textContent(),
    "Changes: Checkbox: false, Switch: false",
  );
  for (const control of guarded) {
    await control.click();
    assert.equal(await control.isChecked(), true);
  }
  assert.match(
    await form.getByRole("status").textContent(),
    /Guarded checkbox: true, Guarded switch: true$/,
  );

  const parent = page.getByRole("form", { name: "Parent cancellation" });
  const parentCheckbox = parent.getByRole("checkbox", { name: "Parent controlled checkbox" });
  const parentSwitch = parent.getByRole("switch", { name: "Parent uncontrolled switch" });
  await parentCheckbox.click();
  assert.equal(await parentCheckbox.isChecked(), false);
  assert.equal(await parent.getByRole("status").textContent(), "Parent changes: none");
  await parentCheckbox.press("Space");
  assert.equal(await parentCheckbox.isChecked(), true);
  assert.equal(await parent.getByRole("status").textContent(), "Parent changes: Checkbox: true");
  assert.deepEqual(
    await parentSwitch.evaluate((input) => {
      input.click();
      const afterCancellation = input.checked;
      input.click();
      return [afterCancellation, input.checked];
    }),
    [false, true],
  );
  assert.equal(await parentSwitch.isChecked(), true);
  assert.equal(
    await parent.getByRole("status").textContent(),
    "Parent changes: Checkbox: true, Switch: true",
  );

  const carousel = (kind) => page.getByRole("region", { name: kind + " case studies" });
  const next = (kind) => carousel(kind).getByRole("button", { name: "Next slide" });
  async function expectSlide(kind, name, direction) {
    const slide = carousel(kind).getByRole("group", { name });
    await page.waitForFunction(
      ({ element, direction }) => {
        const viewport = element.closest('[data-slot="carousel-content"]');
        // The old layout can still show the selected slide before the breakpoint changes.
        if (getComputedStyle(viewport).direction !== direction) return false;
        const view = viewport.getBoundingClientRect();
        const item = element.getBoundingClientRect();
        return Math.min(view.right, item.right) - Math.max(view.left, item.left) >= view.width - 2;
      },
      { element: await slide.elementHandle(), direction },
    );
  }
  for (const kind of ["Inherited", "Breakpoint", "Responsive CSS"]) {
    await next(kind).and(page.locator(':not([aria-disabled="true"])')).press("Enter");
    await expectSlide(kind, "Second study", kind === "Responsive CSS" ? "ltr" : "rtl");
  }
  await page.setViewportSize({ width: 520, height: 800 });
  for (const [kind, key, direction] of [
    ["Breakpoint", "ArrowRight", "ltr"],
    ["Responsive CSS", "ArrowLeft", "rtl"],
  ]) {
    await expectSlide(kind, "Second study", direction);
    await next(kind).press(key);
    await expectSlide(kind, "Third study", direction);
  }
  await page.setViewportSize({ width: 1280, height: 800 });
  for (const [kind, key, direction] of [
    ["Breakpoint", "ArrowRight", "rtl"],
    ["Responsive CSS", "ArrowLeft", "ltr"],
  ]) {
    await expectSlide(kind, "Third study", direction);
    await next(kind).press(key);
    await expectSlide(kind, "Second study", direction);
  }

  const focusOn = (element) => element.and(page.locator(":focus")).waitFor();
  for (const [name, number] of [
    ["Next", 2],
    ["Previous", 1],
  ]) {
    const button = page.getByRole("button", { name, exact: true });
    await button.press("Enter");
    await page.getByText(`Page ${number} of 2`, { exact: true }).waitFor();
    assert.ok(await button.isDisabled());
    await focusOn(button);
  }

  const trigger = page.getByLabel("Actions for Release notes");
  await trigger.press("Shift+F10");
  await page.getByRole("menuitem", { name: "Rename" }).press("Enter");
  const editor = page.getByRole("textbox", { name: "Document name" });
  await focusOn(editor);
  await editor.fill("Updated notes");
  await editor.press("Enter");
  await focusOn(page.getByLabel("Actions for Updated notes"));
}
