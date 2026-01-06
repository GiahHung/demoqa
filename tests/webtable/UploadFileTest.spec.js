const { test, expect } = require("@playwright/test");
const { HomePage } = require("../../pages/auth/HomePage");
const { LoginPage } = require("../../pages/auth/LoginPage");
const { ElementPage } = require("../../pages/elements/ElementsPage");
const { UploadPage } = require("../../pages/elements/UploadPage");


test.describe("@uploadfile upload Tests", () => {
  test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.gotoBrowser();
  });

  test("Handle Upload File", async ({ page }) => {
    const homepage = new HomePage(page);
    const elementspage = new ElementPage(page);
    const uploadpage = new UploadPage(page);
    await homepage.navigateToElementsSection();
    await elementspage.navigateToUploadSection();
    await uploadpage.uploadFile("LoginData.js");
    const filepath = await uploadpage.getUploadedFilePath();
    expect(filepath).toContain("LoginData.js");
  });
});