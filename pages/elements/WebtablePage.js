import { BasePage } from "../BasePage";
class WebTablePage extends BasePage {
  constructor(page) {
    super(page);
    this.firstname = "#firstName";
    this.lastname = "#lastName";
  }
  async clickEditByEmail(email) {
    const row = this.page.locator('div[role="row"]', {
      has: this.page.locator(`div[role="gridcell"] >> text=${email}`),
    });

    await row.locator('span[title="Edit"]').click();
  }
  async fieldFirstName(firstname) {
    await this.clearAndFill(this.firstname, firstname);
  }
  async fieldLastName(lastname) {
    await this.clearAndFill(this.lastname, lastname);
  }
  async clickSubmit() {
    await this.clickElement("#submit");
  }
}
module.exports = { WebTablePage };
