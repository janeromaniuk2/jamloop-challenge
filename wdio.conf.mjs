const baseUrl = process.env.BASE_URL ?? 'http://localhost:3100'
// Locally the browser window is visible; CI (which sets CI=true) or HEADLESS=1 runs headless.
const headed = !process.env.CI && process.env.HEADLESS !== '1'

export const config = {
  runner: 'local',
  specs: ['./test/specs/**/*Test.mjs'],
  maxInstances: 4,

  capabilities: [
    {
      browserName: 'chrome',
      // Text selectors (p=..., h1=...) are not supported over WebDriver BiDi;
      // Classic avoids a noisy fallback warning on every lookup.
      'wdio:enforceWebDriverClassic': true,
      'goog:chromeOptions': {
        args: [...(headed ? [] : ['--headless=new']), '--window-size=1440,900'],
      },
    },
  ],

  baseUrl,
  logLevel: 'warn',
  waitforTimeout: 10000,
  connectionRetryTimeout: 120000,
  connectionRetryCount: 2,

  framework: 'mocha',
  mochaOpts: { ui: 'bdd', timeout: 60000 },
  reporters: ['spec'],

  afterTest: async function (test, _context, { passed }) {
    if (!passed) {
      const name = test.title.replace(/[^a-z0-9]+/gi, '-').toLowerCase()
      await browser.saveScreenshot(`./test/artifacts/${name}.png`)
    }
  },
}
