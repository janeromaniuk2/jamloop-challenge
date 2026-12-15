## Getting Started

This is a NextJS proof of concept application developed for the JamLoop UI challenge.

- This project uses eslint to enforce unidirectional import rules, and file naming conventions.
- Material UI has been used as a component library. MUI has an extensive list of components and it's component interface lends itself really well to creating design systems. Are there better choices for NextJS? Potentially, but that's out of scope for this POC.
- Hook forms has been used for client-side form validation.
- Zod has been used to define entities and for server-side validation as well as a resolver for hook forms.
- Prettier and eslint is used for formatting and linting. 
- Project structure follows a derivative of Bulletproof React.

### Developing
First, run the development server:

```bash
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.
You can log in by using these two hard-coded customer accounts:

- 1@test.com/Test123
- 2@test.com/Test123

### Building
To run a production optimized build:

```bash
pnpm build
```

You can serve the production build locally by calling:

```bash
pnpm start
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Production-ready checklist

- Set up Storybook.
- Set up Husky and Commitizen to enforce commit message and code linting, formatting is done prior to commiting changes remotely.
- Set up import order eslint plugin to format and order imports (cleaner, feels nice).
- Improve documentation including how to effectively contribute to the repo, project structure, code conventions and standards etc.
  - This could potentially include component templates/scaffolding if necessary.
- Material UI components should be wrapped with project-defined components, this allows for easier customisation of consumption patterns as well as improve the ability to refactor in the future.
- Integrate with a real backend, instead of mocks. 
- Look at using a middleware for optimistic page permission evaluation. Right not it's all done server side, but some of that can be pushed to the client.
- Image optimization for static images to improve page load performance.
- Create clear and re-usable patterns for interacting with Forms and Server Actions/Client API calls.
- Create clear pattern for page metadata, including implementation of breadcrumbs.
- Set up testing, E2E using Cypress or Playwright, unit testing for component library/highly reusable items using React Testing Library and Vitest or Jest.
- Set up environment configuration.


# Test Automation

UI tests for the JamLoop SDET challenge, written with WebdriverIO, Mocha and JavaScript.
Bugs and observations are described in [QUALITY_FINDINGS.md](QUALITY_FINDINGS.md).

## Setting up and running the tests

You need:

- Node.js 22.23.4 or newer (the latest stable version is recommended)
- Git
- pnpm 9.15.4 or newer: `npm install -g pnpm@9.15.4`

Download the project and install the dependencies once:

```bash
git clone https://github.com/janeromaniuk2/jamloop-challenge.git
cd jamloop-challenge
pnpm install
```

Run all tests:

```bash
pnpm test:e2e
```

This command builds the app, starts it on port 3100, runs the tests in Chrome and stops the app. Stop `pnpm dev` before running it, because both write to the `.next` folder.

Run a single file while writing tests. The app must already be running with `pnpm dev`:

```bash
pnpm test:spec test/specs/sanity/endToEndTest.mjs
```

The browser window is visible while the tests run. A screenshot of every failed test is saved in `test/artifacts`.

The build downloads a font from Google and sometimes fails on it, so `pnpm test:e2e` tries the build up to three times.

Skipped tests are known bugs. Each one checks the correct behavior and has a `BUG` comment, so it can be enabled as soon as the bug is fixed.

The test build uses `next build --no-lint`, because `pnpm build` currently stops on a lint error in `src/lib/mock-db.ts`. I did not change the application code.

## Why I selected these workflows

I chose the workflows a customer cannot do without, and where a failure costs money or exposes data:

- **Login and logout.** Nothing else works without them. The tests also check that a signed-out visitor cannot open the campaigns page, and that a wrong password and an unknown user get the same message.
- **Each customer sees only their own campaigns.** Showing one customer's campaigns to another is a serious privacy problem.
- **Creating a campaign.** This is the main purpose of the product. The test fills in the whole form and checks the new campaign in the list.
- **Editing a campaign.** A wrong date or device after saving can spend the advertising budget incorrectly. This is where I found the most serious bugs.

One sanity test goes through the main path from start to finish: sign in, create a campaign, find it in the list and log out.

I chose WebdriverIO with JavaScript because I used it on my most recent project and know it best. This let me focus on test design and on exploring the application instead of learning a new tool. The same approach (page objects, separate test data, independent tests) would also work in Playwright with TypeScript.

## What I would add with more time

- Create form validation: required fields, a budget with letters or negative numbers, wrong zip codes, and an end date before the start date.
- Editing every field, not only the name and devices.
- Session checks: an expired session redirects to login, and an edited session cookie does not give access to another customer's data (log in, read the `SESSION_TOKEN` cookie with WebdriverIO, change the user ID or the expiry date, set the cookie back, open the campaigns page and expect the login page).
- Date checks in different time zones, because the list can show a date that is one day off (override the browser time zone, for example Honolulu and Sydney, create a campaign and expect the list to show the dates that were entered).
- Accessibility checks: keyboard navigation, labels and color contrast.
- Better locators: the app has no test IDs, so I had to use text locators for headings, links and error messages. I would ask developers to add `data-testid` attributes, so I could find an element by its ID and verify its text separately.

## How I would organize hundreds of tests

The current structure is ready to grow:

```
test/
├── data/           test users and campaigns
├── pageobjects/    one file per page, with shared code in basePage
├── specs/
│   ├── sanity/     a short check of the main path
│   └── regression/ detailed tests, one folder per feature
└── utils/          logger
```

As the suite grows, I would:

- Keep one folder per feature with a clear owner.
- Keep every test independent. Tests already create their own campaigns with unique names, so files can run in parallel.
- Create test data and sign in through an API instead of the UI, if the number of tests grows and the UI setup makes the suite too slow.
- Use `data-testid` locators everywhere, once developers add them, so a text change does not break many tests at once.
- Track flaky tests, and fix or remove them quickly.
- Add an HTML report, such as Allure, with a history of runs.

## How I would integrate the tests into CI/CD

CI is not set up in this repository. This is how I would do it with GitHub Actions:

1. **Every push:** run the sanity test in headless Chrome for a quick answer.
2. **Every pull request:** run sanity and regression in Chrome, with the files split between parallel jobs. A failed test blocks the merge.
3. **Every night:** run the full suite in Chrome and Safari. Safari needs a macOS runner. Firefox can be added later to cover the third browser engine.
4. **After a deployment:** run the sanity test against prod environment.

Screenshots and logs of failed tests would be saved with each run. Passwords for real environments would be stored in CI secrets, not in the code.
