
import { browser } from '@wdio/globals'
import SignInPage from '../../../pageobjects/signInPage.mjs'
import LoginPage from '../../../pageobjects/loginPage.mjs'

describe('Sign In Page', () => {

  beforeEach(async () => {
    await browser.deleteCookies()
    await SignInPage.navigate()
  })

  it('Sign In - content validation test', async () => {
    await SignInPage.validateContent()
  })

  it('Sign In - Sign In button opens login page test', async () => {
    await SignInPage.clickSignInButton()
    await LoginPage.validateContent()
  })

})
