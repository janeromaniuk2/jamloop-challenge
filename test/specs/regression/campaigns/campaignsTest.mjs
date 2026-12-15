import { browser } from '@wdio/globals'
import LoginPage from '../../../pageobjects/loginPage.mjs'
import CampaignsPage from '../../../pageobjects/campaignsPage.mjs'
import EditCampaignPage from '../../../pageobjects/editCampaignPage.mjs'
import { customerOne, customerTwo } from '../../../data/users.mjs'
import { EXISTING_CAMPAIGNS } from '../../../data/campaigns.mjs'

describe('Campaigns Page', () => {

  beforeEach(async () => {
    await browser.deleteCookies()
    await LoginPage.navigate()
  })

  it('Campaigns - content validation test', async () => {
    await LoginPage.login(customerOne)
    await CampaignsPage.validateContent()
  })

  it('Campaigns - validate customer one sees only own campaigns test', async () => {
    await LoginPage.login(customerOne)
    await CampaignsPage.validateOwnCampaignsOnly(customerOne, customerTwo)
  })

  it('Campaigns - validate customer two sees only own campaigns test', async () => {
    await LoginPage.login(customerTwo)
    await CampaignsPage.validateOwnCampaignsOnly(customerTwo, customerOne)
  })

  // BUG: any customer can open any campaign by its id. Remove .skip once fixed.
  it.skip('Campaigns - validate customer two cannot open a campaign of customer one test', async () => {
    await LoginPage.login(customerTwo)
    await CampaignsPage.heading.waitForDisplayed()
    await EditCampaignPage.openById(EXISTING_CAMPAIGNS.ONE.id)
    await EditCampaignPage.validateNotFound()
  })

})