import { expect, test } from "@playwright/test";

test("desktop homepage keeps the business story and security headers available", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  const response = await page.goto("/");
  expect(response?.status()).toBe(200);
  await expect(page.getByRole("heading", { level: 1, name: /Stop asking people to be the glue.*Let systems move/ })).toBeVisible();
  await expect(page.locator(".hero-actions").getByRole("link", { name: "Find the work to automate" })).toHaveAttribute("href", "/contact");
  const headers = response?.headers() ?? {};
  expect(headers["content-security-policy"]).toMatch(/script-src[^;]*nonce-/);
  expect(headers["content-security-policy"]).not.toMatch(/script-src[^;]*unsafe-(inline|eval)/);
  expect(headers["x-frame-options"]).toBe("DENY");
  const dimensions = await page.evaluate(() => ({ width: document.documentElement.scrollWidth, viewport: window.innerWidth }));
  expect(dimensions.width).toBeLessThanOrEqual(dimensions.viewport);
  const clientLogos = page.locator(".client-home-section .client-logo-card img");
  await expect(clientLogos).toHaveCount(5);
  for (const logo of await clientLogos.all()) {
    await expect.poll(() => logo.evaluate((image: HTMLImageElement) => image.complete && image.naturalWidth > 0)).toBe(true);
  }
  await page.locator(".client-home-section").screenshot({ path: "work/client-logo-strip.png" });
  await page.screenshot({ path: "work/home-desktop.png" });
});

test("mobile uses the static scene, fits the viewport and supports the menu", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await expect(page.locator(".hero")).toHaveClass(/hero-low-motion/);
  await expect(page.locator(".hero-canvas")).toHaveCount(0);
  await expect(page.locator(".scene-fallback")).toBeVisible();
  const dimensions = await page.evaluate(() => ({ width: document.documentElement.scrollWidth, viewport: window.innerWidth, hero: document.querySelector(".hero")?.getBoundingClientRect().height, height: window.innerHeight }));
  expect(dimensions.width).toBeLessThanOrEqual(dimensions.viewport);
  expect(dimensions.hero).toBeLessThanOrEqual(dimensions.height + 2);
  await page.screenshot({ path: "work/home-mobile.png" });
  await page.getByRole("button", { name: "Open navigation" }).click();
  await expect(page.getByRole("navigation", { name: "Main navigation" })).toHaveAttribute("data-open", "true");
  await page.getByRole("navigation", { name: "Main navigation" }).getByRole("link", { name: "Services", exact: true }).click();
  await expect(page).toHaveURL(/\/services$/);
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
});

test("tablet layout does not introduce horizontal overflow", async ({ page }) => {
  await page.setViewportSize({ width: 768, height: 1024 });
  await page.goto("/services");
  const dimensions = await page.evaluate(() => ({ width: document.documentElement.scrollWidth, viewport: window.innerWidth }));
  expect(dimensions.width).toBeLessThanOrEqual(dimensions.viewport);
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
});

test("cookie preferences can be reopened without loading unconfigured Google tags", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("#zest-google-tag")).toHaveCount(0);
  await page.getByRole("button", { name: "Cookie settings" }).click();
  await expect(page.getByRole("region", { name: "Privacy preferences" })).toBeVisible();
  await expect(page.getByText("No optional analytics or advertising services are configured on this build.")).toBeVisible();
});

test("client gallery and all public forms render, validate and show the right inbox", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/work");
  await expect(page.locator(".skip-link")).not.toBeInViewport();
  await expect(page.getByText(/Detailed case studies|No testimonial|does not imply endorsement/)).toHaveCount(0);
  const logoCards = page.locator(".client-logo-card");
  await expect(logoCards).toHaveCount(5);
  for (const card of await logoCards.all()) {
    await expect(card.locator(".client-card-foot strong")).toBeVisible();
    const logo = card.locator("img");
    await expect.poll(() => logo.evaluate((image: HTMLImageElement) => image.complete && image.naturalWidth > 0)).toBe(true);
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
  await expect(page.getByRole("link", { name: "contact@zestai.in" })).toHaveAttribute("href", "mailto:contact@zestai.in");
  await expect(page.locator("#contact-name")).toBeVisible();
  expect(await page.locator("#contact-form").evaluate((form) => (form as HTMLFormElement).checkValidity())).toBe(false);
  await page.locator("#contact-name").fill("Jordan Lee");
  await page.locator("#contact-email").fill("not-an-email");
  expect(await page.locator("#contact-form").evaluate((form) => (form as HTMLFormElement).checkValidity())).toBe(false);
  await page.locator("#contact-email").fill("jordan@example.org");
  await page.locator("#contact-company").fill("Example Ltd");
  await page.locator("#contact-designation").fill("Operations Director");
  await page.locator("#contact-country").selectOption({ label: "India" });
  await page.locator("#contact-requirement").selectOption({ label: "AI workflow automation" });
  await page.locator("#contact-message").fill("We would like to improve a document workflow.");
  await page.locator("input[name=privacyAcknowledged]").check();
  await page.route("**/api/contact", (route) => route.fulfill({ status: 503, contentType: "application/json", body: JSON.stringify({ message: "Email delivery is unavailable." }) }));
  await page.getByRole("button", { name: /Send enquiry/ }).click();
  await expect(page.locator(".form-status")).toContainText(/couldn’t send this online/);
  await expect(page.locator(".form-status a")).toHaveAttribute("href", "mailto:contact@zestai.in");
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
  await expect(page.locator(".form-status")).toContainText(/couldn’t send this online/);
  await expect(page.locator(".form-status a")).toHaveAttribute("href", "mailto:careers@zestai.in");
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
  await expect(page.locator(".form-status")).toContainText(/couldn’t send this online/);
  await expect(page.locator(".form-status a")).toHaveAttribute("href", "mailto:support@zestai.in");
  await expect(page.locator(".legal-banner")).toHaveCount(0);
});
