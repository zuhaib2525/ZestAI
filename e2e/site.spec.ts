import { expect, test } from "@playwright/test";

test("desktop homepage explains the supply-chain finance focus and keeps security headers available", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  const response = await page.goto("/");
  expect(response?.status()).toBe(200);
  await expect(page.getByRole("heading", { level: 1, name: /Complex operations\. Verified outcomes\./ })).toBeVisible();
  await expect(page.locator(".home-hero-copy").getByRole("link", { name: "Request a Pilot" })).toHaveAttribute("href", "/contact?service=freight-audit");
  const headers = response?.headers() ?? {};
  expect(headers["content-security-policy"]).toMatch(/script-src[^;]*nonce-/);
  expect(headers["content-security-policy"]).not.toMatch(/script-src[^;]*unsafe-(inline|eval)/);
  expect(headers["x-frame-options"]).toBe("DENY");
  const dimensions = await page.evaluate(() => ({ width: document.documentElement.scrollWidth, viewport: window.innerWidth }));
  expect(dimensions.width).toBeLessThanOrEqual(dimensions.viewport);
  await page.screenshot({ path: "work/home-desktop.png" });
});

test("mobile homepage fits the viewport and supports the menu", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await expect(page.locator(".home-hero")).toBeVisible();
  const dimensions = await page.evaluate(() => ({ width: document.documentElement.scrollWidth, viewport: window.innerWidth }));
  expect(dimensions.width).toBeLessThanOrEqual(dimensions.viewport);
  await page.screenshot({ path: "work/home-mobile.png" });
  await page.getByRole("button", { name: "Open navigation" }).click();
  await expect(page.getByRole("navigation", { name: "Main navigation" })).toHaveAttribute("data-open", "true");
  await page.getByRole("navigation", { name: "Main navigation" }).getByRole("link", { name: "Services", exact: true }).click();
  await expect(page).toHaveURL(/\/solutions$/);
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
});

test("tablet layout does not introduce horizontal overflow", async ({ page }) => {
  await page.setViewportSize({ width: 768, height: 1024 });
  await page.goto("/solutions");
  const dimensions = await page.evaluate(() => ({ width: document.documentElement.scrollWidth, viewport: window.innerWidth }));
  expect(dimensions.width).toBeLessThanOrEqual(dimensions.viewport);
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
});

test("invoice workflow example exposes review reasons and a report", async ({ page }) => {
  await page.goto("/demo");
  await expect(page.getByText("Illustrative supplier payment example · sample records")).toBeVisible();
  await expect(page.getByText(/This walkthrough shows how matching rules and exception routing work/)).toBeVisible();
  await page.screenshot({ path: "work/demo-desktop.png", fullPage: true });
  await page.getByRole("button", { name: /Needs review/ }).click();
  await expect(page.locator(".demo-item")).toHaveCount(6);
  await expect(page.locator(".demo-items")).toContainText("Amount difference");
  await expect(page.locator(".demo-items")).toContainText("Possible duplicate");
  await expect(page.locator(".demo-items")).toContainText("No payment found");
  const download = page.waitForEvent("download");
  await page.getByRole("button", { name: "Download CSV" }).click();
  expect((await download).suggestedFilename()).toBe("zestai-reconciliation-example.csv");
});

test("cookie preferences keep configured Google tags consent-gated", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("#zest-google-tag")).toHaveCount(0);
  await page.getByRole("button", { name: "Cookie settings" }).click();
  await expect(page.getByRole("region", { name: "Privacy preferences" })).toBeVisible();
  await expect(page.getByRole("region", { name: "Privacy preferences" }).getByRole("checkbox")).toHaveCount(2);
});

