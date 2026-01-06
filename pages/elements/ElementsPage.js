import { BasePage } from "../BasePage";
class ElementPage extends BasePage {
  constructor(page) {
    super(page);
    this.webtableCard = "//span[text()='Web Tables']";
    this.uploadCard = "//span[text()='Upload and Download']";
  }
  async navigateToWebtableSection() {
    await this.clickElement(this.webtableCard);
  }
  async navigateToUploadSection() {
    await this.clickElement(this.uploadCard);
  }
}
module.exports = { ElementPage };
