import { browser } from '@wdio/globals'
import SignInPage from '../../pageobjects/signInPage.mjs'
import LoginPage from '../../pageobjects/loginPage.mjs'
import CampaignsPage from '../../pageobjects/campaignsPage.mjs'
import CreateCampaignPage from '../../pageobjects/createCampaignPage.mjs'
import { customerOne } from '../../data/users.mjs'
import { newCampaign } from '../../data/campaigns.mjs'

describe('Sanity', () => {

  beforeEach(async () => {
    await browser.deleteCookies()
    await SignInPage.navigate()
  })

  it('Sanity - E2E test', async () => {
    const campaign = newCampaign()

    // sign in
    await SignInPage.validateContent()
    await SignInPage.clickSignInButton()
    await LoginPage.login(customerOne)
    await CampaignsPage.validateContent()

    // create a campaign and find it in the list
    await CampaignsPage.clickCreateCampaignButton()
    await CreateCampaignPage.createCampaign(campaign)
    await CampaignsPage.validateCampaignListed(campaign)

    // log out
    await CampaignsPage.logout()
  })

})
