class FinishPage {
  constructor(page) {
    this.page = page;
    this.finishButton = page.locator('#finish');
    this.thankYouMessage = page.locator('.complete-header');
  }

  async clickFinish() {
    await this.finishButton.click();
  }

  async isThankYouMessageVisible() {
    return await this.thankYouMessage.isVisible();
  }

  async getThankYouMessageText() {
    return await this.thankYouMessage.textContent();
  }
}

module.exports = { FinishPage };
