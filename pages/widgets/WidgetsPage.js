import { BasePage } from "../BasePage";
class WidgetsPage extends BasePage {
  constructor(page) {
    super(page);
    this.dateCard = "//span[text()='Date Picker']";
    this.sliderCard = "//span[text()='Slider']";
  }
  async navigateToDateSection() {
    await this.clickElement(this.dateCard);
  }
  async navigateToSliderSection() {
    await this.clickElement(this.sliderCard);
  }
}
module.exports = { WidgetsPage };
