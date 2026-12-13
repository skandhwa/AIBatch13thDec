// @ts-check
import { test, expect } from '@playwright/test';

const todoMvcUrl = 'https://demo.playwright.dev/todomvc/';

test.beforeEach(async ({ page }) => {
  await page.goto(todoMvcUrl);
});

test.afterEach(async ({ page }, testInfo) => {
  const screenshotPath = testInfo.outputPath('scenario.png');
  await page.screenshot({ path: screenshotPath, fullPage: true });
  await testInfo.attach('scenario-screenshot', {
    path: screenshotPath,
    contentType: 'image/png',
  });
});

test('creates a todo and updates the remaining count', async ({ page }) => {
  const newTodo = page.getByRole('textbox', { name: 'What needs to be done?' });
  await newTodo.fill('Buy groceries');
  await newTodo.press('Enter');

  await expect(page.getByText('Buy groceries', { exact: true })).toBeVisible();
  await expect(page.locator('.todo-count')).toContainText('1 item left');
});

test('completes a todo and clears completed items', async ({ page }) => {
  const newTodo = page.getByRole('textbox', { name: 'What needs to be done?' });
  await newTodo.fill('Finish report');
  await newTodo.press('Enter');
  await page.getByRole('checkbox', { name: 'Toggle Todo' }).check();

  await expect(page.locator('.todo-list li')).toHaveClass(/completed/);
  await expect(page.getByRole('button', { name: 'Clear completed' })).toBeVisible();
  await page.getByRole('button', { name: 'Clear completed' }).click();

  await expect(page.locator('.todo-list li')).toHaveCount(0);
});

test('filters active and completed todos', async ({ page }) => {
  const newTodo = page.getByRole('textbox', { name: 'What needs to be done?' });
  await newTodo.fill('Active task');
  await newTodo.press('Enter');
  await newTodo.fill('Completed task');
  await newTodo.press('Enter');
  await page.getByRole('checkbox', { name: 'Toggle Todo' }).nth(1).check();

  await page.getByRole('link', { name: 'Active', exact: true }).click();
  await expect(page.getByText('Active task', { exact: true })).toBeVisible();
  await expect(page.getByText('Completed task', { exact: true })).toHaveCount(0);

  await page.getByRole('link', { name: 'Completed', exact: true }).click();
  await expect(page.getByText('Completed task', { exact: true })).toBeVisible();
  await expect(page.getByText('Active task', { exact: true })).toHaveCount(0);
});

test('does not create a todo from blank input', async ({ page }) => {
  const newTodo = page.getByRole('textbox', { name: 'What needs to be done?' });
  await newTodo.fill('   ');
  await newTodo.press('Enter');

  await expect(page.locator('.todo-list li')).toHaveCount(0);
});