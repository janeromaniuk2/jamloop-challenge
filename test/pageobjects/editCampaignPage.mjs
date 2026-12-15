
import { browser, expect } from '@wdio/globals'
import CampaignFormPage from './campaignFormPage.mjs'
import logger from '../utils/logger.mjs'

class EditCampaignPage extends CampaignFormPage {

  get path() { return '/customer/campaigns/' }

  get heading() { return $('h1=Edit campaign') }

  // form elements
  get form() { return $('#update-campaign-form') }
  get saveCampaignButton() { return this.form.$('button[type="submit"]') }
  // selects keep their chosen values in a hidden input
  get devicesValue() { return this.form.$('input[name="devices"]') }
  get publishersValue() { return this.form.$('input[name="publishers"]') }
  get genderValue() { return this.form.$('input[name="demographic.gender"]') }
  get agesValue() { return this.form.$('input[name="demographic.ages"]') }

  // page shown instead of the form when a campaign is not available
  get notFoundHeading() { return $('h1=Oops!') }

  // opens a campaign by its id, as if the link was typed in the address bar
  async openById(id) {
    logger.log(`Opening campaign by id: ${id}`)
    await browser.url(`${this.path}${id}`)
  }

  async saveCampaign() {
    logger.log('Saving campaign')
    await this.saveCampaignButton.click()
    await this.form.waitForExist({ reverse: true })
  }

  async updateName(name) {
    logger.log(`Updating campaign name to: ${name}`)
    await this.replaceText(this.nameInput, name)
    await this.saveCampaign()
  }

  async addDevice(device) {
    logger.log(`Adding device: ${device}`)
    await this.selectOptions(this.devicesSelect, [device])
    await this.saveCampaign()
  }

  // validates every field of the form is filled with the campaign data
  async validateCampaignValues(campaign) {
    logger.log(`Validating form values: ${campaign.name}`)
    await expect(this.nameInput).toHaveValue(campaign.name)
    await expect(this.budgetInput).toHaveValue(campaign.budget)
    await this.validateDates(campaign)
    await expect(this.publishersValue).toHaveValue(campaign.publishers.join(','))
    await this.validateDevices(campaign.devices)
    await expect(this.genderValue).toHaveValue(campaign.gender)
    await expect(this.agesValue).toHaveValue(campaign.ages.join(','))
    await expect(this.countryInput).toHaveValue(campaign.country)
    await expect(this.stateInput).toHaveValue(campaign.state)
    await expect(this.cityInput).toHaveValue(campaign.city)
    await expect(this.zipCodeInput).toHaveValue(campaign.zipCode)
  }

  async validateDates({ startDate, endDate }) {
    logger.log(`Validating dates: ${startDate} - ${endDate}`)
    await expect(this.startDateInput).toHaveValue(startDate)
    await expect(this.endDateInput).toHaveValue(endDate)
  }

  async validateDevices(devices) {
    logger.log(`Validating devices: ${devices.join(', ')}`)
    await expect(this.devicesValue).toHaveValue(devices.join(','))
  }

  async validateNotFound() {
    logger.log('Validating campaign is not available')
    await expect(this.notFoundHeading).toBeDisplayed()
    await expect(this.form).not.toBeExisting()
  }

}

export default new EditCampaignPage()