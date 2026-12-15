
import BasePage from './basePage.mjs'
import LoginPage from './loginPage.mjs'
import logger from '../utils/logger.mjs'

class SignInPage extends BasePage {

  get path() { return '/' } //the sign-in page

  get heading() { return $('h1=Elevate your brand with Connected TV') }
  get subheading() { return $('h2*=Join thousands of agencies and brands') }
  get createCampaignButton() { return $('main').$('button=Create a campaign') }

  async validateContent() {
    logger.log('Validating Sign In Page content')
    await this.heading.waitForDisplayed()
    await this.validateDisplayed([
      this.logoLink,
      this.headerSignInButton,
      this.heading,
      this.subheading,
      this.createCampaignButton,
      this.copyrightText,
    ])
  }

  // Opens the login page from the header Sign In button
  async clickSignInButton() {
    logger.log('Clicking Sign In button')
    await this.headerSignInButton.click()
    logger.log('Validating Login page is opened')
    await LoginPage.heading.waitForDisplayed()
    await LoginPage.validateUrl()
  }

  // TBD: add validation for the "Create a campaign" button, etc.
}

export default new SignInPage()