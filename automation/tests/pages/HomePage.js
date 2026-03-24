class HomePage {
  constructor(page) {
    this.page = page;
    this.locationInput = page.getByPlaceholder('Location');
    this.genreSelect = page.locator('select').first();
    this.applyBtn = page.getByRole('button', { name: 'Apply' });
  }

  async goto() {
    await this.page.goto('/');
  }

  async filter(location, genre) {
    await this.locationInput.fill(location);
    await this.genreSelect.selectOption(genre);
    await this.applyBtn.click();
  }
}

module.exports = HomePage;
