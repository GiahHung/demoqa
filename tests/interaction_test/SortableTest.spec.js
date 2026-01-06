const { test, expect } = require("@playwright/test");
const { HomePage } = require("../../pages/auth/HomePage");
const { LoginPage } = require("../../pages/auth/LoginPage");
const { InteractionPage } = require("../../pages/interaction/InteractionPage");
const { SortablePage } = require("../../pages/interaction/SortablePage");
test.describe("@sort Sortable Tests", () => {
    test.beforeEach(async ({ page }) => {
        const loginPage = new LoginPage(page);
        await loginPage.gotoBrowser();
    });
    test("Handle Sortable Elements", async ({ page }) => {
        const homepage = new HomePage(page);
        const interactionpage = new InteractionPage(page);  
        const sortablepage = new SortablePage(page);
        await homepage.navigateToInteractionSection();
        await interactionpage.navigateToSortableSection();
        const beforeSort = await sortablepage.getListOrder();
        await sortablepage.moveListItem(0, 4);
        const afterSort = await sortablepage.getListOrder();
        expect(beforeSort).not.toEqual(afterSort);

        await sortablepage.switchToGrid();
        const beforeGridSort = await sortablepage.getGridOrder();
        console.log(beforeGridSort);
        await sortablepage.moveGridItem(0, 7);
        const afterGridSort = await sortablepage.getGridOrder();
        console.log(afterGridSort);
        expect(beforeGridSort).not.toEqual(afterGridSort);
    });
})