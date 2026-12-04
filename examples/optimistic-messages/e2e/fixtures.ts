import { test as base, expect } from "@playwright/test";

/**
 * Generic fixture: collects every JS error raised by the page
 * (uncaught exceptions, console.error, failed resource loads)
 * and fails the test if any were recorded.
 *
 * Errors matching `allowedErrors` are ignored, for pages that fail
 * on purpose, e.g. `test.use({ allowedErrors: /broken\.png|Failed to load/ })`.
 * It is a single RegExp, not an array: Playwright reads an array passed to
 * test.use() as a [value, fixtureOptions] tuple.
 *
 * Kept app-agnostic so it can be shared by all examples later.
 */
export const test = base.extend<{
  allowedErrors: RegExp | undefined;
  jsErrors: string[];
}>({
  allowedErrors: [undefined, { option: true }],
  jsErrors: [
    async ({ page, allowedErrors }, use) => {
      const errors: string[] = [];

      page.on("pageerror", (error) => {
        errors.push(`pageerror: ${error.message}`);
      });
      page.on("console", (msg) => {
        if (msg.type() === "error") {
          errors.push(`console.error: ${msg.text()}`);
        }
      });
      page.on("requestfailed", (request) => {
        const errorText = request.failure()?.errorText;
        // A request still running when the page reloads or navigates is
        // aborted by the browser: not an error of the page. A missing file
        // is still caught, by its 404 response below.
        if (errorText === "net::ERR_ABORTED") return;
        errors.push(`requestfailed: ${request.url()} (${errorText})`);
      });
      page.on("response", (response) => {
        if (response.status() >= 400) {
          errors.push(`http ${response.status()}: ${response.url()}`);
        }
      });

      await use(errors);

      const unexpected = errors.filter(
        (error) => !allowedErrors?.test(error)
      );
      expect(unexpected, "JavaScript errors detected on the page").toEqual([]);
    },
    { auto: true },
  ],
});

export { expect };
