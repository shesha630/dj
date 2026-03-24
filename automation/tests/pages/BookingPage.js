class BookingPage {
  constructor(page) {
    this.page = page;
    this.date = page.locator('input[type="date"]');
    this.startTime = page.locator('input[type="time"]').nth(0);
    this.endTime = page.locator('input[type="time"]').nth(1);
    this.venue = page.getByPlaceholder('Venue');
    this.submit = page.getByRole('button', { name: 'Confirm Slot' });
  }

  async book({ eventDate, startTime, endTime, venue }) {
    await this.date.fill(eventDate);
    await this.startTime.fill(startTime);
    await this.endTime.fill(endTime);
    await this.venue.fill(venue);
    await this.submit.click();
  }
}

module.exports = BookingPage;
