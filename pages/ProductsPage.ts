// pages/ProductsPage.ts
import { Page, Locator, expect } from '@playwright/test';

export class ProductsPage {
  readonly page: Page;
  readonly title: Locator;

  constructor(page: Page) {
    this.page = page;
    // En la versión nueva de SauceDemo el título usa la clase ".title"
    this.title = page.locator('.title');
  }

  async verifyIsOnProductsPage() {
    // Esperamos a que aparezca el título
    await this.title.waitFor();
    // Verificamos que el texto sea "Products"
    await expect(this.title).toHaveText('Products');
  }
}
