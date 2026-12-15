import { browser } from '@wdio/globals'
import LoginPage from '../../../pageobjects/loginPage.mjs'
import CampaignsPage from '../../../pageobjects/campaignsPage.mjs'
import { customerOne, unknownUser, wrongPasswordUser } from '../../../data/users.mjs'

describe('Login Page', () => {

  beforeEach(async () => {
    await browser.deleteCookies()
    await LoginPage.navigate()
  })

  it('Login - content validation test', async () => {
    await LoginPage.validateContent()
  })

  it('Login - successful login test', async () => {
    await LoginPage.login(customerOne)
    await CampaignsPage.validateContent()
  })

  it('Login - wrong password validation test', async () => {
    await LoginPage.validateInvalidCredentials(wrongPasswordUser)
  })

  it('Login - unknown user validation test', async () => {
    await LoginPage.validateInvalidCredentials(unknownUser)
  })

  it('Login - required fields validation test', async () => {
    await LoginPage.validateRequiredFieldErrors()
    await LoginPage.validateInvalidEmailError('not-an-email')
  })

  it('Login - redirects an anonymous visitor from the campaigns page to login', async () => {
    await CampaignsPage.navigate()
    await LoginPage.validateContent()
  })

  // BUG: the forgot password link does nothing. See QUALITY_FINDINGS.md (QF-6). Remove .skip once fixed
  it.skip('Login - forgot password validation test', async () => {
    await LoginPage.validateForgotPasswordLink()
  })
  
})
