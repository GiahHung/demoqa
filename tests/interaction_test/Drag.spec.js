const { test, expect } = require("@playwright/test");
const { HomePage } = require("../../pages/auth/HomePage");
const { LoginPage } = require("../../pages/auth/LoginPage");
const { InteractionPage } = require("../../pages/interaction/InteractionPage");
const { DragDropPage } = require("../../pages/interaction/DragDropPage");
test.describe("@drag Drag and Drop Tests", () => {
    test.beforeEach(async ({ page }) => {
        const loginPage = new LoginPage(page);
        await loginPage.gotoBrowser();
    });
    test("Handle Drag and Drop Elements", async ({ page }) => {
        const homepage = new HomePage(page);
        const interactionpage = new InteractionPage(page);  
        const dragdroppage = new DragDropPage(page);
        await homepage.navigateToInteractionSection();
        await interactionpage.navigateToDropSection();
        await dragdroppage.dragToTarget();
        const content = await dragdroppage.verifyDropped();
        expect(content).toBe("Dropped!");
    });
})