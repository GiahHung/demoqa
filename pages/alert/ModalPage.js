import { BasePage } from "../BasePage"
class ModalPage extends BasePage {
  constructor(page) {
    super(page);
    this.smallModalButton = "#showSmallModal";
    this.largeModalButton = "#showLargeModal";
    this.smallModalTitle = "#example-modal-sizes-title-sm";
    this.largeModalTitle = "#example-modal-sizes-title-lg";
    this.smallModalCloseButton = "#closeSmallModal";
    this.largeModalCloseButton = "#closeLargeModal";
  }
  async openSmallModal() {
    await this.clickElement(this.smallModalButton);
  }
  async openLargeModal() {
    await this.clickElement(this.largeModalButton);
  }
  async getSmallModalTitle() {
    const title = await this.getLocator(this.smallModalTitle).textContent();
    return title;
  }
  async getLargeModalTitle() {
    const title = await this.getLocator(this.largeModalTitle).textContent();
    return title;
  }
  async closeSmallModal() {
    await this.clickElement(this.smallModalCloseButton);
  }
  async closeLargeModal() {
    await this.clickElement(this.largeModalCloseButton);
  }
}
export default { ModalPage };
