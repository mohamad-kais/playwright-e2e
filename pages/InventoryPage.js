// Page Object: product inventory screen.
class InventoryPage {
  constructor(page) {
    this.page = page;
    this.title = page.locator(".title");
    this.cartLink = page.locator(".shopping_cart_link");
    this.cartBadge = page.locator(".shopping_cart_badge");
    this.items = page.locator(".inventory_item");
  }

  // Adds a product to the cart by its visible name, e.g. "Sauce Labs Backpack".
  async addItemToCart(productName) {
    const slug = productName.toLowerCase().replace(/\s+/g, "-");
    await this.page.locator(`[data-test="add-to-cart-${slug}"]`).click();
  }

  async openCart() {
    await this.cartLink.click();
  }
}

module.exports = { InventoryPage };
