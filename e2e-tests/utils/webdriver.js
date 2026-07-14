/**
 * webdriver.js — Selenium WebDriver utilities
 *
 * KEY FIX: selenium-webdriver 4.27+ ships with "Selenium Manager" built-in.
 * It automatically downloads the correct ChromeDriver for your installed Chrome.
 * We do NOT import or require 'chromedriver' anywhere — that old package caused
 * the version mismatch that made createDriver() hang until timeout.
 */

const { Builder, By, until } = require('selenium-webdriver');
const chrome = require('selenium-webdriver/chrome');
const chai = require('chai');
const assert = chai.assert;

const BASE_URL = 'http://localhost:3000';
const TEST_TIMEOUT = 30000;
const IMPLICIT_WAIT = 10000;

const testData = {
  validUser: {
    email: 'testuser@example.com',
    password: 'TestPass123'
  },
  newUser: {
    // Unique email each test run so re-registration doesn't fail
    email: `newtest_${Date.now()}@example.com`,
    password: 'NewPass123',
    confirmPassword: 'NewPass123'
  }
};

/**
 * Creates and returns a configured Chrome WebDriver instance.
 * Selenium Manager (built into selenium-webdriver 4.27+) will automatically
 * download the correct chromedriver binary for your Chrome version.
 */
async function createDriver() {
  const options = new chrome.Options();

  // Run headless unless explicitly disabled via env var
  if (process.env.HEADLESS !== 'false') {
    options.addArguments('--headless=new'); // Chrome 112+ headless mode
  }

  options.addArguments('--no-sandbox');
  options.addArguments('--disable-dev-shm-usage');
  options.addArguments('--disable-gpu');
  options.addArguments('--window-size=1920,1080');
  options.addArguments('--disable-extensions');
  options.addArguments('--remote-debugging-port=9222');

  let driver;
  try {
    // Do NOT call .setChromeBinaryPath() or require('chromedriver').
    // The Builder will invoke Selenium Manager automatically.
    driver = await new Builder()
      .forBrowser('chrome')
      .setChromeOptions(options)
      .build();
  } catch (err) {
    // Surface the real error immediately instead of letting it timeout
    throw new Error(
      `\n❌  ChromeDriver failed to start.\n` +
      `\n   Most likely causes:\n` +
      `   1. Google Chrome is not installed, or not found in PATH.\n` +
      `      Download from: https://www.google.com/chrome/\n` +
      `   2. You still have the old "chromedriver" npm package installed.\n` +
      `      Fix: npm uninstall chromedriver  (then re-run npm install)\n` +
      `   3. Selenium Manager could not reach the internet to download chromedriver.\n` +
      `      Fix: ensure internet access, or manually place chromedriver in PATH.\n` +
      `\n   Original error: ${err.message}\n`
    );
  }

  await driver.manage().setTimeouts({
    implicit: IMPLICIT_WAIT,
    pageLoad: TEST_TIMEOUT,
    script: TEST_TIMEOUT
  });

  return driver;
}

/**
 * Navigate to a path under BASE_URL.
 * Uses a short sleep instead of urlContains() to handle redirects gracefully.
 */
async function navigateTo(driver, path) {
  await driver.get(`${BASE_URL}${path}`);
  await driver.sleep(1500); // let Next.js hydrate / redirect settle
}

/**
 * Find an input by CSS selector and type a value into it.
 */
async function fillInput(driver, selector, value) {
  const element = await driver.wait(
    until.elementLocated(By.css(selector)),
    TEST_TIMEOUT
  );
  await driver.wait(until.elementIsVisible(element), TEST_TIMEOUT);
  await element.clear();
  await element.sendKeys(value);
}

/**
 * Find a button/element by CSS selector, scroll it into view, and click it.
 */
async function clickButton(driver, selector) {
  const button = await driver.wait(
    until.elementLocated(By.css(selector)),
    TEST_TIMEOUT
  );
  await driver.wait(until.elementIsVisible(button), TEST_TIMEOUT);
  // Scroll into view so the element is not obscured by sticky headers
  await driver.executeScript('arguments[0].scrollIntoView({block:"center"});', button);
  await driver.sleep(200);
  await button.click();
}

/**
 * Assert the current URL contains expectedPath.
 */
async function verifyUrl(driver, expectedPath) {
  await driver.wait(until.urlContains(expectedPath), TEST_TIMEOUT);
  const currentUrl = await driver.getCurrentUrl();
  assert.include(
    currentUrl,
    expectedPath,
    `Expected URL to contain "${expectedPath}" but was "${currentUrl}"`
  );
}

/**
 * Assert that an element matching selector exists and is visible.
 */
async function verifyElementExists(driver, selector) {
  const element = await driver.wait(
    until.elementLocated(By.css(selector)),
    TEST_TIMEOUT
  );
  await driver.wait(until.elementIsVisible(element), TEST_TIMEOUT);
  return element;
}

/**
 * Log in with the given credentials (defaults to testData.validUser).
 * Waits until the URL has navigated away from /login before returning.
 */
async function login(driver, credentials = testData.validUser) {
  await navigateTo(driver, '/login');

  // Try both selector variants — some Next.js apps use type="email", some use placeholder
  await fillInputWithFallback(driver, [
    'input[type="email"]',
    'input[placeholder*="example.com"]',
    'input[name="email"]'
  ], credentials.email);

  await fillInput(driver, 'input[type="password"]', credentials.password);
  await clickButton(driver, '.btn-primary');

  // Wait until we leave the /login page (redirect to dashboard/onboarding)
  await driver.wait(async () => {
    const url = await driver.getCurrentUrl();
    return !url.includes('/login');
  }, TEST_TIMEOUT, 'Login did not redirect away from /login within timeout');

  await driver.sleep(1000); // allow the destination page to fully render
}

/**
 * Try a list of CSS selectors in order; type value into the first one that exists.
 */
async function fillInputWithFallback(driver, selectors, value) {
  for (const selector of selectors) {
    try {
      const element = await driver.wait(
        until.elementLocated(By.css(selector)),
        3000
      );
      await driver.wait(until.elementIsVisible(element), 3000);
      await element.clear();
      await element.sendKeys(value);
      return; // success
    } catch (_) {
      // Try next selector
    }
  }
  throw new Error(
    `Could not find any input matching: ${selectors.join(', ')}`
  );
}

/**
 * Quit the driver safely; swallow errors (common during teardown).
 */
async function cleanup(driver) {
  if (!driver) return;
  try {
    await driver.quit();
  } catch (e) {
    // Safe to ignore — browser may already be closed
  }
}

module.exports = {
  createDriver,
  navigateTo,
  fillInput,
  fillInputWithFallback,
  clickButton,
  verifyUrl,
  verifyElementExists,
  login,
  testData,
  cleanup,
  BASE_URL
};