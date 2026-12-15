
import { expect } from '@wdio/globals'
import BasePage from './basePage.mjs'
import CreateCampaignPage from './createCampaignPage.mjs'
import EditCampaignPage from './editCampaignPage.mjs'
import logger from '../utils/logger.mjs'

class CampaignsPage extends BasePage {
  
  get path() { return '/customer/campaigns' }

  get heading() { return $('h1=Campaigns') }
  get description() { return $('p*=Welcome to your Advertising Campaign Dashboard!') }
  get createCampaignButton() { return $('button=Create Campaign') }

  // table elements
  get table() { return $('table[aria-label="Campaigns Table"]') }
  get nameColumn() { return this.table.$('th=Name') }
  get startDateColumn() { return this.table.$('th=Start Date') }
  get endDateColumn() { return this.table.$('th=End Date') }
  get countryColumn() { return this.table.$('th=Country') }
  get publishersColumn() { return this.table.$('th=Publishers') }
  get devicesColumn() { return this.table.$('th=Devices') }

  // returns the link of the campaign with the specified name
  campaignLink(name) { return this.table.$(`a=${name}`) }
  // returns the table row of the campaign with the specified name
  campaignRow(name) { return this.table.$(`tr*=${name}`) }

  async validateContent() {
    logger.log('Validating Campaigns Page content')
    await this.heading.waitForDisplayed()
    await this.validateUrl()
    await this.validateDisplayed([
      this.logoLink,
      this.headerCampaignsButton,
      this.logOutButton,
      this.heading,
      this.description,
      this.createCampaignButton,
      this.table,
      this.nameColumn,
      this.startDateColumn,
      this.endDateColumn,
      this.countryColumn,
      this.publishersColumn,
      this.devicesColumn,
      this.copyrightText,
    ])
  }

  // validates customer sees all of their own campaigns and none of another customer's
  async validateOwnCampaignsOnly(customer, otherCustomer) {
    logger.log(`Validating ${customer.username} sees only own campaigns`)
    
    for (const name of customer.campaigns) {
      logger.log(`Validating listed campaign: ${name}`)
      await expect(this.campaignLink(name)).toBeDisplayed()
    }
    for (const name of otherCustomer.campaigns) {
      logger.log(`Validating not listed campaign: ${name}`)
      await expect(this.campaignLink(name)).not.toBeExisting()
    }
  }

  // validates the created campaign is listed with the values it was created with
  async validateCampaignListed(campaign) {
    logger.log(`Validating listed campaign values: ${campaign.name}`)
    const row = this.campaignRow(campaign.name)
    await expect(this.campaignLink(campaign.name)).toBeDisplayed()
    await expect(row.$('td:nth-child(4)')).toHaveText(campaign.country)
    await expect(row.$('td:nth-child(5)')).toHaveText(campaign.publishers.join(', '))
    await expect(row.$('td:nth-child(6)')).toHaveText(campaign.devices.join(', '))
  }

  // validates the dates shown in the campaigns table match the campaign data
  async validateCampaignDates(campaign) {
    logger.log(`Validating listed campaign dates: ${campaign.name}`)
    const toIso = (date) => { const [mm, dd, yyyy] = date.split('/'); return `${yyyy}-${mm}-${dd}` }
    const row = this.campaignRow(campaign.name)
    await expect(row.$('td:nth-child(2)')).toHaveText(toIso(campaign.startDate))
    await expect(row.$('td:nth-child(3)')).toHaveText(toIso(campaign.endDate))
  }

  // opens the create campaign page
  async clickCreateCampaignButton() {
    logger.log('Clicking `Create Campaign` button')
    await this.createCampaignButton.click()
    logger.log('Validating `Create Campaign` page is opened')
    await CreateCampaignPage.heading.waitForDisplayed()
    await CreateCampaignPage.validateUrl()
  }

  // opens the edit page of the campaign from the list
  async openCampaign(name) {
    logger.log(`Opening campaign: ${name}`)
    await this.campaignLink(name).click()
    await EditCampaignPage.heading.waitForDisplayed()
  }

}

export default new CampaignsPage()