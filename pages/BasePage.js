const { expect } = require("@playwright/test");

class BasePage {
  constructor(page) {
    this.page = page;
  }
  getLocator(selector) {
    return this.page.locator(selector);
  }
  async clickElement(selector) {
    await this.getLocator(selector).click();
  }
  async fillText(selector, text) {
    await this.getLocator(selector).fill(text);
  }
  async clearAndFill(selector, value) {
    await this.getLocator(selector).fill("");
    await this.getLocator(selector).type(value);
  }

  // Lấy text
  async getText(selector) {
    return await this.getLocator(selector).textContent();
  }
  async selectOptionByValue(selector, value) {
    await this.getLocator(selector).selectOption({ value: value });
  }
  async getInputValue(selector) {
    return await this.getLocator(selector).inputValue();
  }
}
module.exports = { BasePage };
