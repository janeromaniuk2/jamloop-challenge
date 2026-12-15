import BasePage from './basePage.mjs'

// Fields shared by the create and edit campaign forms; each page defines its own `form`
export default class CampaignFormPage extends BasePage {

  get nameInput() { return this.form.$('input[name="name"]') }
  get budgetInput() { return this.form.$('input[name="budget"]') }
  get startDateInput() { return this.form.$('input[name="startDate"]') }
  get endDateInput() { return this.form.$('input[name="endDate"]') }
  get publishersSelect() { return this.form.$('#publishers') }
  get devicesSelect() { return this.form.$('#devices') }
  get genderSelect() { return this.form.$('#demographic\\.gender') }
  get agesSelect() { return this.form.$('#demographic\\.ages') }
  get countryInput() { return this.form.$('input[name="geography.country"]') }
  get stateInput() { return this.form.$('input[name="geography.state"]') }
  get cityInput() { return this.form.$('input[name="geography.city"]') }
  get zipCodeInput() { return this.form.$('input[name="geography.zipCode"]') }

}
