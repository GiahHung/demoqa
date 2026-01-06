import { BasePage } from "../BasePage";
class DragDropPage extends BasePage {
  constructor(page) {
    super(page);
    this.source = "#draggable"
    this.target = "//div[@id='simpleDropContainer']//div[@id='droppable']"
  }

  async dragToTarget() {
    await this.getLocator(this.source).dragTo(this.getLocator(this.target));
  }
  async verifyDropped() {
    const content = await this.getLocator(this.target).textContent();
    return content;
  }
}
module.exports = { DragDropPage };