test("client gallery and all public forms render, validate and show the right inbox", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/work");
  await expect(page.locator(".skip-link")).not.toBeInViewport();
  await expect(page.getByText(/do not imply endorsement/)).toBeVisible();
  const logoCards = page.locator(".client-logo-card");
  await expect(logoCards).toHaveCount(7);
  for (const card of await logoCards.all()) {
    await expect(card.locator(".client-card-foot strong")).toBeVisible();
    const logo = card.locator("img");
    if (await logo.count()) await expect.poll(() => logo.evaluate((image: HTMLImageElement) => image.complete && image.naturalWidth > 0)).toBe(true);
    else await expect(card.locator(".client-wordmark")).toBeVisible();
  }
  const logoGrid = page.locator(".client-logo-grid");
  expect(await logoGrid.evaluate((element) => getComputedStyle(element).transformStyle)).toBe("preserve-3d");
  const firstCard = page.locator(".client-logo-card").first();
  const restingTransform = await firstCard.evaluate((element) => getComputedStyle(element).transform);
  await firstCard.hover();
  await expect.poll(() => firstCard.evaluate((element) => getComputedStyle(element).transform)).not.toBe(restingTransform);
  await expect(page.getByRole("link", { name: "Support", exact: true })).toHaveAttribute("href", "/support");
  await expect(page.getByRole("link", { name: "support@zestai.in" })).toHaveAttribute("href", "mailto:support@zestai.in");
  const dimensions = await page.evaluate(() => ({ width: document.documentElement.scrollWidth, viewport: window.innerWidth }));
  expect(dimensions.width).toBeLessThanOrEqual(dimensions.viewport);
  await page.screenshot({ path: "work/work-mobile.png", fullPage: true });
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.screenshot({ path: "work/work-desktop.png", fullPage: true });

  await page.goto("/contact");
  await expect(page.locator(".contact-aside")).toContainText("contact@zestai.in");
  await expect(page.locator(".contact-aside")).toContainText("+91 93265 78075");
  await expect(page.locator(".contact-aside").getByRole("link", { name: "contact@zestai.in" })).toHaveAttribute("href", "mailto:contact@zestai.in");
  await expect(page.locator("#contact-name")).toBeVisible();
  expect(await page.locator("#contact-form").evaluate((form) => (form as HTMLFormElement).checkValidity())).toBe(false);
  await page.locator("#contact-name").fill("Jordan Lee");
  await page.locator("#contact-email").fill("not-an-email");
  expect(await page.locator("#contact-form").evaluate((form) => (form as HTMLFormElement).checkValidity())).toBe(false);
  await page.locator("#contact-email").fill("jordan@example.org");
  await page.locator("#contact-company").fill("Example Ltd");
  await page.locator("#contact-service").selectOption("ap-exceptions");
  await page.locator("#contact-workload").selectOption("100-500");
  await page.locator("#contact-problem").fill("We would like to improve a document workflow.");
  await page.locator("input[name=privacyAcknowledged]").check();
  await page.route("**/api/contact", (route) => route.fulfill({ status: 503, contentType: "application/json", body: JSON.stringify({ message: "Email delivery is unavailable." }) }));
  await page.getByRole("button", { name: /Send pilot inquiry/ }).click();
  await expect(page.locator(".form-status")).toContainText(/couldn’t confirm online delivery/);
  await expect(page.locator(".form-status a")).toHaveAttribute("href", /^mailto:contact@zestai\.in\?/);
  await page.screenshot({ path: "work/contact-form.png", fullPage: true });
  await expect(page.locator(".legal-banner")).toHaveCount(0);

  await page.goto("/careers");
  await expect(page.locator("#career-name")).toBeVisible();
  expect(await page.locator("#career-name").evaluate((input) => (input as HTMLInputElement).validity.valueMissing)).toBe(true);
  await page.locator("#career-name").fill("Jordan Lee");
  await page.locator("#career-email").fill("jordan@example.org");
  await page.locator("#career-role").selectOption({ label: "Software engineering" });
  await page.locator("#career-experience").fill("I build reliable web systems.");
  await page.locator("input[name=privacyAcknowledged]").check();
  await page.route("**/api/careers", (route) => route.fulfill({ status: 503, contentType: "application/json", body: JSON.stringify({ message: "Email delivery is unavailable." }) }));
  await page.getByRole("button", { name: /Submit application/ }).click();
  await expect(page.locator(".form-status")).toContainText(/couldn’t confirm online delivery/);
  await expect(page.locator(".form-status a")).toHaveAttribute("href", /^mailto:hr@zestai\.in\?/);
  await expect(page.locator(".legal-banner")).toHaveCount(0);

  await page.goto("/support");
  await expect(page.locator("#support-name")).toBeVisible();
  expect(await page.locator("#support-name").evaluate((input) => (input as HTMLInputElement).validity.valueMissing)).toBe(true);
  await page.locator("#support-name").fill("Jordan Lee");
  await page.locator("#support-email").fill("jordan@example.org");
  await page.locator("#support-category").selectOption("technical-issue");
  await page.locator("#support-subject").fill("Workspace access issue");
  await page.locator("#support-details").fill("The sign-in page returns an error after access was approved.");
  await page.locator("input[name=privacyAcknowledged]").check();
  await page.route("**/api/support", (route) => route.fulfill({ status: 503, contentType: "application/json", body: JSON.stringify({ message: "Email delivery is unavailable." }) }));
  await page.getByRole("button", { name: /Send support request/ }).click();
  await expect(page.locator(".form-status")).toContainText(/couldn’t confirm online delivery/);
  await expect(page.locator(".form-status a")).toHaveAttribute("href", /^mailto:support@zestai\.in\?/);
  await expect(page.locator(".legal-banner")).toHaveCount(0);
});

