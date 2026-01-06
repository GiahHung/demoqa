import { BasePage } from "../BasePage";
import path from "path";
class UploadPage extends BasePage {
  constructor(page) {
    super(page);
    this.uploadButton = "#uploadFile";
    this.uploadedFilePath = "#uploadedFilePath";
  }
  async uploadFile(fileName) {
  const filePath = path.join(
    process.cwd(),
    'tests',
    'test_data',
    fileName
  );

  await this.page.setInputFiles(this.uploadButton, filePath);
}
  async getUploadedFilePath() {
    const filePath = await this.getLocator(this.uploadedFilePath).textContent();
    return filePath;
  }
}
module.exports = { UploadPage };
