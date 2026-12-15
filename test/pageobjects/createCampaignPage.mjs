
import CampaignFormPage from './campaignFormPage.mjs'
import logger from '../utils/logger.mjs'

class CreateCampaignPage extends CampaignFormPage {

  get path() { return '/customer/campaigns/create' }

  get heading() { return $('h1=Create a new campaign') }

  // form elements
  get form() { return $('#create-campaign-form') }
  get createCampaignButton() { return this.form.$('button[type="submit"]') }

  // fills every field and submits the form
  async createCampaign(campaign) {
    logger.log(`Creating campaign: ${campaign.name}`)
    await this.form.waitForDisplayed()
    await this.nameInput.setValue(campaign.name)
    await this.budgetInput.setValue(campaign.budget)
    await this.enterDate(this.startDateInput, campaign.startDate)
    await this.enterDate(this.endDateInput, campaign.endDate)
    await this.selectOptions(this.publishersSelect, campaign.publishers)
    await this.selectOptions(this.devicesSelect, campaign.devices)
    await this.selectOptions(this.genderSelect, [campaign.gender])
    await this.selectOptions(this.agesSelect, campaign.ages)
    await this.countryInput.setValue(campaign.country)
    await this.stateInput.setValue(campaign.state)
    await this.cityInput.setValue(campaign.city)
    await this.zipCodeInput.setValue(campaign.zipCode)

    logger.log('Submitting create campaign form')
    await this.createCampaignButton.click()
    await this.form.waitForExist({ reverse: true })
  }

  // TBD: validate required field errors, invalid field errors, etc.

}

export default new CreateCampaignPage()