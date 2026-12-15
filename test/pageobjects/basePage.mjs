
import { browser, expect } from '@wdio/globals'
import logger from '../utils/logger.mjs'

export default class BasePage {

  // Shared elements
  get header() { return $('header') }
  get logoLink() { return $('header a[href="/"]') }
  get headerSignInButton() { return $('header').$('button=Sign In') }
  get headerCampaignsButton() { return $('header').$('button=Campaigns') }
  get logOutButton() { return $('header').$('button=Log Out') }
  get copyrightText() { 
    return $('footer').$(`p=© ${new Date().getFullYear()} JamLoop LLC. All Rights Reserved.`) 
  }

  // Navigates to the page
  navigate() {
    logger.log(`Navigating to ${this.path}`)
    return browser.url(this.path)
  }

  // Logs out from the home page and validates the user is signed out (redirected to the sign-in page)
  async logout() {
    logger.log('Clicking Log Out button')
    await this.logOutButton.waitForDisplayed()
    await this.logOutButton.click()
    logger.log('Validating user is logged out')
    await expect(this.headerSignInButton).toBeDisplayed()
    await expect(this.logOutButton).not.toBeExisting()
    await expect(browser).toHaveUrl(expect.stringMatching(/\/$/))
  }

  // Returns the error message element containing the specified text
  errorMessage(text) { return $(`p=${text}`) }

  // Types a date (MM/DD/YYYY) into an MUI date field: select the whole field, then type the digits.
  async enterDate(input, date) {
    const selectAll = process.platform === 'darwin' ? 'Meta' : 'Control'
    await input.click()
    await browser.keys([selectAll, 'a'])
    await browser.keys(date.replace(/\D/g, '').split(''))
  }

  // Replaces the text of a filled field: setValue does not clear it and would append to the old text.
  async replaceText(input, text) {
    const selectAll = process.platform === 'darwin' ? 'Meta' : 'Control'
    await input.click()
    await browser.keys([selectAll, 'a'])
    await input.addValue(text)
    await expect(input).toHaveValue(text)
  }

  // Picks options in an MUI select by their text; closes the menu of a multi-select.
  async selectOptions(select, options) {
    await select.click()
    for (const option of options) {
      await $('[role="listbox"]').$(`li=${option}`).click()
    }
    if (await $('[role="listbox"]').isExisting()) {
      await browser.keys('Escape')
      await $('[role="listbox"]').waitForExist({ reverse: true })
    }
  }

  async validateUrl() {
    logger.log(`Validating URL contains ${this.path}`)
    await expect(browser).toHaveUrl(expect.stringContaining(this.path))
  }

  // Checks that every element in the list is visible
  async validateDisplayed(elements) {
    for (const element of elements) {
      const { selector } = await element
      logger.log(`Validating displayed: ${selector}`)
      await expect(element).toBeDisplayed()
    }
  }
  
}