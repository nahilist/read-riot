import { chromium } from "playwright";
import fs from "node:fs";

fs.mkdirSync("artifacts", { recursive: true });
const browser = await chromium.launch({ headless: true, executablePath: "C:/Program Files/Google/Chrome/Application/chrome.exe" });
const results = { consoleErrors: [], checks: {}, sizes: {} };

for (const [name, width, height] of [["desktop", 1440, 1000], ["tablet", 768, 900], ["mobile", 360, 800]]) {
  const page = await browser.newPage({ viewport: { width, height }, reducedMotion: "reduce" });
  page.on("console", msg => { if (msg.type() === "error") results.consoleErrors.push(`${name}: ${msg.text()}`); });
  page.on("pageerror", error => results.consoleErrors.push(`${name}: ${error.message}`));
  await page.goto("http://127.0.0.1:3000", { waitUntil: "networkidle" });
  await page.screenshot({ path: `artifacts/${name}.png`, fullPage: true });
  results.sizes[name] = await page.evaluate(() => ({ scrollWidth: document.documentElement.scrollWidth, clientWidth: document.documentElement.clientWidth, height: document.documentElement.scrollHeight }));
  await page.close();
}

const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } });
await page.goto("http://127.0.0.1:3000", { waitUntil: "networkidle" });
await page.getByRole("button", { name: /Open details for The Sea Between Stars/ }).click();
results.checks.modalOpened = await page.getByRole("dialog").isVisible();
await page.getByRole("dialog").getByRole("button", { name: /Add to my box/ }).click();
await page.keyboard.press("Escape");
results.checks.boxCountAfterAdd = await page.locator(".box-button span").textContent();
await page.getByRole("button", { name: /My box/ }).click();
results.checks.boxPanelOpened = await page.locator(".box-panel").isVisible();
await page.locator(".box-panel .modal-close").click();
await page.locator("#faq").scrollIntoViewIfNeeded();
await page.getByRole("button", { name: "Can I choose my books?" }).click();
results.checks.faqExpanded = await page.getByText(/Every box is reader-built/).isVisible();
await page.locator("#signup").scrollIntoViewIfNeeded();
await page.locator("#email").fill("bad-email");
await page.getByRole("button", { name: /Send me the good stuff/ }).click();
results.checks.emailError = await page.locator(".form-error").isVisible();
await page.locator("#email").fill("reader@example.com");
await page.getByRole("button", { name: /Send me the good stuff/ }).click();
results.checks.emailSuccess = await page.getByRole("status").isVisible();

const mobile = await browser.newPage({ viewport: { width: 360, height: 800 } });
await mobile.goto("http://127.0.0.1:3000", { waitUntil: "networkidle" });
await mobile.getByRole("button", { name: "Open menu" }).click();
results.checks.mobileMenu = await mobile.locator(".mobile-nav").isVisible();
await mobile.getByRole("link", { name: "Genres" }).last().click();
results.checks.mobileMenuClosed = !(await mobile.locator(".mobile-nav").isVisible());

const reference = await browser.newPage({ viewport: { width: 1440, height: 1000 } });
try {
  await reference.goto("https://www.aardvarkbookclub.com/", { waitUntil: "domcontentloaded", timeout: 25000 });
  await reference.screenshot({ path: "artifacts/reference-desktop.png", fullPage: false });
  results.checks.referenceOpenedInChrome = true;
} catch (error) {
  results.checks.referenceOpenedInChrome = false;
  results.referenceError = error.message;
}

console.log(JSON.stringify(results, null, 2));
await browser.close();
