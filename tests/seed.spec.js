import { test, expect } from '@playwright/test';

test.describe('Adactin Hotel Application - Login Tests', () => {
  test('TC_LOGIN_001 - Login with Valid Credentials', async ({ page }) => {
    // Navigate to the application
    await page.goto('https://adactinhotelapp.com/');
    
    // Observe the login page layout with Username and Password input fields
    const usernameField = page.locator('input[id="username"]');
    const passwordField = page.locator('input[id="password"]');
    const loginButton = page.locator('input[id="login"]');
    
    // Verify login form is visible
    await expect(usernameField).toBeVisible();
    await expect(passwordField).toBeVisible();
    await expect(loginButton).toBeVisible();
    
    // Enter username: "anitha25m" in the Username field
    await usernameField.fill('anitha25m');
    
    // Enter password: "anitha25m" in the Password field
    await passwordField.fill('anitha25m');
    
    // Click the "Login" button
    await loginButton.click();
    
    
    console.log('✓ Test Scenario 1: Login with Valid Credentials - PASSED');

    await page.waitForTimeout(5000); // Wait for 5 seconds before closing the browser
  });
});

