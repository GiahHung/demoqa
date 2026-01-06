import { BasePage } from "../BasePage";
export class SortablePage extends BasePage {
  constructor(page) {
    super(page);

    // List tab
    this.listTab = '#demo-tab-list'
    this.listItems = '.vertical-list-container .list-group-item'

    // Grid tab
    this.gridTab = '#demo-tab-grid'
    this.gridItems = '.grid-container .list-group-item'
  }

  async getListOrder() {
    return await this.getLocator(this.listItems).allTextContents();
  }

  async moveListItem(fromIndex, toIndex) {
    const source = this.getLocator(this.listItems).nth(fromIndex);
    const target = this.getLocator(this.listItems).nth(toIndex);
    await source.dragTo(target);
  }

  async switchToGrid() {
    await this.clickElement(this.gridTab);
  }

  async getGridOrder() {
    return await this.getLocator(this.gridItems).allTextContents();
  }

  async moveGridItem(fromIndex, toIndex) {
    const source = this.getLocator(this.gridItems).nth(fromIndex);
    const target = this.getLocator(this.gridItems).nth(toIndex);
    await source.dragTo(target);
  }

}
module.exports = { SortablePage };