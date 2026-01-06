import { BasePage } from "../BasePage";
class InteractionPage extends BasePage {
  constructor(page) {
    super(page);
    this.dragCard = "//span[text()='Dragabble']";
    this.dropCard = "//span[text()='Droppable']";
    this.sortableCard = "//span[text()='Sortable']";
  }
  async navigateToDragSection() {
    await this.clickElement(this.dragCard);
  }
    async navigateToDropSection() {
    await this.clickElement(this.dropCard);
  }
    async navigateToSortableSection() {
    await this.clickElement(this.sortableCard);
  }
 
}
module.exports = { InteractionPage };
