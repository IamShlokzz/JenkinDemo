const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../../pages/LoginPage');
const { DashboardPage } = require('../../pages/DashboardPage');

test.describe('Login module', () => {
  test('TC01 - user can log in with valid credentials', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const dashboardPage = new DashboardPage(page);

    await loginPage.goto();
    await loginPage.login('admin', 'admin123');

    await expect(page).toHaveURL(/dashboard\.html/);
    await expect(dashboardPage.welcomeMessage).toHaveText('Hi, admin');
  });

  test('TC02 - error is shown for wrong password', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.goto();
    await loginPage.login('admin', 'wrongpass');

    await expect(loginPage.errorMessage).toHaveText('Invalid username or password.');
    await expect(page).not.toHaveURL(/dashboard\.html/);
  });

  test('TC03 - error is shown for wrong username', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.goto();
    await loginPage.login('wronguser', 'admin123');

    await expect(loginPage.errorMessage).toHaveText('Invalid username or password.');
    await expect(page).not.toHaveURL(/dashboard\.html/);
  });

  test('TC04 - error is shown when fields are empty', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.goto();
    await loginPage.login('', '');

    await expect(loginPage.errorMessage).toHaveText('Please enter username and password.');
  });

  test('TC05 - error is shown when password is empty', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.goto();
    await loginPage.login('admin', '');

    await expect(loginPage.errorMessage).toHaveText('Please enter username and password.');
  });

  test('TC06 - user can log out after logging in', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const dashboardPage = new DashboardPage(page);

    await loginPage.goto();
    await loginPage.login('admin', 'admin123');
    await expect(page).toHaveURL(/dashboard\.html/);

    await dashboardPage.logout();

    await expect(loginPage.heading).toBeVisible();
    await expect(page).not.toHaveURL(/dashboard\.html/);
  });

  test('TC07 - dashboard is not accessible without logging in', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const dashboardPage = new DashboardPage(page);

    await dashboardPage.goto();

    await expect(loginPage.heading).toBeVisible();
    await expect(page).not.toHaveURL(/dashboard\.html/);
  });

  test('TC08 - password field hides the typed text', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.goto();

    await expect(loginPage.passwordInput).toHaveAttribute('type', 'password');
  });
});
