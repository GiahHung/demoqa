import { BasePage } from "../BasePage";
class AlertPage extends BasePage {
  constructor(page) {
    super(page);
    this.modalCard = "//span[text()='Modal Dialogs']";
  }

  async navigateToModalSection() {
    await this.clickElement(this.modalCard);
  }
}
module.exports = { AlertPage };
