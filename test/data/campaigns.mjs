
// Campaigns Names
export const CAMPAIGNS = {
  ONE: 'Campaign One',
  TWO: 'Campaign Two',
  THREE: 'Campaign Three',
  FOUR: 'Campaign Four',
  FIVE: 'Campaign Five',
}

// Date from today, e.g. dateFromToday(3) = in 3 days (MM/DD/YYYY)
const dateFromToday = (days, months = 0) => {
  const date = new Date()
  date.setMonth(date.getMonth() + months)
  date.setDate(date.getDate() + days)
  const mm = String(date.getMonth() + 1).padStart(2, '0')
  const dd = String(date.getDate()).padStart(2, '0')
  return `${mm}/${dd}/${date.getFullYear()}`
}

// The app's seed address: every existing campaign targets Parker, Colorado.
const GEOGRAPHY = {
  country: 'United States',
  state: 'Colorado',
  city: 'Parker',
  zipCode: '80134',
}

// Campaigns that already exist in the app
// Their dates are relative to when the server started: start = today, end = today + N.
export const EXISTING_CAMPAIGNS = {
  ONE: {
    id: '1',
    owner: '1@test.com',
    name: CAMPAIGNS.ONE,
    budget: '1000',
    startDate: dateFromToday(0),
    endDate: dateFromToday(12),
    publishers: ['Hulu', 'ABC'],
    devices: ['Web Browser'],
    gender: 'Male',
    ages: ['6 yrs - 12 yrs'],
    ...GEOGRAPHY,
  },

  TWO: {
    id: '2',
    owner: '1@test.com',
    name: CAMPAIGNS.TWO,
    budget: '3500',
    startDate: dateFromToday(0),
    endDate: dateFromToday(3),
    publishers: ['Fox News', 'Fox Sports'],
    devices: ['Web Browser', 'CTV'],
    gender: 'Female',
    ages: ['6 yrs - 12 yrs', '13 yrs - 19 yrs'],
    ...GEOGRAPHY,
  },

  THREE: {
    id: '3',
    owner: '2@test.com',
    name: CAMPAIGNS.THREE,
    budget: '50000',
    startDate: dateFromToday(0),
    endDate: dateFromToday(0, 3),
    publishers: ['ABC', 'A&E'],
    devices: ['CTV'],
    gender: 'Any',
    ages: ['51+ yrs'],
    ...GEOGRAPHY,
  },

  FOUR: {
    id: '4',
    owner: '2@test.com',
    name: CAMPAIGNS.FOUR,
    budget: '1055',
    startDate: dateFromToday(0),
    endDate: dateFromToday(1),
    publishers: ['Hulu'],
    devices: ['Mobile Device'],
    gender: 'Any',
    ages: ['20 yrs - 35 yrs'],
    ...GEOGRAPHY,
  },

  FIVE: {
    id: '5',
    owner: '1@test.com',
    name: CAMPAIGNS.FIVE,
    budget: '15000',
    startDate: dateFromToday(0),
    endDate: dateFromToday(26),
    publishers: ['Discovery'],
    devices: ['Mobile Device', 'CTV'],
    gender: 'Male',
    ages: ['20 yrs - 35 yrs', '36 yrs - 50 yrs'],
    ...GEOGRAPHY,
  }
}

// A new test campaign
export const newCampaign = () => ({
  name: `Test Campaign ${Date.now()}`,
  budget: '5000',
  startDate: dateFromToday(1),
  endDate: dateFromToday(10),
  publishers: ['Hulu', 'ABC'],
  devices: ['CTV', 'Web Browser'],
  gender: 'Female',
  ages: ['20 yrs - 35 yrs'],
  country: 'United States',
  state: 'Colorado',
  city: 'Denver',
  zipCode: '80202',
})
