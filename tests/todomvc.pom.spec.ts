import { test } from "@playwright/test";
import { TodoPage } from "../pages/todo-page";

test("TodoMVC (POM): add 3, complete 2nd, delete 1st -> remaining 2", async ({
  page,
}) => {
  const todo = new TodoPage(page);

  await todo.goto();

  // 1) เพิ่ม 3 รายการ และตรวจว่าครบ 3
  await todo.addTodos(["Todo 1", "Todo 2", "Todo 3"]);
  await todo.expectCount(3);

  // 2) ติ๊ก completed รายการที่ 2 และตรวจ class completed
  await todo.complete(1);
  await todo.expectCompleted(1);

  // 3) ลบรายการแรก และตรวจว่าเหลือ 2
  await todo.delete(0);
  await todo.expectCount(2);
});