const { test, expect } = require("@playwright/test");

test("Codegen Improved Test", async ({ page }) => {
  await page.goto("https://demo.playwright.dev/todomvc/");

  const input = page.getByPlaceholder("What needs to be done?");

  // เพิ่ม 1 todo
  await input.fill("Playwright Test");
  await input.press("Enter");

  const items = page.locator(".todo-list li");
  await expect(items).toHaveCount(1);

  // ติ๊ก completed
  await items.nth(0).locator("input.toggle").check();
  await expect(items.nth(0)).toHaveClass(/completed/);

  // ลบ
  await items.nth(0).hover();
  await items.nth(0).locator("button.destroy").click();

  await expect(items).toHaveCount(0);
});