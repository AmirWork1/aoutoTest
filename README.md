# Jones Automation Exercise

Playwright automation test for the contact form at [https://test.netlify.app/](https://test.netlify.app/).

## What it does

The test fills out the contact form with valid data, takes a screenshot before submission, submits the form, and verifies the user lands on the thank-you page.

**Flow:**
1. Navigate to the site
2. Fill in Name, Email, Phone, Company, and Website fields
3. Change "Number of Employees" from the default (1-10) to 51-500
4. Take a full-page screenshot before clicking submit
5. Verify all field values were entered correctly
6. Click "Request a call back"
7. Wait for navigation to the thank-you page and verify the URL
8. Log a success message to the console

## Project structure

```
tests/
  outoTest.spec.js     # main test file
screenshots/            # generated screenshots (before submission)
playwright.config.js    # Playwright configuration
```

## Setup

```bash
npm install
npx playwright install
```

## Running the tests

```bash
# Run all tests, all browsers
npx playwright test

# Run with browser UI visible
npx playwright test --headed

# Run a single browser
npx playwright test --project=chromium

# View the last HTML report
npx playwright show-report
```

## Notes on implementation decisions

- **Locators use `#id` selectors**, not `getByLabel()` — the form's inputs don't have real `<label for="...">` elements associated with them, only `placeholder` attributes, so `getByLabel` cannot resolve them.
- **`test.step()` blocks** are used to break the test into clear phases (fill form → verify values → submit) for readability in the HTML report.
- **Assertions are included beyond the base requirement** (`toHaveValue` checks before submission, `toHaveURL` after) to make the test a real verification rather than just an execution script.
- **Unique email per run** (`test.${Date.now()}@example.com`) avoids potential collisions if the target form ever validates uniqueness.

## Known environment quirks

- The target site occasionally loads slowly (custom fonts, external font CDN) which can affect timing on first run — increasing `timeout` in `playwright.config.js` if needed helps.
- Firefox has shown intermittent flakiness on the final click/navigation step in some environments; if this occurs, increasing the action timeout on the click and/or running with `--workers=1` for debugging.

