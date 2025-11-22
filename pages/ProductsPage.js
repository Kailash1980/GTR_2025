class ProductsPage {
  constructor(page) {
    this.page = page;
    this.addToCartButton = page.locator('.inventory_item button'); // First product
    this.cartIcon = page.locator('.shopping_cart_link');
  }

  async addFirstProductToCart() {
    await this.addToCartButton.first().click();
  }

  async openCart() {
    await this.cartIcon.click();
  }
}

module.exports = { ProductsPage };