test("focused service pages explain pilot scope and link to the contact form", async ({ page }) => {
  const pages = [
    ["/solutions/freight-invoice-audit", "Freight Invoice Auditing and Cost Recovery", "freight-audit"],
    ["/solutions/accounts-payable-exception-management", "Accounts Payable Exception Management", "ap-exceptions"],
    ["/solutions/supplier-payment-reconciliation", "Supplier and Payment Reconciliation", "supplier-reconciliation"],
  ] as const;
  for (const [path, title, service] of pages) {
    await page.goto(path);
    await expect(page.getByRole("heading", { level: 1, name: title })).toBeVisible();
    await expect(page.getByText(/PILOT OFFERING/)).toBeVisible();
    await expect(page.locator(".content-hero-inner").getByRole("link", { name: "Request a Pilot" })).toHaveAttribute("href", `/contact?service=${service}`);
    await expect(page.locator('script[type="application/ld+json"]')).toHaveCount(1);
  }
  await page.goto("/contact?service=ap-exceptions");
  await expect(page.locator("#contact-service")).toHaveValue("ap-exceptions");
  await page.goto("/solutions/security-compliance-operations");
  await expect(page).toHaveURL(/\/solutions$/);
  await page.goto("/solutions/tax-operations");
  await expect(page).toHaveURL(/\/solutions$/);
});

test("contact, careers and support forms accept a successful delivery response", async ({ page }) => {
  const responses = [
    ["contact", "Thank you. Your submission has been sent. Reference: TEST-CONTACT."],
    ["careers", "Thank you. Your application has been sent. Reference: TEST-CAREERS."],
    ["support", "Thank you. Your support request has been sent. Reference: TEST-SUPPORT."],
  ] as const;
  for (const [form, message] of responses) {
    await page.route(`**/api/${form}`, (route) => route.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify({ accepted: true, message }),
    }));
  }

  await page.goto("/contact");
  await page.locator("#contact-name").fill("Jordan Lee");
  await page.locator("#contact-email").fill("jordan@example.org");
  await page.locator("#contact-company").fill("Example Ltd");
  await page.locator("#contact-service").selectOption("freight-audit");
  await page.locator("#contact-workload").selectOption("100-500");
  await page.locator("#contact-problem").fill("We need a scoped freight invoice audit pilot.");
  await page.locator("#contact-form input[name=privacyAcknowledged]").check();
  await page.getByRole("button", { name: /Send pilot inquiry/ }).click();
  await expect(page.locator("#contact-form .form-status")).toContainText("TEST-CONTACT");

  await page.goto("/careers");
  await page.locator("#career-name").fill("Jordan Lee");
  await page.locator("#career-email").fill("jordan@example.org");
  await page.locator("#career-role").selectOption({ label: "Software engineering" });
  await page.locator("#career-experience").fill("I build reliable web systems.");
  await page.locator("#careers-form input[name=privacyAcknowledged]").check();
  await page.getByRole("button", { name: /Submit application/ }).click();
  await expect(page.locator("#careers-form .form-status")).toContainText("TEST-CAREERS");

  await page.goto("/support");
  await page.locator("#support-name").fill("Jordan Lee");
  await page.locator("#support-email").fill("jordan@example.org");
  await page.locator("#support-category").selectOption("technical-issue");
  await page.locator("#support-subject").fill("Workspace access issue");
  await page.locator("#support-details").fill("The sign-in page returns an error after access was approved.");
  await page.locator("#support-form input[name=privacyAcknowledged]").check();
  await page.getByRole("button", { name: /Send support request/ }).click();
  await expect(page.locator("#support-form .form-status")).toContainText("TEST-SUPPORT");
});
