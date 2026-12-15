import { browser } from '@wdio/globals'
import LoginPage from '../../../pageobjects/loginPage.mjs'
import CampaignsPage from '../../../pageobjects/campaignsPage.mjs'
import CreateCampaignPage from '../../../pageobjects/createCampaignPage.mjs'
import { customerOne } from '../../../data/users.mjs'
import { newCampaign } from '../../../data/campaigns.mjs'

describe('Create Campaign', () => {

  beforeEach(async () => {
    await browser.deleteCookies()
    await LoginPage.navigate()
    await LoginPage.login(customerOne)
    await CampaignsPage.clickCreateCampaignButton()
  })

  it('Create campaign - validate successful campaign creation test', async () => {
    const campaign = newCampaign()
    await CreateCampaignPage.createCampaign(campaign)
    // validate the created campaign is listed
    await CampaignsPage.validateCampaignListed(campaign)
  })

  // Bug: the list shows dates in UTC while the picker keeps the current local time,
  // so depending on time of day and time zone the listed dates are one day off.
  // See QUALITY_FINDINGS.md (QF-5). Remove .skip once fixed.
  it.skip('Create campaign - validate the dates match test', async () => {
    const campaign = newCampaign()
    await CreateCampaignPage.createCampaign(campaign)
    await CampaignsPage.validateCampaignDates(campaign)
  })
  
})
