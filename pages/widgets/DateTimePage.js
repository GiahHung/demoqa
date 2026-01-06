import { BasePage } from "../BasePage";
class DateTimePage extends BasePage {
  constructor(page) {
    super(page);
    this.dateInput = "#datePickerMonthYearInput";
    this.yearSelect = ".react-datepicker__year-select";
    this.monthSelect = ".react-datepicker__month-select";
  }
  async setDate(date, month, year) {
    await this.clickElement(this.dateInput);
    await this.selectOptionByValue(this.monthSelect, month);
    await this.selectOptionByValue(this.yearSelect, year);
    await this.page.click(
      `.react-datepicker__day--0${date}:not(.react-datepicker__day--outside-month)`
    );
  }
  async getSelectedDate() {
    return await this.page.locator(this.dateInput).inputValue();
  }
}
module.exports = { DateTimePage };
