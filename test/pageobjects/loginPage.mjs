
import { browser, expect } from '@wdio/globals'
import BasePage from './basePage.mjs'
import logger from '../utils/logger.mjs'

class LoginPage extends BasePage {
  
  get path() { return '/login' }

  get heading() { return $('h1=Welcome back!') }
  get form() { return $('#login-form') }
  get formTitle() { return this.form.$('h2=Please sign in to continue') }

  // Fields
  get usernameInput() { return this.form.$('input[name="username"]') }
  get passwordInput() { return this.form.$('input[name="password"]') }

  // Actions
  get signInButton() { return this.form.$('button[type="submit"]') }
  get forgotPasswordLink() { return this.form.$('a=I forgot my password') }

  // Messages
  get usernameRequiredError() { return this.form.$('p=Username is required.') }
  get usernameInvalidEmailError() { return this.form.$('p=Username must be a valid email.') }
  get passwordRequiredError() { return this.form.$('p=Password is required.') }
  get invalidCredentialsError() { return this.form.$('p=Username or password is incorrect.') }

  async validateContent() {
    logger.log('Validating Login Page content')
    await this.heading.waitForDisplayed()
    await this.validateUrl()
    await this.validateDisplayed([
      this.logoLink,
      this.headerSignInButton,
      this.heading,
      this.form,
      this.formTitle,
      this.usernameInput,
      this.passwordInput,
      this.signInButton,
      this.forgotPasswordLink,
      this.copyrightText,
    ])
  }

  async login({ username, password }) {
    logger.log(`Login as ${username}`)
    await this.usernameInput.setValue(username)
    await this.passwordInput.setValue(password)
    await this.signInButton.click()
  }

  // Login page errors
  async validateInvalidCredentials(invalidUser) {
    await this.login(invalidUser)
    logger.log('Validating invalid credentials')
    await expect(this.invalidCredentialsError).toBeDisplayed()
  }

  async validateRequiredFieldErrors() {
    logger.log('Submit empty form')
    await this.signInButton.click()
    logger.log('Validating required field errors')
    await this.validateDisplayed([this.usernameRequiredError, this.passwordRequiredError])
  }

  async validateInvalidEmailError(username) {
    logger.log(`Submit username only: ${username}`)
    await this.usernameInput.setValue(username)
    await this.signInButton.click()
    logger.log('Validating invalid email error')
    await expect(this.usernameInvalidEmailError).toBeDisplayed()
    await expect(this.invalidCredentialsError).not.toBeDisplayed()
  }

  // Forgot password
  async validateForgotPasswordLink() {
    logger.log('Click "I forgot my password" link')
    await this.forgotPasswordLink.click()
    logger.log('Validating navigation away from the login page')
    await expect(browser).not.toHaveUrl(expect.stringContaining(this.path))
    await expect(browser).toHaveUrl(expect.stringContaining('/forgot-password'))
  }
  
}

export default new LoginPage()