const { test, expect } = require("@playwright/test");
const { HomePage } = require("../../pages/auth/HomePage");
const { LoginPage } = require("../../pages/auth/LoginPage");
const { WidgetsPage } = require("../../pages/widgets/WidgetsPAge");
const { SliderPage } = require("../../pages/widgets/SliderPage");

test.describe("@slider Slider Tests", () => {
  test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.gotoBrowser();
  });
  test("Handle Slider", async ({ page }) => {
    const homepage = new HomePage(page);
    const widgetspage = new WidgetsPage(page);
    const sliderPage = new SliderPage(page);
    await homepage.navigateToWidgetsSection();
    await widgetspage.navigateToSliderSection();
    await sliderPage.setSlider("60");
    const selectedSliderValue = await sliderPage.getSliderValue();
    expect(selectedSliderValue).toBe("60");
  });
});
