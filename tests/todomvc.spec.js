// tests/todomvc.spec.js
const { test, expect } = require("@playwright/test");

test.describe("TodoMVC Demo", () => {
  test("Add 3 todos, complete 2nd, delete 1st -> remaining 2", async ({ page }) => {
    // เปิดเว็บ
    await page.goto("https://demo.playwright.dev/todomvc/");

    const input = page.getByPlaceholder("What needs to be done?");

    // 1) เพิ่ม Todo item ใหม่ 3 รายการ แล้วตรวจสอบว่ามีครบ 3 รายการ
    const todos = ["Todo 1", "Todo 2", "Todo 3"];
    for (const t of todos) {
      await input.fill(t);
      await input.press("Enter");
    }

    const todoItems = page.locator(".todo-list li");
    await expect(todoItems).toHaveCount(3);

    // 2) Mark Todo item รายการที่ 2 เป็น Completed แล้วตรวจสอบว่ามี class "completed"
    // รายการที่ 2 = index 1 (เริ่มนับจาก 0)
    await todoItems.nth(1).locator('input.toggle').check();
    await expect(todoItems.nth(1)).toHaveClass(/completed/);

    // 3) ลบ Todo item รายการแรก แล้วตรวจสอบว่าเหลือ 2 รายการ
    // TodoMVC จะโชว์ปุ่มลบเมื่อ hover
    await todoItems.nth(0).hover();
    await todoItems.nth(0).locator("button.destroy").click();

    await expect(todoItems).toHaveCount(2);
  });
});