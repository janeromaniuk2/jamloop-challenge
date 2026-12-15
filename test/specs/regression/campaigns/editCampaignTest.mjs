
import { browser } from '@wdio/globals'
import LoginPage from '../../../pageobjects/loginPage.mjs'
import CampaignsPage from '../../../pageobjects/campaignsPage.mjs'
import CreateCampaignPage from '../../../pageobjects/createCampaignPage.mjs'
import EditCampaignPage from '../../../pageobjects/editCampaignPage.mjs'
import { customerOne } from '../../../data/users.mjs'
import { newCampaign } from '../../../data/campaigns.mjs'

describe('Edit Campaign', () => {

  let campaign

  // every test edits its own new campaign, so the existing ones stay unchanged
  beforeEach(async () => {
    campaign = newCampaign()
    await browser.deleteCookies()
    await LoginPage.navigate()
    await LoginPage.login(customerOne)
    await CampaignsPage.clickCreateCampaignButton()
    await CreateCampaignPage.createCampaign(campaign)
    await CampaignsPage.openCampaign(campaign.name)
  })

  it('Edit campaign - validate form is filled with the campaign data test', async () => {
    await EditCampaignPage.validateCampaignValues(campaign)
  })

  it('Edit campaign - validate new name is saved test', async () => {
    const newName = `${campaign.name} edited`
    await EditCampaignPage.updateName(newName)
    await CampaignsPage.validateCampaignListed({ ...campaign, name: newName })
  })

  // BUG: saving a campaign swaps its start and end dates. Remove .skip once fixed
  it.skip('Edit campaign - validate dates stay the same after saving test', async () => {
    const newName = `${campaign.name} edited`
    await EditCampaignPage.updateName(newName)
    await CampaignsPage.openCampaign(newName)
    await EditCampaignPage.validateDates(campaign)
  })

  // BUG: changes of devices are silently ignored. Remove .skip once fixed
  it.skip('Edit campaign - validate new device is saved test', async () => {
    await EditCampaignPage.addDevice('Mobile Device')
    await CampaignsPage.openCampaign(campaign.name)
    await EditCampaignPage.validateDevices([...campaign.devices, 'Mobile Device'])
  })

})