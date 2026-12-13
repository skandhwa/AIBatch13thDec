// @ts-check
import { test, expect } from '@playwright/test';

const registrationFormUrl =
  'https://www.tutorialspoint.com/selenium/practice/selenium_automation_practice.php';

test('TC-01: registration form loads with expected controls', async ({ page }) => {
  await page.goto(registrationFormUrl);

  await expect(
    page.getByRole('heading', { name: 'Student Registration Form' }),
  ).toBeVisible();
  await expect(page.getByPlaceholder('First Name')).toBeVisible();
  await expect(page.getByPlaceholder('name@example.com')).toBeVisible();
  await expect(page.getByRole('radio')).toHaveCount(3);
  await expect(page.getByPlaceholder('Enter Mobile Number')).toBeVisible();
  await expect(page.getByRole('textbox', { name: 'Date of Birth:' })).toBeVisible();
  await expect(page.getByPlaceholder('Enter Subject')).toBeVisible();
  await expect(page.getByRole('checkbox')).toHaveCount(3);
  await expect(page.getByRole('button', { name: /Picture:/ })).toBeVisible();
  await expect(page.getByText('Current Address:', { exact: true })).toBeVisible();
  await expect(page.getByRole('combobox')).toHaveCount(2);
  await expect(page.getByRole('button', { name: 'Login' })).toBeVisible();
});