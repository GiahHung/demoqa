const { test, expect } = require("@playwright/test");
const { ModalPage } = require("../../pages/alert/ModalPage").default;
const { HomePage } = require("../../pages/auth/HomePage");
const { LoginPage } = require("../../pages/auth/LoginPage");
const { AlertPage } = require("../../pages/alert/AlertPage");

test.describe("@modal Modal Tests", () => {
    test.beforeEach(async ({page})=>{
        const loginPage = new LoginPage(page);
        await loginPage.gotoBrowser();
    })
    test("Handle Modal Dialogs", async ({page})=>{
        const homepage = new HomePage(page);
        const alertpage = new AlertPage(page);
        const modalpage = new ModalPage(page);
        await homepage.navigateToAlertSection();
        await alertpage.navigateToModalSection();
        await modalpage.openSmallModal();
        const smallTitle = await modalpage.getSmallModalTitle();
        expect(smallTitle).toBe("Small Modal");
        await modalpage.closeSmallModal();
        await modalpage.openLargeModal();
        const largeTitle =  await modalpage.getLargeModalTitle();
        expect(largeTitle).toBe("Large Modal");
        await modalpage.closeLargeModal();
    })
});