class DashboardPage {
  constructor(page) {
    this.page = page;
    this.welcomeMessage = page.locator('#welcome');
    this.logoutButton = page.getByRole('button', { name: 'Log out' });
  }

  async goto() {
    await this.page.goto('/dashboard.html');
  }

  async logout() {
    await this.logoutButton.click();
  }
}

module.exports = { DashboardPage };
