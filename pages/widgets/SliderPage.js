import { BasePage } from "../BasePage";
class SliderPage extends BasePage {
  constructor(page) {
    super(page);
    this.sliderInput = 'input[type="range"]';
  }
  async setSlider(value) {
    await this.fillText(this.sliderInput, value);
  }
  async getSliderValue() {
    return await this.getInputValue(this.sliderInput);
  }
}
module.exports = { SliderPage };
