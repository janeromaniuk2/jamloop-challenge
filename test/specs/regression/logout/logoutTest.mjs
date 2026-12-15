import { browser } from '@wdio/globals'
import LoginPage from '../../../pageobjects/loginPage.mjs'
import CampaignsPage from '../../../pageobjects/campaignsPage.mjs'
import { customerOne } from '../../../data/users.mjs'

describe('Logout', () => {

  beforeEach(async () => {
    await browser.deleteCookies()
    await LoginPage.navigate()
    await LoginPage.login(customerOne)
    await CampaignsPage.validateContent()
  })

  it('Logout - validate successful logout test', async () => {
    await CampaignsPage.logout()
    // the session is really gone: a protected page redirects back to login
    await CampaignsPage.navigate()
    await LoginPage.validateContent()
  })

})