const { test, expect } = require("@playwright/test");
const { HomePage } = require("../../pages/auth/HomePage");
const { LoginPage } = require("../../pages/auth/LoginPage");
const { ElementPage } = require("../../pages/elements/ElementsPage");
const { WebTablePage } = require("../../pages/elements/WebtablePage");

test.describe("@webtable Webtable Tests", () => {
  test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.gotoBrowser();
  });

  test("Handle Webtable Elements", async ({ page }) => {
    const homepage = new HomePage(page);
    const elementspage = new ElementPage(page);
    const webtablepage = new WebTablePage(page);
    await homepage.navigateToElementsSection();
    await elementspage.navigateToWebtableSection();
    await webtablepage.clickEditByEmail("cierra@example.com");
    await webtablepage.fieldFirstName("UpdatedFirstName");
    await webtablepage.fieldLastName("UpdatedLastName");
    await webtablepage.clickSubmit();
  });
});
