const { test, expect } = require("@playwright/test");
const { LoginPage } = require("../pages/LoginPage");

test.describe("Authentication", () => {
  let loginPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    await loginPage.goto();
  });

  test("a standard user can log in and reach the inventory", async ({ page }) => {
    await loginPage.login("standard_user", "secret_sauce");
    await expect(page).toHaveURL(/inventory\.html/);
    await expect(page.locator(".title")).toHaveText("Products");
  });

  test("a locked-out user is blocked with an error", async ({ page }) => {
    await loginPage.login("locked_out_user", "secret_sauce");
    await expect(loginPage.errorMessage).toContainText("locked out");
    await expect(page).not.toHaveURL(/inventory\.html/);
  });

  test("invalid credentials are rejected", async () => {
    await loginPage.login("standard_user", "wrong_password");
    await expect(loginPage.errorMessage).toContainText(
      "Username and password do not match"
    );
  });
});
