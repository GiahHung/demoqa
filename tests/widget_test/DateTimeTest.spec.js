const { test, expect } = require("@playwright/test");
const { HomePage } = require("../../pages/auth/HomePage");
const { LoginPage } = require("../../pages/auth/LoginPage");
const { WidgetsPage } = require("../../pages/widgets/WidgetsPAge");
const { DateTimePage } = require("../../pages/widgets/DateTimePage");
const { dateData } = require("../../tests/test_data/DateData");

test.describe("@date Date and Time Picker Tests", () => {
  test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.gotoBrowser();
  });
  test("Handle Date and Time Picker", async ({ page }) => {
    const homepage = new HomePage(page);
    const widgetspage = new WidgetsPage(page);
    const datetimepage = new DateTimePage(page);
    await homepage.navigateToWidgetsSection();
    await widgetspage.navigateToDateSection();
    await datetimepage.setDate(
      dateData.date[5],
      dateData.month[5],
      dateData.year[3]
    );
    const selectedDate = await datetimepage.getSelectedDate();
    console.log("ddddddddddddddddddddddddddd",selectedDate);
    expect(selectedDate).toBe("06/06/2023");
  });
});
