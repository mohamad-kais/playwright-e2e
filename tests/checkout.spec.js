const { test, expect } = require("@playwright/test");
const { LoginPage } = require("../pages/LoginPage");
const { InventoryPage } = require("../pages/InventoryPage");
const { CartPage } = require("../pages/CartPage");
const { CheckoutPage } = require("../pages/CheckoutPage");

test.describe("Purchase flow", () => {
  test("a user can complete a full checkout end to end", async ({ page }) => {
    const loginPage = new LoginPage(page);
    const inventory = new InventoryPage(page);
    const cart = new CartPage(page);
    const checkout = new CheckoutPage(page);

    // Log in
    await loginPage.goto();
    await loginPage.login("standard_user", "secret_sauce");
    await expect(page).toHaveURL(/inventory\.html/);

    // Add two products and verify the cart badge reflects it
    await inventory.addItemToCart("Sauce Labs Backpack");
    await inventory.addItemToCart("Sauce Labs Bike Light");
    await expect(inventory.cartBadge).toHaveText("2");

    // Go to cart and start checkout
    await inventory.openCart();
    await expect(cart.cartItems).toHaveCount(2);
    await cart.checkout();

    // Fill details, review, and finish
    await checkout.fillInformation("Mohamad", "Kais", "1107");
    await expect(checkout.summaryTotal).toContainText("Total:");
    await checkout.finish();

    // Confirm the order completed
    await expect(checkout.completeHeader).toHaveText("Thank you for your order!");
  });
});
