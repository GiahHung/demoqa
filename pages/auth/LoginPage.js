import { BasePage } from "../BasePage";

class LoginPage extends BasePage {
  constructor(page) {
    super(page);
    this.usernameInput = "#userName";
    this.passwordInput = "#password";
    this.loginButton = "#login";
  }
  async gotoBrowser() {
    await this.page.goto(process.env.BASE_URL, {
      waitUntil: "domcontentloaded",
      timeout: 60000,
    });
  }
  async login(username, password) {
    await this.fillText(this.usernameInput, username);
    await this.fillText(this.passwordInput, password);
    await this.clickElement(this.loginButton);
  }
}
module.exports = { LoginPage };
